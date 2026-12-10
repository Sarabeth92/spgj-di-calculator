import type { ReactNode } from 'react';
import { useOrder } from '../hooks';
import { OrderContext } from './OrderContext';

type OrderProviderProps = {
  children: ReactNode;
};

export function OrderProvider({ children }: OrderProviderProps) {
  const order = useOrder();

  return (
    <OrderContext.Provider value={order}>{children}</OrderContext.Provider>
  );
}
