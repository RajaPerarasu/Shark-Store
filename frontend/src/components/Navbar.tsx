import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { Shield, Zap, Award, Coins, User, LogOut, LayoutDashboard, Menu, X, Settings } from 'lucide-react';
import { audioEngine } from '../utils/AudioEngine';

export const Navbar: React.FC = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    audioEngine.playClick();
    logout();
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 glass-panel border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <Link 
            to="/" 
            onClick={() => audioEngine.playClick()} 
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="relative w-11 h-11 bg-slate-900 border border-cyan-500/50 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.7)] transition-all">
              <Shield className="w-6 h-6 text-cyan-400" />
              <Zap className="w-4 h-4 text-purple-400 absolute -bottom-1 -right-1" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-widest text-lg bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent group-hover:text-cyan-300 transition-colors">
                CYBER STRIKE
              </span>
              <span className="text-[10px] font-bold tracking-[0.25em] text-cyan-400/80 uppercase">
                SHADOW PROTOCOL
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              to="/" 
              onClick={() => audioEngine.playClick()}
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${isActive('/') ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 pb-1' : 'text-slate-300'}`}
            >
              Home
            </Link>
            <Link 
              to="/missions" 
              onClick={() => audioEngine.playClick()}
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${isActive('/missions') ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 pb-1' : 'text-slate-300'}`}
            >
              Missions
            </Link>

            <Link 
              to="/play" 
              onClick={() => audioEngine.playClick()}
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${isActive('/play') ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 pb-1' : 'text-slate-300'}`}
            >
              Play 3D Game
            </Link>
            <Link 
              to="/leaderboard" 
              onClick={() => audioEngine.playClick()}
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${isActive('/leaderboard') ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 pb-1' : 'text-slate-300'}`}
            >
              Leaderboard
            </Link>
            <Link 
              to="/achievements" 
              onClick={() => audioEngine.playClick()}
              className={`text-sm font-medium transition-colors hover:text-cyan-400 ${isActive('/achievements') ? 'text-cyan-400 font-semibold border-b-2 border-cyan-400 pb-1' : 'text-slate-300'}`}
            >
              Achievements
            </Link>
          </div>

          {/* Right Action / Auth Profile Area */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                
                {/* Coins Counter */}
                <div className="flex items-center gap-1.5 bg-slate-900/80 px-3 py-1.5 rounded-full border border-amber-500/30 text-amber-400 text-xs font-bold shadow-[0_0_10px_rgba(245,158,11,0.15)]">
                  <Coins className="w-4 h-4 text-amber-400" />
                  <span>{user.coins}</span>
                </div>

                {/* Level Counter */}
                <div className="flex items-center gap-1 bg-slate-900/80 px-3 py-1.5 rounded-full border border-cyan-500/30 text-cyan-400 text-xs font-bold shadow-[0_0_10px_rgba(0,240,255,0.15)]">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span>LVL {user.level}</span>
                </div>

                {/* Admin Button if Admin */}
                {user.role === 'ROLE_ADMIN' && (
                  <Link
                    to="/admin"
                    onClick={() => audioEngine.playClick()}
                    className="px-3 py-1.5 rounded-lg bg-purple-900/50 border border-purple-500/50 text-purple-300 text-xs font-bold hover:bg-purple-800/60 transition-all shadow-[0_0_10px_rgba(168,85,247,0.3)]"
                  >
                    Admin Suite
                  </Link>
                )}

                {/* User Avatar & Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-cyan-500/40 hover:border-cyan-400 transition-all focus:outline-none"
                  >
                    <img 
                      src={user.avatar || 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150&auto=format&fit=crop&q=80'} 
                      alt={user.username} 
                      className="w-9 h-9 rounded-lg object-cover border border-cyan-400/50"
                    />
                    <span className="text-sm font-semibold text-slate-200 pr-1">{user.username}</span>
                  </button>

                  {/* Profile Menu Dropdown */}
                  {profileDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-56 glass-panel rounded-xl border border-cyan-500/30 p-2 shadow-2xl z-50">
                      <div className="px-3 py-2 border-b border-slate-800 text-xs text-slate-400">
                        Logged in as <span className="font-bold text-cyan-300">{user.email}</span>
                      </div>
                      <Link
                        to="/dashboard"
                        onClick={() => { setProfileDropdownOpen(false); audioEngine.playClick(); }}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:text-cyan-400 hover:bg-slate-900/60 rounded-lg transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-cyan-400" />
                        Dashboard
                      </Link>
                      <Link
                        to="/profile"
                        onClick={() => { setProfileDropdownOpen(false); audioEngine.playClick(); }}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:text-cyan-400 hover:bg-slate-900/60 rounded-lg transition-colors"
                      >
                        <User className="w-4 h-4 text-cyan-400" />
                        Player Profile
                      </Link>
                      <Link
                        to="/settings"
                        onClick={() => { setProfileDropdownOpen(false); audioEngine.playClick(); }}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:text-cyan-400 hover:bg-slate-900/60 rounded-lg transition-colors"
                      >
                        <Settings className="w-4 h-4 text-cyan-400" />
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors mt-1"
                      >
                        <LogOut className="w-4 h-4 text-rose-400" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  onClick={() => audioEngine.playClick()}
                  className="px-4 py-2 text-sm font-semibold text-slate-200 hover:text-cyan-400 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  to="/register"
                  onClick={() => audioEngine.playClick()}
                  className="px-5 py-2.5 text-sm font-bold tracking-wide uppercase rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_20px_rgba(0,240,255,0.4)] hover:shadow-[0_0_30px_rgba(0,240,255,0.7)] transition-all hover:scale-105"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-400 hover:text-cyan-400"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-cyan-500/30 px-4 pt-2 pb-6 space-y-3">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 hover:text-cyan-400">Home</Link>
          <Link to="/missions" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 hover:text-cyan-400">Missions</Link>
          <Link to="/play" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 hover:text-cyan-400">Play 3D Game</Link>
          <Link to="/leaderboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 hover:text-cyan-400">Leaderboard</Link>
          <Link to="/achievements" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-300 hover:text-cyan-400">Achievements</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-cyan-400 font-bold">Dashboard</Link>
              <button onClick={() => { setMobileMenuOpen(false); handleLogout(); }} className="block w-full text-left py-2 text-rose-400">Logout</button>
            </>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 text-sm bg-slate-900 border border-slate-700 rounded-lg text-slate-200">Log In</Link>
              <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="px-4 py-2 text-sm bg-cyan-500 text-slate-950 font-bold rounded-lg">Register</Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
