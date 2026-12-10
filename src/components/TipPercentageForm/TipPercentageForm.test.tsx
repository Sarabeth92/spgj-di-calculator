import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { TipPercentageForm } from './TipPercentageForm';

describe('TipPercentageForm', () => {
  it('shows the tip title', () => {
    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    expect(
      screen.getByRole('heading', { name: 'Propina' }),
    ).toBeInTheDocument();
  });

  it('shows the three predefined tip options', () => {
    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  it('does not select any option initially', () => {
    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    screen.getAllByRole('button').forEach((button) => {
      expect(button).toHaveAttribute('aria-pressed', 'false');
    });
  });

  it.each([10, 20, 50])(
    'calls onSetTip with %s percent',
    async (percentage) => {
      const user = userEvent.setup();
      const onSetTip = vi.fn();

      render(<TipPercentageForm tip={0} onSetTip={onSetTip} />);

      await user.click(
        screen.getByRole('button', {
          name: `${percentage}%`,
        }),
      );

      expect(onSetTip).toHaveBeenCalledWith(percentage);
    },
  );

  it('marks the selected tip option', () => {
    render(<TipPercentageForm tip={20} onSetTip={vi.fn()} />);

    expect(screen.getByRole('button', { name: '20%' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
  });

  it('selects only one predefined option', () => {
    render(<TipPercentageForm tip={50} onSetTip={vi.fn()} />);

    expect(screen.getAllByRole('button', { pressed: true })).toHaveLength(1);
  });

  it('shows the custom tip input', () => {
    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    expect(
      screen.getByRole('spinbutton', {
        name: 'Propina personalizada (%)',
      }),
    ).toBeInTheDocument();
  });

  it('accepts a custom tip percentage', async () => {
    const user = userEvent.setup();
    const onSetTip = vi.fn();

    render(<TipPercentageForm tip={0} onSetTip={onSetTip} />);

    await user.type(screen.getByRole('spinbutton'), '25');

    expect(onSetTip).toHaveBeenLastCalledWith(25);
  });

  it('shows an accessible error for an invalid tip', async () => {
    const user = userEvent.setup();

    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    const input = screen.getByRole('spinbutton');

    await user.type(input, '150');

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Introduce un porcentaje entre 0 y 100.',
    );

    expect(input).toHaveAttribute('aria-invalid', 'true');
  });

  it('does not apply an invalid tip percentage', async () => {
    const user = userEvent.setup();
    const onSetTip = vi.fn();

    render(<TipPercentageForm tip={0} onSetTip={onSetTip} />);

    await user.type(screen.getByRole('spinbutton'), '150');

    expect(onSetTip).not.toHaveBeenCalledWith(150);
  });

  it('shows a restored custom tip', () => {
    render(<TipPercentageForm tip={17.5} onSetTip={vi.fn()} />);

    expect(screen.getByRole('spinbutton')).toHaveValue(17.5);
  });

  it('clears the custom input when selecting a preset', async () => {
    const user = userEvent.setup();
    const onSetTip = vi.fn();

    render(<TipPercentageForm tip={25} onSetTip={onSetTip} />);

    await user.click(screen.getByRole('button', { name: '20%' }));

    expect(screen.getByRole('spinbutton')).toHaveValue(null);

    expect(onSetTip).toHaveBeenLastCalledWith(20);
  });

  it('keeps a manually entered predefined percentage', async () => {
    const user = userEvent.setup();

    render(<TipPercentageForm tip={0} onSetTip={vi.fn()} />);

    await user.type(screen.getByRole('spinbutton'), '20');

    expect(screen.getByRole('spinbutton')).toHaveValue(20);
  });

  it('resets the tip when clearing the custom input', async () => {
    const user = userEvent.setup();
    const onSetTip = vi.fn();

    render(<TipPercentageForm tip={25} onSetTip={onSetTip} />);

    await user.clear(screen.getByRole('spinbutton'));

    expect(onSetTip).toHaveBeenLastCalledWith(0);
  });
});
