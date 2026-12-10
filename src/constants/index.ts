export const MIN_ITEMS = 1;
export const MAX_ITEMS = 10;

export const TIP_OPTIONS = [10, 20, 50] as const;

export const MIN_TIP = 0;
export const MAX_TIP = 100;

export const TAX_RATE = 0.1;

export const ORDER_STORAGE_KEY = 'calculator-order';

export const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

export const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const;
