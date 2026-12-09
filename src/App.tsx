import { Header, MenuItem } from './components';
import { menuItems } from './data/db';

function App() {
  return (
    <>
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <section>
          <h2 className="text-forest mb-6 text-3xl">Menú</h2>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
            {menuItems.map((item) => (
              <MenuItem key={item.id} item={item} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
