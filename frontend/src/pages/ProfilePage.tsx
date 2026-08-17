import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useAuthStore } from '../store/useAuthStore';
import { Check, Save } from 'lucide-react';
import { api } from '../services/api';
import { audioEngine } from '../utils/AudioEngine';

const AVATAR_OPTIONS = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80',
];

export const ProfilePage: React.FC = () => {
  const { user, updateUser } = useAuthStore();
  const [username, setUsername] = useState(user?.username || '');
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || AVATAR_OPTIONS[0]);
  const [isSaved, setIsSaved] = useState(false);

  if (!user) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    audioEngine.playClick();
    try {
      const res = await api.put('/users/me', { username, avatar: selectedAvatar });
      updateUser(res.data);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2500);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to update profile');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold tracking-wider text-cyan-300 uppercase">
            PLAYER OPERATIVE PROFILE
          </h1>
          <p className="text-xs text-slate-400">
            Customize your codename and tactical avatar identity
          </p>
        </div>

        <div className="glass-panel-glow p-8 rounded-3xl border border-cyan-500/40 space-y-8 shadow-2xl">
          
          {/* Avatar Selector */}
          <div className="space-y-4">
            <label className="text-sm font-extrabold text-slate-200 uppercase tracking-wider block text-center">
              SELECT TACTICAL AVATAR
            </label>
            <div className="flex justify-center flex-wrap gap-4">
              {AVATAR_OPTIONS.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedAvatar(imgUrl)}
                  className={`relative p-1 rounded-2xl transition-all ${
                    selectedAvatar === imgUrl
                      ? 'border-2 border-cyan-400 shadow-[0_0_20px_rgba(0,240,255,0.6)] scale-110'
                      : 'border border-slate-800 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={imgUrl} alt="Avatar option" className="w-16 h-16 rounded-xl object-cover" />
                  {selectedAvatar === imgUrl && (
                    <div className="absolute -top-1 -right-1 bg-cyan-400 text-slate-950 rounded-full p-0.5">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Edit Profile Form */}
          <form onSubmit={handleSave} className="space-y-6 max-w-md mx-auto">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Codename (Username)
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl py-3 px-4 text-sm text-slate-100 focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Comm Email (Read-Only)
              </label>
              <input
                type="text"
                disabled
                value={user.email}
                className="w-full bg-slate-900/50 border border-slate-800 rounded-xl py-3 px-4 text-sm text-slate-500 cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-extrabold text-slate-950 uppercase tracking-wider text-sm shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" /> SAVE PROFILE CHANGES
            </button>

            {isSaved && (
              <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-400 text-xs font-bold text-center animate-fade-in">
                Profile changes successfully updated in database!
              </div>
            )}
          </form>

        </div>

      </main>

      <Footer />
    </div>
  );
};
