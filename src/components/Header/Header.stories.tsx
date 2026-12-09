import preview from '../../../.storybook/preview';
import { Header } from './Header';

const meta = preview.meta({
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
});

export const Default = meta.story({});
