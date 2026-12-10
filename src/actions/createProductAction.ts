import { redirect, type ActionFunctionArgs } from 'react-router-dom';
import { createProduct } from '../services';
import type { ProductFormErrors } from '../types';
import { validateProduct } from '../utils';

export async function createProductAction({
  request,
}: Pick<ActionFunctionArgs, 'request'>) {
  const formData = await request.formData();

  const name = String(formData.get('name') ?? '');
  const price = Number(formData.get('price'));
  const imageValue = formData.get('image');

  const image = imageValue instanceof File ? imageValue : null;

  const errors = validateProduct(name, price, image);

  if (Object.keys(errors).length > 0 || !image) {
    return { errors };
  }

  try {
    await createProduct({
      name,
      price,
      image,
    });

    return redirect('/');
  } catch {
    const errors: ProductFormErrors = {
      general: 'No se ha podido guardar el producto. Inténtalo de nuevo.',
    };

    return { errors };
  }
}
