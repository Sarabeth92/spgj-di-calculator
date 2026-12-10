import { supabase } from '../lib';
import type { MenuItem, NewProduct } from '../types';

function mapProduct(product: MenuItem): MenuItem {
  const imagePath = product.image.includes('.')
    ? product.image
    : `${product.image}.jpg`;

  const { data } = supabase.storage.from('products').getPublicUrl(imagePath);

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

export async function createProduct(product: NewProduct): Promise<void> {
  const extension =
    product.image.type === 'image/png'
      ? 'png'
      : product.image.type === 'image/webp'
        ? 'webp'
        : 'jpg';

  const fileName = `${crypto.randomUUID()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from('products')
    .upload(fileName, product.image, {
      contentType: product.image.type,
      upsert: false,
    });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { error: insertError } = await supabase.from('products').insert({
    name: product.name.trim(),
    price: product.price,
    image: fileName,
  });

  if (insertError) {
    throw new Error(insertError.message);
  }
}
