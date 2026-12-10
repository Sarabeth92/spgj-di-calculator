import { useOrderContext } from '../../context';
import { OrderContents } from '../OrderContents';
import { OrderTotals } from '../OrderTotals';
import { TipPercentageForm } from '../TipPercentageForm';

export function OrderPanel() {
  const {
    order,
    tip,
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

      <TipPercentageForm tip={tip} onSetTip={setTip} />

      <OrderTotals
        subtotal={subtotal}
        tipAmount={tipAmount}
        total={total}
        isEmpty={isEmpty}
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
  );
}
