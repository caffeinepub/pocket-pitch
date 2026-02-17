import { usePlane } from '@react-three/cannon';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface PitchProps {
  theme: string;
}

export default function Pitch({ theme }: PitchProps) {
  const [ref] = usePlane(() => ({
    rotation: [-Math.PI / 2, 0, 0],
    position: [0, 0, 0],
    material: { friction: 0.3, restitution: 0.1 },
  }));

  const grassTexture = useTexture('/assets/generated/pitch-grass-texture.dim_1024x1024.png');
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(4, 6);

  return (
    <group>
      <mesh ref={ref as any} receiveShadow>
        <planeGeometry args={[60, 90]} />
        <meshStandardMaterial map={grassTexture} />
      </mesh>

      <lineSegments>
        <edgesGeometry args={[new THREE.PlaneGeometry(60, 90)]} />
        <lineBasicMaterial color="#ffffff" linewidth={2} />
      </lineSegments>

      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[9, 9.2, 64]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      <mesh position={[0, 0.01, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 0.2]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>

      <mesh position={[0, 0.01, -22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 0.2]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 0.01, 22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 0.2]} />
        <meshBasicMaterial color="#ffffff" />
      </mesh>
    </group>
  );
}
