import { useState, useEffect, useRef, useCallback } from 'react';

interface TouchInput {
  joystick: { x: number; y: number };
  buttonA: boolean;
  buttonB: boolean;
  buttonC: boolean;
}

export function useTouchControls(isActive: boolean) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [touchInput, setTouchInput] = useState<TouchInput>({
    joystick: { x: 0, y: 0 },
    buttonA: false,
    buttonB: false,
    buttonC: false,
  });

  const joystickTouchId = useRef<number | null>(null);
  const buttonTouches = useRef<Map<number, 'A' | 'B' | 'C'>>(new Map());

  useEffect(() => {
    const hasTouchSupport = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    setIsTouchDevice(hasTouchSupport);
  }, []);

  const updateJoystick = useCallback((x: number, y: number) => {
    setTouchInput((prev) => ({
      ...prev,
      joystick: { x, y },
    }));
  }, []);

  const updateButton = useCallback((button: 'A' | 'B' | 'C', pressed: boolean) => {
    setTouchInput((prev) => ({
      ...prev,
      [`button${button}`]: pressed,
    }));
  }, []);

  const resetJoystick = useCallback(() => {
    joystickTouchId.current = null;
    setTouchInput((prev) => ({
      ...prev,
      joystick: { x: 0, y: 0 },
    }));
  }, []);

  useEffect(() => {
    if (!isActive || !isTouchDevice) return;

    return () => {
      joystickTouchId.current = null;
      buttonTouches.current.clear();
      setTouchInput({
        joystick: { x: 0, y: 0 },
        buttonA: false,
        buttonB: false,
        buttonC: false,
      });
    };
  }, [isActive, isTouchDevice]);

  return {
    isTouchDevice,
    touchInput,
    joystickTouchId,
    buttonTouches,
    updateJoystick,
    updateButton,
    resetJoystick,
  };
}
