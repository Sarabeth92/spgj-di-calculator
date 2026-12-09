import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TIP_OPTIONS } from '../../constants';
import { TipPercentageForm } from './TipPercentageForm';

describe('TipPercentageForm', () => {
  it('shows the tip title', () => {
    render(<TipPercentageForm tip={0} />);

    expect(
      screen.getByRole('heading', { name: 'Propina' }),
    ).toBeInTheDocument();
  });

  it('shows all available tip percentages', () => {
    render(<TipPercentageForm tip={0} />);

    TIP_OPTIONS.forEach((percentage) => {
      expect(
        screen.getByRole('button', {
          name: `${percentage}%`,
        }),
      ).toBeInTheDocument();
    });
  });

  it('shows no selected percentage initially', () => {
    render(<TipPercentageForm tip={0} />);

    expect(screen.getAllByRole('button', { pressed: false })).toHaveLength(
      TIP_OPTIONS.length,
    );
  });

  it('marks the selected percentage as pressed', () => {
    render(<TipPercentageForm tip={20} />);

    expect(
      screen.getByRole('button', {
        name: '20%',
        pressed: true,
      }),
    ).toBeInTheDocument();
  });

  it('shows only one selected percentage', () => {
    render(<TipPercentageForm tip={50} />);

    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
  });
});
