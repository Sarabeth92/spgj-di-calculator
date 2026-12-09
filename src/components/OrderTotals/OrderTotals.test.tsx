import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { OrderItem } from '../../types';
import { OrderTotals } from './OrderTotals';

const order: OrderItem[] = [
  {
    id: 1,
    name: 'Pizza a la Leña Chica',
    price: 30,
    image: 'pizza_chica',
    quantity: 2,
  },
  {
    id: 7,
    name: 'Rib Eye 800g',
    price: 100,
    image: 'rib_eye',
    quantity: 1,
  },
  {
    id: 9,
    name: 'Tequila',
    price: 40,
    image: 'tequila',
    quantity: 1,
  },
];

describe('OrderTotals', () => {
  it('shows the totals title', () => {
    render(<OrderTotals order={[]} tip={0} onClearOrder={vi.fn()} />);

    expect(
      screen.getByRole('heading', { name: 'Totales' }),
    ).toBeInTheDocument();
  });

  it('shows zero amounts when the order is empty', () => {
    render(<OrderTotals order={[]} tip={0} onClearOrder={vi.fn()} />);

    expect(screen.getAllByText('0,00 €')).toHaveLength(3);
  });

  it('calculates the subtotal', () => {
    render(<OrderTotals order={order} tip={20} onClearOrder={vi.fn()} />);

    expect(screen.getByText('200,00 €')).toBeInTheDocument();
  });

  it('calculates the tip amount', () => {
    render(<OrderTotals order={order} tip={20} onClearOrder={vi.fn()} />);

    expect(screen.getByText('40,00 €')).toBeInTheDocument();
  });

  it('calculates the total including the tip', () => {
    render(<OrderTotals order={order} tip={20} onClearOrder={vi.fn()} />);

    expect(screen.getByText('240,00 €')).toBeInTheDocument();
  });

  it('calculates the total without a tip', () => {
    render(<OrderTotals order={order} tip={0} onClearOrder={vi.fn()} />);

    expect(screen.getAllByText('200,00 €')).toHaveLength(2);
    expect(screen.getByText('0,00 €')).toBeInTheDocument();
  });

  it('disables the action buttons when the order is empty', () => {
    render(<OrderTotals order={[]} tip={0} onClearOrder={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Vaciar orden' })).toBeDisabled();

    expect(screen.getByRole('button', { name: 'Pagar' })).toBeDisabled();
  });

  it('enables the action buttons when the order contains items', () => {
    render(<OrderTotals order={order} tip={20} onClearOrder={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Vaciar orden' })).toBeEnabled();

    expect(screen.getByRole('button', { name: 'Pagar' })).toBeEnabled();
  });

  it('calls onClearOrder when clicking the clear button', async () => {
    const user = userEvent.setup();
    const onClearOrder = vi.fn();

    render(<OrderTotals order={order} tip={20} onClearOrder={onClearOrder} />);

    await user.click(screen.getByRole('button', { name: 'Vaciar orden' }));

    expect(onClearOrder).toHaveBeenCalledTimes(1);
  });

  it('does not call onClearOrder when the order is empty', async () => {
    const user = userEvent.setup();
    const onClearOrder = vi.fn();

    render(<OrderTotals order={[]} tip={0} onClearOrder={onClearOrder} />);

    await user.click(screen.getByRole('button', { name: 'Vaciar orden' }));

    expect(onClearOrder).not.toHaveBeenCalled();
  });
});
