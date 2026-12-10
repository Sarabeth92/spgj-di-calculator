import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import App from './App';
import { Loading } from './components';
import { RootLayout } from './layouts';
import { productLoader, productsLoader } from './loaders';
import { NotFound, ProductDetail, RouteError } from './pages';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <Loading />,
    children: [
      {
        index: true,
        loader: productsLoader,
        element: <App />,
      },
      {
        path: 'products/:id',
        loader: productLoader,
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
