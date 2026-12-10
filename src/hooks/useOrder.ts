import { useEffect, useState } from 'react';
import {
  MAX_ITEMS,
  MIN_ITEMS,
  ORDER_STORAGE_KEY,
  TAX_RATE,
} from '../constants';
import type { MenuItem, OrderItem } from '../types';
import { formatCurrency, isValidTip } from '../utils';

type StoredOrder = {
  order: OrderItem[];
  tip: number;
};

function isOrderItem(value: unknown): value is OrderItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const item = value as Partial<OrderItem>;

  return (
    typeof item.id === 'number' &&
    Number.isInteger(item.id) &&
    typeof item.name === 'string' &&
    typeof item.image === 'string' &&
    typeof item.price === 'number' &&
    Number.isFinite(item.price) &&
    item.price >= 0 &&
    typeof item.quantity === 'number' &&
    Number.isInteger(item.quantity) &&
    item.quantity >= MIN_ITEMS &&
    item.quantity <= MAX_ITEMS
  );
}

function loadOrder(): StoredOrder {
  const emptyOrder: StoredOrder = {
    order: [],
    tip: 0,
  };

  try {
    const storedOrder = localStorage.getItem(ORDER_STORAGE_KEY);

    if (!storedOrder) {
      return emptyOrder;
    }

    const parsed: unknown = JSON.parse(storedOrder);

    if (typeof parsed !== 'object' || parsed === null) {
      return emptyOrder;
    }

    const data = parsed as Partial<StoredOrder>;

    if (
      !Array.isArray(data.order) ||
      !data.order.every(isOrderItem) ||
      !isValidTip(data.tip)
    ) {
      return emptyOrder;
    }

    return {
      order: data.order,
      tip: data.tip,
    };
  } catch {
    return emptyOrder;
  }
}

export function useOrder() {
  const [initialOrder] = useState(loadOrder);

  const [order, setOrder] = useState<OrderItem[]>(initialOrder.order);

  const [tip, setTipValue] = useState<number>(initialOrder.tip);

  const [paymentMessage, setPaymentMessage] = useState<string>('');

  useEffect(() => {
    try {
      localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify({ order, tip }));
    } catch {
      // Keep the application working if storage is unavailable.
    }
  }, [order, tip]);

  const totalItems = order.reduce((total, item) => total + item.quantity, 0);

  const subtotal = order.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const tipAmount = subtotal * (tip / 100);
  const total = subtotal + tipAmount;
  const isEmpty = order.length === 0;
  const [tipResetKey, setTipResetKey] = useState(0);
  const taxableBase = subtotal / (1 + TAX_RATE);
  const taxAmount = subtotal - taxableBase;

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

  function setTip(value: number) {
    if (isValidTip(value)) {
      setTipValue(value);
    }
  }

  function clearOrder() {
    setOrder([]);
    setTipValue(0);
    setPaymentMessage('');
    setTipResetKey((previous) => previous + 1);
  }

  function payOrder() {
    if (isEmpty) {
      return;
    }

    clearOrder();

    setPaymentMessage(
      `Pago realizado correctamente. Importe abonado: ${formatCurrency(total)}.`,
    );
  }

  return {
    order,
    tip,
    tipResetKey,
    paymentMessage,
    totalItems,
    subtotal,
    taxableBase,
    taxAmount,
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
