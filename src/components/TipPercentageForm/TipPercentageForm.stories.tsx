import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { TipPercentageForm } from './TipPercentageForm';

const meta = preview.meta({
  title: 'Components/TipPercentageForm',
  component: TipPercentageForm,
  tags: ['autodocs'],
  args: {
    tip: 0,
    onSetTip: () => {},
  },
  render: function Render(args) {
    const [tip, setTip] = useState(args.tip);

    return <TipPercentageForm tip={tip} onSetTip={setTip} />;
  },
});

export const Default = meta.story({});

export const Selected = meta.story({
  args: {
    tip: 20,
  },
});

export const CustomTip = meta.story({
  args: {
    tip: 17.5,
  },
});
