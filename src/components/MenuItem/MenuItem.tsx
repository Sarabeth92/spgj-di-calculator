import type { MenuItem as MenuItemType } from '../../types';
import { formatCurrency } from '../../utils';

type MenuItemProps = {
  item: MenuItemType;
  onAddItem: (item: MenuItemType) => void;
};

export function MenuItem({ item, onAddItem }: MenuItemProps) {
  return (
    <button
      type="button"
      onClick={() => onAddItem(item)}
      className="border-sand bg-ivory hover:border-forest focus-visible:outline-forest flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-xl border text-left shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2"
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
  );
}
