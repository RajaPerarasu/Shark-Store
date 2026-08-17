import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuthStore } from '../store/useAuthStore';
import { Award, Coins, Play, Trophy, Bell, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import type { NotificationItem, Mission } from '../types';
import { audioEngine } from '../utils/AudioEngine';

export const DashboardPage: React.FC = () => {
  const { user, fetchCurrentUser } = useAuthStore();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [missions, setMissions] = useState<Mission[]>([]);

  useEffect(() => {
    fetchCurrentUser();

    api.get<NotificationItem[]>('/notifications').then((res) => setNotifications(res.data)).catch(() => {});
    api.get<Mission[]>('/missions').then((res) => setMissions(res.data)).catch(() => {});
  }, []);

  if (!user) return null;

  const xpCurrentLevel = user.xp % 1000;
  const xpPercent = Math.min(100, (xpCurrentLevel / 1000) * 100);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        {/* WELCOME OPERATIVE BANNER */}
        <div className="glass-panel-glow p-8 rounded-3xl border border-cyan-500/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          
          <div className="flex items-center gap-6 z-10">
            <img
              src={user.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'}
              alt={user.username}
              className="w-24 h-24 rounded-2xl object-cover border-2 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.4)]"
            />
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-400 text-xs font-bold border border-cyan-500/30 uppercase">
                ROLE: {user.role === 'ROLE_ADMIN' ? 'COMMANDER ADMIN' : 'FIELD OPERATIVE'}
              </div>
              <h1 className="text-3xl md:text-4xl font-black tracking-wider text-slate-100 uppercase">
                WELCOME, <span className="text-cyan-400">{user.username}</span>
              </h1>
              <p className="text-xs text-slate-400">
                Member since {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '2026'} • Status: <span className="text-emerald-400 font-bold">{user.status}</span>
              </p>
            </div>
          </div>

          {/* Quick Stats Summary Pills */}
          <div className="flex flex-wrap gap-4 z-10">
            <div className="glass-panel px-5 py-3 rounded-2xl border border-amber-500/30 text-center min-w-32">
              <Coins className="w-5 h-5 text-amber-400 mx-auto mb-1" />
              <div className="text-xl font-extrabold text-amber-400">{user.coins}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">COINS</div>
            </div>

            <div className="glass-panel px-5 py-3 rounded-2xl border border-cyan-500/30 text-center min-w-32">
              <Award className="w-5 h-5 text-cyan-400 mx-auto mb-1" />
              <div className="text-xl font-extrabold text-cyan-400">LVL {user.level}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">PLAYER RANK</div>
            </div>

            <div className="glass-panel px-5 py-3 rounded-2xl border border-purple-500/30 text-center min-w-32">
              <Trophy className="w-5 h-5 text-purple-400 mx-auto mb-1" />
              <div className="text-xl font-extrabold text-purple-400">{user.missionsCompleted || 1}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase">MISSIONS</div>
            </div>
          </div>

        </div>

        {/* XP LEVEL PROGRESS BAR */}
        <div className="glass-panel p-6 rounded-2xl border border-cyan-500/20 space-y-2">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-300 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-cyan-400" /> LEVEL {user.level} PROGRESSION
            </span>
            <span className="text-cyan-400">{user.xp} Total XP ({xpCurrentLevel} / 1000 XP to Level {user.level + 1})</span>
          </div>
          <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-cyan-500/30">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 transition-all duration-300 shadow-[0_0_15px_rgba(0,240,255,0.6)]"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Active Missions Quick Select (Left 2 Cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-extrabold tracking-wider text-slate-100 uppercase flex items-center gap-2 border-l-4 border-cyan-400 pl-3">
                <Target className="w-5 h-5 text-cyan-400" /> RECOMMENDED MISSIONS
              </h2>
              <Link to="/missions" className="text-xs font-bold text-cyan-400 hover:underline flex items-center gap-1">
                VIEW ALL <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {missions.slice(0, 4).map((m) => (
                <div
                  key={m.id}
                  className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex justify-between items-center">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase border ${
                        m.difficulty === 'EASY' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' :
                        m.difficulty === 'MEDIUM' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                        'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      }`}>
                        {m.difficulty}
                      </span>
                      <span className="text-xs font-bold text-amber-400">+{m.coinReward} Coins</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-100">{m.title}</h3>
                    <p className="text-xs text-slate-400 line-clamp-2">{m.description}</p>
                  </div>

                  <Link
                    to="/play"
                    onClick={() => audioEngine.playClick()}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-cyan-500 hover:text-slate-950 border border-cyan-500/40 text-cyan-300 font-bold text-xs flex items-center justify-center gap-2 transition-all"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" /> LAUNCH MISSION
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications Drawer (Right Col) */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-extrabold tracking-wider text-slate-100 uppercase flex items-center gap-2 border-l-4 border-purple-500 pl-3">
                <Bell className="w-5 h-5 text-purple-400" /> NOTIFICATIONS
              </h2>
              <span className="text-xs text-slate-400">{notifications.length} alerts</span>
            </div>

            <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3 max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="text-center text-xs text-slate-500 py-8">No unread notifications</div>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} className="p-3 bg-slate-900/80 rounded-xl border border-slate-800/80 space-y-1">
                    <div className="flex justify-between text-xs font-bold text-cyan-300">
                      <span>{n.title}</span>
                      <span className="text-[10px] text-slate-500">{new Date(n.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className="text-xs text-slate-400">{n.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};
