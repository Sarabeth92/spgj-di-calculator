import { createBrowserRouter, type RouteObject } from 'react-router-dom';
import App from './App';
import { createProductAction } from './actions';
import { Loading } from './components';
import { RootLayout } from './layouts';
import { productLoader, productsLoader } from './loaders';
import { NewProductPage, NotFound, ProductDetail, RouteError } from './pages';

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
        path: 'products/new',
        action: createProductAction,
        element: <NewProductPage />,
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
