import { Clock, Pause } from 'lucide-react';

interface HUDProps {
  homeScore: number;
  awayScore: number;
  timeRemaining: number;
  isPaused: boolean;
}

export default function HUD({ homeScore, awayScore, timeRemaining, isPaused }: HUDProps) {
  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  return (
    <div className="absolute top-0 left-0 right-0 p-4 pointer-events-none">
      <div className="container max-w-4xl mx-auto">
        <div className="neon-panel p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-white">
              <div className="text-xs text-neon-blue mb-1">Home</div>
              <div className="text-3xl font-bold neon-text-glow">{homeScore}</div>
            </div>
            <div className="text-neon-pink text-2xl">-</div>
            <div className="text-white">
              <div className="text-xs text-neon-blue mb-1">Away</div>
              <div className="text-3xl font-bold neon-text-glow">{awayScore}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-white">
            <Clock className="h-5 w-5 text-neon-blue" />
            <div className="text-2xl font-mono neon-text-glow">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </div>
          </div>

          {isPaused && (
            <div className="flex items-center gap-2 text-neon-pink">
              <Pause className="h-5 w-5" />
              <span className="font-semibold neon-text-glow">PAUSED</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
