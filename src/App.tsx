import { Header, Menu, OrderPanel } from './components';

function App() {
  return (
    <>
      <Header />

      <main className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-6 px-4 py-8 lg:grid-cols-5">
        <Menu />
        <OrderPanel />
      </main>
    </>
  );
}

export default App;
