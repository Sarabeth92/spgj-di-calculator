import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('shows the application title', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: 'Calculadora de propinas',
      }),
    ).toBeInTheDocument();
  });

  it('shows the menu title', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
  });

  it('shows all twelve menu products', () => {
    render(<App />);

    const menu = screen.getByRole('region', {
      name: 'Menú',
    });

    expect(within(menu).getAllByRole('button')).toHaveLength(12);
  });

  it('shows the tip percentage selector', () => {
    render(<App />);

    expect(
      screen.getByRole('group', {
        name: 'Porcentaje de propina',
      }),
    ).toBeInTheDocument();
  });

  it('adds a product to the order', async () => {
    const user = userEvent.setup();

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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

    render(<App />);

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
});
