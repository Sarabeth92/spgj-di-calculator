import { MemoryRouter, Route, Routes } from 'react-router-dom';
import preview from '../.storybook/preview';
import { OrderProvider } from './context';
import { RootLayout } from './layouts';
import App from './App';

const meta = preview.meta({
  title: 'Application/App',
  component: App,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <OrderProvider>
        <MemoryRouter>
          <Routes>
            <Route element={<RootLayout />}>
              <Route index element={<Story />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </OrderProvider>
    ),
  ],
});

export const Default = meta.story({});
