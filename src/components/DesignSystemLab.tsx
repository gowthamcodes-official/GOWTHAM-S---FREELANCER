/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sliders, 
  Code2, 
  Copy, 
  Check, 
  Sparkles, 
  Layout, 
  Palette, 
  Layers,
  Terminal,
  MousePointerClick,
  MonitorCheck
} from 'lucide-react';

interface LabTokens {
  accent: 'violet' | 'sky' | 'emerald' | 'amber' | 'rose';
  radius: 'none' | 'md' | 'xl' | '3xl';
  theme: 'obsidian' | 'midnight' | 'cyber';
  density: 'compact' | 'balanced' | 'spacious';
  font: 'sans' | 'mono';
}

export default function DesignSystemLab() {
  const [tokens, setTokens] = useState<LabTokens>({
    accent: 'violet',
    radius: 'xl',
    theme: 'obsidian',
    density: 'balanced',
    font: 'sans',
  });

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');

  // Token Value Mapping
  const accentColors = {
    violet: {
      name: 'Violet Glow',
      bg: 'bg-violet-600',
      text: 'text-violet-400',
      border: 'border-violet-500/30',
      glow: 'shadow-violet-500/10',
      gradient: 'from-violet-500 to-fuchsia-400',
      badge: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
      hex: '#8b5cf6'
    },
    sky: {
      name: 'Sky Cyan',
      bg: 'bg-sky-600',
      text: 'text-sky-400',
      border: 'border-sky-500/30',
      glow: 'shadow-sky-500/10',
      gradient: 'from-sky-500 to-cyan-400',
      badge: 'bg-sky-500/10 text-sky-300 border-sky-500/20',
      hex: '#0ea5e9'
    },
    emerald: {
      name: 'Emerald Neo',
      bg: 'bg-emerald-600',
      text: 'text-emerald-400',
      border: 'border-emerald-500/30',
      glow: 'shadow-emerald-500/10',
      gradient: 'from-emerald-500 to-teal-400',
      badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
      hex: '#10b981'
    },
    amber: {
      name: 'Amber Sun',
      bg: 'bg-amber-600',
      text: 'text-amber-400',
      border: 'border-amber-500/30',
      glow: 'shadow-amber-500/10',
      gradient: 'from-amber-500 to-orange-400',
      badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
      hex: '#f59e0b'
    },
    rose: {
      name: 'Rose Sunset',
      bg: 'bg-rose-600',
      text: 'text-rose-400',
      border: 'border-rose-500/30',
      glow: 'shadow-rose-500/10',
      gradient: 'from-rose-500 to-pink-400',
      badge: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
      hex: '#f43f5e'
    },
  };

  const radii = {
    none: { label: 'Sharp', class: 'rounded-none', desc: 'Minimalist industrial' },
    md: { label: 'Sleek', class: 'rounded-lg', desc: 'Standard system UI' },
    xl: { label: 'Elegant', class: 'rounded-2xl', desc: 'Modern high-end card' },
    '3xl': { label: 'Organic', class: 'rounded-[2rem]', desc: 'Playful fluid structure' },
  };

  const themes = {
    obsidian: {
      label: 'Obsidian Deep',
      class: 'bg-zinc-950 border-white/5 text-zinc-100',
      bgClass: 'bg-zinc-950/80',
      inner: 'bg-zinc-900/50',
      grid: 'rgba(255, 255, 255, 0.02)'
    },
    midnight: {
      label: 'Midnight Blue',
      class: 'bg-slate-950 border-sky-500/10 text-slate-100',
      bgClass: 'bg-slate-950/80',
      inner: 'bg-slate-900/40',
      grid: 'rgba(14, 165, 233, 0.02)'
    },
    cyber: {
      label: 'Cyber Steel',
      class: 'bg-neutral-900 border-zinc-700/30 text-neutral-100',
      bgClass: 'bg-neutral-900/80',
      inner: 'bg-neutral-950/60',
      grid: 'rgba(163, 163, 163, 0.02)'
    },
  };

  const densities = {
    compact: { label: 'Compact', padding: 'p-4 gap-3', text: 'text-xs', header: 'h-8' },
    balanced: { label: 'Balanced', padding: 'p-6 gap-5', text: 'text-sm', header: 'h-11' },
    spacious: { label: 'Spacious', padding: 'p-8 gap-7', text: 'text-base', header: 'h-14' },
  };

  const activeAccent = accentColors[tokens.accent];
  const activeRadius = radii[tokens.radius];
  const activeTheme = themes[tokens.theme];
  const activeDensity = densities[tokens.density];

  // Generate copyable pristine tailwind card code
  const generatedCode = `<div className="${activeTheme.class} ${activeRadius.class} ${activeDensity.padding} border backdrop-blur-xl flex flex-col hover:border-zinc-500/20 shadow-2xl transition-all duration-300">
  {/* Header Block */}
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-2">
      <div className="w-2 h-2 rounded-full ${activeAccent.bg} animate-pulse" />
      <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest">System Monitor</span>
    </div>
    <span className="px-2.5 py-0.5 text-[9px] font-mono rounded ${activeAccent.badge}">
      ONLINE
    </span>
  </div>

  {/* Metric Visualizer */}
  <div className="space-y-2">
    <span className="font-sans text-2xl font-black text-white tracking-tight leading-none">$14,240.00</span>
    <p className="text-zinc-400 text-xs font-light">Gross digital conversion index</p>
  </div>

  {/* Interactive Progress Indicator */}
  <div className="space-y-1">
    <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500">
      <span>TRANSMISSION PROGRESS</span>
      <span className="${activeAccent.text}">85%</span>
    </div>
    <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
      <div className="h-full bg-gradient-to-r ${activeAccent.gradient} rounded-full" style={{ width: '85%' }} />
    </div>
  </div>

  {/* Action Button */}
  <button className="w-full py-2.5 ${activeRadius.class} bg-white hover:bg-zinc-200 text-zinc-950 font-mono text-[10px] font-bold uppercase tracking-wider transition-all">
    Execute Inquire Protocol
  </button>
</div>`;

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative w-full rounded-2xl border border-white/10 bg-zinc-950/40 backdrop-blur-xl overflow-hidden flex flex-col lg:flex-row shadow-2xl min-h-[550px]">
      
      {/* Simulation Info */}
      <div className="absolute top-4 left-4 z-20 flex gap-2.5 text-[10px] font-mono select-none">
        <div className="px-3 py-1.5 rounded-md bg-zinc-900/80 border border-white/5 backdrop-blur-sm text-zinc-400 flex items-center gap-1.5 shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse"></span>
          TOKEN ENGINE: LIVE
        </div>
        <div className="px-3 py-1.5 rounded-md bg-zinc-900/80 border border-white/5 backdrop-blur-sm text-zinc-400 shadow-md">
          ACCENT: <span className="text-violet-400 font-semibold uppercase">{tokens.accent}</span>
        </div>
        <div className="px-3 py-1.5 rounded-md bg-zinc-900/80 border border-white/5 backdrop-blur-sm text-zinc-400 shadow-md">
          RADIUS: <span className="text-sky-400 font-semibold uppercase">{tokens.radius}</span>
        </div>
      </div>

      {/* Main Sandbox Preview & Code Section (Left / Center) */}
      <div className="flex-grow flex flex-col justify-between p-6 lg:p-8 relative min-h-[350px] lg:min-h-[500px]">
        {/* Subtle grid indicators in corner */}
        <div className="absolute bottom-4 left-4 text-[9px] text-zinc-500 font-mono tracking-wider pointer-events-none uppercase">
          WORKSPACE_GRID // FIDELITY: 100%
        </div>

        {/* Workspace Grid Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle, ${activeTheme.grid} 1px, transparent 1px)`,
            backgroundSize: '24px 24px'
          }}
        />

        {/* Tab switch for Preview vs Code */}
        <div className="flex justify-end mb-6 relative z-10">
          <div className="flex gap-1 bg-zinc-900/80 p-1 rounded-lg border border-white/5">
            <button
              onClick={() => setActiveTab('preview')}
              className={`px-3 py-1.5 rounded-md text-[10px] font-mono uppercase tracking-wider transition ${
                activeTab === 'preview'
                  ? 'bg-white text-zinc-950 font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Live Canvas
            </button>
            <button
              onClick={() => setActiveTab('code')}
              className={`px-3 py-1.5 rounded-md text-[10px] font-mono uppercase tracking-wider transition ${
                activeTab === 'code'
                  ? 'bg-white text-zinc-950 font-bold'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Source Code
            </button>
          </div>
        </div>

        {/* Active Content Display */}
        <div className="flex-grow flex items-center justify-center py-6 relative z-10">
          <AnimatePresence mode="wait">
            {activeTab === 'preview' ? (
              <motion.div
                key="preview-pane"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-sm"
              >
                {/* Dynamically Styled Sandbox Card */}
                <div 
                  className={`w-full ${activeTheme.class} ${activeRadius.class} ${activeDensity.padding} border shadow-2xl hover:border-white/10 transition-all duration-350 flex flex-col`}
                >
                  {/* Top Bar info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${activeAccent.bg} animate-pulse`} />
                      <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest font-semibold">
                        Telemetry Node
                      </span>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded text-[8px] font-mono uppercase tracking-wider ${activeAccent.badge}`}>
                      ONLINE
                    </span>
                  </div>

                  {/* Core metric and texts */}
                  <div className="space-y-1.5">
                    <span className="block font-sans font-black text-3xl text-white tracking-tight leading-none">
                      $14,240.00
                    </span>
                    <p className="text-zinc-400 text-xs font-light leading-relaxed font-sans">
                      Performance Index tracking active live data streams. Experience immediate adjustments as tokens modify.
                    </p>
                  </div>

                  {/* Interactive slider indicator */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center text-[9px] font-mono text-zinc-500">
                      <span>TRANSMISSION PROGRESS</span>
                      <span className={`${activeAccent.text} font-bold`}>85%</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '85%' }}
                        className={`h-full bg-gradient-to-r ${activeAccent.gradient} rounded-full`}
                      />
                    </div>
                  </div>

                  {/* Mock Interactive Button */}
                  <button 
                    className={`w-full py-3 ${activeRadius.class} bg-white hover:bg-zinc-200 text-zinc-950 font-mono text-[10px] font-extrabold uppercase tracking-widest transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer`}
                  >
                    <MousePointerClick className="w-3.5 h-3.5 text-zinc-950" />
                    Inquiry Protocol
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="code-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="w-full max-w-lg bg-zinc-900/60 rounded-xl border border-white/5 p-5 font-mono text-[11px] leading-relaxed text-zinc-300 relative overflow-x-auto max-h-[300px] shadow-inner"
              >
                <div className="absolute top-3 right-3">
                  <button
                    onClick={handleCopyCode}
                    className="p-1.5 rounded bg-zinc-950 hover:bg-zinc-800 border border-white/5 text-zinc-400 hover:text-white transition duration-200 flex items-center gap-1 text-[10px] cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400 animate-pulse" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Copy Tailwind</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="text-left select-all whitespace-pre-wrap">
                  {generatedCode}
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Status indicator on bottom */}
        <div className="hidden lg:flex items-center gap-4 text-[9px] font-mono text-zinc-500 border-t border-white/5 pt-4">
          <div className="flex items-center gap-1">
            <MonitorCheck className="w-3.5 h-3.5 text-sky-400" />
            <span>RESPONSIVE RENDER: YES</span>
          </div>
          <span>/</span>
          <div className="flex items-center gap-1">
            <Sliders className="w-3.5 h-3.5 text-violet-400" />
            <span>ACCENT HEX: {activeAccent.hex}</span>
          </div>
        </div>
      </div>

      {/* Control Console Sidebar (Right) */}
      <div className="w-full lg:w-80 border-t lg:border-t-0 lg:border-l border-white/10 bg-zinc-950/60 backdrop-blur-2xl p-6 flex flex-col justify-between overflow-y-auto max-h-[350px] lg:max-h-none z-10">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-2">
              <Sliders className="w-3.5 h-3.5 text-violet-400" />
              Token Console
            </h3>
            <button
              onClick={() => setTokens({ accent: 'violet', radius: 'xl', theme: 'obsidian', density: 'balanced', font: 'sans' })}
              className="text-zinc-500 hover:text-white transition text-[9px] uppercase tracking-wider font-mono bg-zinc-900 px-2 py-1 rounded border border-white/5"
            >
              Reset
            </button>
          </div>

          {/* Accent Color Config */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono text-zinc-400 block uppercase tracking-wider flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-sky-400" />
              Accent Chroma
            </label>
            <div className="flex gap-2">
              {(Object.keys(accentColors) as LabTokens['accent'][]).map((col) => {
                const colorInfo = accentColors[col];
                return (
                  <button
                    key={col}
                    onClick={() => setTokens({ ...tokens, accent: col })}
                    title={colorInfo.name}
                    className={`w-7 h-7 rounded-full border flex items-center justify-center transition duration-200 cursor-pointer ${colorInfo.bg} ${
                      tokens.accent === col
                        ? 'ring-2 ring-white border-zinc-950 scale-110 shadow-lg'
                        : 'border-white/10 scale-100 hover:scale-105'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-[10px] font-mono text-zinc-500 block">
              Selection: <span className="text-white uppercase font-bold">{tokens.accent}</span>
            </span>
          </div>

          {/* Border Radius Config */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono text-zinc-400 block uppercase tracking-wider flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-violet-400" />
              Border Radius
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(Object.keys(radii) as LabTokens['radius'][]).map((rad) => (
                <button
                  key={rad}
                  onClick={() => setTokens({ ...tokens, radius: rad })}
                  className={`px-2 py-1.5 rounded border text-[10px] font-mono uppercase tracking-wider text-center transition duration-200 cursor-pointer ${
                    tokens.radius === rad
                      ? 'bg-violet-500/10 text-violet-300 border-violet-500/40 font-semibold'
                      : 'bg-zinc-900 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  {radii[rad].label}
                </button>
              ))}
            </div>
            <span className="text-[9px] font-mono text-zinc-500 block leading-tight">
              // {radii[tokens.radius].desc}
            </span>
          </div>

          {/* Theme Base Config */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono text-zinc-400 block uppercase tracking-wider flex items-center gap-1.5">
              <Layout className="w-3.5 h-3.5 text-emerald-400" />
              Theme Backdrop
            </label>
            <div className="grid grid-cols-1 gap-2">
              {(Object.keys(themes) as LabTokens['theme'][]).map((th) => (
                <button
                  key={th}
                  onClick={() => setTokens({ ...tokens, theme: th })}
                  className={`px-3 py-2 rounded-xl border text-[10px] font-mono uppercase tracking-wider text-left transition duration-200 flex items-center justify-between cursor-pointer ${
                    tokens.theme === th
                      ? 'bg-white text-zinc-950 border-white font-bold'
                      : 'bg-zinc-900 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  <span>{themes[th].label}</span>
                  <span className={`w-2.5 h-2.5 rounded-full border border-white/10 ${
                    th === 'obsidian' ? 'bg-zinc-950' : th === 'midnight' ? 'bg-slate-950' : 'bg-neutral-900'
                  }`} />
                </button>
              ))}
            </div>
          </div>

          {/* Padding / Layout Density */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono text-zinc-400 block uppercase tracking-wider">
              Layout Density
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(densities) as LabTokens['density'][]).map((ds) => (
                <button
                  key={ds}
                  onClick={() => setTokens({ ...tokens, density: ds })}
                  className={`py-1 rounded border text-[9px] font-mono uppercase tracking-wider text-center transition cursor-pointer ${
                    tokens.density === ds
                      ? 'bg-violet-500/20 text-violet-300 border-violet-500/50'
                      : 'bg-zinc-900 border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  {densities[ds].label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-4 mt-6 hidden lg:block">
          <p className="text-[9px] font-mono text-zinc-500 leading-normal uppercase">
            // INTERACTIVE COMPILER MODULE.<br />
            // LIVE PREVIEWS MAP TO PRODUCTION-GRADE REJECTS.<br />
            // OPTIMIZED FIGMA-TO-REACT TRANSLATIONS.
          </p>
        </div>
      </div>
    </div>
  );
}
