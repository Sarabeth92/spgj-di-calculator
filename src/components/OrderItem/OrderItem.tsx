import { MAX_ITEMS, MIN_ITEMS } from '../../constants';
import type { OrderItem as OrderItemType } from '../../types';
import { formatCurrency } from '../../utils';

type OrderItemProps = {
  item: OrderItemType;
  onIncreaseQuantity: (id: number) => void;
  onDecreaseQuantity: (id: number) => void;
  onRemoveItem: (id: number) => void;
};

export function OrderItem({
  item,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveItem,
}: OrderItemProps) {
  return (
    <article className="border-sand bg-ivory flex items-start gap-3 rounded-lg border p-3">
      <img
        src={`${import.meta.env.BASE_URL}img/${item.image}.jpg`}
        alt=""
        className="size-20 shrink-0 rounded-md object-cover"
      />

      <div className="min-w-0 flex-1">
        <h3 className="text-bark font-sans text-sm font-semibold">
          {item.name}
        </h3>

        <p className="text-earth mt-1 text-sm">
          {formatCurrency(item.price)} / unidad
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-label={`Reducir cantidad de ${item.name}`}
            disabled={item.quantity <= MIN_ITEMS}
            onClick={() => onDecreaseQuantity(item.id)}
            className="bg-sage text-forest hover:bg-sand focus-visible:outline-forest size-8 cursor-pointer rounded-md font-bold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            −
          </button>

          <span className="min-w-4 text-center font-semibold">
            {item.quantity}
          </span>

          <button
            type="button"
            aria-label={`Aumentar cantidad de ${item.name}`}
            disabled={item.quantity >= MAX_ITEMS}
            onClick={() => onIncreaseQuantity(item.id)}
            className="bg-sage text-forest hover:bg-sand focus-visible:outline-forest size-8 cursor-pointer rounded-md font-bold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            +
          </button>

          <span className="text-forest ml-auto font-bold">
            {formatCurrency(item.price * item.quantity)}
          </span>

          <button
            type="button"
            aria-label={`Eliminar ${item.name}`}
            onClick={() => onRemoveItem(item.id)}
            className="text-terracotta hover:bg-sand focus-visible:outline-forest flex size-8 cursor-pointer items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-5"
              aria-hidden="true"
            >
              <path d="M3 6h18" />
              <path d="M19 6v14H5V6" />
              <path d="M9 6V3h6v3" />
              <path d="M10 10v6" />
              <path d="M14 10v6" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
