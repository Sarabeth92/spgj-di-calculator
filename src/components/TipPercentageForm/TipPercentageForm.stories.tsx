import { fn } from 'storybook/test';
import preview from '../../../.storybook/preview';
import { TipPercentageForm } from './TipPercentageForm';

const meta = preview.meta({
  title: 'Components/TipPercentageForm',
  component: TipPercentageForm,
  tags: ['autodocs'],
  args: {
    onSetTip: fn(),
  },
  decorators: [
    (Story) => (
      <div className="border-sand bg-ivory w-full max-w-md rounded-xl border p-4">
        <Story />
      </div>
    ),
  ],
});

export const Default = meta.story({
  args: {
    tip: 0,
  },
});

export const TenPercent = meta.story({
  args: {
    tip: 10,
  },
});

export const TwentyPercent = meta.story({
  args: {
    tip: 20,
  },
});

export const FiftyPercent = meta.story({
  args: {
    tip: 50,
  },
});
