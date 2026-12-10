import { render } from '@testing-library/react';
import type { ReactElement } from 'react';
import { MemoryRouter } from 'react-router-dom';
import { OrderProvider } from '../context';

export function renderWithProviders(ui: ReactElement) {
  return render(
    <OrderProvider>
      <MemoryRouter>{ui}</MemoryRouter>
    </OrderProvider>,
  );
}
