import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { MenuItem } from './MenuItem';
import { MemoryRouter } from 'react-router-dom';

const meta = preview.meta({
  title: 'Components/MenuItem',
  component: MenuItem,
  tags: ['autodocs'],
  args: {
    onAddItem: fn(),
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
});

export const Pizza = meta.story({
  args: {
    item: {
      id: 1,
      name: 'Pizza a la Leña Chica',
      price: 30,
      image: 'pizza_chica',
    },
  },
});

export const Coffee = meta.story({
  args: {
    item: {
      id: 12,
      name: 'Café Capuchino',
      price: 40,
      image: 'cafe_capuchino',
    },
  },
});
