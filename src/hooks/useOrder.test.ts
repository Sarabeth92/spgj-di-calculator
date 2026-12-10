import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MAX_ITEMS, MIN_ITEMS, ORDER_STORAGE_KEY } from '../constants';
import type { MenuItem } from '../types';
import { useOrder } from './useOrder';

const pizza: MenuItem = {
  id: 1,
  name: 'Pizza a la Leña Chica',
  price: 30,
  image: 'pizza_chica',
};

const ribEye: MenuItem = {
  id: 7,
  name: 'Rib Eye 800g',
  price: 100,
  image: 'rib_eye',
};

const tequila: MenuItem = {
  id: 9,
  name: 'Tequila',
  price: 40,
  image: 'tequila',
};

describe('useOrder', () => {
  it('initializes with an empty order', () => {
    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.subtotal).toBe(0);
    expect(result.current.tipAmount).toBe(0);
    expect(result.current.total).toBe(0);
    expect(result.current.isEmpty).toBe(true);
    expect(result.current.paymentMessage).toBe('');
  });

  it('adds a product to the order', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
    });

    expect(result.current.order).toEqual([{ ...pizza, quantity: MIN_ITEMS }]);

    expect(result.current.isEmpty).toBe(false);
  });

  it('increases the quantity when adding an existing product', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(pizza);
    });

    expect(result.current.order).toHaveLength(1);
    expect(result.current.order[0].quantity).toBe(2);
  });

  it('adds different products as separate order items', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(ribEye);
    });

    expect(result.current.order).toHaveLength(2);
    expect(result.current.totalItems).toBe(2);
  });

  it('does not exceed the maximum quantity when adding products', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      for (let i = 0; i < MAX_ITEMS + 2; i++) {
        result.current.addItem(pizza);
      }
    });

    expect(result.current.order).toHaveLength(1);
    expect(result.current.order[0].quantity).toBe(MAX_ITEMS);
  });

  it('increases the quantity of an order item', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.increaseQuantity(pizza.id);
    });

    expect(result.current.order[0].quantity).toBe(2);
  });

  it('does not increase the quantity above the maximum', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);

      for (let i = 0; i < MAX_ITEMS + 2; i++) {
        result.current.increaseQuantity(pizza.id);
      }
    });

    expect(result.current.order[0].quantity).toBe(MAX_ITEMS);
  });

  it('decreases the quantity of an order item', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(pizza);
      result.current.decreaseQuantity(pizza.id);
    });

    expect(result.current.order[0].quantity).toBe(1);
  });

  it('does not decrease the quantity below the minimum', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.decreaseQuantity(pizza.id);
    });

    expect(result.current.order[0].quantity).toBe(MIN_ITEMS);
  });

  it('removes an entire order item', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(pizza);
      result.current.addItem(ribEye);
      result.current.removeItem(pizza.id);
    });

    expect(result.current.order).toEqual([{ ...ribEye, quantity: 1 }]);
  });

  it('calculates the total number of product units', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(pizza);
      result.current.addItem(ribEye);
      result.current.addItem(tequila);
    });

    expect(result.current.order).toHaveLength(3);
    expect(result.current.totalItems).toBe(4);
  });

  it('calculates the subtotal', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(pizza);
      result.current.addItem(ribEye);
      result.current.addItem(tequila);
    });

    expect(result.current.subtotal).toBe(200);
  });

  it('updates the selected tip percentage', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.setTip(20);
    });

    expect(result.current.tip).toBe(20);

    act(() => {
      result.current.setTip(50);
    });

    expect(result.current.tip).toBe(50);
  });

  it('calculates the tip amount', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(ribEye);
      result.current.setTip(20);
    });

    expect(result.current.tipAmount).toBe(20);
  });

  it('calculates the total including the tip', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(pizza);
      result.current.addItem(ribEye);
      result.current.addItem(tequila);
      result.current.setTip(20);
    });

    expect(result.current.subtotal).toBe(200);
    expect(result.current.tipAmount).toBe(40);
    expect(result.current.total).toBe(240);
  });

  it('recalculates the totals when removing a product', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(pizza);
      result.current.addItem(ribEye);
      result.current.addItem(tequila);
      result.current.setTip(20);
    });

    act(() => {
      result.current.removeItem(ribEye.id);
    });

    expect(result.current.totalItems).toBe(3);
    expect(result.current.subtotal).toBe(100);
    expect(result.current.tipAmount).toBe(20);
    expect(result.current.total).toBe(120);
  });

  it('clears the order and resets the tip', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(ribEye);
      result.current.setTip(20);
    });

    act(() => {
      result.current.clearOrder();
    });

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.subtotal).toBe(0);
    expect(result.current.tipAmount).toBe(0);
    expect(result.current.total).toBe(0);
    expect(result.current.isEmpty).toBe(true);
  });

  it('confirms the payment and resets the order', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.addItem(pizza);
      result.current.addItem(ribEye);
      result.current.addItem(tequila);
      result.current.setTip(20);
    });

    act(() => {
      result.current.payOrder();
    });

    expect(result.current.paymentMessage.replace(/\s/g, ' ')).toBe(
      'Pago realizado correctamente. Importe abonado: 240,00 €.',
    );

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
    expect(result.current.total).toBe(0);
    expect(result.current.isEmpty).toBe(true);
  });

  it('does not confirm a payment when the order is empty', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.payOrder();
    });

    expect(result.current.paymentMessage).toBe('');
  });

  it('clears the payment message when starting a new order', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
    });

    act(() => {
      result.current.payOrder();
    });

    expect(result.current.paymentMessage).not.toBe('');

    act(() => {
      result.current.addItem(ribEye);
    });

    expect(result.current.paymentMessage).toBe('');
    expect(result.current.total).toBe(100);
  });

  it('stores the order in localStorage', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
    });

    const storedOrder = JSON.parse(
      localStorage.getItem(ORDER_STORAGE_KEY) ?? '{}',
    );

    expect(storedOrder.order).toEqual([{ ...pizza, quantity: 1 }]);
  });

  it('stores the selected tip in localStorage', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.setTip(20);
    });

    const storedOrder = JSON.parse(
      localStorage.getItem(ORDER_STORAGE_KEY) ?? '{}',
    );

    expect(storedOrder.tip).toBe(20);
  });

  it('restores a previously stored order', () => {
    localStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify({
        order: [{ ...pizza, quantity: 2 }],
        tip: 20,
      }),
    );

    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([{ ...pizza, quantity: 2 }]);

    expect(result.current.tip).toBe(20);
    expect(result.current.totalItems).toBe(2);
    expect(result.current.subtotal).toBe(60);
    expect(result.current.tipAmount).toBe(12);
    expect(result.current.total).toBe(72);
  });

  it('preserves the order after remounting the hook', () => {
    const { result, unmount } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(ribEye);
      result.current.setTip(20);
    });

    unmount();

    const { result: restoredResult } = renderHook(() => useOrder());

    expect(restoredResult.current.order).toEqual([{ ...ribEye, quantity: 1 }]);

    expect(restoredResult.current.tip).toBe(20);
    expect(restoredResult.current.total).toBe(120);
  });

  it('stores an empty order after clearing it', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(pizza);
      result.current.setTip(20);
    });

    act(() => {
      result.current.clearOrder();
    });

    const storedOrder = JSON.parse(
      localStorage.getItem(ORDER_STORAGE_KEY) ?? '{}',
    );

    expect(storedOrder).toEqual({
      order: [],
      tip: 0,
    });
  });

  it('stores an empty order after paying', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.addItem(ribEye);
      result.current.setTip(20);
    });

    act(() => {
      result.current.payOrder();
    });

    const storedOrder = JSON.parse(
      localStorage.getItem(ORDER_STORAGE_KEY) ?? '{}',
    );

    expect(storedOrder).toEqual({
      order: [],
      tip: 0,
    });
  });

  it('recovers from invalid JSON in localStorage', () => {
    localStorage.setItem(ORDER_STORAGE_KEY, 'invalid-json');

    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('recovers from an invalid stored order structure', () => {
    localStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify({
        order: null,
        tip: 20,
      }),
    );

    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('rejects stored products with invalid quantities', () => {
    localStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify({
        order: [{ ...pizza, quantity: MAX_ITEMS + 1 }],
        tip: 20,
      }),
    );

    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('rejects invalid stored tip percentages', () => {
    localStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify({
        order: [{ ...pizza, quantity: 1 }],
        tip: -20,
      }),
    );

    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('rejects stored products with invalid prices', () => {
    localStorage.setItem(
      ORDER_STORAGE_KEY,
      JSON.stringify({
        order: [{ ...pizza, price: -30, quantity: 1 }],
        tip: 0,
      }),
    );

    const { result } = renderHook(() => useOrder());

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
  });

  it('accepts a custom tip percentage', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.setTip(15);
    });

    expect(result.current.tip).toBe(15);
  });

  it('accepts a decimal tip percentage', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.setTip(12.5);
    });

    expect(result.current.tip).toBe(12.5);
  });

  it('rejects a negative tip percentage', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.setTip(20);
      result.current.setTip(-5);
    });

    expect(result.current.tip).toBe(20);
  });

  it('rejects a tip greater than 100 percent', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.setTip(20);
      result.current.setTip(150);
    });

    expect(result.current.tip).toBe(20);
  });

  it('persists a custom tip percentage', () => {
    const { result, unmount } = renderHook(() => useOrder());

    act(() => {
      result.current.setTip(17.5);
    });

    unmount();

    const { result: restored } = renderHook(() => useOrder());

    expect(restored.current.tip).toBe(17.5);
  });

  it('resets the custom tip when clearing the order', () => {
    const { result } = renderHook(() => useOrder());

    act(() => {
      result.current.setTip(25);
      result.current.clearOrder();
    });

    expect(result.current.tip).toBe(0);
  });

  it('updates the tip reset key when clearing the order', () => {
    const { result } = renderHook(() => useOrder());

    const initialKey = result.current.tipResetKey;

    act(() => {
      result.current.clearOrder();
    });

    expect(result.current.tipResetKey).toBe(initialKey + 1);
  });
});
