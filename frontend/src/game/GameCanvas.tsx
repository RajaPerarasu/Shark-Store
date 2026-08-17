import React, { useState, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Mission } from '../types';
import { PlayerCharacter } from './PlayerCharacter';
import { CyberCityEnvironment } from './CyberCityEnvironment';
import { EnemyAI } from './EnemyAI';
import type { EnemyData } from './EnemyAI';
import { HUDOverlay } from './HUDOverlay';
import { PauseMenu } from './PauseMenu';
import { VictoryScreen } from './VictoryScreen';
import { GameOverScreen } from './GameOverScreen';
import { audioEngine } from '../utils/AudioEngine';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

interface GameCanvasProps {
  activeMission: Mission | null;
}

// Sub-component inside R3F Canvas to update Third Person Camera Position
const ThirdPersonCamera: React.FC<{ playerPos: [number, number, number]; rotation: number; isAiming: boolean }> = ({
  playerPos,
  rotation,
  isAiming,
}) => {
  useFrame(({ camera }) => {
    // Over the shoulder / third person camera offset calculation
    const camDistance = isAiming ? 2.5 : 4.5;
    const camHeight = isAiming ? 1.6 : 2.2;
    const shoulderSideOffset = isAiming ? 0.6 : 0;

    const offsetX = Math.sin(rotation + Math.PI) * camDistance + Math.cos(rotation) * shoulderSideOffset;
    const offsetZ = Math.cos(rotation + Math.PI) * camDistance - Math.sin(rotation) * shoulderSideOffset;

    const targetCamX = playerPos[0] + offsetX;
    const targetCamY = playerPos[1] + camHeight;
    const targetCamZ = playerPos[2] + offsetZ;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, 0.15);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, 0.15);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, 0.15);

    // Look at target point slightly above player head
    camera.lookAt(playerPos[0], playerPos[1] + 1.4, playerPos[2]);
  });

  return null;
};

