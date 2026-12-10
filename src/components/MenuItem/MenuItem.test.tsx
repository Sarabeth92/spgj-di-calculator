import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../test';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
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
    renderWithProviders(<MenuItem item={item} onAddItem={vi.fn()} />);

    expect(screen.getByText(item.name)).toBeInTheDocument();
  });

  it('shows the formatted product price', () => {
    renderWithProviders(<MenuItem item={item} onAddItem={vi.fn()} />);

    expect(screen.getByText('30,00 €')).toBeInTheDocument();
  });

  it('renders an accessible product button', () => {
    renderWithProviders(<MenuItem item={item} onAddItem={vi.fn()} />);

    expect(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    ).toBeInTheDocument();
  });

  it('calls onAddItem with the selected product when clicked', async () => {
    const user = userEvent.setup();
    const onAddItem = vi.fn();

    renderWithProviders(<MenuItem item={item} onAddItem={onAddItem} />);

    await user.click(
      screen.getByRole('button', {
        name: /Pizza a la Leña Chica/,
      }),
    );

    expect(onAddItem).toHaveBeenCalledTimes(1);
    expect(onAddItem).toHaveBeenCalledWith(item);
  });
});
