import type { LoaderFunctionArgs } from 'react-router-dom';
import { getProduct } from '../services';

export async function productLoader({
  params,
}: Pick<LoaderFunctionArgs, 'params'>) {
  const id = Number(params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return getProduct(id);
}
