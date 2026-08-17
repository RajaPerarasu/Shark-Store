import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import type { LeaderboardEntry } from '../types';
import { api } from '../services/api';
import { useAuthStore } from '../store/useAuthStore';
import { Crown } from 'lucide-react';

export const LeaderboardPage: React.FC = () => {
  const { user } = useAuthStore();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [filter, setFilter] = useState<'global' | 'weekly' | 'monthly'>('global');

  useEffect(() => {
    api.get<LeaderboardEntry[]>('/scores/leaderboard').then((res) => setLeaderboard(res.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-wider text-cyan-300 uppercase">
            GLOBAL TACTICAL LEADERBOARD
          </h1>
          <p className="text-xs text-slate-400">
            Real-time combat scores persisted in the MySQL database grid
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-3">
          {(['global', 'weekly', 'monthly'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                filter === tab
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
              }`}
            >
              {tab} STANDINGS
            </button>
          ))}
        </div>

        {/* Leaderboard Table */}
        <div className="glass-panel rounded-3xl border border-cyan-500/20 overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900/90 text-slate-400 border-b border-slate-800 uppercase font-extrabold tracking-wider">
                <tr>
                  <th className="py-4 px-6">RANK</th>
                  <th className="py-4 px-6">OPERATIVE</th>
                  <th className="py-4 px-6">LEVEL</th>
                  <th className="py-4 px-6 text-right">SCORE</th>
                  <th className="py-4 px-6 text-right">MISSIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {leaderboard.map((entry) => {
                  const isCurrentUser = user && user.username === entry.username;
                  return (
                    <tr
                      key={entry.userId}
                      className={`transition-colors ${
                        isCurrentUser
                          ? 'bg-cyan-950/40 border-l-4 border-cyan-400'
                          : 'hover:bg-slate-900/40'
                      }`}
                    >
                      <td className="py-4 px-6 font-bold text-sm">
                        {entry.rank === 1 ? (
                          <span className="flex items-center gap-1 text-amber-400 font-extrabold">
                            <Crown className="w-4 h-4 fill-amber-400" /> #1
                          </span>
                        ) : entry.rank === 2 ? (
                          <span className="text-slate-300 font-extrabold">#2</span>
                        ) : entry.rank === 3 ? (
                          <span className="text-amber-600 font-extrabold">#3</span>
                        ) : (
                          <span className="text-slate-500">#{entry.rank}</span>
                        )}
                      </td>
                      <td className="py-4 px-6 font-sans">
                        <div className="flex items-center gap-3">
                          <img
                            src={entry.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'}
                            alt={entry.username}
                            className="w-8 h-8 rounded-lg object-cover border border-cyan-500/30"
                          />
                          <div>
                            <span className={`font-bold block ${isCurrentUser ? 'text-cyan-300' : 'text-slate-100'}`}>
                              {entry.username} {isCurrentUser && '(YOU)'}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-cyan-400 font-bold font-sans">
                        LVL {entry.level}
                      </td>
                      <td className="py-4 px-6 text-right font-extrabold text-amber-400 text-sm">
                        {entry.score.toLocaleString()}
                      </td>
                      <td className="py-4 px-6 text-right font-bold text-slate-300">
                        {entry.missionsCompleted}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
};
