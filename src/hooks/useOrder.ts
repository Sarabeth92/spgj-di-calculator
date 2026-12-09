import { useState } from 'react';
import { MAX_ITEMS, MIN_ITEMS } from '../constants';
import type { MenuItem, OrderItem } from '../types';
import { formatCurrency } from '../utils';

export function useOrder() {
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [tip, setTip] = useState<number>(0);
  const [paymentMessage, setPaymentMessage] = useState<string>('');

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
