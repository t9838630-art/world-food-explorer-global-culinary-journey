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
const queryClient = new QueryClient();
// Placeholder for future pages
const ComingSoon = ({ title }: { title: string }) => (
  <div className="min-h-screen flex items-center justify-center p-8 text-center bg-background">
    <div className="space-y-6">
      <h1 className="text-6xl font-display font-bold text-gradient">{title}</h1>
      <p className="text-xl text-muted-foreground">Our culinary explorers are currently mapping this section. Check back soon!</p>
      <a href="/" className="inline-block px-8 py-3 bg-primary text-white rounded-xl font-bold hover:scale-105 transition-all">Return Home</a>
    </div>
  </div>
);
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/countries",
    element: <ComingSoon title="Countries" />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/recipes",
    element: <ComingSoon title="Recipes" />,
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