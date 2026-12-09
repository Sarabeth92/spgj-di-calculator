import preview from '../.storybook/preview';
import App from './App';

const meta = preview.meta({
  title: 'Application/App',
  component: App,
  tags: ['autodocs'],
});

export const Default = meta.story({});
