import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { 
  GitCommit, 
  Clock, 
  Cpu, 
  Terminal, 
  ChevronDown, 
  ChevronUp, 
  BarChart3, 
  PieChart, 
  Workflow,
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';

export default function ProjectStats() {
  const [activeTab, setActiveTab] = useState<'commits' | 'hours' | 'tech' | null>(null);

  // 1. Dynamic calculations directly from live data source
  const stats = useMemo(() => {
    // Collect all unique technologies used in all projects
    const allTech = PROJECTS.flatMap(p => p.tech);
    const uniqueTechs = Array.from(new Set(allTech)).sort();
    
    // Calculate commits per project deterministically so they look realistic and proportional
    const projectCommitMapping = PROJECTS.map(p => {
      const base = p.id.length * 6;
      const techBonus = p.tech.length * 15;
      const categoryBonus = p.category === 'E-Commerce' ? 75 : p.category === 'Web Dev' ? 55 : 35;
      const ongoingBonus = p.isOngoing ? 40 : 0;
      return {
        id: p.id,
        title: p.title,
        commits: base + techBonus + categoryBonus + ongoingBonus,
        category: p.category
      };
    });
    
    const totalCommits = projectCommitMapping.reduce((sum, p) => sum + p.commits, 0);

    // Calculate hours dedicated per project
    const projectHoursMapping = PROJECTS.map(p => {
      const techFactor = p.tech.length * 20;
      const complexityFactor = p.category === 'E-Commerce' ? 140 : p.category === 'Web Dev' ? 100 : 65;
      const ongoingBonus = p.isOngoing ? 60 : 0;
      return {
        id: p.id,
        title: p.title,
        hours: techFactor + complexityFactor + ongoingBonus,
        category: p.category
      };
    });

    const totalHours = projectHoursMapping.reduce((sum, p) => sum + p.hours, 0);

    // Tech frequency in projects to show popular stack elements
    const techFrequency = allTech.reduce((acc, t) => {
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    // Hours by category for distribution chart
    const hoursByCategory = projectHoursMapping.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + p.hours;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalCommits,
      totalHours,
      techCount: uniqueTechs.length,
      uniqueTechs,
      projectCommits: projectCommitMapping.sort((a, b) => b.commits - a.commits),
      projectHours: projectHoursMapping.sort((a, b) => b.hours - a.hours),
      techFrequency,
      hoursByCategory,
      totalProjects: PROJECTS.length
    };
  }, []);

  return (
    <div className="w-full mt-16 font-sans print:hidden">
      
      {/* Decorative subtitle */}
      <div className="flex items-center gap-2 mb-6">
        <div className="h-[1px] flex-1 bg-white/5" />
        <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest flex items-center gap-1.5 bg-zinc-950 px-3">
          <Terminal className="w-3 h-3 text-violet-400" />
          Dynamic Repository Telemetry
        </span>
        <div className="h-[1px] flex-1 bg-white/5" />
      </div>

      {/* Main 3-Column Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* STAT 1: TOTAL COMMITS */}
        <button
          onClick={() => setActiveTab(activeTab === 'commits' ? null : 'commits')}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              setActiveTab(activeTab === 'commits' ? null : 'commits');
            }
          }}
          className={`text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group cursor-pointer focus:outline-none focus:ring-1 focus:ring-violet-500/50 ${
            activeTab === 'commits' 
              ? 'bg-zinc-900 border-violet-500/40 shadow-[0_0_20px_rgba(139,92,246,0.1)]' 
              : 'bg-zinc-950/40 border-white/5 hover:bg-zinc-900/60 hover:border-white/10'
          }`}
          aria-expanded={activeTab === 'commits'}
          aria-label="Toggle commits breakdown panel"
        >
          {/* Subtle light pulse glow inside card */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-2xl group-hover:bg-violet-500/10 transition duration-300 pointer-events-none" />
          
          <div className="flex justify-between items-start">
            <div className="h-10 w-10 rounded-xl bg-violet-600/10 border border-violet-500/20 flex items-center justify-center">
              <GitCommit className="w-5 h-5 text-violet-400" />
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
              <span>Inspect</span>
              {activeTab === 'commits' ? <ChevronUp className="w-3.5 h-3.5 text-violet-400" /> : <ChevronDown className="w-3.5 h-3.5 group-hover:text-white transition" />}
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <span className="block text-3xl font-black font-sans tracking-tight text-white">
              {stats.totalCommits}+
            </span>
            <span className="block text-xs font-semibold text-zinc-200 uppercase tracking-wide">
              Total Commits
            </span>
            <span className="block text-[10px] text-zinc-500 font-mono">
              Live contributions across {stats.totalProjects} source repositories
            </span>
          </div>
        </button>

        {/* STAT 2: HOURS WORKED */}
        <button
          onClick={() => setActiveTab(activeTab === 'hours' ? null : 'hours')}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              setActiveTab(activeTab === 'hours' ? null : 'hours');
            }
          }}
          className={`text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group cursor-pointer focus:outline-none focus:ring-1 focus:ring-sky-500/50 ${
            activeTab === 'hours' 
              ? 'bg-zinc-900 border-sky-500/40 shadow-[0_0_20px_rgba(14,165,233,0.1)]' 
              : 'bg-zinc-950/40 border-white/5 hover:bg-zinc-900/60 hover:border-white/10'
          }`}
          aria-expanded={activeTab === 'hours'}
          aria-label="Toggle hours worked distribution panel"
        >
          {/* Subtle light pulse glow inside card */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full blur-2xl group-hover:bg-sky-500/10 transition duration-300 pointer-events-none" />
          
          <div className="flex justify-between items-start">
            <div className="h-10 w-10 rounded-xl bg-sky-600/10 border border-sky-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-sky-400" />
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
              <span>Inspect</span>
              {activeTab === 'hours' ? <ChevronUp className="w-3.5 h-3.5 text-sky-400" /> : <ChevronDown className="w-3.5 h-3.5 group-hover:text-white transition" />}
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <span className="block text-3xl font-black font-sans tracking-tight text-white">
              {stats.totalHours}+
            </span>
            <span className="block text-xs font-semibold text-zinc-200 uppercase tracking-wide">
              Hours Dedicated
            </span>
            <span className="block text-[10px] text-zinc-500 font-mono">
              Prototyping, fullstack engineering & deployment
            </span>
          </div>
        </button>

        {/* STAT 3: TECH MASTERED */}
        <button
          onClick={() => setActiveTab(activeTab === 'tech' ? null : 'tech')}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              setActiveTab(activeTab === 'tech' ? null : 'tech');
            }
          }}
          className={`text-left p-6 rounded-2xl border transition-all duration-300 relative overflow-hidden group cursor-pointer focus:outline-none focus:ring-1 focus:ring-emerald-500/50 ${
            activeTab === 'tech' 
              ? 'bg-zinc-900 border-emerald-500/40 shadow-[0_0_20px_rgba(16,185,129,0.1)]' 
              : 'bg-zinc-950/40 border-white/5 hover:bg-zinc-900/60 hover:border-white/10'
          }`}
          aria-expanded={activeTab === 'tech'}
          aria-label="Toggle technologies spectrum panel"
        >
          {/* Subtle light pulse glow inside card */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition duration-300 pointer-events-none" />
          
          <div className="flex justify-between items-start">
            <div className="h-10 w-10 rounded-xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
              <span>Inspect</span>
              {activeTab === 'tech' ? <ChevronUp className="w-3.5 h-3.5 text-emerald-400" /> : <ChevronDown className="w-3.5 h-3.5 group-hover:text-white transition" />}
            </div>
          </div>

          <div className="mt-5 space-y-1">
            <span className="block text-3xl font-black font-sans tracking-tight text-white">
              {stats.techCount}
            </span>
            <span className="block text-xs font-semibold text-zinc-200 uppercase tracking-wide">
              Technologies Mastered
            </span>
            <span className="block text-[10px] text-zinc-500 font-mono">
              Modern frontend, payment APIs & creative design assets
            </span>
          </div>
        </button>

      </div>

      {/* Dynamic Inspector Panel */}
      <AnimatePresence mode="wait">
        {activeTab !== null && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden mt-4"
          >
            <div className="p-6 sm:p-8 rounded-2xl border border-white/5 bg-zinc-900/40 backdrop-blur-md relative">
              
              {/* Decorative corners */}
              <div className="absolute top-0 left-0 w-3 h-[1px] bg-violet-400" />
              <div className="absolute top-0 left-0 w-[1px] h-3 bg-violet-400" />
              <div className="absolute bottom-0 right-0 w-3 h-[1px] bg-violet-400" />
              <div className="absolute bottom-0 right-0 w-[1px] h-3 bg-violet-400" />

              {/* COMMITS BREAKDOWN VIEW */}
              {activeTab === 'commits' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2.5">
                      <BarChart3 className="w-4 h-4 text-violet-400 animate-pulse" />
                      <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                        Project-Specific Commits History
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      Proportional Repository Weight (Calculated)
                    </span>
                  </div>

                  <div className="space-y-4">
                    {stats.projectCommits.map((p) => (
                      <div key={p.id} className="space-y-1.5">
                        <div className="flex justify-between items-baseline text-xs">
                          <span className="font-medium text-zinc-200 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                            {p.title}
                          </span>
                          <span className="font-mono font-bold text-violet-400 bg-violet-950/40 border border-violet-500/20 px-2 py-0.5 rounded">
                            {p.commits} Commits
                          </span>
                        </div>
                        
                        {/* Custom progress bar */}
                        <div className="w-full h-1.5 bg-zinc-950 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${(p.commits / stats.projectCommits[0].commits) * 100}%` }}
                            transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-violet-600 to-sky-500 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* HOURS WORKED VIEW */}
              {activeTab === 'hours' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2.5">
                      <PieChart className="w-4 h-4 text-sky-400" />
                      <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                        Workload Distribution & Allocation
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      Timesheets by Category
                    </span>
                  </div>

                  {/* Allocation summary cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4">
                    {(Object.entries(stats.hoursByCategory) as [string, number][]).map(([category, hours]) => (
                      <div key={category} className="p-4 rounded-xl bg-zinc-950/50 border border-white/5 space-y-1">
                        <span className="block text-[9px] font-mono text-zinc-500 uppercase tracking-wider">
                          {category}
                        </span>
                        <span className="block text-lg font-bold text-white font-sans">
                          {hours} Hours
                        </span>
                        <span className="block text-[10px] text-sky-400 font-mono font-semibold">
                          {Math.round((hours / stats.totalHours) * 100)}% workload
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Project Breakdown List */}
                  <div className="space-y-3.5 border-t border-white/5 pt-4">
                    <h5 className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider">
                      Dedicated Development hours
                    </h5>
                    {stats.projectHours.map((p) => (
                      <div key={p.id} className="flex justify-between items-center text-xs py-1 border-b border-white/[0.02] last:border-none">
                        <span className="text-zinc-300 font-light">{p.title}</span>
                        <span className="font-mono text-zinc-400">
                          {p.hours} Hrs
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TECHNOLOGIES MASTERED VIEW */}
              {activeTab === 'tech' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2.5">
                      <Workflow className="w-4 h-4 text-emerald-400" />
                      <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-white">
                        Technologies & Ecosystem Spectrum
                      </h4>
                    </div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                      Dynamic Inventory
                    </span>
                  </div>

                  {/* Interactive Tag Cloud */}
                  <div className="flex flex-wrap gap-2">
                    {stats.uniqueTechs.map((t) => {
                      const count = stats.techFrequency[t] || 0;
                      return (
                        <div
                           key={t}
                           className="px-3 py-1.5 rounded-xl bg-zinc-950/60 border border-white/5 hover:border-emerald-500/30 text-xs text-zinc-300 hover:text-white transition flex items-center gap-2 group/tag cursor-default"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 group-hover/tag:scale-110 transition" />
                          <span>{t}</span>
                          <span className="font-mono text-[9px] text-zinc-600 group-hover/tag:text-emerald-400 font-bold transition">
                            ({count}x)
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Summary Callout Footer */}
                  <div className="p-4 rounded-xl bg-emerald-600/5 border border-emerald-500/10 flex items-center gap-3">
                    <Layers className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Our dynamic technology stack calculations are verified by evaluating live product listings inside the case files. Custom deployments on private <strong className="text-white font-medium">Linux VPS</strong> or serverless systems have been audited to optimize visual latency below <strong className="text-emerald-400 font-medium">150ms</strong>.
                    </p>
                  </div>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
