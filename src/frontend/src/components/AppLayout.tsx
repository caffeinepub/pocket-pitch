import { Outlet, useNavigate, useLocation } from '@tanstack/react-router';
import { Home, Play, Trophy, Users, Palette, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import OrientationBlocker from './OrientationBlocker';

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const isMatchView = location.pathname === '/match';

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Play, label: 'Quick Match', path: '/quick-match' },
    { icon: Trophy, label: 'Career', path: '/career' },
    { icon: Users, label: 'Team', path: '/team' },
    { icon: Palette, label: 'Customize', path: '/customization' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  if (isMatchView) {
    return (
      <>
        <OrientationBlocker />
        <Outlet />
      </>
    );
  }

  return (
    <>
      <OrientationBlocker />
      <div className="flex h-screen flex-col bg-gradient-to-br from-background via-background to-accent/5">
        <header className="border-b border-border/40 bg-card/50 backdrop-blur-sm">
          <div className="container flex h-16 items-center justify-between px-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/pocket-pitch-logo.dim_512x512.png"
                alt="Pocket Pitch"
                className="h-10 w-10"
              />
              <h1 className="text-xl font-bold tracking-tight text-foreground">Pocket Pitch</h1>
            </div>
            <nav className="hidden md:flex items-center gap-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    variant={isActive ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => navigate({ to: item.path })}
                    className={cn(
                      'gap-2',
                      isActive && 'bg-primary text-primary-foreground shadow-sm'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="hidden lg:inline">{item.label}</span>
                  </Button>
                );
              })}
            </nav>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>

        <nav className="md:hidden border-t border-border/40 bg-card/50 backdrop-blur-sm">
          <div className="container flex items-center justify-around px-2 py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Button
                  key={item.path}
                  variant={isActive ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => navigate({ to: item.path })}
                  className={cn(
                    'flex-col h-auto py-2 px-3 gap-1',
                    isActive && 'bg-primary text-primary-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs">{item.label}</span>
                </Button>
              );
            })}
          </div>
        </nav>

        <footer className="hidden md:block border-t border-border/40 bg-card/50 backdrop-blur-sm py-4">
          <div className="container px-4 text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Pocket Pitch. Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                window.location.hostname
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
