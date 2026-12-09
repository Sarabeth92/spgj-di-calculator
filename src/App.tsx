import { useState } from 'react';
import {
  Header,
  MenuItem,
  OrderContents,
  OrderTotals,
  TipPercentageForm,
} from './components';
import { MAX_ITEMS, MIN_ITEMS } from './constants';
import { menuItems } from './data/db';
import type { MenuItem as MenuItemType, OrderItem } from './types';
import { formatCurrency } from './utils';

function App() {
  const [order, setOrder] = useState<OrderItem[]>([]);
  const [tip, setTip] = useState<number>(0);
  const [paymentMessage, setPaymentMessage] = useState<string>('');

  function addItem(item: MenuItemType) {
    setPaymentMessage('');

    setOrder((prevOrder) => {
      const itemExists = prevOrder.find(
        (orderItem) => orderItem.id === item.id,
      );

      if (itemExists) {
        return prevOrder.map((orderItem) =>
          orderItem.id === item.id && orderItem.quantity < MAX_ITEMS
            ? { ...orderItem, quantity: orderItem.quantity + 1 }
            : orderItem,
        );
      }

      return [...prevOrder, { ...item, quantity: 1 }];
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
    if (order.length === 0) return;

    const subtotal = order.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    const tipAmount = subtotal * (tip / 100);
    const total = subtotal + tipAmount;

    clearOrder();

    setPaymentMessage(
      `Pago realizado correctamente. Importe abonado: ${formatCurrency(total)}.`,
    );
  }

  return (
    <>
      <Header />

      <main className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-4 py-8 lg:grid-cols-5">
        <section aria-labelledby="menu-title" className="min-w-0 lg:col-span-3">
          <h2 id="menu-title" className="text-forest mb-6 text-3xl">
            Menú
          </h2>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {menuItems.map((item) => (
              <MenuItem key={item.id} item={item} onAddItem={addItem} />
            ))}
          </div>
        </section>

        <div className="border-sand bg-ivory flex min-w-0 flex-col gap-5 rounded-xl border p-4 shadow-sm lg:col-span-2">
          <OrderContents
            order={order}
            onIncreaseQuantity={increaseQuantity}
            onDecreaseQuantity={decreaseQuantity}
            onRemoveItem={removeItem}
          />

          <TipPercentageForm tip={tip} onSetTip={setTip} />

          <OrderTotals
            order={order}
            tip={tip}
            onClearOrder={clearOrder}
            onPayOrder={payOrder}
          />

          <div role="status" aria-live="polite" aria-atomic="true">
            {paymentMessage && (
              <p className="bg-sage text-forest rounded-lg p-4 text-sm font-semibold">
                {paymentMessage}
              </p>
            )}
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
