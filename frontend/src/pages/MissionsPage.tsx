import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import type { Mission } from '../types';
import { api } from '../services/api';
import { Play, Award, Coins, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { audioEngine } from '../utils/AudioEngine';

export const MissionsPage: React.FC = () => {
  const navigate = useNavigate();
  const [missions, setMissions] = useState<Mission[]>([]);

  useEffect(() => {
    api.get<Mission[]>('/missions').then((res) => setMissions(res.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wider text-cyan-300 uppercase">
            TACTICAL MISSION PROTOCOLS
          </h1>
          <p className="text-xs text-slate-400 max-w-xl mx-auto">
            Infiltrate high-risk sectors, eliminate hostile forces, and claim XP and coin rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {missions.map((m) => (
            <div
              key={m.id}
              className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-cyan-500/50 transition-all space-y-4 flex flex-col justify-between group shadow-xl"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase border ${
                    m.difficulty === 'EASY' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/40' :
                    m.difficulty === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400 border-amber-500/40' :
                    m.difficulty === 'HARD' ? 'bg-rose-500/10 text-rose-400 border-rose-500/40' :
                    'bg-purple-500/10 text-purple-400 border-purple-500/40'
                  }`}>
                    {m.difficulty} DIFFICULTY
                  </span>

                  {m.completed && (
                    <span className="flex items-center gap-1 text-xs font-bold text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-500/40">
                      <CheckCircle className="w-3.5 h-3.5" /> COMPLETED
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-extrabold text-slate-100 group-hover:text-cyan-300 transition-colors">
                  {m.title}
                </h3>
                
                <p className="text-xs text-slate-400 leading-relaxed">
                  {m.description}
                </p>

                {/* Rewards pill */}
                <div className="flex items-center gap-4 pt-2 text-xs font-bold border-t border-slate-900">
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Award className="w-4 h-4" /> +{m.xpReward} XP
                  </span>
                  <span className="flex items-center gap-1 text-amber-400">
                    <Coins className="w-4 h-4" /> +{m.coinReward} Coins
                  </span>
                </div>
              </div>

              <button
                onClick={() => { audioEngine.playClick(); navigate('/play'); }}
                className="w-full py-3.5 rounded-xl bg-slate-900 group-hover:bg-cyan-500 group-hover:text-slate-950 border border-cyan-500/40 text-cyan-300 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Play className="w-4 h-4 fill-current" /> LAUNCH 3D MISSION
              </button>
            </div>
          ))}
        </div>

      </main>

      <Footer />
    </div>
  );
};
