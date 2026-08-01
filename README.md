# World Food Explorer

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/t9838630-art/world-food-explorer-global-culinary-journey)

A modern, production-ready web application template built with React, Vite, Tailwind CSS, and Cloudflare Workers. This starter provides a robust foundation for building scalable full-stack applications on the Cloudflare platform.

## Features

- **React + Vite** for lightning-fast development and optimized production builds
- **Cloudflare Workers** integration for serverless API routes and edge computing
- **Hono** framework for lightweight, type-safe routing
- **shadcn/ui** component library with Tailwind CSS styling
- **React Query** for efficient data fetching and caching
- **TypeScript** throughout for type safety and developer experience
- **Dark mode** support with theme persistence
- **Error boundaries** and client-side error reporting
- Ready-to-use responsive layout with optional sidebar

## Technology Stack

- **Frontend**: React 18, Vite 6, TypeScript, Tailwind CSS, shadcn/ui
- **State & Data**: TanStack Query, Zustand, Immer
- **Routing**: React Router 6
- **Backend**: Cloudflare Workers, Hono
- **UI Components**: Radix UI primitives, Lucide icons, Sonner toasts
- **Utilities**: date-fns, zod, framer-motion, recharts

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) (recommended) or Node.js 18+
- Cloudflare account (for deployment)

### Installation

```bash
bun install
```

### Development

Start the local development server:

```bash
bun run dev
```

The application will be available at `http://localhost:3000`.

### Building for Production

```bash
bun run build
```

Preview the production build locally:

```bash
bun run preview
```

### Linting

```bash
bun run lint
```

## Deployment

Deploy to Cloudflare Workers with a single command:

```bash
bun run deploy
```

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/t9838630-art/world-food-explorer-global-culinary-journey)

Before deploying, ensure your `wrangler.jsonc` is configured with your project name and desired settings. The first deployment will prompt you to log in to your Cloudflare account.

## Project Structure

- `src/` - Frontend application code (pages, components, hooks)
- `worker/` - Cloudflare Worker API routes and utilities
- Configuration files for Vite, TypeScript, Tailwind, and Wrangler are located in the project root

## Customization

Replace the placeholder content in `src/pages/HomePage.tsx` with your application UI. Add new API routes in `worker/userRoutes.ts`. The sidebar component can be customized or removed via the AppLayout.

## License

This project is provided as a starter template. Modify and use according to your needs.