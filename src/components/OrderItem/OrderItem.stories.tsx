import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { MAX_ITEMS, MIN_ITEMS } from '../../constants';
import type { OrderItem as OrderItemType } from '../../types';
import { OrderItem } from './OrderItem';

const item: OrderItemType = {
  id: 1,
  name: 'Pizza a la Leña Chica',
  price: 30,
  image: 'pizza_chica',
  quantity: 2,
};

const meta = preview.meta({
  title: 'Components/OrderItem',
  component: OrderItem,
  tags: ['autodocs'],
  args: {
    onIncreaseQuantity: fn(),
    onDecreaseQuantity: fn(),
    onRemoveItem: fn(),
  },
  decorators: [
    (Story) => (
      <div className="w-full max-w-md">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  args: {
    item,
  },
});

export const MinimumQuantity = meta.story({
  args: {
    item: {
      ...item,
      quantity: MIN_ITEMS,
    },
  },
});

export const MaximumQuantity = meta.story({
  args: {
    item: {
      ...item,
      quantity: MAX_ITEMS,
    },
  },
});
