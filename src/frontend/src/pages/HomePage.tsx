import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, Trophy, Users, Palette } from 'lucide-react';

export default function HomePage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Play,
      title: 'Quick Match',
      description: 'Jump into a match against AI or a friend on the same device',
      action: () => navigate({ to: '/quick-match' }),
    },
    {
      icon: Trophy,
      title: 'Career Mode',
      description: 'Build your legacy through seasons and tournaments',
      action: () => navigate({ to: '/career' }),
    },
    {
      icon: Users,
      title: 'Team Management',
      description: 'Scout players, train your squad, and perfect your formation',
      action: () => navigate({ to: '/team' }),
    },
    {
      icon: Palette,
      title: 'Customization',
      description: 'Design your kits and personalize your stadium',
      action: () => navigate({ to: '/customization' }),
    },
  ];

  return (
    <div className="relative min-h-full">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: 'url(/assets/generated/home-stadium-bg.dim_1920x1080.png)' }}
      />
      <div className="relative z-10 container max-w-6xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <img
            src="/assets/generated/pocket-pitch-logo.dim_512x512.png"
            alt="Pocket Pitch"
            className="h-32 w-32 mx-auto mb-6"
          />
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
            Pocket Pitch
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the thrill of soccer right in your browser. Play offline, compete with friends, and build your dream team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="group cursor-pointer transition-all hover:shadow-lg hover:scale-105 bg-card/80 backdrop-blur-sm border-border/50"
                onClick={feature.action}
              >
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <div className="text-center">
          <Button
            size="lg"
            onClick={() => navigate({ to: '/quick-match' })}
            className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
          >
            <Play className="mr-2 h-5 w-5" />
            Start Playing Now
          </Button>
        </div>
      </div>
    </div>
  );
}
