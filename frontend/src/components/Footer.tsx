import React from 'react';
import { Shield, Terminal, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-cyan-500/20 text-slate-400 py-12 px-4 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
        
        {/* Brand info */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 border border-cyan-500/40 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <span className="font-extrabold tracking-widest text-slate-100 block">CYBER STRIKE</span>
              <span className="text-[9px] tracking-[0.2em] text-cyan-400 font-bold block uppercase">SHADOW PROTOCOL</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            AAA-inspired tactical cyberpunk third-person shooter platform. Enter the virtual battlefield, complete high-stakes protocols, and dominate the global leaderboards.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 border-l-2 border-cyan-500 pl-2">
            Navigation
          </h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/" className="hover:text-cyan-400 transition-colors">Home Landing</Link></li>
            <li><Link to="/play" className="hover:text-cyan-400 transition-colors">3D Tactical Combat</Link></li>
            <li><Link to="/missions" className="hover:text-cyan-400 transition-colors">Mission Intel</Link></li>
            <li><Link to="/leaderboard" className="hover:text-cyan-400 transition-colors">Global Leaderboard</Link></li>
            <li><Link to="/achievements" className="hover:text-cyan-400 transition-colors">Achievement Vault</Link></li>
          </ul>
        </div>

        {/* System Protocol Specs */}
        <div>
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 border-l-2 border-purple-500 pl-2">
            Protocol Status
          </h4>
          <ul className="space-y-2.5 text-xs">
            <li className="flex items-center gap-2 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Mainframe Grid: ONLINE</span>
            </li>
            <li className="flex items-center gap-2 text-cyan-400">
              <Terminal className="w-3.5 h-3.5" />
              <span>Spring Boot API: ACTIVE</span>
            </li>
            <li className="flex items-center gap-2 text-indigo-300">
              <ShieldAlert className="w-3.5 h-3.5 text-purple-400" />
              <span>MySQL Persistence: CONNECTED</span>
            </li>
            <li className="text-slate-500 text-[11px] pt-1">
              Version 1.0.0-PROD (Build 2026.08)
            </li>
          </ul>
        </div>

        {/* Security / Legal */}
        <div>
          <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-4 border-l-2 border-amber-500 pl-2">
            Tactical Security
          </h4>
          <p className="text-xs text-slate-400 leading-relaxed mb-3">
            Protected by BCrypt password hashing & JWT token authorization architecture.
          </p>
          <div className="text-[11px] text-slate-500 border-t border-slate-900 pt-3">
            © 2026 Cyber Strike: Shadow Protocol. All rights reserved. Original Cyberpunk Identity.
          </div>
        </div>

      </div>
    </footer>
  );
};
