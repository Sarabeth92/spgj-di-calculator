import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('shows the application title', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: 'Calculadora de propinas',
      }),
    ).toBeInTheDocument();
  });

  it('shows the menu title', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Menú' })).toBeInTheDocument();
  });

  it('shows all twelve menu products', () => {
    render(<App />);

    expect(screen.getAllByRole('button')).toHaveLength(12);
  });
});
