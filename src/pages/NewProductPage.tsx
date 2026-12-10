import { useActionData, useNavigation } from 'react-router-dom';
import type { createProductAction } from '../actions';
import { ProductForm } from '../components';

export function NewProductPage() {
  const actionData = useActionData<typeof createProductAction>();

  const navigation = useNavigation();

  const isSubmitting = navigation.state === 'submitting';

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <section
        aria-labelledby="new-product-title"
        className="border-sand bg-ivory rounded-xl border p-6 shadow-sm sm:p-8"
      >
        <h2 id="new-product-title" className="text-forest mb-3 text-3xl">
          Nuevo producto
        </h2>

        <p className="text-earth mb-8">
          Añade un nuevo producto al menú de la taberna.
        </p>

        <ProductForm errors={actionData?.errors} isSubmitting={isSubmitting} />
      </section>
    </main>
  );
}
