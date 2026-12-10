import preview from '../../../.storybook/preview';
import { OrderProvider } from '../../context';
import { OrderPanel } from './OrderPanel';

const meta = preview.meta({
  title: 'Components/OrderPanel',
  component: OrderPanel,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <OrderProvider>
        <div className="mx-auto w-full max-w-md">
          <Story />
        </div>
      </OrderProvider>
    ),
  ],
});

export const Default = meta.story({});
