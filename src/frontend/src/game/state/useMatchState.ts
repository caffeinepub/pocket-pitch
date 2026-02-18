import { useState, useEffect, useRef } from 'react';

type MatchStatus = 'idle' | 'kickoff' | 'playing' | 'paused' | 'ended';

interface MatchState {
  status: MatchStatus;
  homeScore: number;
  awayScore: number;
  timeRemaining: number;
}

export function useMatchState(matchLengthMinutes: number) {
  const [matchState, setMatchState] = useState<MatchState>({
    status: 'idle',
    homeScore: 0,
    awayScore: 0,
    timeRemaining: matchLengthMinutes * 60,
  });

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (matchState.status === 'playing' && matchState.timeRemaining > 0) {
      timerRef.current = setInterval(() => {
        setMatchState((prev) => {
          const newTime = prev.timeRemaining - 1;
          if (newTime <= 0) {
            return { ...prev, timeRemaining: 0, status: 'ended' };
          }
          return { ...prev, timeRemaining: newTime };
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [matchState.status, matchState.timeRemaining]);

  const startMatch = () => {
    const initialTime = matchLengthMinutes * 60;
    setMatchState({
      status: 'playing',
      homeScore: 0,
      awayScore: 0,
      timeRemaining: initialTime > 0 ? initialTime : 300,
    });
  };

  const pauseMatch = () => {
    setMatchState((prev) => ({ ...prev, status: 'paused' }));
  };

  const resumeMatch = () => {
    setMatchState((prev) => ({ ...prev, status: 'playing' }));
  };

  const endMatch = () => {
    setMatchState((prev) => ({ ...prev, status: 'ended' }));
  };

  const updateScore = (team: 'home' | 'away') => {
    setMatchState((prev) => ({
      ...prev,
      homeScore: team === 'home' ? prev.homeScore + 1 : prev.homeScore,
      awayScore: team === 'away' ? prev.awayScore + 1 : prev.awayScore,
    }));
  };

  const resetBall = () => {
    // Ball reset logic handled in scene
  };

  return {
    matchState,
    startMatch,
    pauseMatch,
    resumeMatch,
    endMatch,
    updateScore,
    resetBall,
  };
}
