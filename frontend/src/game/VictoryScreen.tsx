import React from 'react';
import { Trophy, Award, Coins, ArrowRight, LayoutDashboard } from 'lucide-react';
import type { Mission } from '../types';
import { audioEngine } from '../utils/AudioEngine';

interface VictoryScreenProps {
  mission: Mission | null;
  score: number;
  xpEarned: number;
  coinsEarned: number;
  onNextMission: () => void;
  onReturnDashboard: () => void;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  mission,
  score,
  xpEarned,
  coinsEarned,
  onNextMission,
  onReturnDashboard,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-2xl p-4 animate-fade-in">
      <div className="glass-panel-glow max-w-lg w-full p-8 rounded-3xl border border-emerald-500/50 text-center space-y-6 shadow-[0_0_50px_rgba(16,185,129,0.25)]">
        
        {/* Victory Icon & Title */}
        <div className="space-y-2">
          <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-400 rounded-2xl mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.5)]">
            <Trophy className="w-9 h-9 text-emerald-400" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-widest text-emerald-400 text-glow-cyan uppercase">
            MISSION COMPLETE
          </h2>
          <p className="text-xs text-slate-300">
            {mission ? mission.title : 'Protocol Objectives Accomplished'}
          </p>
        </div>

        {/* Stats & Rewards Box */}
        <div className="grid grid-cols-3 gap-3 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">FINAL SCORE</span>
            <span className="text-lg font-extrabold text-amber-400 block">{score.toLocaleString()}</span>
          </div>

          <div className="space-y-1 border-x border-slate-800 px-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center justify-center gap-1">
              <Award className="w-3 h-3 text-cyan-400" /> XP EARNED
            </span>
            <span className="text-lg font-extrabold text-cyan-400 block">+{xpEarned}</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center justify-center gap-1">
              <Coins className="w-3 h-3 text-amber-400" /> COINS
            </span>
            <span className="text-lg font-extrabold text-amber-400 block">+{coinsEarned}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <button
            onClick={() => { audioEngine.playClick(); onNextMission(); }}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 font-bold text-slate-950 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:scale-105 transition-all"
          >
            NEXT MISSION <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => { audioEngine.playClick(); onReturnDashboard(); }}
            className="w-full py-3.5 px-6 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
          >
            <LayoutDashboard className="w-5 h-5" /> RETURN TO DASHBOARD
          </button>
        </div>

      </div>
    </div>
  );
};
