import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useSettingsStore } from '../store/useSettingsStore';
import { Volume2, Monitor, MousePointer } from 'lucide-react';
import { audioEngine } from '../utils/AudioEngine';

export const SettingsPage: React.FC = () => {
  const { settings, updateSettings } = useSettingsStore();

  const handleMusicChange = (val: number) => {
    updateSettings({ musicVolume: val });
    audioEngine.setVolumes(val, settings.sfxVolume);
  };

  const handleSfxChange = (val: number) => {
    updateSettings({ sfxVolume: val });
    audioEngine.setVolumes(settings.musicVolume, val);
    audioEngine.playGunshot();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto px-4 py-10 w-full space-y-8">
        
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold tracking-wider text-cyan-300 uppercase">
            SYSTEM & AUDIO SETTINGS
          </h1>
          <p className="text-xs text-slate-400">
            Configure sound levels, graphics quality, and mouse sensitivity
          </p>
        </div>

        <div className="glass-panel-glow p-8 rounded-3xl border border-cyan-500/40 space-y-8 shadow-2xl">
          
          {/* Audio Controls */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Volume2 className="w-4 h-4 text-cyan-400" /> AUDIO SYNTHESIZER VOLUMES
            </h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Background Synth Music (BGM)</span>
                  <span className="text-cyan-400">{settings.musicVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.musicVolume}
                  onChange={(e) => handleMusicChange(Number(e.target.value))}
                  className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Sound Effects (SFX - Weapons & Combat)</span>
                  <span className="text-cyan-400">{settings.sfxVolume}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={settings.sfxVolume}
                  onChange={(e) => handleSfxChange(Number(e.target.value))}
                  className="w-full accent-cyan-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Graphics Quality */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <Monitor className="w-4 h-4 text-purple-400" /> 3D GRAPHICS QUALITY PRESET
            </h3>

            <div className="grid grid-cols-4 gap-3">
              {(['LOW', 'MEDIUM', 'HIGH', 'ULTRA'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => updateSettings({ graphicsQuality: q })}
                  className={`py-3 rounded-xl text-xs font-extrabold uppercase transition-all ${
                    settings.graphicsQuality === q
                      ? 'bg-purple-600 text-slate-100 shadow-[0_0_15px_rgba(168,85,247,0.4)] border border-purple-400'
                      : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Mouse Sensitivity */}
          <div className="space-y-4">
            <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
              <MousePointer className="w-4 h-4 text-amber-400" /> CAMERA SENSITIVITY
            </h3>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-300">Mouse Sensitivity Multiplier</span>
                <span className="text-amber-400">{settings.sensitivity}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="100"
                value={settings.sensitivity}
                onChange={(e) => updateSettings({ sensitivity: Number(e.target.value) })}
                className="w-full accent-amber-400 bg-slate-800 h-2 rounded-lg cursor-pointer"
              />
            </div>
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
};
