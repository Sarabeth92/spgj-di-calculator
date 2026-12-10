import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import App from './App';
import { RootLayout } from './layouts';
import { NotFound, ProductDetail, RouteError } from './pages';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    children: [
      {
        index: true,
        element: <App />,
      },
      {
        path: 'products/:id',
        element: <ProductDetail />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
];

export const router = createBrowserRouter(routes, {
  basename: import.meta.env.BASE_URL,
});
