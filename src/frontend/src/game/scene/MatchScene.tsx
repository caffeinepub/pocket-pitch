import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import Pitch from './Pitch';
import Goals from './Goals';
import Ball from './Ball';
import PlayerAvatar from './PlayerAvatar';
import VillageStadium from './VillageStadium';
import { getCustomization } from '@/data/customization/customizationManager';
import { getTeam } from '@/data/team/teamManager';
import * as THREE from 'three';
import type { KeyboardInput } from '../input/useKeyboardControls';

interface MatchSceneProps {
  matchState: any;
  onGoal: (team: 'home' | 'away') => void;
  onOutOfBounds: () => void;
  isPaused: boolean;
  touchInput?: { joystick: { x: number; y: number }; buttonA: boolean; buttonB: boolean; buttonC: boolean };
  keyboardInput?: KeyboardInput;
}

export default function MatchScene({ 
  matchState, 
  onGoal, 
  onOutOfBounds, 
  isPaused,
  touchInput,
  keyboardInput
}: MatchSceneProps) {
  const { camera } = useThree();
  const ballRef = useRef<any>(null);
  const player1Ref = useRef<any>(null);
  const player2Ref = useRef<any>(null);
  const player3Ref = useRef<any>(null);
  const player4Ref = useRef<any>(null);
  
  const customization = getCustomization();
  const team = getTeam();

  useFrame(() => {
    if (ballRef.current && !isPaused) {
      const ballPos = new THREE.Vector3();
      ballRef.current.getWorldPosition(ballPos);

      const targetPos = new THREE.Vector3(ballPos.x, 15, ballPos.z + 20);
      camera.position.lerp(targetPos, 0.05);
      camera.lookAt(ballPos.x, 0, ballPos.z);

      if (ballPos.z < -25) {
        onGoal('away');
      } else if (ballPos.z > 25) {
        onGoal('home');
      }

      if (Math.abs(ballPos.x) > 35 || Math.abs(ballPos.z) > 30) {
        onOutOfBounds();
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[20, 30, 10]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <hemisphereLight args={['#87CEEB', '#6B8E23', 0.5]} />

      <VillageStadium />

      <Physics gravity={[0, -20, 0]} isPaused={isPaused}>
        <Pitch theme={customization.pitch.theme} />
        <Goals />
        <Ball ref={ballRef} />

        <PlayerAvatar
          ref={player1Ref}
          position={[-5, 0, 10]}
          color={customization.kit.primaryColor}
          secondaryColor={customization.kit.secondaryColor}
          pattern={customization.kit.pattern}
          movementInput={touchInput?.joystick || keyboardInput?.player1.movement}
          actionA={touchInput?.buttonA || keyboardInput?.player1.actionA || false}
          actionB={touchInput?.buttonB || keyboardInput?.player1.actionB || false}
          actionC={touchInput?.buttonC || keyboardInput?.player1.actionC || false}
          isPaused={isPaused}
          ballRef={ballRef}
        />
        <PlayerAvatar
          ref={player2Ref}
          position={[5, 0, 10]}
          color={customization.kit.primaryColor}
          secondaryColor={customization.kit.secondaryColor}
          pattern={customization.kit.pattern}
          movementInput={keyboardInput?.player2.movement}
          actionA={keyboardInput?.player2.actionA || false}
          actionB={keyboardInput?.player2.actionB || false}
          actionC={keyboardInput?.player2.actionC || false}
          isPaused={isPaused}
          ballRef={ballRef}
        />
        <PlayerAvatar
          ref={player3Ref}
          position={[-5, 0, -10]}
          color="#ff0000"
          secondaryColor="#ffffff"
          pattern="solid"
          isPaused={isPaused}
          ballRef={ballRef}
        />
        <PlayerAvatar
          ref={player4Ref}
          position={[5, 0, -10]}
          color="#ff0000"
          secondaryColor="#ffffff"
          pattern="solid"
          isPaused={isPaused}
          ballRef={ballRef}
        />
      </Physics>
    </>
  );
}
