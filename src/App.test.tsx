import { render, screen, within } from '@testing-library/react';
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

    const menu = screen.getByRole('region', {
      name: 'Menú',
    });

    expect(within(menu).getAllByRole('button')).toHaveLength(12);
  });

  it('shows the tip percentage selector', () => {
    render(<App />);

    expect(
      screen.getByRole('group', {
        name: 'Porcentaje de propina',
      }),
    ).toBeInTheDocument();
  });
});
