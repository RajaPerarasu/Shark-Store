import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import type { Achievement } from '../types';
import { api } from '../services/api';
import { Trophy } from 'lucide-react';

export const AchievementsPage: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    api.get<Achievement[]>('/achievements').then((res) => setAchievements(res.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold tracking-wider text-cyan-300 uppercase">
            TACTICAL ACHIEVEMENT VAULT
          </h1>
          <p className="text-xs text-slate-400">
            Unlock combat badges by mastering protocols and defeating Commander Hex
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((ach) => (
            <div
              key={ach.id}
              className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl flex items-center justify-center text-cyan-400">
                  <Trophy className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100">{ach.name}</h3>
                  <span className="text-[10px] font-bold text-cyan-400 uppercase">+{ach.xpReward} XP REWARD</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{ach.description}</p>
            </div>
          ))}
        </div>

      </main>

      <Footer />
    </div>
  );
};
