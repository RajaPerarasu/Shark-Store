import React from 'react';
import { Skull, RotateCcw, Home } from 'lucide-react';
import { audioEngine } from '../utils/AudioEngine';

interface GameOverScreenProps {
  score: number;
  enemiesDefeated: number;
  onRetry: () => void;
  onExit: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  score,
  enemiesDefeated,
  onRetry,
  onExit,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-2xl p-4">
      <div className="glass-panel max-w-lg w-full p-8 rounded-3xl border border-rose-500/50 text-center space-y-6 shadow-[0_0_50px_rgba(244,63,94,0.3)]">
        
        <div className="space-y-2">
          <div className="w-16 h-16 bg-rose-500/20 border border-rose-500 rounded-2xl mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(244,63,94,0.5)]">
            <Skull className="w-9 h-9 text-rose-500" />
          </div>
          <h2 className="text-3xl font-extrabold tracking-widest text-rose-500 uppercase">
            MISSION FAILED
          </h2>
          <p className="text-xs text-slate-400">Tactical suit integrity compromised</p>
        </div>

        <div className="grid grid-cols-2 gap-4 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">SCORE ATTAINED</span>
            <span className="text-lg font-extrabold text-slate-200 block">{score.toLocaleString()}</span>
          </div>

          <div className="space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase block">HOSTILES NEUTRALIZED</span>
            <span className="text-lg font-extrabold text-rose-400 block">{enemiesDefeated}</span>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <button
            onClick={() => { audioEngine.playClick(); onRetry(); }}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-rose-600 to-red-700 font-bold text-slate-100 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(244,63,94,0.4)] hover:scale-105 transition-all"
          >
            <RotateCcw className="w-5 h-5" /> RETRY MISSION
          </button>

          <button
            onClick={() => { audioEngine.playClick(); onExit(); }}
            className="w-full py-3.5 px-6 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
          >
            <Home className="w-5 h-5" /> EXIT TO DASHBOARD
          </button>
        </div>

      </div>
    </div>
  );
};
