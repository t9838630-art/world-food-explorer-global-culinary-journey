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
import { BlogPage } from '@/pages/BlogPage'
import { BlogArticlePage } from '@/pages/BlogArticlePage'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { IngredientsPage } from '@/pages/IngredientsPage'
import { CollectionsPage } from '@/pages/CollectionsPage'
import { TravelPage } from '@/pages/TravelPage'
import { ContinentsPage } from '@/pages/ContinentsPage'
import { SearchPage } from '@/pages/SearchPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
const queryClient = new QueryClient();
const router = createBrowserRouter([
  { path: "/", element: <HomePage />, errorElement: <RouteErrorBoundary /> },
  { path: "/countries", element: <CountriesPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/countries/:slug", element: <CountryDetailsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/recipes", element: <RecipesPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/recipes/:slug", element: <RecipeDetailsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/blog", element: <BlogPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/blog/:slug", element: <BlogArticlePage />, errorElement: <RouteErrorBoundary /> },
  { path: "/about", element: <AboutPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/contact", element: <ContactPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/ingredients", element: <IngredientsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/street-food", element: <CollectionsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/desserts", element: <CollectionsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/drinks", element: <CollectionsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/travel", element: <TravelPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/continents/:slug", element: <ContinentsPage />, errorElement: <RouteErrorBoundary /> },
  { path: "/search", element: <SearchPage />, errorElement: <RouteErrorBoundary /> },
  { path: "*", element: <NotFoundPage />, errorElement: <RouteErrorBoundary /> }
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