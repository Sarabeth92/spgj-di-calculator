import { Link } from 'react-router-dom';
import type { MenuItem as MenuItemType } from '../../types';
import { formatCurrency } from '../../utils';

type MenuItemProps = {
  item: MenuItemType;
  onAddItem: (item: MenuItemType) => void;
};

export function MenuItem({ item, onAddItem }: MenuItemProps) {
  return (
    <div className="border-sand bg-ivory flex h-full flex-col overflow-hidden rounded-xl border shadow-sm">
      <button
        type="button"
        onClick={() => onAddItem(item)}
        className="hover:bg-sand focus-visible:outline-forest flex w-full flex-1 cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        <img
          src={`${import.meta.env.BASE_URL}img/${item.image}.jpg`}
          alt=""
          className="aspect-4/3 w-full object-cover"
        />

        <div className="flex flex-1 flex-col gap-2 p-3">
          <span className="text-bark font-semibold">{item.name}</span>

          <span className="text-forest mt-auto text-lg font-bold">
            {formatCurrency(item.price)}
          </span>
        </div>
      </button>

      <Link
        to={`/products/${item.id}`}
        aria-label={`Ver detalle de ${item.name}`}
        className="border-sand text-forest focus-visible:outline-forest border-t px-3 py-2 text-center text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2"
      >
        Ver detalle
      </Link>
    </div>
  );
}
