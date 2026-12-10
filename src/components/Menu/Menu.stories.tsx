import { MemoryRouter } from 'react-router-dom';
import preview from '../../../.storybook/preview';
import { OrderProvider } from '../../context';
import { menuItems } from '../../data/db';
import { Menu } from './Menu';

const meta = preview.meta({
  title: 'Components/Menu',
  component: Menu,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <OrderProvider>
        <MemoryRouter>
          <Story />
        </MemoryRouter>
      </OrderProvider>
    ),
  ],
});

export const Default = meta.story({
  args: {
    products: menuItems,
  },
});

export const Empty = meta.story({
  args: {
    products: [],
  },
});
