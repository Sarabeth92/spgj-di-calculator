import { Link, useLoaderData } from 'react-router-dom';
import { useOrderContext } from '../context';
import type { productLoader } from '../loaders';
import { formatCurrency, getProductImage } from '../utils';
import { NotFound } from './NotFound';

export function ProductDetail() {
  const product = useLoaderData<typeof productLoader>();
  const { addItem, totalItems } = useOrderContext();

  if (!product) {
    return <NotFound />;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-8">
      <Link
        to="/"
        className="text-forest focus-visible:outline-forest mb-6 inline-block font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        ← Volver al menú
      </Link>

      <article className="border-sand bg-ivory grid overflow-hidden rounded-xl border shadow-sm md:grid-cols-2">
        <img
          src={getProductImage(product.image)}
          alt={product.name}
          className="aspect-4/3 h-full w-full object-cover"
        />

        <div className="flex flex-col justify-center gap-5 p-6">
          <h2 className="text-forest text-3xl">{product.name}</h2>

          <p className="text-forest text-2xl font-bold">
            {formatCurrency(product.price)}
          </p>

          <button
            type="button"
            onClick={() => addItem(product)}
            className="bg-forest text-ivory hover:bg-bark focus-visible:outline-forest cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Añadir al pedido
          </button>

          <p aria-live="polite" className="text-earth text-sm">
            Productos en el pedido: {totalItems}
          </p>

          <Link
            to="/"
            className="text-forest focus-visible:outline-forest font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            Ver pedido
          </Link>
        </div>
      </article>
    </main>
  );
}
