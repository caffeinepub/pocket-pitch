import { useState, useEffect, useCallback } from 'react';

export interface KeyboardInput {
  player1: {
    movement: { x: number; y: number };
    actionA: boolean;
    actionB: boolean;
    actionC: boolean;
  };
  player2: {
    movement: { x: number; y: number };
    actionA: boolean;
    actionB: boolean;
    actionC: boolean;
  };
}

export function useKeyboardControls(isPvP: boolean, isActive: boolean): KeyboardInput {
  const [keyboardInput, setKeyboardInput] = useState<KeyboardInput>({
    player1: {
      movement: { x: 0, y: 0 },
      actionA: false,
      actionB: false,
      actionC: false,
    },
    player2: {
      movement: { x: 0, y: 0 },
      actionA: false,
      actionB: false,
      actionC: false,
    },
  });

  useEffect(() => {
    if (!isActive) {
      setKeyboardInput({
        player1: {
          movement: { x: 0, y: 0 },
          actionA: false,
          actionB: false,
          actionC: false,
        },
        player2: {
          movement: { x: 0, y: 0 },
          actionA: false,
          actionB: false,
          actionC: false,
        },
      });
      return;
    }

    const keys: Record<string, boolean> = {};

    const updateInput = () => {
      const p1x = (keys['d'] ? 1 : 0) - (keys['a'] ? 1 : 0);
      const p1y = (keys['s'] ? 1 : 0) - (keys['w'] ? 1 : 0);
      
      const p2x = isPvP ? ((keys['arrowright'] ? 1 : 0) - (keys['arrowleft'] ? 1 : 0)) : 0;
      const p2y = isPvP ? ((keys['arrowdown'] ? 1 : 0) - (keys['arrowup'] ? 1 : 0)) : 0;

      setKeyboardInput({
        player1: {
          movement: { x: p1x, y: p1y },
          actionA: keys['q'] || false,
          actionB: keys['e'] || false,
          actionC: keys['shift'] || false,
        },
        player2: {
          movement: { x: p2x, y: p2y },
          actionA: keys['1'] || false,
          actionB: keys['2'] || false,
          actionC: keys['3'] || false,
        },
      });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (!keys[key]) {
        keys[key] = true;
        updateInput();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (keys[key]) {
        keys[key] = false;
        updateInput();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isPvP, isActive]);

  return keyboardInput;
}
