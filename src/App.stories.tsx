import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import preview from '../.storybook/preview';
import { Loading } from './components';
import { OrderProvider } from './context';
import { menuItems } from './data/db';
import { RootLayout } from './layouts';
import App from './App';

const meta = preview.meta({
  title: 'Application/App',
  component: App,
  tags: ['autodocs'],
  decorators: [
    (Story) => {
      const router = createMemoryRouter([
        {
          path: '/',
          element: <RootLayout />,
          hydrateFallbackElement: <Loading />,
          children: [
            {
              index: true,
              loader: () => menuItems,
              element: <Story />,
            },
          ],
        },
      ]);

      return (
        <OrderProvider>
          <RouterProvider router={router} />
        </OrderProvider>
      );
    },
  ],
});

export const Default = meta.story({});
