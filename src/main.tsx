import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import { HomePage } from '@/pages/HomePage'
import { CountriesPage } from '@/pages/CountriesPage'
import { CountryDetailsPage } from '@/pages/CountryDetailsPage'
import { RecipesPage } from '@/pages/RecipesPage'
import { RecipeDetailsPage } from '@/pages/RecipeDetailsPage'
import { ComingSoon } from '@/components/shared/ComingSoon'
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/countries",
    element: <CountriesPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/countries/:slug",
    element: <CountryDetailsPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/recipes",
    element: <RecipesPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/recipes/:slug",
    element: <RecipeDetailsPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/blog",
    element: <ComingSoon title="Culinary Blog" />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/about",
    element: <ComingSoon title="Our Story" />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/contact",
    element: <ComingSoon title="Get in Touch" />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "*",
    element: <ComingSoon title="404 - Lost at Sea" />,
    errorElement: <RouteErrorBoundary />,
  }
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </QueryClientProvider>
  </StrictMode>,
)