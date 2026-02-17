export default function Goals() {
  return (
    <>
      <group position={[0, 0, -24]}>
        <mesh position={[-3.5, 1.2, 0]}>
          <boxGeometry args={[0.1, 2.4, 0.1]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[3.5, 1.2, 0]}>
          <boxGeometry args={[0.1, 2.4, 0.1]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 2.4, 0]}>
          <boxGeometry args={[7, 0.1, 0.1]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 1.2, 0.5]}>
          <planeGeometry args={[7, 2.4]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.3} side={2} />
        </mesh>
      </group>

      <group position={[0, 0, 24]}>
        <mesh position={[-3.5, 1.2, 0]}>
          <boxGeometry args={[0.1, 2.4, 0.1]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[3.5, 1.2, 0]}>
          <boxGeometry args={[0.1, 2.4, 0.1]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 2.4, 0]}>
          <boxGeometry args={[7, 0.1, 0.1]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0, 1.2, -0.5]}>
          <planeGeometry args={[7, 2.4]} />
          <meshStandardMaterial color="#ffffff" transparent opacity={0.3} side={2} />
        </mesh>
      </group>
    </>
  );
}
