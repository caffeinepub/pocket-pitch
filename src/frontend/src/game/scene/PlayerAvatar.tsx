import { useCylinder } from '@react-three/cannon';

interface PlayerAvatarProps {
  position: [number, number, number];
  color: string;
  secondaryColor: string;
  pattern: string;
}

export default function PlayerAvatar({ position, color, secondaryColor, pattern }: PlayerAvatarProps) {
  const [ref] = useCylinder(() => ({
    mass: 70,
    position: [position[0], 1, position[2]],
    args: [0.5, 0.5, 2, 16],
    material: { friction: 0.5, restitution: 0.1 },
  }));

  return (
    <mesh ref={ref as any} castShadow>
      <cylinderGeometry args={[0.5, 0.5, 2, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
}
