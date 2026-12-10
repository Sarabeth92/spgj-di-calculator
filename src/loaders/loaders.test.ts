import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { LoaderFunctionArgs } from 'react-router-dom';
import { menuItems } from '../data/db';
import { getProduct, getProducts } from '../services';
import { productLoader } from './productLoader';
import { productsLoader } from './productsLoader';

vi.mock('../services', () => import('../test/mocks/products'));

function createArgs(id: string): Pick<LoaderFunctionArgs, 'params'> {
  return {
    params: { id },
  };
}

describe('Product loaders', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('loads all products', async () => {
    const products = await productsLoader();

    expect(products).toEqual(menuItems);
    expect(getProducts).toHaveBeenCalledOnce();
  });

  it('loads a product by its identifier', async () => {
    const product = await productLoader(createArgs('1'));

    expect(product).toEqual(menuItems[0]);
    expect(getProduct).toHaveBeenCalledWith(1);
  });

  it('returns null for an unknown product', async () => {
    const product = await productLoader(createArgs('999'));

    expect(product).toBeNull();
  });

  it('rejects a non-numeric identifier', async () => {
    const product = await productLoader(createArgs('abc'));

    expect(product).toBeNull();
    expect(getProduct).not.toHaveBeenCalled();
  });

  it('rejects a negative identifier', async () => {
    const product = await productLoader(createArgs('-1'));

    expect(product).toBeNull();
    expect(getProduct).not.toHaveBeenCalled();
  });

  it('rejects a decimal identifier', async () => {
    const product = await productLoader(createArgs('1.5'));

    expect(product).toBeNull();
    expect(getProduct).not.toHaveBeenCalled();
  });

  it('propagates a product loading error', async () => {
    vi.mocked(getProducts).mockRejectedValueOnce(new Error('Database error'));

    await expect(productsLoader()).rejects.toThrow('Database error');
  });
});
