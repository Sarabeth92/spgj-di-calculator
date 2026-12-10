import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { OrderProvider } from '../../context';
import { ORDER_STORAGE_KEY } from '../../constants';
import { Menu } from './Menu';

describe('Menu', () => {
  it('shows the menu title', () => {
    render(<Menu />, {
      wrapper: OrderProvider,
    });

    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
  });

  it('shows all twelve menu products', () => {
    render(<Menu />, {
      wrapper: OrderProvider,
    });

    const menu = screen.getByRole('region', {
      name: 'Menú',
    });

    expect(within(menu).getAllByRole('button')).toHaveLength(12);
  });

  it('adds a product to the shared order', async () => {
    const user = userEvent.setup();

    render(<Menu />, {
      wrapper: OrderProvider,
    });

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
