/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Github, X, Sparkles, Layers, Activity } from 'lucide-react';

export default function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Prevent background scrolling when a case study modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const categories = ['All', 'Web Dev', 'App Dev', 'UI/UX', 'Logo Design', 'E-Commerce'];

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-12">
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
              selectedCategory === cat
                ? 'bg-white border-white text-zinc-950 shadow-lg shadow-white/5'
                : 'bg-zinc-900/50 border-white/5 text-zinc-400 hover:text-white hover:border-white/20'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="group relative rounded-2xl border border-white/5 bg-zinc-950 overflow-hidden flex flex-col justify-between hover:border-violet-500/30 hover:shadow-2xl hover:shadow-violet-500/5 transition-all duration-300"
            >
              {/* Project Image Panel */}
              <div className={`relative aspect-video w-full overflow-hidden border-b border-white/5 flex items-center justify-center ${
                project.imageFit === 'contain' ? 'bg-white p-5' : 'bg-zinc-900'
              }`}>
                <img
                  src={project.image}
                  alt={project.title}
                  referrerPolicy="no-referrer"
                  className={`transition-transform duration-500 ${
                    project.imageFit === 'contain' 
                      ? 'object-contain max-h-full max-w-full group-hover:scale-102' 
                      : 'w-full h-full object-cover group-hover:scale-105'
                  }`}
                />
                {project.imageFit !== 'contain' && (
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                )}
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-2.5 py-1 rounded bg-zinc-950/80 border border-white/10 text-[9px] font-mono uppercase tracking-widest text-violet-300 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Ongoing Status Badge */}
                {project.isOngoing && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-2.5 py-1 rounded bg-emerald-950/90 border border-emerald-500/20 text-[9px] font-mono uppercase tracking-widest text-emerald-400 backdrop-blur-md flex items-center gap-1.5 shadow-lg">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Ongoing
                    </span>
                  </div>
                )}
              </div>

              {/* Card Content */}
              <div className="p-6 flex-grow flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                    {project.subtitle}
                  </span>
                  <h3 className="font-sans font-bold text-lg text-white tracking-tight group-hover:text-violet-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-zinc-400 text-xs leading-relaxed font-sans line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tech Badges & CTA */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 3).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded bg-zinc-900 text-[9px] font-mono text-zinc-500 border border-white/5">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-0.5 rounded bg-zinc-900 text-[9px] font-mono text-zinc-500 border border-white/5">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full py-2.5 rounded-lg border border-white/10 hover:border-white/30 text-white font-mono text-[11px] uppercase tracking-wider transition-all hover:bg-white/5 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    View Project Case
                    <Sparkles className="w-3 h-3 text-violet-400 group-hover:animate-bounce" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Case Study Modal Overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 overflow-y-auto bg-zinc-950/90 backdrop-blur-md p-3 sm:p-6 md:p-8"
          >
            {/* Top Fixed Floating Screen Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex items-center gap-2 px-3.5 py-2 rounded-full bg-zinc-900/95 hover:bg-zinc-800 border border-white/20 text-white text-xs font-mono font-bold shadow-2xl backdrop-blur-md transition cursor-pointer"
              aria-label="Close modal"
            >
              <span>CLOSE</span>
              <X className="w-4 h-4 text-violet-400" />
            </button>

            <div className="min-h-full flex items-start sm:items-center justify-center py-4 sm:py-8">
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-4xl rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl overflow-hidden my-auto"
              >
                {/* Sticky Header inside Modal Card */}
                <div className="sticky top-0 z-40 flex items-center justify-between px-5 py-3.5 bg-zinc-950/95 backdrop-blur-md border-b border-white/10">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="uppercase tracking-wider font-semibold text-zinc-300">Project Case Study</span>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-mono font-semibold transition cursor-pointer"
                    aria-label="Close modal"
                  >
                    <span>CLOSE</span>
                    <X className="w-3.5 h-3.5 text-violet-400" />
                  </button>
                </div>

                {/* Image Banner Header */}
                <div className={`relative aspect-video md:h-80 w-full overflow-hidden border-b border-white/5 flex items-center justify-center ${
                  selectedProject.imageFit === 'contain' ? 'bg-white p-6 md:p-8' : 'bg-zinc-900'
                }`}>
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className={`${
                    selectedProject.imageFit === 'contain' 
                      ? 'object-contain max-h-full max-w-full' 
                      : 'w-full h-full object-cover'
                  }`}
                />
                {selectedProject.imageFit !== 'contain' && (
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                )}

                {/* Subtitle Display */}
                <div className={`absolute bottom-6 left-6 md:left-8 right-6 md:right-auto z-10 ${
                  selectedProject.imageFit === 'contain' 
                    ? 'bg-zinc-950/90 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-2xl max-w-sm md:max-w-md'
                    : ''
                }`}>
                  <span className="px-2 py-1 rounded bg-violet-500/20 border border-violet-500/30 text-[10px] font-mono uppercase tracking-widest text-violet-300 mb-2 md:mb-2.5 inline-block">
                    {selectedProject.category}
                  </span>
                  <h2 className="font-sans font-extrabold text-xl md:text-3xl text-white tracking-tight">
                    {selectedProject.title}
                  </h2>
                  <p className="font-mono text-[10px] md:text-xs text-zinc-400 mt-1 uppercase tracking-wider">
                    {selectedProject.subtitle}
                  </p>
                </div>
              </div>

              {/* Core Info Details */}
              <div className="p-6 md:p-8 space-y-8">
                {/* Metrics Row */}
                <div className="grid grid-cols-3 gap-4 border-b border-white/5 pb-6">
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label} className="p-4 rounded-xl bg-zinc-900/50 border border-white/5 flex flex-col gap-1 text-center md:text-left">
                      <span className="font-sans font-extrabold text-lg md:text-2xl text-white tracking-tight">
                        {m.value}
                      </span>
                      <span className="font-mono text-[9px] text-zinc-500 uppercase tracking-widest">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Grid layout for text / side-meta */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Long narrative */}
                  <div className="md:col-span-2 space-y-4">
                    <h4 className="font-mono text-xs text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-violet-400" />
                      Project Background
                    </h4>
                    <p className="text-zinc-300 text-sm leading-relaxed font-sans font-light">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* Sidebar tech stack & links */}
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <h4 className="font-mono text-xs text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                        <Activity className="w-3.5 h-3.5 text-sky-400" />
                        Built With
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.tech.map((t) => (
                          <span key={t} className="px-2.5 py-1 rounded bg-zinc-900 border border-white/5 text-[10px] font-mono text-zinc-400">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3">
                      {selectedProject.category !== 'Logo Design' && (
                        <a
                          href={selectedProject.githubUrl || "https://github.com/gowthamcodes-official"}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-grow py-2.5 rounded-lg border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white font-mono text-xs uppercase tracking-wider hover:bg-zinc-900 text-center flex items-center justify-center gap-2"
                        >
                          <Github className="w-4 h-4" />
                          Codebase
                        </a>
                      )}
                      {selectedProject.demoUrl && (
                        <a
                          href={selectedProject.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-grow py-2.5 rounded-lg bg-white hover:bg-zinc-200 text-zinc-950 font-mono text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 font-bold"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
