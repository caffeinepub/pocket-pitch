import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trophy, RotateCcw, Home } from 'lucide-react';

interface MatchEndScreenProps {
  homeScore: number;
  awayScore: number;
  onRestart: () => void;
  onExit: () => void;
}

export default function MatchEndScreen({ homeScore, awayScore, onRestart, onExit }: MatchEndScreenProps) {
  const result = homeScore > awayScore ? 'Victory!' : homeScore < awayScore ? 'Defeat' : 'Draw';
  const resultColor = homeScore > awayScore ? 'text-chart-2' : homeScore < awayScore ? 'text-destructive' : 'text-muted-foreground';

  return (
    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center pointer-events-auto">
      <Card className="w-full max-w-md">
        <CardHeader>
          <div className="flex justify-center mb-4">
            <Trophy className="h-16 w-16 text-primary" />
          </div>
          <CardTitle className={`text-4xl text-center ${resultColor}`}>{result}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-5xl font-bold mb-2">
              {homeScore} - {awayScore}
            </div>
            <div className="text-muted-foreground">Final Score</div>
          </div>

          <div className="space-y-3">
            <Button size="lg" className="w-full" onClick={onRestart}>
              <RotateCcw className="mr-2 h-5 w-5" />
              Play Again
            </Button>
            <Button size="lg" variant="outline" className="w-full" onClick={onExit}>
              <Home className="mr-2 h-5 w-5" />
              Back to Menu
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
