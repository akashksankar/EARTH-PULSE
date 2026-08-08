import React from 'react';
import { Compass, Radio, Sparkles, Activity, ShieldCheck, Newspaper, BookOpen, ChevronRight } from 'lucide-react';

interface LandingHeroProps {
  onExplore: () => void;
  onViewLive: () => void;
  onAskEarth: () => void;
  activeEventsCount: number;
  newsCount: number;
  researchCount: number;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onExplore,
  onViewLive,
  onAskEarth,
  activeEventsCount,
  newsCount,
  researchCount,
}) => {
  return (
    <div className="relative overflow-hidden bg-[#0a0c10] border-b border-slate-800/80 py-12 sm:py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Interactive Subtle Animated SVG Earth Geographic Grid */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Subtle Geographic Latitude Lines */}
          <line x1="0" y1="20%" x2="100%" y2="20%" stroke="#059669" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#059669" strokeWidth="0.8" opacity="0.6" />
          <line x1="0" y1="80%" x2="100%" y2="80%" stroke="#059669" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4" />
          
          {/* Pulsing Station Markers */}
          <circle cx="28%" cy="45%" r="4" fill="#10b981" className="animate-ping" opacity="0.7" />
          <circle cx="28%" cy="45%" r="3" fill="#10b981" />
          
          <circle cx="72%" cy="38%" r="4" fill="#0ea5e9" className="animate-ping" opacity="0.7" />
          <circle cx="72%" cy="38%" r="3" fill="#0ea5e9" />

          <circle cx="48%" cy="62%" r="4" fill="#f59e0b" className="animate-ping" opacity="0.7" />
          <circle cx="48%" cy="62%" r="3" fill="#f59e0b" />
        </svg>
      </div>

      <div className="relative max-w-5xl mx-auto text-center space-y-8">
        
        {/* Editorial Eyebrow Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium tracking-wide">
          <Activity className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
          <span>EARTH//PULSE OBSERVATORY • GLOBAL INTEL LAYER</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-sans font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-slate-100 leading-[1.08]">
          UNDERSTAND <br className="hidden sm:inline" />
          THE PLANET <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400">IN MOTION.</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 font-sans font-normal leading-relaxed">
          Explore environmental change, scientific knowledge, real-time sensor streams, and community field observations across the world.
        </p>

        {/* Primary Action Callouts */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-2">
          <button
            onClick={onExplore}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-sm tracking-wide shadow-lg shadow-emerald-500/15 transition-all transform hover:-translate-y-0.5"
          >
            <Compass className="w-4 h-4 text-slate-950" />
            <span>Explore Earth</span>
            <ChevronRight className="w-4 h-4 text-slate-950" />
          </button>

          <button
            onClick={onViewLive}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-mono font-medium text-sm transition-all"
          >
            <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>View Live Data</span>
          </button>

          <button
            onClick={onAskEarth}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-teal-500/20 to-sky-500/20 border border-teal-500/40 hover:border-teal-400 text-teal-200 font-mono font-medium text-sm transition-all"
          >
            <Sparkles className="w-4 h-4 text-teal-300" />
            <span>Ask Earth AI</span>
          </button>
        </div>

        {/* Live Earth Status Counter Ticker */}
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <div className="p-4 rounded-xl bg-[#11141c]/80 border border-slate-800/80 flex items-center gap-3 text-left">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-mono font-bold text-slate-100">{activeEventsCount}</div>
              <div className="text-xs font-mono text-slate-400 uppercase">Active Events Monitored</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#11141c]/80 border border-slate-800/80 flex items-center gap-3 text-left">
            <div className="p-2.5 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Newspaper className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-mono font-bold text-slate-100">{newsCount}</div>
              <div className="text-xs font-mono text-slate-400 uppercase">Environmental Stories</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#11141c]/80 border border-slate-800/80 flex items-center gap-3 text-left">
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-mono font-bold text-slate-100">{researchCount}</div>
              <div className="text-xs font-mono text-slate-400 uppercase">Peer Research Papers</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
