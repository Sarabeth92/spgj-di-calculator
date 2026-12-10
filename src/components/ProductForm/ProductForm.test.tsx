import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import type { ProductFormErrors } from '../../types';
import { ProductForm } from './ProductForm';

function renderForm(errors: ProductFormErrors = {}, isSubmitting = false) {
  const action = vi.fn(async () => null);

  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <h1>Menú</h1>,
      },
      {
        path: '/products/new',
        element: <ProductForm errors={errors} isSubmitting={isSubmitting} />,
        action,
      },
    ],
    {
      initialEntries: ['/products/new'],
    },
  );

  render(<RouterProvider router={router} />);

  return { action };
}

describe('ProductForm', () => {
  it('shows all required fields', () => {
    renderForm();

    expect(screen.getByLabelText('Nombre del producto')).toBeRequired();

    expect(screen.getByLabelText('Precio (€)')).toBeRequired();

    expect(screen.getByLabelText('Imagen del producto')).toBeRequired();
  });

  it('shows the submit button', () => {
    renderForm();

    expect(
      screen.getByRole('button', {
        name: 'Guardar producto',
      }),
    ).toBeEnabled();
  });

  it('shows accessible validation errors', () => {
    renderForm({
      name: 'Introduce el nombre del producto.',
      price: 'Introduce un precio superior a cero.',
      image: 'Selecciona una imagen.',
    });

    expect(screen.getAllByRole('alert')).toHaveLength(3);

    expect(screen.getByLabelText('Nombre del producto')).toHaveAttribute(
      'aria-invalid',
      'true',
    );

    expect(screen.getByLabelText('Precio (€)')).toHaveAttribute(
      'aria-invalid',
      'true',
    );

    expect(screen.getByLabelText('Imagen del producto')).toHaveAttribute(
      'aria-invalid',
      'true',
    );
  });

  it('associates the name field with its error', () => {
    renderForm({
      name: 'Introduce el nombre del producto.',
    });

    expect(
      screen.getByLabelText('Nombre del producto'),
    ).toHaveAccessibleDescription('Introduce el nombre del producto.');
  });

  it('shows a general submission error', () => {
    renderForm({
      general: 'No se ha podido guardar el producto.',
    });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'No se ha podido guardar el producto.',
    );
  });

  it('disables submission while saving', () => {
    renderForm({}, true);

    expect(
      screen.getByRole('button', {
        name: 'Guardando producto...',
      }),
    ).toBeDisabled();
  });

  it('allows cancelling the form', async () => {
    const user = userEvent.setup();

    renderForm();

    await user.click(screen.getByRole('link', { name: 'Cancelar' }));

    expect(
      await screen.findByRole('heading', { name: 'Menú' }),
    ).toBeInTheDocument();
  });
});
