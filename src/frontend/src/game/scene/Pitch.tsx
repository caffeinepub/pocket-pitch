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

  const villageTexture = useTexture('/assets/generated/pitch-village-texture.dim_1024x1024.png');
  villageTexture.wrapS = villageTexture.wrapT = THREE.RepeatWrapping;
  villageTexture.repeat.set(4, 6);

  return (
    <group>
      <mesh ref={ref as any} receiveShadow>
        <planeGeometry args={[60, 90]} />
        <meshStandardMaterial map={villageTexture} />
      </mesh>

      <lineSegments position={[0, 0.02, 0]}>
        <edgesGeometry args={[new THREE.PlaneGeometry(60, 90)]} />
        <lineBasicMaterial color="#ffffff" linewidth={2} />
      </lineSegments>

      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[9, 9.3, 64]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>

      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[60, 0.25]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>

      <mesh position={[0, 0.02, -22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 0.25]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[0, 0.02, 22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 0.25]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>

      <mesh position={[-20, 0.02, -22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.25, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[20, 0.02, -22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.25, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[-20, 0.02, 22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.25, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
      <mesh position={[20, 0.02, 22]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.25, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}
