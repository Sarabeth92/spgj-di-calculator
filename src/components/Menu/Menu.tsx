import { useOrderContext } from '../../context';
import { menuItems } from '../../data/db';
import { MenuItem } from '../MenuItem';

export function Menu() {
  const { addItem } = useOrderContext();

  return (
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
  );
}
