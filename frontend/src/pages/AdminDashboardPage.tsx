import React, { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import type { AdminDashboardData, User, Review } from '../types';
import { api } from '../services/api';
import { Users, Shield, Target, MessageSquare, Trophy, AlertTriangle, Trash2 } from 'lucide-react';
import { audioEngine } from '../utils/AudioEngine';

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<AdminDashboardData | null>(null);
  const [usersList, setUsersList] = useState<User[]>([]);
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [activeTab, setActiveTab] = useState<'users' | 'missions' | 'reviews'>('users');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const statsRes = await api.get<AdminDashboardData>('/admin/dashboard');
      const usersRes = await api.get<User[]>('/admin/users');
      const reviewsRes = await api.get<Review[]>('/admin/reviews');
      setStats(statsRes.data);
      setUsersList(usersRes.data);
      setReviewsList(reviewsRes.data);
    } catch (err) {
      console.error('Failed to load admin data:', err);
    }
  };

  const handleToggleStatus = async (userId: number, currentStatus: string) => {
    audioEngine.playClick();
    const newStatus = currentStatus === 'ACTIVE' ? 'DISABLED' : 'ACTIVE';
    try {
      await api.put(`/admin/users/${userId}/status`, { status: newStatus });
      fetchAdminData();
    } catch (err) {
      alert('Failed to update user status');
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!confirm('Are you sure you want to delete this user?')) return;
    audioEngine.playClick();
    try {
      await api.delete(`/admin/users/${userId}`);
      fetchAdminData();
    } catch (err) {
      alert('Failed to delete user');
    }
  };

  const handleDeleteReview = async (reviewId: number) => {
    if (!confirm('Delete this user review?')) return;
    audioEngine.playClick();
    try {
      await api.delete(`/admin/reviews/${reviewId}`);
      fetchAdminData();
    } catch (err) {
      alert('Failed to delete review');
    }
  };

  const filteredUsers = usersList.filter(
    (u) =>
      u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full space-y-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-800 pb-6">
          <div>
            <span className="text-xs font-bold text-purple-400 uppercase tracking-widest block">
              SYSTEM COMMAND SUITE
            </span>
            <h1 className="text-3xl font-extrabold text-slate-100 uppercase tracking-wider">
              ADMIN CONTROL DASHBOARD
            </h1>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                activeTab === 'users' ? 'bg-purple-600 text-slate-100' : 'bg-slate-900 text-slate-400'
              }`}
            >
              User Management
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all ${
                activeTab === 'reviews' ? 'bg-purple-600 text-slate-100' : 'bg-slate-900 text-slate-400'
              }`}
            >
              Review Moderation
            </button>
          </div>
        </div>

        {/* METRICS CARDS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="glass-panel p-4 rounded-2xl border border-cyan-500/30">
            <Users className="w-5 h-5 text-cyan-400 mb-1" />
            <div className="text-2xl font-black text-slate-100">{stats?.totalUsers || 0}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">TOTAL USERS</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-emerald-500/30">
            <Shield className="w-5 h-5 text-emerald-400 mb-1" />
            <div className="text-2xl font-black text-emerald-400">{stats?.activeUsers || 0}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">ACTIVE USERS</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-amber-500/30">
            <Target className="w-5 h-5 text-amber-400 mb-1" />
            <div className="text-2xl font-black text-amber-400">{stats?.totalMissions || 4}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">MISSIONS</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-purple-500/30">
            <Trophy className="w-5 h-5 text-purple-400 mb-1" />
            <div className="text-2xl font-black text-purple-400">{stats?.completedMissions || 0}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">COMPLETIONS</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-indigo-500/30">
            <MessageSquare className="w-5 h-5 text-indigo-400 mb-1" />
            <div className="text-2xl font-black text-indigo-400">{stats?.totalReviews || 0}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">REVIEWS</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-rose-500/30">
            <AlertTriangle className="w-5 h-5 text-rose-400 mb-1" />
            <div className="text-2xl font-black text-rose-400">{stats?.totalScores || 0}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">HIGH SCORES</div>
          </div>
        </div>

        {/* TAB CONTENT: USERS MANAGEMENT TABLE */}
        {activeTab === 'users' && (
          <div className="glass-panel rounded-3xl border border-purple-500/30 overflow-hidden p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-100 uppercase tracking-wider">
                REGISTERED USERS DIRECTORY
              </h3>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by username or email..."
                className="bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-xs text-slate-100 focus:outline-none focus:border-purple-400"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900 text-slate-400 uppercase font-extrabold border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4">USER</th>
                    <th className="py-3 px-4">ROLE</th>
                    <th className="py-3 px-4">LEVEL / XP</th>
                    <th className="py-3 px-4">STATUS</th>
                    <th className="py-3 px-4 text-right">ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-900/40">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img src={u.avatar} alt={u.username} className="w-8 h-8 rounded-lg object-cover" />
                          <div>
                            <span className="font-bold text-slate-200 block">{u.username}</span>
                            <span className="text-[10px] text-slate-500 block">{u.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold text-purple-400">{u.role}</td>
                      <td className="py-3 px-4 font-mono">LVL {u.level} ({u.xp} XP)</td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          u.status === 'ACTIVE' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                        }`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2">
                        <button
                          onClick={() => handleToggleStatus(u.id, u.status)}
                          className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[11px] font-bold"
                        >
                          {u.status === 'ACTIVE' ? 'Disable' : 'Enable'}
                        </button>
                        <button
                          onClick={() => handleDeleteUser(u.id)}
                          className="px-3 py-1 bg-rose-950/60 hover:bg-rose-900 text-rose-300 rounded-lg text-[11px] font-bold border border-rose-500/30"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB CONTENT: REVIEW MODERATION */}
        {activeTab === 'reviews' && (
          <div className="glass-panel rounded-3xl border border-purple-500/30 p-6 space-y-4">
            <h3 className="text-lg font-bold text-slate-100 uppercase tracking-wider">
              USER REVIEWS MODERATION
            </h3>
            <div className="space-y-3">
              {reviewsList.map((r) => (
                <div key={r.id} className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800 flex justify-between items-center gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-cyan-400 text-xs">{r.username}</span>
                      <span className="text-amber-400 font-bold text-xs">★ {r.rating}/5</span>
                    </div>
                    <p className="text-xs text-slate-300">{r.comment}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteReview(r.id)}
                    className="p-2 bg-rose-950/60 hover:bg-rose-900 text-rose-400 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
};
