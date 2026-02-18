import { useRef, useEffect } from 'react';

interface TouchControlsProps {
  joystickTouchId: React.MutableRefObject<number | null>;
  buttonTouches: React.MutableRefObject<Map<number, 'A' | 'B' | 'C'>>;
  onJoystickMove: (x: number, y: number) => void;
  onJoystickEnd: () => void;
  onButtonPress: (button: 'A' | 'B' | 'C', pressed: boolean) => void;
  buttonStates?: {
    A: boolean;
    B: boolean;
    C: boolean;
  };
}

export default function TouchControls({
  joystickTouchId,
  buttonTouches,
  onJoystickMove,
  onJoystickEnd,
  onButtonPress,
  buttonStates,
}: TouchControlsProps) {
  const joystickBaseRef = useRef<HTMLDivElement>(null);
  const joystickThumbRef = useRef<HTMLDivElement>(null);
  const buttonARef = useRef<HTMLDivElement>(null);
  const buttonBRef = useRef<HTMLDivElement>(null);
  const buttonCRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      
      Array.from(e.changedTouches).forEach((touch) => {
        const target = document.elementFromPoint(touch.clientX, touch.clientY);
        
        if (joystickBaseRef.current?.contains(target as Node) && joystickTouchId.current === null) {
          joystickTouchId.current = touch.identifier;
          handleJoystickMove(touch);
        } else if (buttonARef.current?.contains(target as Node)) {
          buttonTouches.current.set(touch.identifier, 'A');
          onButtonPress('A', true);
        } else if (buttonBRef.current?.contains(target as Node)) {
          buttonTouches.current.set(touch.identifier, 'B');
          onButtonPress('B', true);
        } else if (buttonCRef.current?.contains(target as Node)) {
          buttonTouches.current.set(touch.identifier, 'C');
          onButtonPress('C', true);
        }
      });
    };

    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      
      Array.from(e.changedTouches).forEach((touch) => {
        if (touch.identifier === joystickTouchId.current) {
          handleJoystickMove(touch);
        }
      });
    };

    const handleTouchEnd = (e: TouchEvent) => {
      e.preventDefault();
      
      Array.from(e.changedTouches).forEach((touch) => {
        if (touch.identifier === joystickTouchId.current) {
          joystickTouchId.current = null;
          onJoystickEnd();
          if (joystickThumbRef.current) {
            joystickThumbRef.current.style.transform = 'translate(0px, 0px)';
          }
        }
        
        const button = buttonTouches.current.get(touch.identifier);
        if (button) {
          onButtonPress(button, false);
          buttonTouches.current.delete(touch.identifier);
        }
      });
    };

    const handleJoystickMove = (touch: Touch) => {
      if (!joystickBaseRef.current) return;
      
      const rect = joystickBaseRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = touch.clientX - centerX;
      const deltaY = touch.clientY - centerY;
      
      const maxDistance = rect.width / 2;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
      
      let normalizedX = deltaX / maxDistance;
      let normalizedY = deltaY / maxDistance;
      
      if (distance > maxDistance) {
        const angle = Math.atan2(deltaY, deltaX);
        normalizedX = Math.cos(angle);
        normalizedY = Math.sin(angle);
      }
      
      normalizedX = Math.max(-1, Math.min(1, normalizedX));
      normalizedY = Math.max(-1, Math.min(1, normalizedY));
      
      onJoystickMove(normalizedX, normalizedY);
      
      if (joystickThumbRef.current) {
        const thumbX = normalizedX * (maxDistance * 0.6);
        const thumbY = normalizedY * (maxDistance * 0.6);
        joystickThumbRef.current.style.transform = `translate(${thumbX}px, ${thumbY}px)`;
      }
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: false });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: false });
    document.addEventListener('touchcancel', handleTouchEnd, { passive: false });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [joystickTouchId, buttonTouches, onJoystickMove, onJoystickEnd, onButtonPress]);

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {/* Joystick */}
      <div className="absolute bottom-8 left-8 pointer-events-auto">
        <div
          ref={joystickBaseRef}
          className="relative w-32 h-32 neon-joystick-base"
          style={{
            backgroundImage: 'url(/assets/generated/touch-joystick-base.dim_512x512.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        >
          <div
            ref={joystickThumbRef}
            className="absolute top-1/2 left-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 neon-joystick-thumb transition-none"
            style={{
              backgroundImage: 'url(/assets/generated/touch-joystick-thumb.dim_256x256.png)',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
            }}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute bottom-8 right-8 flex gap-4 pointer-events-auto">
        <div
          ref={buttonCRef}
          className={`w-16 h-16 neon-button transition-opacity ${buttonStates?.C ? 'opacity-100' : 'opacity-70'}`}
          style={{
            backgroundImage: 'url(/assets/generated/touch-button-c.dim_256x256.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        <div
          ref={buttonBRef}
          className={`w-16 h-16 neon-button transition-opacity ${buttonStates?.B ? 'opacity-100' : 'opacity-70'}`}
          style={{
            backgroundImage: 'url(/assets/generated/touch-button-b.dim_256x256.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
        <div
          ref={buttonARef}
          className={`w-16 h-16 neon-button transition-opacity ${buttonStates?.A ? 'opacity-100' : 'opacity-70'}`}
          style={{
            backgroundImage: 'url(/assets/generated/touch-button-a.dim_256x256.png)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
          }}
        />
      </div>
    </div>
  );
}
