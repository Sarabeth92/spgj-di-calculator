import { Link } from 'react-router-dom';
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
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h2 id="menu-title" className="text-forest text-3xl">
          Menú
        </h2>

        <Link
          to="/products/new"
          className="bg-forest text-ivory hover:bg-bark focus-visible:outline-forest rounded-lg px-4 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          + Nuevo producto
        </Link>
      </div>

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
