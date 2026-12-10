import { supabase } from '../lib';
import type { MenuItem } from '../types';

export async function getProducts(): Promise<MenuItem[]> {
  const { data, error } = await supabase
    .from('products')
    .select('id, name, price, image')
    .order('id');

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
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

  return data;
}
