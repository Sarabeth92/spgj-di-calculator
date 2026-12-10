import { useOrderContext } from '../../context';
import { OrderContents } from '../OrderContents';
import { OrderTotals } from '../OrderTotals';
import { TipPercentageForm } from '../TipPercentageForm';

export function OrderPanel() {
  const {
    order,
    tip,
    tipResetKey,
    paymentMessage,
    totalItems,
    subtotal,
    tipAmount,
    total,
    isEmpty,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    setTip,
    clearOrder,
    payOrder,
  } = useOrderContext();

  return (
    <div className="border-sand bg-ivory flex min-w-0 flex-col gap-5 rounded-xl border p-4 shadow-sm lg:col-span-2">
      <OrderContents
        order={order}
        totalItems={totalItems}
        onIncreaseQuantity={increaseQuantity}
        onDecreaseQuantity={decreaseQuantity}
        onRemoveItem={removeItem}
      />

      <TipPercentageForm key={tipResetKey} tip={tip} onSetTip={setTip} />

      <OrderTotals
        subtotal={subtotal}
        taxableBase={subtotal / (1 + 0.1)}
        taxAmount={subtotal - subtotal / (1 + 0.1)}
        tipAmount={tipAmount}
        total={total}
        isEmpty={isEmpty}
        onClearOrder={clearOrder}
        onPayOrder={payOrder}
      />

      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="text-forest text-sm font-semibold"
      >
        {paymentMessage}
      </p>
    </div>
  );
}
