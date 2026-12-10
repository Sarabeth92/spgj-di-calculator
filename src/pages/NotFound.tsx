import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-4 py-16 text-center">
      <p className="text-forest font-serif text-7xl font-bold">404</p>

      <h2 className="text-forest text-3xl">Página no encontrada</h2>

      <p className="text-earth">
        La página o el producto que buscas no existe.
      </p>

      <Link
        to="/"
        className="bg-forest text-ivory hover:bg-bark focus-visible:outline-forest rounded-lg px-6 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        Volver al menú
      </Link>
    </main>
  );
}
