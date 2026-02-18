import { useEffect, useRef, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Canvas } from '@react-three/fiber';
import { getMatchConfig, clearMatchConfig } from '@/data/storage/localProfileStore';
import { recordCareerResult } from '@/data/career/scheduler';
import MatchScene from './scene/MatchScene';
import HUD from './ui/HUD';
import PauseMenu from './ui/PauseMenu';
import MatchEndScreen from './ui/MatchEndScreen';
import TouchControls from './ui/TouchControls';
import { useMatchState } from './state/useMatchState';
import { useKeyboardControls } from './input/useKeyboardControls';
import { useTouchControls } from './input/useTouchControls';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

export default function MatchView() {
  const navigate = useNavigate();
  const config = getMatchConfig();
  const [isPaused, setIsPaused] = useState(false);
  const [showEndScreen, setShowEndScreen] = useState(false);
  const [configError, setConfigError] = useState(false);

  const {
    matchState,
    startMatch,
    pauseMatch,
    resumeMatch,
    endMatch,
    updateScore,
    resetBall,
  } = useMatchState(config?.matchLength || 5);

  const {
    isTouchDevice,
    touchInput,
    joystickTouchId,
    buttonTouches,
    updateJoystick,
    updateButton,
    resetJoystick,
  } = useTouchControls(!isPaused && !showEndScreen);

  const keyboardInput = useKeyboardControls(config?.mode === 'pvp', !isPaused && !showEndScreen);

  useEffect(() => {
    if (!config || !config.matchLength || config.matchLength <= 0) {
      setConfigError(true);
      return;
    }
    setConfigError(false);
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

  const handleReturnToQuickMatch = () => {
    clearMatchConfig();
    navigate({ to: '/quick-match' });
  };

  if (configError || !config) {
    return (
      <div className="relative w-full h-screen bg-gradient-to-b from-sky-400 to-sky-200 flex items-center justify-center">
        <div className="neon-panel p-8 max-w-md text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Match Configuration Error</h2>
          <p className="text-white/80 mb-6">
            Unable to start the match. The match configuration is missing or invalid.
          </p>
          <Button onClick={handleReturnToQuickMatch} size="lg" className="neon-button-primary">
            <Home className="mr-2 h-5 w-5" />
            Return to Quick Match
          </Button>
        </div>
      </div>
    );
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
          touchInput={touchInput}
          keyboardInput={keyboardInput}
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

      {isTouchDevice && !showEndScreen && !isPaused && (
        <TouchControls
          joystickTouchId={joystickTouchId}
          buttonTouches={buttonTouches}
          onJoystickMove={updateJoystick}
          onJoystickEnd={resetJoystick}
          onButtonPress={updateButton}
          buttonStates={{
            A: touchInput.buttonA,
            B: touchInput.buttonB,
            C: touchInput.buttonC,
          }}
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
