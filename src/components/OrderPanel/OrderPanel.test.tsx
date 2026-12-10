import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { OrderProvider } from '../../context';
import { ORDER_STORAGE_KEY } from '../../constants';
import { OrderPanel } from './OrderPanel';

function prepareOrder() {
  localStorage.setItem(
    ORDER_STORAGE_KEY,
    JSON.stringify({
      order: [
        {
          id: 1,
          name: 'Pizza a la Leña Chica',
          price: 30,
          image: 'pizza_chica',
          quantity: 2,
        },
      ],
      tip: 20,
    }),
  );
}

describe('OrderPanel', () => {
  it('shows the empty order', () => {
    render(<OrderPanel />, {
      wrapper: OrderProvider,
    });

    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
  });

  it('shows the order from the shared context', () => {
    prepareOrder();

    render(<OrderPanel />, {
      wrapper: OrderProvider,
    });

    expect(screen.getByText('2 productos')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: 'Pizza a la Leña Chica',
      }),
    ).toBeInTheDocument();
  });

  it('shows the totals from the shared context', () => {
    prepareOrder();

    render(<OrderPanel />, {
      wrapper: OrderProvider,
    });

    const totals = screen.getByRole('region', {
      name: 'Totales',
    });

    expect(within(totals).getByText('60,00 €')).toBeInTheDocument();

    expect(within(totals).getByText('12,00 €')).toBeInTheDocument();

    expect(within(totals).getByText('72,00 €')).toBeInTheDocument();
  });

  it('clears the shared order', async () => {
    const user = userEvent.setup();

    prepareOrder();

    render(<OrderPanel />, {
      wrapper: OrderProvider,
    });

    await user.click(
      screen.getByRole('button', {
        name: 'Vaciar orden',
      }),
    );

    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
  });

  it('confirms the payment through the shared context', async () => {
    const user = userEvent.setup();

    prepareOrder();

    render(<OrderPanel />, {
      wrapper: OrderProvider,
    });

    await user.click(
      screen.getByRole('button', {
        name: 'Pagar',
      }),
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      'Pago realizado correctamente. Importe abonado: 72,00 €.',
    );

    expect(screen.getByText('Tu orden está vacía')).toBeInTheDocument();
  });
});
