import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { OrderProvider } from './context';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { routes } from './router';

vi.mock('./services', () => import('./test/mocks/products'));

async function renderApp() {
  const router = createMemoryRouter(routes, {
    initialEntries: ['/'],
  });

  const result = render(
    <OrderProvider>
      <RouterProvider router={router} />
    </OrderProvider>,
  );

  await screen.findByRole('heading', {
    name: 'Menú',
  });

  return result;
}

describe('App', () => {
  it('shows the application title', async () => {
    await renderApp();

    expect(
      screen.getByRole('heading', {
        name: 'Calculadora de propinas',
      }),
    ).toBeInTheDocument();
  });

  it('shows the menu title', async () => {
    await renderApp();

    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
  });

  it('shows all twelve menu products', async () => {
    await renderApp();

    const menu = screen.getByRole('region', {
      name: 'Menú',
    });

    expect(within(menu).getAllByRole('button')).toHaveLength(12);
  });

  it('shows the tip percentage selector', async () => {
    await renderApp();

    expect(
      screen.getByRole('group', {
        name: 'Porcentaje de propina',
      }),
    ).toBeInTheDocument();
  });

  it('adds a product to the order', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(
      within(order).getByText('Pizza a la Leña Chica'),
    ).toBeInTheDocument();

    expect(
      within(order).queryByText('Tu orden está vacía'),
    ).not.toBeInTheDocument();
  });

  it('increases the quantity without duplicating the product', async () => {
    const user = userEvent.setup();

    await renderApp();

    const product = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(product);
    await user.click(product);

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getAllByRole('article')).toHaveLength(1);
    expect(within(order).getByText('2 productos')).toBeInTheDocument();
  });

  it('adds different products to separate order lines', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getAllByRole('article')).toHaveLength(2);
    expect(
      within(order).getByText('Pizza a la Leña Chica'),
    ).toBeInTheDocument();
    expect(within(order).getByText('Rib Eye 800g')).toBeInTheDocument();
  });

  it('does not exceed the maximum quantity of ten units', async () => {
    const user = userEvent.setup();

    await renderApp();

    const product = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    for (let i = 0; i < 12; i++) {
      await user.click(product);
    }

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getByText('10 productos')).toBeInTheDocument();
    expect(within(order).getAllByRole('article')).toHaveLength(1);
  });

  it('counts total units instead of order lines', async () => {
    const user = userEvent.setup();

    await renderApp();

    const pizza = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(pizza);
    await user.click(pizza);

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: /Tequila/,
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getAllByRole('article')).toHaveLength(3);
    expect(within(order).getByText('4 productos')).toBeInTheDocument();
  });

  it('updates the subtotal and total when products are added', async () => {
    const user = userEvent.setup();

    await renderApp();

    const pizza = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(pizza);
    await user.click(pizza);

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: /Tequila/,
      }),
    );

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    expect(within(totals).getAllByText('200,00 €')).toHaveLength(2);
    expect(within(totals).getByText('0,00 €')).toBeInTheDocument();
  });

  it('increases the quantity using the increase button', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Aumentar cantidad de Pizza a la Leña Chica',
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getByText('2 productos')).toBeInTheDocument();
    expect(within(order).getAllByRole('article')).toHaveLength(1);
  });

  it('decreases the quantity using the decrease button', async () => {
    const user = userEvent.setup();

    await renderApp();

    const pizza = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(pizza);
    await user.click(pizza);

    await user.click(
      screen.getByRole('button', {
        name: 'Reducir cantidad de Pizza a la Leña Chica',
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getByText('1 producto')).toBeInTheDocument();
    expect(within(order).getAllByRole('article')).toHaveLength(1);
  });

  it('does not decrease the quantity below one unit', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    const decreaseButton = screen.getByRole('button', {
      name: 'Reducir cantidad de Pizza a la Leña Chica',
    });

    expect(decreaseButton).toBeDisabled();

    await user.click(decreaseButton);

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getByText('1 producto')).toBeInTheDocument();
    expect(within(order).getAllByRole('article')).toHaveLength(1);
  });

  it('disables the increase button at ten units', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    const increaseButton = screen.getByRole('button', {
      name: 'Aumentar cantidad de Pizza a la Leña Chica',
    });

    for (let i = 0; i < 9; i++) {
      await user.click(increaseButton);
    }

    expect(increaseButton).toBeDisabled();

    await user.click(increaseButton);

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getByText('10 productos')).toBeInTheDocument();
  });

  it('updates totals when the product quantity changes', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    expect(within(totals).getAllByText('30,00 €')).toHaveLength(2);

    await user.click(
      screen.getByRole('button', {
        name: 'Aumentar cantidad de Pizza a la Leña Chica',
      }),
    );

    expect(within(totals).getAllByText('60,00 €')).toHaveLength(2);

    await user.click(
      screen.getByRole('button', {
        name: 'Reducir cantidad de Pizza a la Leña Chica',
      }),
    );

    expect(within(totals).getAllByText('30,00 €')).toHaveLength(2);
  });

  it('removes a product from the order', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar Rib Eye 800g',
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).queryByText('Rib Eye 800g')).not.toBeInTheDocument();

    expect(
      within(order).getByText('Pizza a la Leña Chica'),
    ).toBeInTheDocument();

    expect(within(order).getAllByRole('article')).toHaveLength(1);
  });

  it('removes the entire line regardless of its quantity', async () => {
    const user = userEvent.setup();

    await renderApp();

    const pizza = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(pizza);
    await user.click(pizza);
    await user.click(pizza);

    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar Pizza a la Leña Chica',
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).queryAllByRole('article')).toHaveLength(0);
    expect(within(order).getByText('0 productos')).toBeInTheDocument();
  });

  it('shows the empty order message after removing the last product', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar Pizza a la Leña Chica',
      }),
    );

    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();

    expect(
      screen.getByText('Añade productos desde el menú'),
    ).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Vaciar orden' })).toBeDisabled();

    expect(screen.getByRole('button', { name: 'Pagar' })).toBeDisabled();
  });

  it('updates totals and product count after removing an item', async () => {
    const user = userEvent.setup();

    await renderApp();

    const pizza = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(pizza);
    await user.click(pizza);

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: /Tequila/,
      }),
    );

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    expect(within(totals).getAllByText('200,00 €')).toHaveLength(2);

    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar Rib Eye 800g',
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getByText('3 productos')).toBeInTheDocument();
    expect(within(order).getAllByRole('article')).toHaveLength(2);
    expect(within(totals).getAllByText('100,00 €')).toHaveLength(2);
  });

  it('shows no selected tip initially', async () => {
    await renderApp();

    const tipForm = screen.getByRole('group', {
      name: 'Porcentaje de propina',
    });

    expect(
      within(tipForm).getAllByRole('button', { pressed: false }),
    ).toHaveLength(3);
  });

  it('updates totals when selecting a tip percentage', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(screen.getByRole('button', { name: '20%' }));

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    expect(within(totals).getByText('100,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('20,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('120,00 €')).toBeInTheDocument();
  });

  it('replaces the previously selected tip percentage', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(screen.getByRole('button', { name: '10%' }));

    await user.click(screen.getByRole('button', { name: '50%' }));

    expect(
      screen.getByRole('button', {
        name: '10%',
        pressed: false,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: '50%',
        pressed: true,
      }),
    ).toBeInTheDocument();

    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
  });

  it('recalculates the tip when increasing product quantities', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    await user.click(screen.getByRole('button', { name: '20%' }));

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    expect(within(totals).getByText('6,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('36,00 €')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: 'Aumentar cantidad de Pizza a la Leña Chica',
      }),
    );

    expect(within(totals).getByText('60,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('12,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('72,00 €')).toBeInTheDocument();
  });

  it('recalculates the subtotal, tip and total after removing a product', async () => {
    const user = userEvent.setup();

    await renderApp();

    const pizza = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(pizza);
    await user.click(pizza);

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: /Tequila/,
      }),
    );

    await user.click(screen.getByRole('button', { name: '20%' }));

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getByText('4 productos')).toBeInTheDocument();

    expect(within(totals).getByText('200,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('40,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('240,00 €')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar Rib Eye 800g',
      }),
    );

    expect(within(order).getByText('3 productos')).toBeInTheDocument();

    expect(within(totals).getByText('100,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('20,00 €')).toBeInTheDocument();
    expect(within(totals).getByText('120,00 €')).toBeInTheDocument();

    expect(
      screen.getByRole('button', {
        name: '20%',
        pressed: true,
      }),
    ).toBeInTheDocument();
  });

  it('removes all products when clearing the order', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Vaciar orden',
      }),
    );

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).queryAllByRole('article')).toHaveLength(0);

    expect(within(order).getByText('0 productos')).toBeInTheDocument();

    expect(within(order).getByText('Tu orden está vacía')).toBeInTheDocument();
  });

  it('resets the selected tip when clearing the order', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(screen.getByRole('button', { name: '20%' }));

    await user.click(screen.getByRole('button', { name: 'Vaciar orden' }));

    const tipForm = screen.getByRole('group', {
      name: 'Porcentaje de propina',
    });

    expect(
      within(tipForm).getAllByRole('button', { pressed: false }),
    ).toHaveLength(3);
  });

  it('resets totals and disables action buttons when clearing the order', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(screen.getByRole('button', { name: '20%' }));

    await user.click(screen.getByRole('button', { name: 'Vaciar orden' }));

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    expect(within(totals).getAllByText('0,00 €')).toHaveLength(3);

    expect(screen.getByRole('button', { name: 'Vaciar orden' })).toBeDisabled();

    expect(screen.getByRole('button', { name: 'Pagar' })).toBeDisabled();
  });

  it('shows an accessible payment confirmation with the paid amount', async () => {
    const user = userEvent.setup();

    await renderApp();

    const pizza = screen.getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(pizza);
    await user.click(pizza);

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(
      screen.getByRole('button', {
        name: /Tequila/,
      }),
    );

    await user.click(screen.getByRole('button', { name: '20%' }));

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    const status = screen.getByRole('status');

    expect(status).toHaveAttribute('aria-live', 'polite');

    expect(status).toHaveTextContent(
      'Pago realizado correctamente. Importe abonado: 240,00 €.',
    );
  });

  it('clears all products after paying', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    const order = screen.getByRole('region', {
      name: 'Orden',
    });

    expect(within(order).queryAllByRole('article')).toHaveLength(0);

    expect(within(order).getByText('0 productos')).toBeInTheDocument();

    expect(within(order).getByText('Tu orden está vacía')).toBeInTheDocument();
  });

  it('resets the selected tip after paying', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(screen.getByRole('button', { name: '50%' }));

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    const tipForm = screen.getByRole('group', {
      name: 'Porcentaje de propina',
    });

    expect(
      within(tipForm).getAllByRole('button', { pressed: false }),
    ).toHaveLength(3);
  });

  it('resets totals and disables action buttons after paying', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.click(screen.getByRole('button', { name: '20%' }));

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    expect(within(totals).getAllByText('0,00 €')).toHaveLength(3);

    expect(screen.getByRole('button', { name: 'Vaciar orden' })).toBeDisabled();

    expect(screen.getByRole('button', { name: 'Pagar' })).toBeDisabled();
  });

  it('does not show a payment confirmation when the order is empty', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    expect(screen.getByRole('status')).toBeEmptyDOMElement();
  });

  it('clears the payment confirmation when starting a new order', async () => {
    const user = userEvent.setup();

    await renderApp();

    const menu = screen.getByRole('region', {
      name: 'Menú',
    });

    const pizza = within(menu).getByRole('button', {
      name: /Pizza a la Leña Chica/,
    });

    await user.click(pizza);

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    expect(screen.getByRole('status')).toHaveTextContent(
      'Pago realizado correctamente. Importe abonado: 30,00 €.',
    );

    await user.click(pizza);

    expect(screen.getByRole('status')).toBeEmptyDOMElement();

    expect(screen.getByText('1 producto')).toBeInTheDocument();
  });

  it('calculates the total using a custom tip', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.type(
      screen.getByRole('spinbutton', {
        name: 'Propina personalizada (%)',
      }),
      '25',
    );

    expect(screen.getByText('125,00 €')).toBeInTheDocument();
  });

  it('clears an invalid custom tip when emptying the order', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.type(screen.getByRole('spinbutton'), '150');

    expect(screen.getByRole('alert')).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: 'Vaciar orden',
      }),
    );

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();

    expect(screen.getByRole('spinbutton')).toHaveValue(null);
  });

  it('resets the custom tip after payment', async () => {
    const user = userEvent.setup();

    await renderApp();

    await user.click(
      screen.getByRole('button', {
        name: /Rib Eye 800g/,
      }),
    );

    await user.type(screen.getByRole('spinbutton'), '25');

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    expect(screen.getByRole('spinbutton')).toHaveValue(null);
  });
});
