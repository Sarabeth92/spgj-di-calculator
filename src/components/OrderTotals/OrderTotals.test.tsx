import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { OrderTotals } from './OrderTotals';

const emptyTotals = {
  subtotal: 0,
  taxableBase: 0,
  taxAmount: 0,
  tipAmount: 0,
  total: 0,
  isEmpty: true,
};

const totalsWithTip = {
  subtotal: 200,
  taxableBase: 180,
  taxAmount: 20,
  tipAmount: 40,
  total: 240,
  isEmpty: false,
};

const totalsWithoutTip = {
  subtotal: 200,
  taxableBase: 180,
  taxAmount: 20,
  tipAmount: 0,
  total: 200,
  isEmpty: false,
};

const callbacks = {
  onClearOrder: vi.fn(),
  onPayOrder: vi.fn(),
};

describe('OrderTotals', () => {
  it('shows the totals title', () => {
    render(<OrderTotals {...emptyTotals} {...callbacks} />);

    expect(
      screen.getByRole('heading', { name: 'Totales' }),
    ).toBeInTheDocument();
  });

  it('shows zero amounts when the order is empty', () => {
    render(<OrderTotals {...emptyTotals} {...callbacks} />);

    expect(screen.getAllByText('0,00 €')).toHaveLength(5);
  });

  it('shows the subtotal', () => {
    render(<OrderTotals {...totalsWithTip} {...callbacks} />);

    expect(screen.getByText('200,00 €')).toBeInTheDocument();
  });

  it('shows the tip amount', () => {
    render(<OrderTotals {...totalsWithTip} {...callbacks} />);

    expect(screen.getByText('40,00 €')).toBeInTheDocument();
  });

  it('shows the total including the tip', () => {
    render(<OrderTotals {...totalsWithTip} {...callbacks} />);

    expect(screen.getByText('240,00 €')).toBeInTheDocument();
  });

  it('shows the total without a tip', () => {
    render(<OrderTotals {...totalsWithoutTip} {...callbacks} />);

    expect(screen.getAllByText('200,00 €')).toHaveLength(2);

    expect(screen.getByText('0,00 €')).toBeInTheDocument();
  });

  it('disables the action buttons when the order is empty', () => {
    render(<OrderTotals {...emptyTotals} {...callbacks} />);

    expect(screen.getByRole('button', { name: 'Vaciar orden' })).toBeDisabled();

    expect(screen.getByRole('button', { name: 'Pagar' })).toBeDisabled();
  });

  it('enables the action buttons when the order contains items', () => {
    render(<OrderTotals {...totalsWithTip} {...callbacks} />);

    expect(screen.getByRole('button', { name: 'Vaciar orden' })).toBeEnabled();

    expect(screen.getByRole('button', { name: 'Pagar' })).toBeEnabled();
  });

  it('calls onClearOrder when clicking the clear button', async () => {
    const user = userEvent.setup();
    const onClearOrder = vi.fn();

    render(
      <OrderTotals
        {...totalsWithTip}
        {...callbacks}
        onClearOrder={onClearOrder}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Vaciar orden' }));

    expect(onClearOrder).toHaveBeenCalledTimes(1);
  });

  it('does not call onClearOrder when the order is empty', async () => {
    const user = userEvent.setup();
    const onClearOrder = vi.fn();

    render(
      <OrderTotals
        {...emptyTotals}
        {...callbacks}
        onClearOrder={onClearOrder}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Vaciar orden' }));

    expect(onClearOrder).not.toHaveBeenCalled();
  });

  it('calls onPayOrder when clicking the pay button', async () => {
    const user = userEvent.setup();
    const onPayOrder = vi.fn();

    render(
      <OrderTotals {...totalsWithTip} {...callbacks} onPayOrder={onPayOrder} />,
    );

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    expect(onPayOrder).toHaveBeenCalledTimes(1);
  });

  it('does not call onPayOrder when the order is empty', async () => {
    const user = userEvent.setup();
    const onPayOrder = vi.fn();

    render(
      <OrderTotals {...emptyTotals} {...callbacks} onPayOrder={onPayOrder} />,
    );

    await user.click(screen.getByRole('button', { name: 'Pagar' }));

    expect(onPayOrder).not.toHaveBeenCalled();
  });
});
