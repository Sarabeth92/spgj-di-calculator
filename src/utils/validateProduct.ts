import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_SIZE } from '../constants';
import type { ProductFormErrors } from '../types';

export function validateProduct(
  name: string,
  price: number,
  image: File | null,
): ProductFormErrors {
  const errors: ProductFormErrors = {};

  if (!name.trim()) {
    errors.name = 'Introduce el nombre del producto.';
  }

  if (!Number.isFinite(price) || price <= 0) {
    errors.price = 'Introduce un precio superior a cero.';
  }

  if (!image || image.size === 0) {
    errors.image = 'Selecciona una imagen.';
  } else if (!ALLOWED_IMAGE_TYPES.some((type) => type === image.type)) {
    errors.image = 'La imagen debe ser JPG, PNG o WebP.';
  } else if (image.size > MAX_IMAGE_SIZE) {
    errors.image = 'La imagen no puede superar los 5 MB.';
  }

  return errors;
}
