import { forwardRef } from 'react';
import { useSphere } from '@react-three/cannon';

const Ball = forwardRef<any>((props, ref) => {
  const [sphereRef] = useSphere(() => ({
    mass: 0.45,
    position: [0, 1, 0],
    args: [0.5],
    material: { friction: 0.4, restitution: 0.6 },
  }));

  return (
    <mesh ref={(node) => {
      (sphereRef as any).current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) (ref as any).current = node;
    }} castShadow>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial color="#ffffff" />
    </mesh>
  );
});

Ball.displayName = 'Ball';

export default Ball;
