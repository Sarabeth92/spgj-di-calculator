import { vi } from 'vitest';
import { menuItems } from '../../data/db';

export const getProducts = vi.fn(async () => menuItems);

export const getProduct = vi.fn(async (id: number) => {
  return menuItems.find((item) => item.id === id) ?? null;
});
