import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PlayerCharacterProps {
  position: [number, number, number];
  rotation: number; // Y-axis rotation in radians
  animState: 'idle' | 'walk' | 'run' | 'sprint' | 'jump' | 'crouch' | 'aim' | 'shoot' | 'reload' | 'hit' | 'death';
  isAiming: boolean;
  isShooting: boolean;
  currentWeapon?: string;
}

export const PlayerCharacter: React.FC<PlayerCharacterProps> = ({
  position,
  rotation,
  animState,
  isAiming,
  isShooting,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Mesh>(null);
  const rightLegRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const spineRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const muzzleFlashRef = useRef<THREE.PointLight>(null);

  // Animate procedural bones for human movement states
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    // Smooth position and rotation updates
    groupRef.current.position.set(position[0], position[1], position[2]);
    groupRef.current.rotation.y = rotation;

    // Leg & Arm Animation Speeds based on movement state
    let legSpeed = 0;
    let legAmp = 0;

    if (animState === 'walk') {
      legSpeed = 8;
      legAmp = 0.4;
    } else if (animState === 'run') {
      legSpeed = 12;
      legAmp = 0.7;
    } else if (animState === 'sprint') {
      legSpeed = 16;
      legAmp = 0.95;
    }

    if (leftLegRef.current && rightLegRef.current) {
      if (legSpeed > 0) {
        leftLegRef.current.rotation.x = Math.sin(time * legSpeed) * legAmp;
        rightLegRef.current.rotation.x = -Math.sin(time * legSpeed) * legAmp;
      } else if (animState === 'crouch') {
        leftLegRef.current.rotation.x = 0.8;
        rightLegRef.current.rotation.x = 0.8;
      } else {
        leftLegRef.current.rotation.x = THREE.MathUtils.lerp(leftLegRef.current.rotation.x, 0, 0.1);
        rightLegRef.current.rotation.x = THREE.MathUtils.lerp(rightLegRef.current.rotation.x, 0, 0.1);
      }
    }

    // Spine and Head Aiming posture
    if (spineRef.current) {
      if (isAiming) {
        spineRef.current.rotation.y = THREE.MathUtils.lerp(spineRef.current.rotation.y, 0.2, 0.2);
        spineRef.current.rotation.x = THREE.MathUtils.lerp(spineRef.current.rotation.x, -0.1, 0.2);
      } else if (animState === 'crouch') {
        spineRef.current.rotation.x = THREE.MathUtils.lerp(spineRef.current.rotation.x, 0.3, 0.2);
      } else {
        spineRef.current.rotation.y = THREE.MathUtils.lerp(spineRef.current.rotation.y, 0, 0.1);
        spineRef.current.rotation.x = THREE.MathUtils.lerp(spineRef.current.rotation.x, 0, 0.1);
      }
    }

    // Right Arm (Holding Weapon / Aiming / Shooting)
    if (rightArmRef.current) {
      if (isAiming || isShooting) {
        rightArmRef.current.rotation.x = -Math.PI / 2.2;
        rightArmRef.current.rotation.y = -0.3;
        rightArmRef.current.rotation.z = 0;
      } else if (animState === 'reload') {
        rightArmRef.current.rotation.x = -Math.PI / 3;
        rightArmRef.current.rotation.y = Math.sin(time * 15) * 0.2;
      } else if (legSpeed > 0) {
        rightArmRef.current.rotation.x = -Math.sin(time * legSpeed) * legAmp * 0.6;
      } else {
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, 0.1);
      }
    }

    // Left Arm (Tactical Support Grip)
    if (leftArmRef.current) {
      if (isAiming || isShooting) {
        leftArmRef.current.rotation.x = -Math.PI / 2.4;
        leftArmRef.current.rotation.y = 0.4;
      } else if (legSpeed > 0) {
        leftArmRef.current.rotation.x = Math.sin(time * legSpeed) * legAmp * 0.6;
      } else {
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0, 0.1);
      }
    }

    // Muzzle flash light pulse when shooting
    if (muzzleFlashRef.current) {
      muzzleFlashRef.current.intensity = isShooting ? Math.random() * 8 + 4 : 0;
    }
  });

  const isCrouched = animState === 'crouch';
  const characterYOffset = isCrouched ? -0.3 : 0;

  return (
    <group ref={groupRef} dispose={null}>
      {/* Root Humanoid Hierarchy */}
      <group position={[0, characterYOffset, 0]}>
        
        {/* Shadow Drop Target */}
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.2, 0.65, 32]} />
          <meshBasicMaterial color="#00f0ff" transparent opacity={0.3} />
        </mesh>

        {/* Pelvis & Hip Joint */}
        <mesh position={[0, 0.95, 0]}>
          <boxGeometry args={[0.34, 0.18, 0.22]} />
          <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.8} />
        </mesh>

        {/* Left Leg Assembly */}
        <group position={[-0.12, 0.95, 0]}>
          <mesh ref={leftLegRef} position={[0, -0.45, 0]}>
            {/* Thigh & Tactical Shin Boot */}
            <cylinderGeometry args={[0.08, 0.065, 0.9, 16]} />
            <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
            {/* Tactical Armor Plate */}
            <mesh position={[0, 0.1, 0.05]}>
              <boxGeometry args={[0.14, 0.25, 0.04]} />
              <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Combat Boot Foot */}
            <mesh position={[0, -0.45, 0.06]}>
              <boxGeometry args={[0.13, 0.12, 0.26]} />
              <meshStandardMaterial color="#020617" roughness={0.8} />
            </mesh>
          </mesh>
        </group>

        {/* Right Leg Assembly */}
        <group position={[0.12, 0.95, 0]}>
          <mesh ref={rightLegRef} position={[0, -0.45, 0]}>
            <cylinderGeometry args={[0.08, 0.065, 0.9, 16]} />
            <meshStandardMaterial color="#1e293b" roughness={0.3} metalness={0.7} />
            <mesh position={[0, 0.1, 0.05]}>
              <boxGeometry args={[0.14, 0.25, 0.04]} />
              <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, -0.45, 0.06]}>
              <boxGeometry args={[0.13, 0.12, 0.26]} />
              <meshStandardMaterial color="#020617" roughness={0.8} />
            </mesh>
          </mesh>
        </group>

        {/* Spine & Upper Body Group */}
        <group ref={spineRef} position={[0, 0.95, 0]}>
          
          {/* Tactical Chest Armor Plate */}
          <mesh position={[0, 0.35, 0]}>
            <boxGeometry args={[0.44, 0.52, 0.28]} />
            <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.85} />
          </mesh>

          {/* Cyber Core Emblem Core Light */}
          <mesh position={[0, 0.42, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.02, 16]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>

          {/* Tactical Backpack Rig */}
          <mesh position={[0, 0.38, -0.18]}>
            <boxGeometry args={[0.32, 0.4, 0.14]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} />
          </mesh>

          {/* Head & Tactical Helmet Assembly */}
          <group ref={headRef} position={[0, 0.72, 0]}>
            {/* Neck */}
            <mesh position={[0, 0, 0]}>
              <cylinderGeometry args={[0.06, 0.07, 0.12, 16]} />
              <meshStandardMaterial color="#334155" roughness={0.4} />
            </mesh>
            
            {/* Head Mesh */}
            <mesh position={[0, 0.12, 0]}>
              <sphereGeometry args={[0.15, 32, 32]} />
              <meshStandardMaterial color="#334155" roughness={0.3} metalness={0.8} />
            </mesh>

            {/* Glowing Cyber Visor */}
            <mesh position={[0, 0.14, 0.11]}>
              <boxGeometry args={[0.22, 0.07, 0.08]} />
              <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={2.5} />
            </mesh>
          </group>

          {/* Left Arm Group */}
          <group ref={leftArmRef} position={[-0.26, 0.52, 0]}>
            {/* Shoulder Pauldron */}
            <mesh position={[-0.04, 0, 0]}>
              <boxGeometry args={[0.14, 0.16, 0.16]} />
              <meshStandardMaterial color="#020617" roughness={0.2} metalness={0.9} />
            </mesh>
            {/* Arm Shaft */}
            <mesh position={[-0.03, -0.28, 0]}>
              <cylinderGeometry args={[0.055, 0.045, 0.52, 16]} />
              <meshStandardMaterial color="#1e293b" roughness={0.4} />
            </mesh>
          </group>

          {/* Right Arm Group (Weapon Attached) */}
          <group ref={rightArmRef} position={[0.26, 0.52, 0]}>
            {/* Shoulder Pauldron */}
            <mesh position={[0.04, 0, 0]}>
              <boxGeometry args={[0.14, 0.16, 0.16]} />
              <meshStandardMaterial color="#020617" roughness={0.2} metalness={0.9} />
            </mesh>
            {/* Arm Shaft */}
            <mesh position={[0.03, -0.28, 0]}>
              <cylinderGeometry args={[0.055, 0.045, 0.52, 16]} />
              <meshStandardMaterial color="#1e293b" roughness={0.4} />
            </mesh>

            {/* Tactical Weapon Mesh (Assault Rifle / Plasma Rifle) */}
            <group position={[0.05, -0.48, 0.25]} rotation={[0, 0, 0]}>
              {/* Receiver */}
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.08, 0.12, 0.55]} />
                <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.95} />
              </mesh>
              {/* Barrel */}
              <mesh position={[0, 0.02, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.02, 0.02, 0.35, 16]} />
                <meshStandardMaterial color="#020617" metalness={1} roughness={0.1} />
              </mesh>
              {/* Scope Sight */}
              <mesh position={[0, 0.08, 0]}>
                <boxGeometry args={[0.04, 0.04, 0.15]} />
                <meshStandardMaterial color="#00f0ff" emissive="#00f0ff" emissiveIntensity={1.5} />
              </mesh>
              {/* Magazine */}
              <mesh position={[0, -0.1, 0.05]} rotation={[0.2, 0, 0]}>
                <boxGeometry args={[0.04, 0.15, 0.08]} />
                <meshStandardMaterial color="#334155" metalness={0.8} />
              </mesh>
              {/* Muzzle Flash Dynamic Light */}
              <pointLight ref={muzzleFlashRef} position={[0, 0.02, 0.6]} color="#00f0ff" distance={4} intensity={0} />
            </group>
          </group>

        </group>
      </group>
    </group>
  );
};
