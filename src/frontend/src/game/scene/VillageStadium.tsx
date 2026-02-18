import * as THREE from 'three';

export default function VillageStadium() {
  const houseMaterial = new THREE.MeshStandardMaterial({ 
    color: '#8B6F47',
    roughness: 0.9,
    metalness: 0.1,
  });

  const roofMaterial = new THREE.MeshStandardMaterial({ 
    color: '#654321',
    roughness: 0.8,
    metalness: 0.1,
  });

  const windowMaterial = new THREE.MeshStandardMaterial({ 
    color: '#2a2a2a',
    roughness: 0.3,
    metalness: 0.2,
  });

  const House = ({ position }: { position: [number, number, number] }) => (
    <group position={position}>
      <mesh position={[0, 1.5, 0]} castShadow material={houseMaterial}>
        <boxGeometry args={[3, 3, 3]} />
      </mesh>
      
      <mesh position={[0, 3.5, 0]} rotation={[0, Math.PI / 4, 0]} castShadow material={roofMaterial}>
        <coneGeometry args={[2.5, 1.5, 4]} />
      </mesh>
      
      <mesh position={[-0.8, 1.5, 1.51]} material={windowMaterial}>
        <boxGeometry args={[0.6, 0.6, 0.05]} />
      </mesh>
      <mesh position={[0.8, 1.5, 1.51]} material={windowMaterial}>
        <boxGeometry args={[0.6, 0.6, 0.05]} />
      </mesh>
    </group>
  );

  return (
    <group>
      <House position={[-35, 0, -30]} />
      <House position={[-25, 0, -32]} />
      <House position={[-15, 0, -31]} />
      <House position={[-5, 0, -33]} />
      <House position={[5, 0, -32]} />
      <House position={[15, 0, -31]} />
      <House position={[25, 0, -33]} />
      <House position={[35, 0, -30]} />

      <House position={[-35, 0, 30]} />
      <House position={[-25, 0, 32]} />
      <House position={[-15, 0, 31]} />
      <House position={[-5, 0, 33]} />
      <House position={[5, 0, 32]} />
      <House position={[15, 0, 31]} />
      <House position={[25, 0, 33]} />
      <House position={[35, 0, 30]} />

      <House position={[-38, 0, -20]} />
      <House position={[-40, 0, -10]} />
      <House position={[-39, 0, 0]} />
      <House position={[-40, 0, 10]} />
      <House position={[-38, 0, 20]} />

      <House position={[38, 0, -20]} />
      <House position={[40, 0, -10]} />
      <House position={[39, 0, 0]} />
      <House position={[40, 0, 10]} />
      <House position={[38, 0, 20]} />
    </group>
  );
}