export const GameCanvas: React.FC<GameCanvasProps> = ({ activeMission }) => {
  const navigate = useNavigate();

  // Player Stance & Stats State
  const [playerPos, setPlayerPos] = useState<[number, number, number]>([0, 0, 10]);
  const [playerRotation, setPlayerRotation] = useState<number>(0);
  const [playerHealth, setPlayerHealth] = useState<number>(100);
  const [playerArmor, setPlayerArmor] = useState<number>(100);
  const [ammo, setAmmo] = useState<number>(30);
  const [isReloading, setIsReloading] = useState<boolean>(false);
  const [isAiming, setIsAiming] = useState<boolean>(false);
  const [isShooting, setIsShooting] = useState<boolean>(false);
  const [animState, setAnimState] = useState<'idle' | 'walk' | 'run' | 'sprint' | 'jump' | 'crouch' | 'aim' | 'shoot' | 'reload' | 'hit' | 'death'>('idle');

  // Game Metrics & HUD State
  const [score, setScore] = useState<number>(0);
  const [enemiesDefeated, setEnemiesDefeated] = useState<number>(0);
  const [isHitMarkerActive, setIsHitMarkerActive] = useState<boolean>(false);
  const [isTerminalHacked, setIsTerminalHacked] = useState<boolean>(false);

  // Overlay Screens
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isVictory, setIsVictory] = useState<boolean>(false);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  // Enemy Units State
  const [enemies, setEnemies] = useState<EnemyData[]>([
    { id: '1', type: 'Soldier', position: [-8, 0, -8], rotation: 0, health: 100, maxHealth: 100, isDead: false, state: 'patrol' },
    { id: '2', type: 'Soldier', position: [8, 0, -8], rotation: 0, health: 100, maxHealth: 100, isDead: false, state: 'patrol' },
    { id: '3', type: 'Heavy', position: [-12, 0, -22], rotation: 0, health: 220, maxHealth: 220, isDead: false, state: 'patrol' },
    { id: '4', type: 'Elite', position: [12, 0, -22], rotation: 0, health: 140, maxHealth: 140, isDead: false, state: 'patrol' },
    {
      id: 'boss',
      type: 'Boss',
      position: [0, 0, -35],
      rotation: 0,
      health: activeMission?.title.toLowerCase().includes('shadow protocol') ? 800 : 0,
      maxHealth: 800,
      isDead: activeMission?.title.toLowerCase().includes('shadow protocol') ? false : true,
      state: 'patrol',
    },
  ]);

  const objectivePos: [number, number, number] = [0, 0, -35];
  const keysPressed = useRef<{ [key: string]: boolean }>({});

  // Keyboard Event Handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = true;

      if (e.code === 'KeyR' && !isReloading && ammo < 30) {
        handleReload();
      }
      if (e.code === 'Escape') {
        setIsPaused((prev) => !prev);
      }
      if (e.code === 'KeyE') {
        checkTerminalInteraction();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.code] = false;
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (isPaused || isVictory || isGameOver) return;
      if (e.button === 0) {
        handleShoot();
      } else if (e.button === 2) {
        e.preventDefault();
        setIsAiming(true);
      }
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (e.button === 2) {
        setIsAiming(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('contextmenu', (e) => e.preventDefault());

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [ammo, isReloading, isPaused, isVictory, isGameOver]);

  // Main Game Tick Loop (Movement & AI)
  useEffect(() => {
    const interval = setInterval(() => {
      if (isPaused || isVictory || isGameOver) return;

      // 1. Calculate WASD Player Movement
      let dx = 0;
      let dz = 0;

      if (keysPressed.current['KeyW']) dz -= 1;
      if (keysPressed.current['KeyS']) dz += 1;
      if (keysPressed.current['KeyA']) dx -= 1;
      if (keysPressed.current['KeyD']) dx += 1;

      const isSprinting = keysPressed.current['ShiftLeft'] || keysPressed.current['ShiftRight'];
      const isCrouched = keysPressed.current['KeyC'];

      let moveSpeed = 0.12;
      let currentAnim: any = 'idle';

      if (dx !== 0 || dz !== 0) {
        if (isSprinting && !isCrouched) {
          moveSpeed = 0.24;
          currentAnim = 'sprint';
        } else if (isCrouched) {
          moveSpeed = 0.06;
          currentAnim = 'crouch';
        } else {
          moveSpeed = 0.14;
          currentAnim = 'run';
        }
      } else if (isCrouched) {
        currentAnim = 'crouch';
      }

      setAnimState(currentAnim);

      if (dx !== 0 || dz !== 0) {
        const moveAngle = Math.atan2(dx, dz);
        setPlayerRotation(moveAngle);

        setPlayerPos((prev) => [
          Math.max(-45, Math.min(45, prev[0] + Math.sin(moveAngle) * moveSpeed)),
          prev[1],
          Math.max(-50, Math.min(30, prev[2] + Math.cos(moveAngle) * moveSpeed)),
        ]);
        audioEngine.playFootstep();
      }

      // 2. Enemy AI Tick (Chase & Damage Player)
      setEnemies((prevEnemies) =>
        prevEnemies.map((enemy) => {
          if (enemy.isDead) return enemy;

          const dist = Math.hypot(playerPos[0] - enemy.position[0], playerPos[2] - enemy.position[2]);

          if (dist < 16) {
            // Chase logic
            const angle = Math.atan2(playerPos[0] - enemy.position[0], playerPos[2] - enemy.position[2]);
            const step = enemy.type === 'Heavy' ? 0.04 : 0.08;

            const newX = enemy.position[0] + Math.sin(angle) * step;
            const newZ = enemy.position[2] + Math.cos(angle) * step;

            // Attack player if close
            if (dist < 8 && Math.random() < 0.15) {
              applyDamageToPlayer(enemy.type === 'Heavy' ? 12 : 6);
            }

            return { ...enemy, position: [newX, 0, newZ], rotation: angle, state: 'chase' };
          }
          return enemy;
        })
      );
    }, 30);

    return () => clearInterval(interval);
  }, [playerPos, isPaused, isVictory, isGameOver]);

  // Apply Enemy Hit Damage to Player
  const applyDamageToPlayer = (dmg: number) => {
    audioEngine.playHitMarker();
    setPlayerArmor((prevArmor) => {
      if (prevArmor > 0) {
        const remainingDmg = Math.max(0, dmg - prevArmor);
        if (remainingDmg > 0) {
          setPlayerHealth((hp) => {
            const nextHp = Math.max(0, hp - remainingDmg);
            if (nextHp === 0) setIsGameOver(true);
            return nextHp;
          });
        }
        return Math.max(0, prevArmor - dmg);
      } else {
        setPlayerHealth((hp) => {
          const nextHp = Math.max(0, hp - dmg);
          if (nextHp === 0) setIsGameOver(true);
          return nextHp;
        });
        return 0;
      }
    });
  };

  // Reload Action
  const handleReload = () => {
    setIsReloading(true);
    audioEngine.playReload();
    setTimeout(() => {
      setAmmo(30);
      setIsReloading(false);
    }, 1200);
  };

  // Shooting Action
  const handleShoot = () => {
    if (ammo <= 0 || isReloading) return;

    setAmmo((prev) => prev - 1);
    setIsShooting(true);
    audioEngine.playGunshot();

    setTimeout(() => setIsShooting(false), 120);

    // Raycast hit check on active enemies
    let hitFound = false;
    setEnemies((prevEnemies) =>
      prevEnemies.map((enemy) => {
        if (enemy.isDead) return enemy;

        const dist = Math.hypot(playerPos[0] - enemy.position[0], playerPos[2] - enemy.position[2]);
        if (dist < 22 && Math.random() < 0.85) {
          hitFound = true;
          const newHp = Math.max(0, enemy.health - 40);
          if (newHp === 0) {
            setScore((s) => s + (enemy.type === 'Boss' ? 10000 : 1500));
            setEnemiesDefeated((e) => e + 1);
          }
          return { ...enemy, health: newHp, isDead: newHp === 0 };
        }
        return enemy;
      })
    );

    if (hitFound) {
      setIsHitMarkerActive(true);
      audioEngine.playHitMarker();
      setTimeout(() => setIsHitMarkerActive(false), 150);
    }
  };

  // Interact E Check with Terminal
  const checkTerminalInteraction = () => {
    const distToTerminal = Math.hypot(playerPos[0] - objectivePos[0], playerPos[2] - objectivePos[2]);
    if (distToTerminal < 4) {
      setIsTerminalHacked(true);
      audioEngine.playVictory();
      triggerVictory();
    }
  };

  // Trigger Victory & Submit Data to Backend REST API
  const triggerVictory = async () => {
    setIsVictory(true);
    const finalScore = score + 8500;

    if (activeMission) {
      try {
        await api.post(`/missions/${activeMission.id}/complete`, {
          score: finalScore,
          enemiesDefeated,
          headshots: Math.floor(enemiesDefeated * 0.4),
          timeTakenSeconds: 90,
        });
      } catch (err) {
        console.error('Failed to submit score:', err);
      }
    }
  };

  const activeBoss = enemies.find((e) => e.type === 'Boss' && !e.isDead);
  const distanceToObjective = Math.hypot(playerPos[0] - objectivePos[0], playerPos[2] - objectivePos[2]);

  return (
    <div className="relative w-full h-screen bg-slate-950 overflow-hidden">
      
      {/* HUD OVERLAY */}
      <HUDOverlay
        playerHealth={playerHealth}
        maxHealth={100}
        playerArmor={playerArmor}
        maxArmor={100}
        ammo={ammo}
        maxAmmo={30}
        isReloading={isReloading}
        currentWeapon="VIPER ASSAULT RIFLE"
        mission={activeMission}
        score={score}
        distanceToObjective={distanceToObjective}
        isHitMarkerActive={isHitMarkerActive}
        bossHealth={activeBoss ? activeBoss.health : null}
        maxBossHealth={800}
        onPause={() => setIsPaused(true)}
      />

      {/* OVERLAY MENUS */}
      {isPaused && (
        <PauseMenu
          onResume={() => setIsPaused(false)}
          onRestart={() => window.location.reload()}
          onExit={() => navigate('/dashboard')}
        />
      )}

      {isVictory && (
        <VictoryScreen
          mission={activeMission}
          score={score + 8500}
          xpEarned={activeMission ? activeMission.xpReward : 450}
          coinsEarned={activeMission ? activeMission.coinReward : 250}
          onNextMission={() => navigate('/missions')}
          onReturnDashboard={() => navigate('/dashboard')}
        />
      )}

      {isGameOver && (
        <GameOverScreen
          score={score}
          enemiesDefeated={enemiesDefeated}
          onRetry={() => window.location.reload()}
          onExit={() => navigate('/dashboard')}
        />
      )}

      {/* 3D PLAYABLE CANVAS */}
      <Canvas shadows camera={{ position: [0, 3, 15], fov: 60 }}>
        {/* Lighting setup */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[20, 40, 20]} intensity={1.5} castShadow />
        <pointLight position={[0, 15, -15]} color="#00f0ff" intensity={4} distance={30} />

        {/* Volumetric Fog */}
        <fog attach="fog" args={['#07090e', 10, 65]} />

        {/* Third Person Camera Controller */}
        <ThirdPersonCamera playerPos={playerPos} rotation={playerRotation} isAiming={isAiming} />

        {/* 3D Cyberpunk City Environment */}
        <CyberCityEnvironment objectivePosition={objectivePos} isTerminalHacked={isTerminalHacked} />

        {/* Realistic Virtual Human 3D Player */}
        <PlayerCharacter
          position={playerPos}
          rotation={playerRotation}
          animState={animState}
          isAiming={isAiming}
          isShooting={isShooting}
          currentWeapon="Viper Assault Rifle"
        />

        {/* Enemy Units AI */}
        {enemies.map((enemy) => (
          <EnemyAI
            key={enemy.id}
            enemy={enemy}
            playerPos={playerPos}
            onEnemyHit={(id, dmg) => console.log('Hit enemy', id, dmg)}
          />
        ))}
      </Canvas>
    </div>
  );
};
