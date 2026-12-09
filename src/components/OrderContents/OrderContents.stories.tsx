import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { OrderContents } from './OrderContents';

const meta = preview.meta({
  title: 'Components/OrderContents',
  component: OrderContents,
  tags: ['autodocs'],
  args: {
    onIncreaseQuantity: fn(),
    onDecreaseQuantity: fn(),
    onRemoveItem: fn(),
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
    totalItems: 0,
  },
});

export const WithItems = meta.story({
  args: {
    order: [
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
    ],
    totalItems: 3,
  },
});
