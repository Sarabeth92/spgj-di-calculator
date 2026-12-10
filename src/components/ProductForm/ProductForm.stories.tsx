import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import preview from '../../../.storybook/preview';
import { ProductForm } from './ProductForm';

const meta = preview.meta({
  title: 'Components/ProductForm',
  component: ProductForm,
  tags: ['autodocs'],
  decorators: [
    (Story) => {
      const router = createMemoryRouter(
        [
          {
            path: '/',
            element: <p>Menú de la taberna</p>,
          },
          {
            path: '/products/new',
            element: <Story />,
            action: async () => null,
          },
        ],
        {
          initialEntries: ['/products/new'],
        },
      );

      return (
        <div className="mx-auto max-w-xl p-6">
          <RouterProvider router={router} />
        </div>
      );
    },
  ],
});

export const Default = meta.story({});

export const ValidationErrors = meta.story({
  args: {
    errors: {
      name: 'Introduce el nombre del producto.',
      price: 'Introduce un precio superior a cero.',
      image: 'Selecciona una imagen.',
    },
  },
});

export const Submitting = meta.story({
  args: {
    isSubmitting: true,
  },
});

export const SubmissionError = meta.story({
  args: {
    errors: {
      general: 'No se ha podido guardar el producto. Inténtalo de nuevo.',
    },
  },
});
