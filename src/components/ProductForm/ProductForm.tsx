import { Form, Link } from 'react-router-dom';
import type { ProductFormErrors } from '../../types';

type ProductFormProps = {
  errors?: ProductFormErrors;
  isSubmitting?: boolean;
};

export function ProductForm({
  errors = {},
  isSubmitting = false,
}: ProductFormProps) {
  return (
    <Form
      method="post"
      encType="multipart/form-data"
      noValidate
      className="flex flex-col gap-6"
    >
      {errors.general && (
        <p role="alert" className="text-terracotta font-semibold">
          {errors.general}
        </p>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="name" className="text-bark font-semibold">
          Nombre del producto
        </label>

        <input
          id="name"
          name="name"
          type="text"
          required
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
          className="border-sand bg-ivory focus-visible:outline-forest rounded-lg border p-3 focus-visible:outline-2"
          placeholder="Nombre del producto"
        />

        {errors.name && (
          <p id="name-error" role="alert" className="text-terracotta text-sm">
            {errors.name}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="price" className="text-bark font-semibold">
          Precio (€)
        </label>

        <input
          id="price"
          name="price"
          type="number"
          min="0.01"
          step="0.01"
          required
          aria-invalid={Boolean(errors.price)}
          aria-describedby={errors.price ? 'price-error' : undefined}
          className="border-sand bg-ivory focus-visible:outline-forest rounded-lg border p-3 focus-visible:outline-2"
          placeholder="0.00"
        />

        {errors.price && (
          <p id="price-error" role="alert" className="text-terracotta text-sm">
            {errors.price}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="image" className="text-bark font-semibold">
          Imagen del producto
        </label>

        <input
          id="image"
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          required
          aria-invalid={Boolean(errors.image)}
          aria-describedby={
            errors.image ? 'image-help image-error' : 'image-help'
          }
          className="border-sand bg-ivory file:bg-sage file:text-forest focus-visible:outline-forest w-full rounded-lg border p-3 file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:px-3 file:py-2 focus-visible:outline-2"
        />

        <p id="image-help" className="text-earth text-sm">
          Formatos JPG, PNG o WebP. Máximo 5 MB.
        </p>

        {errors.image && (
          <p id="image-error" role="alert" className="text-terracotta text-sm">
            {errors.image}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-forest text-ivory hover:bg-bark focus-visible:outline-forest flex-1 cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? 'Guardando producto...' : 'Guardar producto'}
        </button>

        <Link
          to="/"
          className="bg-sage text-forest hover:bg-sand focus-visible:outline-forest flex-1 rounded-lg px-4 py-3 text-center font-semibold focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Cancelar
        </Link>
      </div>
    </Form>
  );
}
