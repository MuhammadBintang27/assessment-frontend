import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import FilterPage from './FilterPage';
import { loader } from './loader';
import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <FilterPage />,
    loader,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
