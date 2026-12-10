import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createProduct } from '../services';
import { createProductAction } from './createProductAction';

vi.mock('../services', () => import('../test/mocks/products'));

function createRequest(
  name = 'Pan de la Comarca',
  price = '15',
  image: File | null = new File(['image'], 'product.jpg', {
    type: 'image/jpeg',
  }),
) {
  const formData = new FormData();

  formData.append('name', name);
  formData.append('price', price);

  if (image) {
    formData.append('image', image);
  }

  const request = new Request('http://localhost/products/new', {
    method: 'POST',
  });

  vi.spyOn(request, 'formData').mockResolvedValue(formData);

  return { request };
}

describe('createProductAction', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a valid product and redirects home', async () => {
    const result = await createProductAction(createRequest());

    expect(createProduct).toHaveBeenCalledOnce();

    expect(createProduct).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Pan de la Comarca',
        price: 15,
      }),
    );

    expect(result).toBeInstanceOf(Response);

    if (result instanceof Response) {
      expect(result.status).toBe(302);
      expect(result.headers.get('Location')).toBe('/');
    }
  });

  it('rejects an empty name', async () => {
    const result = await createProductAction(createRequest(''));

    expect(result).toEqual({
      errors: {
        name: 'Introduce el nombre del producto.',
      },
    });

    expect(createProduct).not.toHaveBeenCalled();
  });

  it('rejects an invalid price', async () => {
    const result = await createProductAction(createRequest('Pan', '-10'));

    expect(result).toEqual({
      errors: {
        price: 'Introduce un precio superior a cero.',
      },
    });

    expect(createProduct).not.toHaveBeenCalled();
  });

  it('rejects a missing image', async () => {
    const result = await createProductAction(createRequest('Pan', '15', null));

    expect(result).toEqual({
      errors: {
        image: 'Selecciona una imagen.',
      },
    });

    expect(createProduct).not.toHaveBeenCalled();
  });

  it('returns a general error when creation fails', async () => {
    vi.mocked(createProduct).mockRejectedValueOnce(new Error('Database error'));

    const result = await createProductAction(createRequest());

    expect(result).toEqual({
      errors: {
        general: 'No se ha podido guardar el producto. Inténtalo de nuevo.',
      },
    });
  });
});
