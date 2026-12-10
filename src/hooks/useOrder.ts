import { useEffect, useState } from 'react';
import { MAX_ITEMS, MIN_ITEMS, ORDER_STORAGE_KEY } from '../constants';
import type { MenuItem, OrderItem } from '../types';
import { formatCurrency } from '../utils';

type StoredOrder = {
  order: OrderItem[];
  tip: number;
};

function loadOrder(): StoredOrder {
  try {
    const storedOrder = localStorage.getItem(ORDER_STORAGE_KEY);

    if (storedOrder) {
      return JSON.parse(storedOrder) as StoredOrder;
    }
  } catch {
    return { order: [], tip: 0 };
  }

  return { order: [], tip: 0 };
}

export function useOrder() {
  const [initialOrder] = useState(loadOrder);

  const [order, setOrder] = useState<OrderItem[]>(initialOrder.order);

  const [tip, setTip] = useState<number>(initialOrder.tip);

  const [paymentMessage, setPaymentMessage] = useState<string>('');

  useEffect(() => {
    localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify({ order, tip }));
  }, [order, tip]);

  const totalItems = order.reduce((total, item) => total + item.quantity, 0);

  const subtotal = order.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const tipAmount = subtotal * (tip / 100);
  const total = subtotal + tipAmount;
  const isEmpty = order.length === 0;

  function addItem(item: MenuItem) {
    setPaymentMessage('');

    setOrder((prevOrder) => {
      const itemExists = prevOrder.find(
        (orderItem) => orderItem.id === item.id,
      );

      if (itemExists) {
        return prevOrder.map((orderItem) =>
          orderItem.id === item.id && orderItem.quantity < MAX_ITEMS
            ? {
                ...orderItem,
                quantity: orderItem.quantity + 1,
              }
            : orderItem,
        );
      }

      return [...prevOrder, { ...item, quantity: MIN_ITEMS }];
    });
  }

  function increaseQuantity(id: number) {
    setOrder((prevOrder) =>
      prevOrder.map((item) =>
        item.id === id && item.quantity < MAX_ITEMS
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    );
  }

  function decreaseQuantity(id: number) {
    setOrder((prevOrder) =>
      prevOrder.map((item) =>
        item.id === id && item.quantity > MIN_ITEMS
          ? { ...item, quantity: item.quantity - 1 }
          : item,
      ),
    );
  }

  function removeItem(id: number) {
    setOrder((prevOrder) => prevOrder.filter((item) => item.id !== id));
  }

  function clearOrder() {
    setOrder([]);
    setTip(0);
    setPaymentMessage('');
  }

  function payOrder() {
    if (isEmpty) return;

    clearOrder();

    setPaymentMessage(
      `Pago realizado correctamente. Importe abonado: ${formatCurrency(total)}.`,
    );
  }

  return {
    order,
    tip,
    paymentMessage,
    totalItems,
    subtotal,
    tipAmount,
    total,
    isEmpty,
    addItem,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    setTip,
    clearOrder,
    payOrder,
  };
}
