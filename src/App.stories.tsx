import preview from '../.storybook/preview';
import { OrderProvider } from './context';
import App from './App';

const meta = preview.meta({
  title: 'Application/App',
  component: App,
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
