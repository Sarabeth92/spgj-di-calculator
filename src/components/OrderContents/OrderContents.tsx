import emptyOrder from '../../assets/empty-order.svg';
import type { OrderItem as OrderItemType } from '../../types';
import { OrderItem } from '../OrderItem';

type OrderContentsProps = {
  order: OrderItemType[];
  onIncreaseQuantity: (id: number) => void;
  onDecreaseQuantity: (id: number) => void;
  onRemoveItem: (id: number) => void;
};

export function OrderContents({
  order,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
}: OrderContentsProps) {
  const totalItems = order.reduce((total, item) => total + item.quantity, 0);

  return (
    <section aria-labelledby="order-title">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 id="order-title" className="text-forest text-3xl">
          Orden
        </h2>

        <span
          aria-live="polite"
          className="bg-sage text-forest rounded-full px-3 py-1 text-sm font-semibold"
        >
          {totalItems} {totalItems === 1 ? 'producto' : 'productos'}
        </span>
      </div>

      {order.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-8 text-center">
          <img src={emptyOrder} alt="" className="w-32" />

          <p className="text-bark font-serif text-lg font-semibold">
            Tu orden está vacía
          </p>

          <p className="text-earth text-sm">Añade productos desde el menú</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {order.map((item) => (
            <OrderItem
              key={item.id}
              item={item}
              onIncreaseQuantity={onIncreaseQuantity}
              onDecreaseQuantity={onDecreaseQuantity}
              onRemoveItem={onRemoveItem}
            />
          ))}
        </div>
      )}
    </section>
  );
}
