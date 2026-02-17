import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppLayout from './components/AppLayout';
import HomePage from './pages/HomePage';
import QuickMatchPage from './pages/QuickMatchPage';
import CareerPage from './pages/CareerPage';
import TeamManagementPage from './pages/TeamManagementPage';
import CustomizationPage from './pages/CustomizationPage';
import SettingsPage from './pages/SettingsPage';
import MatchView from './game/MatchView';

const rootRoute = createRootRoute({
  component: AppLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const quickMatchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/quick-match',
  component: QuickMatchPage,
});

const matchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/match',
  component: MatchView,
});

const careerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/career',
  component: CareerPage,
});

const teamRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/team',
  component: TeamManagementPage,
});

const customizationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/customization',
  component: CustomizationPage,
});

const settingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/settings',
  component: SettingsPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  quickMatchRoute,
  matchRoute,
  careerRoute,
  teamRoute,
  customizationRoute,
  settingsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
