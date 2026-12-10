export function getProductImage(image: string): string {
  if (image.startsWith('https://') || image.startsWith('http://')) {
    return image;
  }

  return `${import.meta.env.BASE_URL}img/${image}.jpg`;
}
