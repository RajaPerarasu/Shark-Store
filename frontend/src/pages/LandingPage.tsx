import React from 'react';
import { Link } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Zap, Play, Trophy, Users, Cpu, ArrowRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PlayerCharacter } from '../game/PlayerCharacter';
import { audioEngine } from '../utils/AudioEngine';

export const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative w-full h-[calc(100vh-80px)] flex items-center justify-center overflow-hidden">
        
        {/* 3D Background Canvas Preview */}
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 2.2, 5], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 20, 10]} intensity={1.5} />
            <pointLight position={[0, 3, 2]} color="#00f0ff" intensity={4} />
            <fog attach="fog" args={['#07090e', 4, 18]} />

            {/* Realistic Virtual Human Character standing in hero section */}
            <PlayerCharacter
              position={[0, -0.6, 0]}
              rotation={0.2}
              animState="idle"
              isAiming={false}
              isShooting={false}
              currentWeapon="Viper Assault Rifle"
            />
          </Canvas>

          {/* Gradient Overlay Mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-transparent to-slate-950/90 pointer-events-none" />
        </div>

        {/* Hero Content Overlay */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest animate-pulse-glow">
            <Zap className="w-4 h-4 text-cyan-400" /> AAA 3D TACTICAL SHOOTER PLATFORM
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-widest uppercase">
            <span className="bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent block">
              CYBER STRIKE
            </span>
            <span className="text-2xl md:text-4xl font-extrabold text-cyan-400/90 block tracking-[0.3em] mt-2">
              SHADOW PROTOCOL
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto font-medium leading-relaxed">
            Enter the battlefield. Neutralize enemy AI androids, infiltrate mainframe servers, complete high-stakes protocols, and become a tactical legend.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              to="/play"
              onClick={() => audioEngine.playClick()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 font-extrabold text-slate-950 tracking-wider uppercase text-sm shadow-[0_0_30px_rgba(0,240,255,0.5)] hover:shadow-[0_0_45px_rgba(0,240,255,0.8)] hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <Play className="w-5 h-5 fill-slate-950" /> PLAY NOW 3D GAME
            </Link>

            <Link
              to="/missions"
              onClick={() => audioEngine.playClick()}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900/80 border border-cyan-500/40 text-cyan-300 font-bold tracking-wider uppercase text-sm hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
            >
              EXPLORE MISSIONS <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURES GRID SECTION */}
      <section className="py-20 bg-slate-950 border-t border-slate-900 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="text-center space-y-3">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 uppercase tracking-widest">
              NEXT-GEN combat <span className="text-cyan-400">SUBSYSTEMS</span>
            </h2>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              Engineered with modern WebGL / Three.js graphics, Spring Boot REST APIs, and real database persistence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <div className="glass-panel p-8 rounded-2xl border border-cyan-500/20 space-y-4 hover:border-cyan-500/50 transition-all group">
              <div className="w-12 h-12 bg-cyan-500/10 border border-cyan-500/40 rounded-xl flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-100">Realistic Virtual Human</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Full-featured 3D character mesh with tactical body armor, helmet visor glow, boots, and 11 distinct movement animation states.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-panel p-8 rounded-2xl border border-purple-500/20 space-y-4 hover:border-purple-500/50 transition-all group">
              <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/40 rounded-xl flex items-center justify-center text-purple-400 group-hover:scale-110 transition-transform">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-100">Persistent XP & Progression</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Every completed mission, score, achievement, and coin reward is saved directly into MySQL database records.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-panel p-8 rounded-2xl border border-amber-500/20 space-y-4 hover:border-amber-500/50 transition-all group">
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/40 rounded-xl flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-100">Admin Command Suite</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Role-based security architecture (`ROLE_ADMIN`) enabling real-time user management, mission editing, and analytics monitoring.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
