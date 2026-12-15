import { createBrowserRouter } from 'react-router-dom'; // ✅ CORRETO

import { Cadrastro, Cart, Home, Login, Menu } from '../containers';

export const router = createBrowserRouter([
  {
    path: '/Home',
    element: <Home />,
  },
  {
    path: '/Menu',
    element: <Menu />,
  },
  {
    path: '/Login',
    element: <Login />,
  },
  {
    path: '/Cadrastro',
    element: <Cadrastro />,
  },
  {
    path: '/Cart',
    element: <Cart />,
  },
]);
