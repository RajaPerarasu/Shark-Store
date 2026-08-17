import React from 'react';
import { Shield, Heart, Zap, Crosshair, Target, HelpCircle } from 'lucide-react';
import type { Mission } from '../types';

interface HUDOverlayProps {
  playerHealth: number;
  maxHealth: number;
  playerArmor: number;
  maxArmor: number;
  ammo: number;
  maxAmmo: number;
  isReloading: boolean;
  currentWeapon: string;
  mission: Mission | null;
  score: number;
  distanceToObjective: number;
  isHitMarkerActive: boolean;
  bossHealth: number | null;
  maxBossHealth: number | null;
  onPause: () => void;
}

export const HUDOverlay: React.FC<HUDOverlayProps> = ({
  playerHealth,
  maxHealth,
  playerArmor,
  maxArmor,
  ammo,
  maxAmmo,
  isReloading,
  currentWeapon,
  mission,
  score,
  distanceToObjective,
  isHitMarkerActive,
  bossHealth,
  maxBossHealth,
  onPause,
}) => {
  const healthPercent = Math.max(0, (playerHealth / maxHealth) * 100);
  const armorPercent = Math.max(0, (playerArmor / maxArmor) * 100);

  return (
    <div className="absolute inset-0 pointer-events-none z-30 flex flex-col justify-between p-6 select-none">
      
      {/* TOP BAR CONTAINER */}
      <div className="flex justify-between items-start w-full">
        
        {/* Top Left: Player Status Gauges */}
        <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 w-72 space-y-3 pointer-events-auto shadow-2xl">
          <div className="flex justify-between items-center text-xs font-bold text-slate-300 border-b border-slate-800/80 pb-2">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <Zap className="w-4 h-4" /> COMMANDER VANGUARD
            </span>
            <span className="bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded text-[10px] border border-cyan-500/40">
              TACTICAL HUD
            </span>
          </div>

          {/* Health Gauge */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="flex items-center gap-1 text-rose-400">
                <Heart className="w-3.5 h-3.5 fill-rose-500" /> VITALITY
              </span>
              <span className="text-slate-200">{Math.ceil(playerHealth)} / {maxHealth}</span>
            </div>
            <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-rose-500/30">
              <div 
                className="h-full bg-gradient-to-r from-rose-600 to-rose-400 transition-all duration-200"
                style={{ width: `${healthPercent}%` }}
              />
            </div>
          </div>

          {/* Armor Gauge */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="flex items-center gap-1 text-cyan-400">
                <Shield className="w-3.5 h-3.5 fill-cyan-500" /> ARMOR SHIELD
              </span>
              <span className="text-slate-200">{Math.ceil(playerArmor)} / {maxArmor}</span>
            </div>
            <div className="w-full bg-slate-900 h-2.5 rounded-full overflow-hidden border border-cyan-500/30">
              <div 
                className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all duration-200"
                style={{ width: `${armorPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Top Center: Major Boss Health Bar (When Boss Active) */}
        {bossHealth !== null && maxBossHealth !== null && (
          <div className="glass-panel-glow px-6 py-3 rounded-2xl border border-purple-500/50 w-96 flex flex-col items-center shadow-[0_0_30px_rgba(168,85,247,0.3)] animate-pulse">
            <div className="flex justify-between items-center w-full text-xs font-extrabold tracking-widest text-purple-300 mb-1">
              <span>COMMANDER HEX [BOSS]</span>
              <span>{Math.ceil(bossHealth)} HP</span>
            </div>
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-purple-500">
              <div 
                className="h-full bg-gradient-to-r from-purple-600 via-pink-500 to-rose-500 transition-all duration-150"
                style={{ width: `${Math.max(0, (bossHealth / maxBossHealth) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Top Right: Mission Objectives & Score */}
        <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 w-80 text-right pointer-events-auto space-y-2">
          <div className="flex justify-between items-center border-b border-slate-800 pb-2">
            <span className="text-xs font-extrabold text-amber-400 tracking-wider uppercase flex items-center gap-1">
              <Target className="w-4 h-4 text-amber-400" /> OBJECTIVE INTEL
            </span>
            <button
              onClick={onPause}
              className="px-2.5 py-1 text-[11px] font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded border border-slate-600"
            >
              ESC PAUSE
            </button>
          </div>

          <h4 className="text-sm font-bold text-cyan-300">
            {mission ? mission.title : 'Operation Blackout'}
          </h4>
          <p className="text-xs text-slate-400 leading-tight">
            {mission ? mission.description : 'Infiltrate the sector mainframe & disable enemy grid.'}
          </p>

          <div className="flex justify-between items-center pt-2 text-xs font-mono font-bold">
            <span className="text-slate-400">DISTANCE TO GOAL:</span>
            <span className="text-cyan-400">{Math.ceil(distanceToObjective)}m</span>
          </div>

          <div className="flex justify-between items-center pt-1 text-xs font-mono font-bold border-t border-slate-900">
            <span className="text-slate-400">TACTICAL SCORE:</span>
            <span className="text-amber-400 text-sm font-extrabold">{score.toLocaleString()}</span>
          </div>
        </div>

      </div>

      {/* CENTER CROSSHAIR & HIT MARKER */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative flex items-center justify-center">
          {/* Dynamic Reticle */}
          <Crosshair className={`w-8 h-8 transition-transform duration-100 ${isHitMarkerActive ? 'text-rose-500 scale-125' : 'text-cyan-400/80'}`} />
          <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full absolute" />
          
          {/* Hit Marker Burst Feedback */}
          {isHitMarkerActive && (
            <div className="absolute w-10 h-10 border-2 border-rose-500 rotate-45 animate-ping" />
          )}
        </div>
      </div>

      {/* BOTTOM BAR CONTAINER */}
      <div className="flex justify-between items-end w-full">
        
        {/* Bottom Left: Controls Quick Guide */}
        <div className="glass-panel p-3 rounded-xl border border-slate-800/80 text-[11px] text-slate-400 space-y-1 pointer-events-auto">
          <div className="flex items-center gap-1 font-bold text-cyan-400 mb-1">
            <HelpCircle className="w-3.5 h-3.5" /> COMBAT CONTROLS
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 font-mono">
            <span><strong className="text-slate-200">WASD</strong> Move</span>
            <span><strong className="text-slate-200">Mouse</strong> Camera</span>
            <span><strong className="text-slate-200">Shift</strong> Sprint</span>
            <span><strong className="text-slate-200">Space</strong> Jump</span>
            <span><strong className="text-slate-200">L-Click</strong> Shoot</span>
            <span><strong className="text-slate-200">R-Click</strong> Aim</span>
            <span><strong className="text-slate-200">R</strong> Reload</span>
            <span><strong className="text-slate-200">C</strong> Crouch</span>
          </div>
        </div>

        {/* Bottom Right: Weapon & Ammo HUD */}
        <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30 w-72 text-right pointer-events-auto space-y-2">
          <div className="text-xs font-bold text-slate-400 tracking-widest uppercase">
            ACTIVE ARMORY
          </div>
          <div className="text-lg font-extrabold text-cyan-300 tracking-wide">
            {currentWeapon}
          </div>

          <div className="flex items-baseline justify-end gap-1 font-mono">
            <span className={`text-4xl font-extrabold ${ammo === 0 ? 'text-rose-500 animate-pulse' : 'text-slate-100'}`}>
              {ammo}
            </span>
            <span className="text-slate-500 font-bold text-lg">/ {maxAmmo}</span>
          </div>

          {isReloading && (
            <div className="text-xs font-bold text-amber-400 tracking-wider animate-pulse border border-amber-500/40 bg-amber-500/10 py-1 rounded text-center">
              RELOADING MAGAZINE...
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
