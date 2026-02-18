import { forwardRef, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useCylinder } from '@react-three/cannon';
import HumanoidPlayerModel from './HumanoidPlayerModel';
import * as THREE from 'three';

interface PlayerAvatarProps {
  position: [number, number, number];
  color: string;
  secondaryColor: string;
  pattern: string;
  movementInput?: { x: number; y: number };
  actionA?: boolean;
  actionB?: boolean;
  actionC?: boolean;
  isPaused?: boolean;
  ballRef?: React.MutableRefObject<any>;
}

const PlayerAvatar = forwardRef<any, PlayerAvatarProps>(({ 
  position, 
  color, 
  secondaryColor, 
  pattern,
  movementInput,
  actionA = false,
  actionB = false,
  actionC = false,
  isPaused = false,
  ballRef
}, ref) => {
  const [physicsRef, api] = useCylinder(() => ({
    mass: 70,
    position: [position[0], 1, position[2]],
    args: [0.5, 0.5, 2, 16],
    material: { friction: 0.5, restitution: 0.1 },
  }));

  const velocityRef = useRef<THREE.Vector3>(new THREE.Vector3());
  const positionRef = useRef<THREE.Vector3>(new THREE.Vector3(position[0], 1, position[2]));
  const sprintMultiplier = useRef(1);
  const lastKickTime = useRef(0);

  useEffect(() => {
    const unsubscribeVel = api.velocity.subscribe((v) => {
      velocityRef.current.set(v[0], v[1], v[2]);
    });
    const unsubscribePos = api.position.subscribe((p) => {
      positionRef.current.set(p[0], p[1], p[2]);
    });

    return () => {
      unsubscribeVel();
      unsubscribePos();
    };
  }, [api]);

  useFrame(() => {
    if (isPaused || !movementInput) return;

    const moveSpeed = 8;
    const sprint = actionC ? 1.5 : 1;
    sprintMultiplier.current = sprint;

    const targetVelX = movementInput.x * moveSpeed * sprint;
    const targetVelZ = movementInput.y * moveSpeed * sprint;

    const currentVel = velocityRef.current;
    const dampingFactor = movementInput.x === 0 && movementInput.y === 0 ? 0.85 : 0.9;

    const newVelX = currentVel.x * dampingFactor + targetVelX * (1 - dampingFactor);
    const newVelZ = currentVel.z * dampingFactor + targetVelZ * (1 - dampingFactor);

    api.velocity.set(newVelX, currentVel.y, newVelZ);

    if (actionA && ballRef?.current) {
      const now = Date.now();
      if (now - lastKickTime.current > 500) {
        lastKickTime.current = now;
        
        const ballPos = new THREE.Vector3();
        ballRef.current.getWorldPosition(ballPos);
        const playerPos = positionRef.current;
        
        const distance = playerPos.distanceTo(ballPos);
        if (distance < 2) {
          const direction = new THREE.Vector3()
            .subVectors(ballPos, playerPos)
            .normalize();
          
          const kickForce = 15;
          ballRef.current.api?.applyImpulse(
            [direction.x * kickForce, 3, direction.z * kickForce],
            [0, 0, 0]
          );
        }
      }
    }

    if (actionB && ballRef?.current) {
      const now = Date.now();
      if (now - lastKickTime.current > 500) {
        lastKickTime.current = now;
        
        const ballPos = new THREE.Vector3();
        ballRef.current.getWorldPosition(ballPos);
        const playerPos = positionRef.current;
        
        const distance = playerPos.distanceTo(ballPos);
        if (distance < 2) {
          const direction = new THREE.Vector3()
            .subVectors(ballPos, playerPos)
            .normalize();
          
          const passForce = 8;
          ballRef.current.api?.applyImpulse(
            [direction.x * passForce, 1, direction.z * passForce],
            [0, 0, 0]
          );
        }
      }
    }
  });

  useEffect(() => {
    if (!movementInput || (movementInput.x === 0 && movementInput.y === 0)) {
      const currentVel = velocityRef.current;
      api.velocity.set(currentVel.x * 0.5, currentVel.y, currentVel.z * 0.5);
    }
  }, [movementInput, api]);

  return (
    <group ref={physicsRef as any}>
      <HumanoidPlayerModel color={color} secondaryColor={secondaryColor} />
    </group>
  );
});

PlayerAvatar.displayName = 'PlayerAvatar';

export default PlayerAvatar;
