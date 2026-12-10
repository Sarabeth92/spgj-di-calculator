import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { MenuItem } from '../types';
import { OrderProvider } from './OrderProvider';
import { useOrderContext } from './useOrderContext';

const pizza: MenuItem = {
  id: 1,
  name: 'Pizza a la Leña Chica',
  price: 30,
  image: 'pizza_chica',
};

describe('OrderContext', () => {
  it('provides the initial order state', () => {
    const { result } = renderHook(() => useOrderContext(), {
      wrapper: OrderProvider,
    });

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
    expect(result.current.totalItems).toBe(0);
    expect(result.current.total).toBe(0);
  });

  it('allows adding products through the context', () => {
    const { result } = renderHook(() => useOrderContext(), {
      wrapper: OrderProvider,
    });

    act(() => {
      result.current.addItem(pizza);
    });

    expect(result.current.order).toEqual([{ ...pizza, quantity: 1 }]);

    expect(result.current.totalItems).toBe(1);
    expect(result.current.total).toBe(30);
  });

  it('allows updating the tip through the context', () => {
    const { result } = renderHook(() => useOrderContext(), {
      wrapper: OrderProvider,
    });

    act(() => {
      result.current.addItem(pizza);
      result.current.setTip(20);
    });

    expect(result.current.tip).toBe(20);
    expect(result.current.tipAmount).toBe(6);
    expect(result.current.total).toBe(36);
  });

  it('allows clearing the order through the context', () => {
    const { result } = renderHook(() => useOrderContext(), {
      wrapper: OrderProvider,
    });

    act(() => {
      result.current.addItem(pizza);
      result.current.setTip(20);
    });

    act(() => {
      result.current.clearOrder();
    });

    expect(result.current.order).toEqual([]);
    expect(result.current.tip).toBe(0);
    expect(result.current.total).toBe(0);
  });

  it('shares the same order between context consumers', () => {
    const { result } = renderHook(
      () => ({
        firstConsumer: useOrderContext(),
        secondConsumer: useOrderContext(),
      }),
      {
        wrapper: OrderProvider,
      },
    );

    act(() => {
      result.current.firstConsumer.addItem(pizza);
    });

    expect(result.current.secondConsumer.totalItems).toBe(1);
    expect(result.current.secondConsumer.total).toBe(30);
  });

  it('throws an error when used outside the provider', () => {
    expect(() => {
      renderHook(() => useOrderContext());
    }).toThrow('useOrderContext must be used within an OrderProvider');
  });
});
