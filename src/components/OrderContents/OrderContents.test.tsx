import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { OrderItem } from '../../types';
import { OrderContents } from './OrderContents';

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
];

const callbacks = {
  onIncreaseQuantity: vi.fn(),
  onDecreaseQuantity: vi.fn(),
  onRemoveItem: vi.fn(),
};

describe('OrderContents', () => {
  it('shows the order title', () => {
    render(<OrderContents order={[]} totalItems={0} {...callbacks} />);

    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
  });

  it('shows the empty order message', () => {
    render(<OrderContents order={[]} totalItems={0} {...callbacks} />);

    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();

    expect(
      screen.getByText('Añade productos desde el menú'),
    ).toBeInTheDocument();
  });

  it('shows zero products when the order is empty', () => {
    render(<OrderContents order={[]} totalItems={0} {...callbacks} />);

    expect(screen.getByText('0 productos')).toBeInTheDocument();
  });

  it('shows all order items', () => {
    render(<OrderContents order={order} totalItems={3} {...callbacks} />);

    expect(screen.getAllByRole('article')).toHaveLength(2);

    expect(
      screen.getByRole('heading', {
        name: 'Pizza a la Leña Chica',
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Rib Eye 800g',
      }),
    ).toBeInTheDocument();
  });

  it('shows the total number of product units', () => {
    render(<OrderContents order={order} totalItems={3} {...callbacks} />);

    expect(screen.getByText('3 productos')).toBeInTheDocument();
  });

  it('does not show the empty message when the order contains items', () => {
    render(<OrderContents order={order} totalItems={3} {...callbacks} />);

    expect(screen.queryByText('Tu orden está vacía')).not.toBeInTheDocument();
  });

  it('uses the singular form when there is one product', () => {
    render(
      <OrderContents
        order={[{ ...order[0], quantity: 1 }]}
        totalItems={1}
        {...callbacks}
      />,
    );

    expect(screen.getByText('1 producto')).toBeInTheDocument();
  });

  it('forwards the increase quantity callback', async () => {
    const user = userEvent.setup();
    const onIncreaseQuantity = vi.fn();

    render(
      <OrderContents
        order={order}
        totalItems={3}
        {...callbacks}
        onIncreaseQuantity={onIncreaseQuantity}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Aumentar cantidad de Pizza a la Leña Chica',
      }),
    );

    expect(onIncreaseQuantity).toHaveBeenCalledTimes(1);
    expect(onIncreaseQuantity).toHaveBeenCalledWith(1);
  });

  it('forwards the decrease quantity callback', async () => {
    const user = userEvent.setup();
    const onDecreaseQuantity = vi.fn();

    render(
      <OrderContents
        order={order}
        totalItems={3}
        {...callbacks}
        onDecreaseQuantity={onDecreaseQuantity}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Reducir cantidad de Pizza a la Leña Chica',
      }),
    );

    expect(onDecreaseQuantity).toHaveBeenCalledTimes(1);
    expect(onDecreaseQuantity).toHaveBeenCalledWith(1);
  });

  it('forwards the remove item callback', async () => {
    const user = userEvent.setup();
    const onRemoveItem = vi.fn();

    render(
      <OrderContents
        order={order}
        totalItems={3}
        {...callbacks}
        onRemoveItem={onRemoveItem}
      />,
    );

    await user.click(
      screen.getByRole('button', {
        name: 'Eliminar Rib Eye 800g',
      }),
    );

    expect(onRemoveItem).toHaveBeenCalledTimes(1);
    expect(onRemoveItem).toHaveBeenCalledWith(7);
  });
});
