import {
  Header,
  MenuItem,
  OrderContents,
  OrderTotals,
  TipPercentageForm,
} from './components';
import { menuItems } from './data/db';

function App() {
  return (
    <>
      <Header />

      <main className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-4 py-8 lg:grid-cols-5">
        <section aria-labelledby="menu-title" className="min-w-0 lg:col-span-3">
          <h2 id="menu-title" className="text-forest mb-6 text-3xl">
            Menú
          </h2>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {menuItems.map((item) => (
              <MenuItem key={item.id} item={item} />
            ))}
          </div>
        </section>

        <div className="border-sand bg-ivory flex min-w-0 flex-col gap-5 rounded-xl border p-4 shadow-sm lg:col-span-2">
          <OrderContents order={[]} />

          <TipPercentageForm tip={0} />

          <OrderTotals order={[]} tip={0} />
        </div>
      </main>
    </>
  );
}

export default App;
