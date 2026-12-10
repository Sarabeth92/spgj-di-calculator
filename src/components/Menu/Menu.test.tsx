import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ORDER_STORAGE_KEY } from '../../constants';
import { renderWithProviders } from '../../test';
import { Menu } from './Menu';

describe('Menu', () => {
  it('shows the menu title', () => {
    renderWithProviders(<Menu />);

    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
  });

  it('shows all twelve menu products', () => {
    renderWithProviders(<Menu />);

    const menu = screen.getByRole('region', {
      name: 'Menú',
    });

    expect(within(menu).getAllByRole('button')).toHaveLength(12);
  });

  it('shows twelve product detail links', () => {
    renderWithProviders(<Menu />);

    const menu = screen.getByRole('region', {
      name: 'Menú',
    });

    expect(within(menu).getAllByRole('link')).toHaveLength(12);
  });

  it('adds a product to the shared order', async () => {
    const user = userEvent.setup();

    renderWithProviders(<Menu />);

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
});
