import { formatCurrency } from '../../utils';

type OrderTotalsProps = {
  subtotal: number;
  taxableBase: number;
  taxAmount: number;
  tipAmount: number;
  total: number;
  isEmpty: boolean;
  onClearOrder: () => void;
  onPayOrder: () => void;
};

export function OrderTotals({
  subtotal,
  taxableBase,
  taxAmount,
  tipAmount,
  total,
  isEmpty,
  onClearOrder,
  onPayOrder,
}: OrderTotalsProps) {
  return (
    <section
      aria-labelledby="totals-title"
      className="border-sand border-t pt-5"
    >
      <h3 id="totals-title" className="text-forest mb-4 text-xl">
        Totales
      </h3>

      <dl className="flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2">
          <dt>Subtotal</dt>
          <dd className="font-semibold">{formatCurrency(subtotal)}</dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt>Base imponible</dt>
          <dd className="font-semibold">{formatCurrency(taxableBase)}</dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt>IVA (10%)</dt>
          <dd className="font-semibold">{formatCurrency(taxAmount)}</dd>
        </div>

        <div className="flex items-center justify-between gap-2">
          <dt>Propina</dt>
          <dd className="font-semibold">{formatCurrency(tipAmount)}</dd>
        </div>

        <div className="border-sand text-forest flex items-center justify-between gap-2 border-t pt-3 text-xl font-bold">
          <dt>Total</dt>
          <dd>{formatCurrency(total)}</dd>
        </div>
      </dl>

      <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-2">
        <button
          type="button"
          disabled={isEmpty}
          onClick={onClearOrder}
          className="bg-sand text-bark hover:bg-oak focus-visible:outline-forest cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Vaciar orden
        </button>

        <button
          type="button"
          disabled={isEmpty}
          onClick={onPayOrder}
          className="bg-forest text-ivory hover:bg-bark focus-visible:outline-forest cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Pagar
        </button>
      </div>
    </section>
  );
}
