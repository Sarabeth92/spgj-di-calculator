import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { OrderTotals } from './OrderTotals';

const meta = preview.meta({
  title: 'Components/OrderTotals',
  component: OrderTotals,
  tags: ['autodocs'],
  args: {
    onClearOrder: fn(),
    onPayOrder: fn(),
  },
  decorators: [
    (Story) => (
      <div className="border-sand bg-ivory w-full max-w-md rounded-xl border p-4">
        <Story />
      </div>
    ),
  ],
});

export const Empty = meta.story({
  args: {
    subtotal: 0,
    taxableBase: 0,
    taxAmount: 0,
    tipAmount: 0,
    total: 0,
    isEmpty: true,
  },
});

export const WithoutTip = meta.story({
  args: {
    subtotal: 200,
    taxableBase: 181.82,
    taxAmount: 18.18,
    tipAmount: 0,
    total: 200,
    isEmpty: false,
  },
});

export const WithTip = meta.story({
  args: {
    subtotal: 200,
    taxableBase: 181.82,
    taxAmount: 18.18,
    tipAmount: 40,
    total: 240,
    isEmpty: false,
  },
});
