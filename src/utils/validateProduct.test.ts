import { describe, expect, it } from 'vitest';
import { MAX_IMAGE_SIZE } from '../constants';
import { validateProduct } from './validateProduct';

const validImage = new File(['image'], 'product.jpg', {
  type: 'image/jpeg',
});

describe('validateProduct', () => {
  it('accepts a valid product', () => {
    expect(validateProduct('Pan de la Comarca', 15, validImage)).toEqual({});
  });

  it('rejects an empty name', () => {
    expect(validateProduct('', 15, validImage).name).toBeDefined();
  });

  it('rejects a name containing only spaces', () => {
    expect(validateProduct('   ', 15, validImage).name).toBeDefined();
  });

  it('rejects a zero price', () => {
    expect(validateProduct('Pan', 0, validImage).price).toBeDefined();
  });

  it('rejects a negative price', () => {
    expect(validateProduct('Pan', -10, validImage).price).toBeDefined();
  });

  it('rejects an invalid numeric price', () => {
    expect(validateProduct('Pan', NaN, validImage).price).toBeDefined();
  });

  it('rejects an infinite price', () => {
    expect(validateProduct('Pan', Infinity, validImage).price).toBeDefined();
  });

  it('rejects a missing image', () => {
    expect(validateProduct('Pan', 15, null).image).toBeDefined();
  });

  it('rejects an empty image', () => {
    const image = new File([], 'empty.jpg', {
      type: 'image/jpeg',
    });

    expect(validateProduct('Pan', 15, image).image).toBeDefined();
  });

  it('rejects an unsupported file type', () => {
    const image = new File(['document'], 'file.pdf', {
      type: 'application/pdf',
    });

    expect(validateProduct('Pan', 15, image).image).toBeDefined();
  });

  it('rejects an image larger than 5 MB', () => {
    const image = new File([new Uint8Array(MAX_IMAGE_SIZE + 1)], 'large.jpg', {
      type: 'image/jpeg',
    });

    expect(validateProduct('Pan', 15, image).image).toBeDefined();
  });

  it('accepts a PNG image', () => {
    const image = new File(['image'], 'product.png', {
      type: 'image/png',
    });

    expect(validateProduct('Pan', 15, image)).toEqual({});
  });

  it('accepts a WebP image', () => {
    const image = new File(['image'], 'product.webp', {
      type: 'image/webp',
    });

    expect(validateProduct('Pan', 15, image)).toEqual({});
  });
});
