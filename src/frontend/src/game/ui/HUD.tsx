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
        <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-white">
              <div className="text-xs text-white/70 mb-1">Home</div>
              <div className="text-3xl font-bold">{homeScore}</div>
            </div>
            <div className="text-white/50 text-2xl">-</div>
            <div className="text-white">
              <div className="text-xs text-white/70 mb-1">Away</div>
              <div className="text-3xl font-bold">{awayScore}</div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-white">
            <Clock className="h-5 w-5" />
            <div className="text-2xl font-mono">
              {minutes}:{seconds.toString().padStart(2, '0')}
            </div>
          </div>

          {isPaused && (
            <div className="flex items-center gap-2 text-yellow-400">
              <Pause className="h-5 w-5" />
              <span className="font-semibold">PAUSED</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
