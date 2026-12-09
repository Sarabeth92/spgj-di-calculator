import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Header } from './Header';

describe('Header', () => {
  it('shows the application title', () => {
    render(<Header />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Calculadora de propinas',
      }),
    ).toBeInTheDocument();
  });

  it('shows the application logo', () => {
    render(<Header />);

    expect(
      screen.getByRole('img', {
        name: 'Logotipo de Calculator',
      }),
    ).toBeInTheDocument();
  });
});
