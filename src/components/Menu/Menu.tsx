import { useOrderContext } from '../../context';
import type { MenuItem as MenuItemType } from '../../types';
import { MenuItem } from '../MenuItem';

type MenuProps = {
  products: MenuItemType[];
};

export function Menu({ products }: MenuProps) {
  const { addItem } = useOrderContext();

  return (
    <section aria-labelledby="menu-title" className="min-w-0 lg:col-span-3">
      <h2 id="menu-title" className="text-forest mb-6 text-3xl">
        Menú
      </h2>

      {products.length === 0 ? (
        <p className="text-earth">No hay productos disponibles.</p>
      ) : (
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
          {products.map((item) => (
            <MenuItem key={item.id} item={item} onAddItem={addItem} />
          ))}
        </div>
      )}
    </section>
  );
}
