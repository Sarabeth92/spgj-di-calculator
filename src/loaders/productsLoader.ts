import { getProducts } from '../services';

export async function productsLoader() {
  return getProducts();
}
