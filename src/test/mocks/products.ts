import { vi } from 'vitest';
import { menuItems } from '../../data/db';
import type { NewProduct } from '../../types';

export const getProducts = vi.fn(async () => menuItems);

export const getProduct = vi.fn(async (id: number) => {
  return menuItems.find((item) => item.id === id) ?? null;
});

export const createProduct = vi
  .fn<(product: NewProduct) => Promise<void>>()
  .mockResolvedValue(undefined);
