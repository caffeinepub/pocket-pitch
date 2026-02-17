import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Play, RotateCcw, Home } from 'lucide-react';

interface PauseMenuProps {
  onResume: () => void;
  onRestart: () => void;
  onExit: () => void;
}

export default function PauseMenu({ onResume, onRestart, onExit }: PauseMenuProps) {
  return (
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center pointer-events-auto">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Game Paused</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <Button size="lg" className="w-full" onClick={onResume}>
            <Play className="mr-2 h-5 w-5" />
            Resume
          </Button>
          <Button size="lg" variant="outline" className="w-full" onClick={onRestart}>
            <RotateCcw className="mr-2 h-5 w-5" />
            Restart Match
          </Button>
          <Button size="lg" variant="destructive" className="w-full" onClick={onExit}>
            <Home className="mr-2 h-5 w-5" />
            Exit to Menu
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
