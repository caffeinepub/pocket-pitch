import { useEffect, useRef, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Canvas } from '@react-three/fiber';
import { getMatchConfig, clearMatchConfig } from '@/data/storage/localProfileStore';
import { recordCareerResult } from '@/data/career/scheduler';
import MatchScene from './scene/MatchScene';
import HUD from './ui/HUD';
import PauseMenu from './ui/PauseMenu';
import MatchEndScreen from './ui/MatchEndScreen';
import { useMatchState } from './state/useMatchState';
import { useKeyboardControls } from './input/useKeyboardControls';

export default function MatchView() {
  const navigate = useNavigate();
  const config = getMatchConfig();
  const [isPaused, setIsPaused] = useState(false);
  const [showEndScreen, setShowEndScreen] = useState(false);

  const {
    matchState,
    startMatch,
    pauseMatch,
    resumeMatch,
    endMatch,
    updateScore,
    resetBall,
  } = useMatchState(config?.matchLength || 5);

  useKeyboardControls(config?.mode === 'pvp', !isPaused && !showEndScreen);

  useEffect(() => {
    if (!config) {
      navigate({ to: '/' });
      return;
    }
    startMatch();
  }, []);

  useEffect(() => {
    if (matchState.status === 'ended' && !showEndScreen) {
      setShowEndScreen(true);
      if (config?.source === 'career' && config.fixtureId) {
        recordCareerResult(config.fixtureId, matchState.homeScore, matchState.awayScore);
      }
    }
  }, [matchState.status]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && matchState.status === 'playing') {
        if (isPaused) {
          handleResume();
        } else {
          handlePause();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isPaused, matchState.status]);

  const handlePause = () => {
    pauseMatch();
    setIsPaused(true);
  };

  const handleResume = () => {
    resumeMatch();
    setIsPaused(false);
  };

  const handleRestart = () => {
    setShowEndScreen(false);
    setIsPaused(false);
    startMatch();
  };

  const handleExit = () => {
    clearMatchConfig();
    if (config?.source === 'career') {
      navigate({ to: '/career' });
    } else {
      navigate({ to: '/' });
    }
  };

  if (!config) {
    return null;
  }

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-sky-400 to-sky-200">
      <Canvas
        camera={{ position: [0, 15, 20], fov: 60 }}
        shadows
      >
        <MatchScene
          matchState={matchState}
          onGoal={(team) => updateScore(team)}
          onOutOfBounds={resetBall}
          isPaused={isPaused || showEndScreen}
        />
      </Canvas>

      {!showEndScreen && (
        <HUD
          homeScore={matchState.homeScore}
          awayScore={matchState.awayScore}
          timeRemaining={matchState.timeRemaining}
          isPaused={isPaused}
        />
      )}

      {isPaused && !showEndScreen && (
        <PauseMenu
          onResume={handleResume}
          onRestart={handleRestart}
          onExit={handleExit}
        />
      )}

      {showEndScreen && (
        <MatchEndScreen
          homeScore={matchState.homeScore}
          awayScore={matchState.awayScore}
          onRestart={handleRestart}
          onExit={handleExit}
        />
      )}
    </div>
  );
}
