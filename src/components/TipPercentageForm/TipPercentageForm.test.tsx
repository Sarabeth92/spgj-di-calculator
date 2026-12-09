import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TIP_OPTIONS } from '../../constants';
import { TipPercentageForm } from './TipPercentageForm';

describe('TipPercentageForm', () => {
  it('shows the tip title', () => {
    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    expect(
      screen.getByRole('heading', { name: 'Propina' }),
    ).toBeInTheDocument();
  });

  it('shows all available tip percentages', () => {
    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    TIP_OPTIONS.forEach((percentage) => {
      expect(
        screen.getByRole('button', {
          name: `${percentage}%`,
        }),
      ).toBeInTheDocument();
    });
  });

  it('shows no selected percentage initially', () => {
    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    expect(screen.getAllByRole('button', { pressed: false })).toHaveLength(
      TIP_OPTIONS.length,
    );
  });

  it('marks the selected percentage as pressed', () => {
    render(<TipPercentageForm tip={20} onSetTip={vi.fn()} />);

    expect(
      screen.getByRole('button', {
        name: '20%',
        pressed: true,
      }),
    ).toBeInTheDocument();
  });

  it('shows only one selected percentage', () => {
    render(<TipPercentageForm tip={50} onSetTip={vi.fn()} />);

    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
  });

  it('calls onSetTip with ten percent', async () => {
    const user = userEvent.setup();
    const onSetTip = vi.fn();

    render(<TipPercentageForm tip={0} onSetTip={onSetTip} />);

    await user.click(screen.getByRole('button', { name: '10%' }));

    expect(onSetTip).toHaveBeenCalledTimes(1);
    expect(onSetTip).toHaveBeenCalledWith(10);
  });

  it('calls onSetTip with twenty percent', async () => {
    const user = userEvent.setup();
    const onSetTip = vi.fn();

    render(<TipPercentageForm tip={0} onSetTip={onSetTip} />);

    await user.click(screen.getByRole('button', { name: '20%' }));

    expect(onSetTip).toHaveBeenCalledTimes(1);
    expect(onSetTip).toHaveBeenCalledWith(20);
  });

  it('calls onSetTip with fifty percent', async () => {
    const user = userEvent.setup();
    const onSetTip = vi.fn();

    render(<TipPercentageForm tip={0} onSetTip={onSetTip} />);

    await user.click(screen.getByRole('button', { name: '50%' }));

    expect(onSetTip).toHaveBeenCalledTimes(1);
    expect(onSetTip).toHaveBeenCalledWith(50);
  });
});
