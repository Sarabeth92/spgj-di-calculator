import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { OrderProvider } from './context';
import { routes } from './router';

vi.mock('./services', () => import('./test/mocks/products'));

function renderRoute(path = '/') {
  const router = createMemoryRouter(routes, {
    initialEntries: [path],
  });

  return render(
    <OrderProvider>
      <RouterProvider router={router} />
    </OrderProvider>,
  );
}

describe('Router', () => {
  it('shows the calculator on the home route', async () => {
    renderRoute();

    expect(
      await screen.findByRole('heading', { name: 'Menú' }),
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
  });

  it('shows a product detail from its URL', async () => {
    renderRoute('/products/1');

    expect(
      await screen.findByRole('heading', {
        name: 'Pizza a la Leña Chica',
      }),
    ).toBeInTheDocument();

    expect(screen.getByText('30,00 €')).toBeInTheDocument();
  });

  it('navigates from the menu to a product detail', async () => {
    const user = userEvent.setup();

    renderRoute();

    await user.click(
      await screen.findByRole('link', {
        name: 'Ver detalle de Rib Eye 800g',
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Rib Eye 800g',
      }),
    ).toBeInTheDocument();
  });

  it('navigates back to the menu', async () => {
    const user = userEvent.setup();

    renderRoute('/products/1');

    await user.click(
      await screen.findByRole('link', {
        name: /Volver al menú/,
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Menú',
      }),
    ).toBeInTheDocument();
  });

  it('adds a product from the detail page', async () => {
    const user = userEvent.setup();

    renderRoute('/products/1');

    await user.click(
      await screen.findByRole('button', {
        name: 'Añadir al pedido',
      }),
    );

    expect(screen.getByText('Productos en el pedido: 1')).toBeInTheDocument();
  });

  it('preserves the shared order when navigating', async () => {
    const user = userEvent.setup();

    renderRoute();

    const menu = await screen.findByRole('region', {
      name: 'Menú',
    });

    await user.click(
      within(menu).getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    await user.click(
      screen.getByRole('link', {
        name: 'Ver detalle de Rib Eye 800g',
      }),
    );

    await user.click(
      await screen.findByRole('button', {
        name: 'Añadir al pedido',
      }),
    );

    await user.click(
      screen.getByRole('link', {
        name: 'Ver pedido',
      }),
    );

    const order = await screen.findByRole('region', {
      name: 'Orden',
    });

    expect(within(order).getByText('2 productos')).toBeInTheDocument();

    expect(within(order).getAllByRole('article')).toHaveLength(2);
  });

  it('shows a 404 for an unknown product', async () => {
    renderRoute('/products/999');

    expect(
      await screen.findByRole('heading', {
        name: 'Página no encontrada',
      }),
    ).toBeInTheDocument();
  });

  it('shows a 404 for an unknown route', async () => {
    renderRoute('/unknown');

    expect(
      await screen.findByRole('heading', {
        name: 'Página no encontrada',
      }),
    ).toBeInTheDocument();
  });

  it('allows returning home from the 404 page', async () => {
    const user = userEvent.setup();

    renderRoute('/unknown');

    await user.click(
      await screen.findByRole('link', {
        name: 'Volver al menú',
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Menú',
      }),
    ).toBeInTheDocument();
  });

  it('keeps the shared header on the product page', async () => {
    renderRoute('/products/1');

    expect(
      await screen.findByRole('heading', {
        name: 'Calculadora de propinas',
      }),
    ).toBeInTheDocument();
  });

  it('shows the new product page', async () => {
    renderRoute('/products/new');

    expect(
      await screen.findByRole('heading', {
        name: 'Nuevo producto',
      }),
    ).toBeInTheDocument();
  });

  it('navigates from the menu to the new product form', async () => {
    const user = userEvent.setup();

    renderRoute();

    await user.click(
      await screen.findByRole('link', {
        name: /Nuevo producto/,
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Nuevo producto',
      }),
    ).toBeInTheDocument();
  });

  it('returns to the menu when cancelling product creation', async () => {
    const user = userEvent.setup();

    renderRoute('/products/new');

    await user.click(
      await screen.findByRole('link', {
        name: 'Cancelar',
      }),
    );

    expect(
      await screen.findByRole('heading', {
        name: 'Menú',
      }),
    ).toBeInTheDocument();
  });
});
