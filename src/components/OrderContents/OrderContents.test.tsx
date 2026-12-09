import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { OrderItem as OrderItemType } from '../../types';
import { OrderContents } from './OrderContents';

const order: OrderItemType[] = [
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

describe('OrderContents', () => {
  it('shows the order title', () => {
    render(<OrderContents order={[]} />);

    expect(screen.getByRole('heading', { name: 'Orden' })).toBeInTheDocument();
  });

  it('shows the empty order message', () => {
    render(<OrderContents order={[]} />);

    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();

    expect(
      screen.getByText('Añade productos desde el menú'),
    ).toBeInTheDocument();
  });

  it('shows zero products when the order is empty', () => {
    render(<OrderContents order={[]} />);

    expect(screen.getByText('0 productos')).toBeInTheDocument();
  });

  it('renders all order lines', () => {
    render(<OrderContents order={order} />);

    expect(screen.getAllByRole('article')).toHaveLength(2);
  });

  it('counts total units instead of different products', () => {
    render(<OrderContents order={order} />);

    expect(screen.getByText('3 productos')).toBeInTheDocument();
  });

  it('hides the empty message when the order contains products', () => {
    render(<OrderContents order={order} />);

    expect(screen.queryByText('Tu orden está vacía')).not.toBeInTheDocument();
  });

  it('uses the singular label for one product', () => {
    render(<OrderContents order={[{ ...order[0], quantity: 1 }]} />);

    expect(screen.getByText('1 producto')).toBeInTheDocument();
  });
});
