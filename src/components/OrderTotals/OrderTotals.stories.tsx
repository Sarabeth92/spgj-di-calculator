import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import type { OrderItem } from '../../types';
import { OrderTotals } from './OrderTotals';

const order: OrderItem[] = [
  {
    id: 1,
    name: 'Pizza a la Leña Chica',
    price: 30,
    image: 'pizza_chica',
    quantity: 2,
  },
  {
    id: 7,
    name: 'Rib Eye 800g',
    price: 100,
    image: 'rib_eye',
    quantity: 1,
  },
  {
    id: 9,
    name: 'Tequila',
    price: 40,
    image: 'tequila',
    quantity: 1,
  },
];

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
    order: [],
    tip: 0,
  },
});

export const WithoutTip = meta.story({
  args: {
    order,
    tip: 0,
  },
});

export const WithTip = meta.story({
  args: {
    order,
    tip: 20,
  },
});
