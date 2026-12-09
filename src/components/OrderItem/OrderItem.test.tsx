import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { MAX_ITEMS, MIN_ITEMS } from '../../constants';
import type { OrderItem as OrderItemType } from '../../types';
import { OrderItem } from './OrderItem';

const item: OrderItemType = {
  id: 1,
  name: 'Pizza a la Leña Chica',
  price: 30,
  image: 'pizza_chica',
  quantity: 2,
};

describe('OrderItem', () => {
  it('shows the product name and unit price', () => {
    render(
      <OrderItem
        item={item}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    expect(screen.getByText(item.name)).toBeInTheDocument();
    expect(screen.getByText('30,00 € / unidad')).toBeInTheDocument();
  });

  it('shows the quantity', () => {
    render(
      <OrderItem
        item={item}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('shows the calculated line total', () => {
    render(
      <OrderItem
        item={item}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    expect(screen.getByText('60,00 €')).toBeInTheDocument();
  });

  it('disables the decrease button at the minimum quantity', () => {
    render(
      <OrderItem
        item={{ ...item, quantity: MIN_ITEMS }}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: `Reducir cantidad de ${item.name}`,
      }),
    ).toBeDisabled();
  });

  it('disables the increase button at the maximum quantity', () => {
    render(
      <OrderItem
        item={{ ...item, quantity: MAX_ITEMS }}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: `Aumentar cantidad de ${item.name}`,
      }),
    ).toBeDisabled();
  });

  it('enables both quantity buttons between the limits', () => {
    render(
      <OrderItem
        item={item}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: `Reducir cantidad de ${item.name}`,
      }),
    ).toBeEnabled();

    expect(
      screen.getByRole('button', {
        name: `Aumentar cantidad de ${item.name}`,
      }),
    ).toBeEnabled();
  });

  it('shows an accessible remove button', () => {
    render(
      <OrderItem
        item={item}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    expect(
      screen.getByRole('button', {
        name: `Eliminar ${item.name}`,
      }),
    ).toBeInTheDocument();
  });

  it('calls onIncreaseQuantity with the product id', async () => {
    const user = userEvent.setup();
    const onIncreaseQuantity = vi.fn();

    render(
      <OrderItem
        item={item}
        onIncreaseQuantity={onIncreaseQuantity}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: `Aumentar cantidad de ${item.name}`,
      }),
    );

    expect(onIncreaseQuantity).toHaveBeenCalledTimes(1);
    expect(onIncreaseQuantity).toHaveBeenCalledWith(item.id);
  });

  it('calls onDecreaseQuantity with the product id', async () => {
    const user = userEvent.setup();
    const onDecreaseQuantity = vi.fn();

    render(
      <OrderItem
        item={item}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={onDecreaseQuantity}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: `Reducir cantidad de ${item.name}`,
      }),
    );

    expect(onDecreaseQuantity).toHaveBeenCalledTimes(1);
    expect(onDecreaseQuantity).toHaveBeenCalledWith(item.id);
  });

  it('does not call onIncreaseQuantity at the maximum quantity', async () => {
    const user = userEvent.setup();
    const onIncreaseQuantity = vi.fn();

    render(
      <OrderItem
        item={{ ...item, quantity: MAX_ITEMS }}
        onIncreaseQuantity={onIncreaseQuantity}
        onDecreaseQuantity={vi.fn()}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: `Aumentar cantidad de ${item.name}`,
      }),
    );

    expect(onIncreaseQuantity).not.toHaveBeenCalled();
  });

  it('does not call onDecreaseQuantity at the minimum quantity', async () => {
    const user = userEvent.setup();
    const onDecreaseQuantity = vi.fn();

    render(
      <OrderItem
        item={{ ...item, quantity: MIN_ITEMS }}
        onIncreaseQuantity={vi.fn()}
        onDecreaseQuantity={onDecreaseQuantity}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: `Reducir cantidad de ${item.name}`,
      }),
    );

    expect(onDecreaseQuantity).not.toHaveBeenCalled();
  });
});
