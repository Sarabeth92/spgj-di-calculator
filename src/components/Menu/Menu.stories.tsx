import preview from '../../../.storybook/preview';
import { OrderProvider } from '../../context';
import { Menu } from './Menu';

const meta = preview.meta({
  title: 'Components/Menu',
  component: Menu,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <OrderProvider>
        <Story />
      </OrderProvider>
    ),
  ],
});

export const Default = meta.story({});
