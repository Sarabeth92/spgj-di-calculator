import { describe, expect, it } from 'vitest';
import { getProductImage } from './getProductImage';

describe('getProductImage', () => {
  it('returns the path of a local image', () => {
    expect(getProductImage('pizza_chica')).toBe(
      `${import.meta.env.BASE_URL}img/pizza_chica.jpg`,
    );
  });

  it('preserves an HTTPS image URL', () => {
    const url = 'https://example.com/pizza.jpg';

    expect(getProductImage(url)).toBe(url);
  });

  it('preserves an HTTP image URL', () => {
    const url = 'http://example.com/pizza.jpg';

    expect(getProductImage(url)).toBe(url);
  });
});
