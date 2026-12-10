import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RouteError } from './RouteError';

describe('RouteError', () => {
  it('shows an unexpected route error', async () => {
    const router = createMemoryRouter(
      [
        {
          path: '/',
          loader: () => {
            throw new Error('Test error');
          },
          element: <div>Home</div>,
          errorElement: <RouteError />,
        },
      ],
      {
        initialEntries: ['/'],
      },
    );

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole('heading', {
        name: 'Error de navegación',
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Se ha producido un error inesperado.',
    );

    expect(
      screen.getByRole('link', {
        name: 'Volver al menú',
      }),
    ).toHaveAttribute('href', '/');
  });
});
