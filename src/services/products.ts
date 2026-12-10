import { supabase } from '../lib';
import type { MenuItem } from '../types';

function mapProduct(product: MenuItem): MenuItem {
  const { data } = supabase.storage
    .from('products')
    .getPublicUrl(`${product.image}.jpg`);

  return {
    ...product,
    price: Number(product.price),
    image: data.publicUrl,
  };
}

export async function getProducts(): Promise<MenuItem[]> {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, price, image')
    .order('id');

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map(mapProduct);
}

export async function getProduct(id: number): Promise<MenuItem | null> {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, price, image')
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return data ? mapProduct(data) : null;
}
