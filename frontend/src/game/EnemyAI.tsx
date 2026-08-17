import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';

export interface EnemyData {
  id: string;
  type: 'Soldier' | 'Heavy' | 'Elite' | 'Boss';
  position: [number, number, number];
  rotation: number;
  health: number;
  maxHealth: number;
  isDead: boolean;
  state: 'patrol' | 'chase' | 'attack';
}

interface EnemyAIProps {
  enemy: EnemyData;
  playerPos: [number, number, number];
  onEnemyHit: (id: string, damage: number) => void;
}

export const EnemyAI: React.FC<EnemyAIProps> = ({ enemy, playerPos }) => {
  const meshRef = useRef<THREE.Group>(null);
  const healthPercent = Math.max(0, (enemy.health / enemy.maxHealth) * 100);

  // Animate enemy body hover/movement posture
  useFrame((state) => {
    if (!meshRef.current || enemy.isDead) return;
    const time = state.clock.getElapsedTime();

    // Face towards player when chasing or attacking
    if (enemy.state === 'chase' || enemy.state === 'attack') {
      const dx = playerPos[0] - enemy.position[0];
      const dz = playerPos[2] - enemy.position[2];
      const targetAngle = Math.atan2(dx, dz);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetAngle, 0.1);
    } else {
      meshRef.current.rotation.y = enemy.rotation + Math.sin(time) * 0.3;
    }

    // Floating animation for Boss
    if (enemy.type === 'Boss') {
      meshRef.current.position.y = enemy.position[1] + Math.sin(time * 3) * 0.25;
    } else {
      meshRef.current.position.set(enemy.position[0], enemy.position[1], enemy.position[2]);
    }
  });

  if (enemy.isDead) {
    return (
      <group position={enemy.position}>
        {/* Disintegrated Wreckage */}
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.2, 0.2, 1.2]} />
          <meshStandardMaterial color="#1e293b" roughness={0.9} />
        </mesh>
      </group>
    );
  }

  // Visual Styling depending on Enemy Type
  const isBoss = enemy.type === 'Boss';
  const isHeavy = enemy.type === 'Heavy';
  const isElite = enemy.type === 'Elite';

  const bodyColor = isBoss ? '#7c3aed' : isHeavy ? '#dc2626' : isElite ? '#0284c7' : '#475569';
  const eyeColor = isBoss ? '#ec4899' : isHeavy ? '#f87171' : isElite ? '#38bdf8' : '#e2e8f0';

  const scaleMultiplier = isBoss ? 2.2 : isHeavy ? 1.4 : isElite ? 1.1 : 1.0;

  return (
    <group ref={meshRef} position={enemy.position} scale={[scaleMultiplier, scaleMultiplier, scaleMultiplier]}>
      {/* Enemy 3D Model Mesh */}
      <group>
        {/* Torso */}
        <mesh position={[0, 1.1, 0]} castShadow>
          <boxGeometry args={[0.5, 0.7, 0.35]} />
          <meshStandardMaterial color={bodyColor} metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Head / Cyber Visor */}
        <mesh position={[0, 1.65, 0]} castShadow>
          <boxGeometry args={[0.3, 0.3, 0.3]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} />
        </mesh>
        {/* Glowing Visor Eye */}
        <mesh position={[0, 1.68, 0.16]}>
          <boxGeometry args={[0.22, 0.08, 0.04]} />
          <meshStandardMaterial color={eyeColor} emissive={eyeColor} emissiveIntensity={3} />
        </mesh>

        {/* Shoulder Pauldrons */}
        <mesh position={[-0.32, 1.35, 0]}>
          <boxGeometry args={[0.18, 0.22, 0.22]} />
          <meshStandardMaterial color="#020617" metalness={0.9} />
        </mesh>
        <mesh position={[0.32, 1.35, 0]}>
          <boxGeometry args={[0.18, 0.22, 0.22]} />
          <meshStandardMaterial color="#020617" metalness={0.9} />
        </mesh>

        {/* Weapon Arm */}
        <group position={[0.32, 1.1, 0.2]}>
          <mesh position={[0, 0, 0.15]}>
            <boxGeometry args={[0.1, 0.1, 0.6]} />
            <meshStandardMaterial color="#020617" metalness={1} />
          </mesh>
          <pointLight position={[0, 0, 0.5]} color={eyeColor} intensity={enemy.state === 'attack' ? 4 : 0} distance={3} />
        </group>

        {/* Legs */}
        <mesh position={[-0.14, 0.4, 0]}>
          <cylinderGeometry args={[0.08, 0.07, 0.8, 16]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0.14, 0.4, 0]}>
          <cylinderGeometry args={[0.08, 0.07, 0.8, 16]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>

        {/* Boss Energy Ring Aura */}
        {isBoss && (
          <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[1.2, 1.5, 32]} />
            <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
          </mesh>
        )}
      </group>

      {/* Floating Overhead Health Bar */}
      {!isBoss && (
        <Html position={[0, 2.2, 0]} center distanceFactor={15}>
          <div className="w-20 bg-slate-950/90 border border-slate-700/80 p-0.5 rounded shadow-lg pointer-events-none">
            <div className="flex justify-between items-center text-[9px] font-bold text-slate-300 px-1 mb-0.5">
              <span>{enemy.type}</span>
              <span>{Math.ceil(enemy.health)}</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-150 ${
                  healthPercent > 50 ? 'bg-emerald-500' : healthPercent > 20 ? 'bg-amber-500' : 'bg-rose-600'
                }`}
                style={{ width: `${healthPercent}%` }}
              />
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};
