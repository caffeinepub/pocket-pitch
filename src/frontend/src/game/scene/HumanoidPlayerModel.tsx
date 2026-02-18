import { useMemo } from 'react';
import * as THREE from 'three';

interface HumanoidPlayerModelProps {
  color: string;
  secondaryColor?: string;
}

export default function HumanoidPlayerModel({ color, secondaryColor }: HumanoidPlayerModelProps) {
  const materials = useMemo(() => {
    return {
      body: new THREE.MeshStandardMaterial({ color, metalness: 0.3, roughness: 0.7 }),
      secondary: new THREE.MeshStandardMaterial({ 
        color: secondaryColor || color, 
        metalness: 0.3, 
        roughness: 0.7 
      }),
      skin: new THREE.MeshStandardMaterial({ 
        color: '#d4a574', 
        metalness: 0.1, 
        roughness: 0.9 
      }),
    };
  }, [color, secondaryColor]);

  return (
    <group>
      {/* Legs */}
      <mesh position={[-0.18, 0.45, 0]} castShadow material={materials.secondary}>
        <capsuleGeometry args={[0.12, 0.7, 8, 16]} />
      </mesh>
      <mesh position={[0.18, 0.45, 0]} castShadow material={materials.secondary}>
        <capsuleGeometry args={[0.12, 0.7, 8, 16]} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 1.15, 0]} castShadow material={materials.body}>
        <boxGeometry args={[0.55, 0.75, 0.32]} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.7, 0]} castShadow material={materials.skin}>
        <sphereGeometry args={[0.22, 16, 16]} />
      </mesh>

      {/* Arms */}
      <mesh position={[-0.38, 1.15, 0]} rotation={[0, 0, 0.2]} castShadow material={materials.body}>
        <capsuleGeometry args={[0.09, 0.55, 8, 16]} />
      </mesh>
      <mesh position={[0.38, 1.15, 0]} rotation={[0, 0, -0.2]} castShadow material={materials.body}>
        <capsuleGeometry args={[0.09, 0.55, 8, 16]} />
      </mesh>

      {/* Feet */}
      <mesh position={[-0.18, 0.08, 0.1]} castShadow material={materials.secondary}>
        <boxGeometry args={[0.14, 0.12, 0.24]} />
      </mesh>
      <mesh position={[0.18, 0.08, 0.1]} castShadow material={materials.secondary}>
        <boxGeometry args={[0.14, 0.12, 0.24]} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 1.5, 0]} castShadow material={materials.skin}>
        <cylinderGeometry args={[0.08, 0.08, 0.15, 8]} />
      </mesh>
    </group>
  );
}
