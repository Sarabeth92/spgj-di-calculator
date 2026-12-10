import { useLoaderData } from 'react-router-dom';
import { Menu, OrderPanel } from './components';
import type { productsLoader } from './loaders';

function App() {
  const products = useLoaderData<typeof productsLoader>();

  return (
    <main className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-4 py-8 lg:grid-cols-5">
      <Menu products={products} />
      <OrderPanel />
    </main>
  );
}

export default App;
