import React from 'react';
import { Play, RotateCcw, Home } from 'lucide-react';
import { audioEngine } from '../utils/AudioEngine';

interface PauseMenuProps {
  onResume: () => void;
  onRestart: () => void;
  onExit: () => void;
}

export const PauseMenu: React.FC<PauseMenuProps> = ({ onResume, onRestart, onExit }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-xl p-4">
      <div className="glass-panel-glow max-w-md w-full p-8 rounded-3xl border border-cyan-500/40 text-center space-y-6 shadow-2xl">
        <div className="space-y-1">
          <h2 className="text-3xl font-extrabold tracking-widest text-cyan-300 text-glow-cyan">
            PROTOCOL PAUSED
          </h2>
          <p className="text-xs text-slate-400">Tactical simulation temporarily suspended</p>
        </div>

        <div className="space-y-3 pt-4">
          <button
            onClick={() => { audioEngine.playClick(); onResume(); }}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-bold text-slate-950 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:scale-105 transition-all"
          >
            <Play className="w-5 h-5 fill-slate-950" /> RESUME MISSION
          </button>

          <button
            onClick={() => { audioEngine.playClick(); onRestart(); }}
            className="w-full py-3.5 px-6 rounded-xl bg-slate-900 border border-cyan-500/40 text-cyan-300 font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all"
          >
            <RotateCcw className="w-5 h-5" /> RESTART MISSION
          </button>

          <button
            onClick={() => { audioEngine.playClick(); onExit(); }}
            className="w-full py-3.5 px-6 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 font-bold flex items-center justify-center gap-2 hover:bg-rose-950/50 hover:text-rose-400 hover:border-rose-500/50 transition-all"
          >
            <Home className="w-5 h-5" /> EXIT TO DASHBOARD
          </button>
        </div>
      </div>
    </div>
  );
};
