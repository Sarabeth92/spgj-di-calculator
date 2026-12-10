import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ORDER_STORAGE_KEY } from '../../constants';
import { menuItems } from '../../data/db';
import { renderWithProviders } from '../../test';
import { Menu } from './Menu';

describe('Menu', () => {
  it('shows the menu title', () => {
    renderWithProviders(<Menu products={menuItems} />);

    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
  });

  it('shows all twelve menu products', () => {
    renderWithProviders(<Menu products={menuItems} />);

    const menu = screen.getByRole('region', {
      name: 'Menú',
    });

    expect(within(menu).getAllByRole('button')).toHaveLength(12);
  });

  it('shows twelve product detail links', () => {
    renderWithProviders(<Menu products={menuItems} />);

    expect(
      screen.getAllByRole('link', {
        name: /Ver detalle de/,
      }),
    ).toHaveLength(12);
  });

  it('shows a link to create a new product', () => {
    renderWithProviders(<Menu products={menuItems} />);

    expect(
      screen.getByRole('link', {
        name: /Nuevo producto/,
      }),
    ).toHaveAttribute('href', '/products/new');
  });

  it('adds a product to the shared order', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Menu products={menuItems} />);

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    const storedOrder = JSON.parse(
      localStorage.getItem(ORDER_STORAGE_KEY) ?? '{}',
    );

    expect(storedOrder.order).toHaveLength(1);
    expect(storedOrder.order[0].id).toBe(1);
    expect(storedOrder.order[0].quantity).toBe(1);
  });

  it('shows a message when there are no products', () => {
    renderWithProviders(<Menu products={[]} />);

    expect(
      screen.getByText('No hay productos disponibles.'),
    ).toBeInTheDocument();
  });
});
