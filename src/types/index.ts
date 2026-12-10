export type MenuItem = {
  id: number;
  name: string;
  price: number;
  image: string;
};

export type OrderItem = MenuItem & {
  quantity: number;
};

export type NewProduct = {
  name: string;
  price: number;
  image: File;
};

export type ProductFormErrors = {
  name?: string;
  price?: string;
  image?: string;
  general?: string;
};
