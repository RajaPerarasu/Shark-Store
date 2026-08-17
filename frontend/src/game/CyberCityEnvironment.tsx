import React from 'react';

interface CyberCityEnvironmentProps {
  objectivePosition: [number, number, number];
  isTerminalHacked: boolean;
}

export const CyberCityEnvironment: React.FC<CyberCityEnvironmentProps> = ({
  objectivePosition,
  isTerminalHacked,
}) => {
  return (
    <group>
      {/* 1. Main Ground / Cyber Asphalt Floor */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#090d16" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Ground Grid Markings */}
      <gridHelper args={[120, 60, "#00f0ff", "#1e293b"]} position={[0, 0.01, 0]} />

      {/* 2. City Skyscraper Buildings Block Layout */}
      
      {/* Sector A - West Tower */}
      <mesh position={[-25, 12, -15]} castShadow receiveShadow>
        <boxGeometry args={[18, 24, 25]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.8} />
      </mesh>
      {/* Neon Sign on West Tower */}
      <mesh position={[-15.9, 18, -15]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[12, 3]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>

      {/* Sector B - East Tower */}
      <mesh position={[25, 15, -20]} castShadow receiveShadow>
        <boxGeometry args={[20, 30, 22]} />
        <meshStandardMaterial color="#0b1329" roughness={0.3} metalness={0.85} />
      </mesh>
      {/* Neon Billboard East */}
      <mesh position={[14.9, 20, -20]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[14, 4]} />
        <meshBasicMaterial color="#a855f7" />
      </mesh>

      {/* Sector C - North HQ Mainframe Fortress */}
      <mesh position={[0, 18, -45]} castShadow receiveShadow>
        <boxGeometry args={[50, 36, 18]} />
        <meshStandardMaterial color="#070a14" roughness={0.2} metalness={0.9} />
      </mesh>

      {/* Sector D - South Perimeter Checkpoint */}
      <mesh position={[-20, 6, 25]} castShadow receiveShadow>
        <boxGeometry args={[16, 12, 16]} />
        <meshStandardMaterial color="#111827" roughness={0.4} />
      </mesh>
      <mesh position={[20, 6, 25]} castShadow receiveShadow>
        <boxGeometry args={[16, 12, 16]} />
        <meshStandardMaterial color="#111827" roughness={0.4} />
      </mesh>

      {/* 3. Skybridge Walkway connecting Towers */}
      <mesh position={[0, 16, -17]} castShadow receiveShadow>
        <boxGeometry args={[32, 2.5, 4]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
      </mesh>
      <pointLight position={[0, 15, -17]} color="#00f0ff" intensity={4} distance={15} />

      {/* 4. Tactical Cover Barriers scattered in combat arena */}
      {/* Cover Group 1 */}
      <mesh position={[-6, 0.75, -5]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 1.5, 1]} />
        <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.6} />
      </mesh>
      <mesh position={[6, 0.75, -5]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 1.5, 1]} />
        <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.6} />
      </mesh>

      {/* Cover Group 2 */}
      <mesh position={[-12, 1, -18]} castShadow receiveShadow>
        <boxGeometry args={[4, 2, 2]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} />
      </mesh>
      <mesh position={[12, 1, -18]} castShadow receiveShadow>
        <boxGeometry args={[4, 2, 2]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} />
      </mesh>

      {/* Cover Group 3 - Center Barriers */}
      <mesh position={[0, 0.75, -12]} castShadow receiveShadow>
        <boxGeometry args={[5, 1.5, 1.2]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.3} />
      </mesh>

      {/* 5. Streetlamps with Dynamic Cyber Spotlights */}
      {[
        [-10, 0, -2],
        [10, 0, -2],
        [-10, 0, -25],
        [10, 0, -25],
      ].map((pos, idx) => (
        <group key={idx} position={pos as [number, number, number]}>
          <mesh position={[0, 4, 0]}>
            <cylinderGeometry args={[0.08, 0.12, 8, 16]} />
            <meshStandardMaterial color="#0f172a" metalness={0.9} />
          </mesh>
          <mesh position={[0, 8, 0.5]}>
            <boxGeometry args={[0.3, 0.2, 0.8]} />
            <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={2} />
          </mesh>
          <spotLight
            position={[0, 7.9, 0.5]}
            target-position={[0, 0, 3]}
            color="#00f0ff"
            intensity={8}
            angle={Math.PI / 4}
            penumbra={0.5}
            castShadow
          />
        </group>
      ))}

      {/* 6. Interactive Objective Terminal Node (Mission Goal) */}
      <group position={objectivePosition}>
        {/* Terminal Base */}
        <mesh position={[0, 1.2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.8, 1.1, 2.4, 8]} />
          <meshStandardMaterial color="#020617" metalness={0.95} roughness={0.1} />
        </mesh>
        
        {/* Holographic Core Screen */}
        <mesh position={[0, 2.6, 0]}>
          <octahedronGeometry args={[0.55]} />
          <meshBasicMaterial color={isTerminalHacked ? "#10b981" : "#00f0ff"} wireframe />
        </mesh>

        {/* Dynamic Holographic Light Beacon */}
        <pointLight
          position={[0, 2.6, 0]}
          color={isTerminalHacked ? "#10b981" : "#00f0ff"}
          intensity={isTerminalHacked ? 6 : 12}
          distance={12}
        />

        {/* Ring Aura on floor */}
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.5, 1.8, 32]} />
          <meshBasicMaterial color={isTerminalHacked ? "#10b981" : "#00f0ff"} transparent opacity={0.8} />
        </mesh>
      </group>

      {/* Arena Boundary Walls */}
      <mesh position={[0, 10, -55]}>
        <boxGeometry args={[110, 20, 2]} />
        <meshStandardMaterial color="#030712" transparent opacity={0.9} />
      </mesh>
    </group>
  );
};
