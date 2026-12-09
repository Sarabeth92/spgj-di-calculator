import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { MenuItem as MenuItemType } from '../../types';
import { MenuItem } from './MenuItem';

const item: MenuItemType = {
  id: 1,
  name: 'Pizza a la Leña Chica',
  price: 30,
  image: 'pizza_chica',
};

describe('MenuItem', () => {
  it('shows the product name', () => {
    render(<MenuItem item={item} />);

    expect(screen.getByText(item.name)).toBeInTheDocument();
  });

  it('shows the formatted product price', () => {
    render(<MenuItem item={item} />);

    expect(screen.getByText('30,00 €')).toBeInTheDocument();
  });

  it('renders an accessible product button', () => {
    render(<MenuItem item={item} />);

    expect(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    ).toBeInTheDocument();
  });
});
