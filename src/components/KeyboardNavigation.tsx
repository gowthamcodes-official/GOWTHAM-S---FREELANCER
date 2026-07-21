import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Keyboard, X, ArrowUp, ArrowDown, HelpCircle, Sparkles, Command } from 'lucide-react';

interface KeyboardNavigationProps {
  onScrollTo: (sectionId: string) => void;
  activeSection: string;
}

const SECTIONS = [
  { id: 'hero', label: 'Home', key: 'h' },
  { id: 'works', label: 'Works', key: 'w' },
  { id: 'services', label: 'Services', key: 's' },
  { id: 'about', label: 'About', key: 'a' },
  { id: 'reviews', label: 'Reviews', key: 'r' },
  { id: 'contact', label: 'Inquire', key: 'c' }
];

export default function KeyboardNavigation({ onScrollTo, activeSection }: KeyboardNavigationProps) {
  const [showHelp, setShowHelp] = useState(false);
  const [toast, setToast] = useState<{ message: string; id: number } | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  // Show a momentary confirmation toast when shortcuts are used
  const triggerToast = (message: string) => {
    setToast({ message, id: Date.now() });
  };

  // Clear toast after 2 seconds
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 2000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid triggering when user is actively typing in inputs, textareas, or contenteditable elements
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      const currentIndex = SECTIONS.findIndex(s => s.id === activeSection);

      // 1. Next Section shortcuts (ArrowDown, ArrowRight, 'j', 's' if not colliding)
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || key === 'j') {
        e.preventDefault();
        const nextIndex = (currentIndex + 1) % SECTIONS.length;
        const nextSec = SECTIONS[nextIndex];
        onScrollTo(nextSec.id);
        triggerToast(`Navigated to: ${nextSec.label} (Next)`);
      }
      // 2. Previous Section shortcuts (ArrowUp, ArrowLeft, 'k')
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft' || key === 'k') {
        e.preventDefault();
        const prevIndex = (currentIndex - 1 + SECTIONS.length) % SECTIONS.length;
        const prevSec = SECTIONS[prevIndex];
        onScrollTo(prevSec.id);
        triggerToast(`Navigated to: ${prevSec.label} (Previous)`);
      }
      // 3. Direct Section Jump Key Bindings
      else if (key === 'h' || e.key === 'Home') {
        e.preventDefault();
        onScrollTo('hero');
        triggerToast('Jumped to: Home');
      } else if (key === 'w') {
        e.preventDefault();
        onScrollTo('works');
        triggerToast('Jumped to: Works');
      } else if (key === 's') {
        e.preventDefault();
        onScrollTo('services');
        triggerToast('Jumped to: Services');
      } else if (key === 'a') {
        e.preventDefault();
        onScrollTo('about');
        triggerToast('Jumped to: About');
      } else if (key === 'r') {
        e.preventDefault();
        onScrollTo('reviews');
        triggerToast('Jumped to: Reviews');
      } else if (key === 'c') {
        e.preventDefault();
        onScrollTo('contact');
        triggerToast('Jumped to: Contact Inquire');
      }
      // 4. Toggle Help Menu
      else if (e.key === '?' || (key === '/' && e.shiftKey)) {
        e.preventDefault();
        setShowHelp(prev => !prev);
      }
      // 5. Escape to close overlay
      else if (e.key === 'Escape') {
        setShowHelp(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, onScrollTo]);

  return (
    <>
      {/* Floating Bottom Left Shortcut Helper Widget */}
      <div className="fixed bottom-6 left-6 z-40 font-sans hidden sm:block">
        <div className="flex flex-col items-start gap-2">
          
          {/* Quick interactive hint when collapsed */}
          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ opacity: 0, x: -20, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -20, scale: 0.95 }}
                className="p-3 rounded-xl border border-white/5 bg-zinc-950/95 shadow-2xl backdrop-blur-xl flex flex-col gap-2 w-64 text-zinc-300"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-1">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-white">
                    <Command className="w-3.5 h-3.5 text-violet-400" />
                    <span>Keyboard Navigation</span>
                  </div>
                  <button 
                    onClick={() => setIsExpanded(false)}
                    className="p-0.5 rounded hover:bg-white/5 text-zinc-500 hover:text-white transition cursor-pointer"
                    aria-label="Hide hint"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500 font-light">Next Section</span>
                    <span className="flex gap-1">
                      <kbd className="px-1.5 py-0.5 bg-zinc-900 border border-white/10 rounded font-mono text-[10px] text-zinc-300 shadow-sm">↓</kbd>
                      <kbd className="px-1.5 py-0.5 bg-zinc-900 border border-white/10 rounded font-mono text-[10px] text-zinc-300 shadow-sm">J</kbd>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500 font-light">Prev Section</span>
                    <span className="flex gap-1">
                      <kbd className="px-1.5 py-0.5 bg-zinc-900 border border-white/10 rounded font-mono text-[10px] text-zinc-300 shadow-sm">↑</kbd>
                      <kbd className="px-1.5 py-0.5 bg-zinc-900 border border-white/10 rounded font-mono text-[10px] text-zinc-300 shadow-sm">K</kbd>
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500 font-light">Show All Codes</span>
                    <kbd className="px-1.5 py-0.5 bg-zinc-900 border border-white/10 rounded font-mono text-[10px] text-zinc-300 shadow-sm">?</kbd>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowHelp(true);
                    setIsExpanded(false);
                  }}
                  className="w-full text-center py-1.5 mt-1 rounded-lg bg-violet-600/10 border border-violet-500/20 hover:bg-violet-600/20 text-[10px] font-mono uppercase tracking-wider text-violet-400 transition cursor-pointer font-bold"
                >
                  Open Cheatsheet
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Core Floating Button Pill */}
          <button
            onClick={() => setIsExpanded(prev => !prev)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                setIsExpanded(prev => !prev);
              }
            }}
            className={`px-3 py-2 rounded-xl border border-white/5 bg-zinc-900/60 hover:bg-zinc-900 text-zinc-400 hover:text-white backdrop-blur-md shadow-lg transition-all duration-300 flex items-center gap-2 cursor-pointer group ${isExpanded ? 'border-violet-500/30 text-white' : ''}`}
            aria-label="Keyboard shortcuts"
            aria-expanded={isExpanded}
          >
            <div className="relative">
              <Keyboard className="w-4 h-4 text-zinc-400 group-hover:text-violet-400 group-hover:scale-105 transition" />
              <span className="absolute -top-1 -right-1 flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-violet-500"></span>
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-wider uppercase font-semibold text-zinc-300 group-hover:text-white hidden lg:inline">
              Shortcuts
            </span>
            <kbd className="hidden lg:inline-block px-1 py-0.5 bg-zinc-800 border border-white/10 rounded font-mono text-[9px] text-zinc-400 shadow-sm">
              ?
            </kbd>
          </button>
        </div>
      </div>

      {/* Floating Bottom Center/Left Elegant Notification Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.95 }}
            className="fixed bottom-20 left-6 z-50 px-4 py-2.5 rounded-xl border border-violet-500/20 bg-zinc-950/90 text-white shadow-2xl backdrop-blur-xl flex items-center gap-2.5 font-mono text-xs"
          >
            <Sparkles className="w-4 h-4 text-violet-400 animate-pulse" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal Help Cheat Sheet Overlay */}
      <AnimatePresence>
        {showHelp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setShowHelp(false)}
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-lg rounded-2xl border border-white/5 bg-zinc-950 p-6 sm:p-8 shadow-2xl z-10 font-sans"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowHelp(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 bg-zinc-900/60 text-zinc-400 hover:text-white transition cursor-pointer"
                aria-label="Close keyboard shortcuts"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Title Header */}
              <div className="flex items-center gap-3 border-b border-white/5 pb-4 mb-6">
                <div className="h-10 w-10 items-center justify-center rounded-lg bg-violet-600/10 border border-violet-500/20 flex">
                  <Keyboard className="h-5 w-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-white">Keyboard Shortcuts</h3>
                  <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest mt-0.5">Accelerated Navigation Commands</p>
                </div>
              </div>

              {/* Shortcuts Directory Grid */}
              <div className="space-y-6">
                
                {/* Section 1: Directional Scrolling */}
                <div className="space-y-3">
                  <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-1">Directional Scrolling</h4>
                  
                  <div className="flex items-center justify-between text-sm text-zinc-300">
                    <span className="font-light">Go to Next Section</span>
                    <div className="flex items-center gap-1.5">
                      <kbd className="px-2 py-1 bg-zinc-900 border border-white/10 rounded font-mono text-[11px] text-zinc-300 shadow-md">↓</kbd>
                      <span className="text-zinc-600 text-xs font-mono">or</span>
                      <kbd className="px-2 py-1 bg-zinc-900 border border-white/10 rounded font-mono text-[11px] text-zinc-300 shadow-md">→</kbd>
                      <span className="text-zinc-600 text-xs font-mono">or</span>
                      <kbd className="px-2 py-1 bg-zinc-900 border border-white/10 rounded font-mono text-[11px] text-zinc-300 shadow-md">J</kbd>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-zinc-300">
                    <span className="font-light">Go to Previous Section</span>
                    <div className="flex items-center gap-1.5">
                      <kbd className="px-2 py-1 bg-zinc-900 border border-white/10 rounded font-mono text-[11px] text-zinc-300 shadow-md">↑</kbd>
                      <span className="text-zinc-600 text-xs font-mono">or</span>
                      <kbd className="px-2 py-1 bg-zinc-900 border border-white/10 rounded font-mono text-[11px] text-zinc-300 shadow-md">←</kbd>
                      <span className="text-zinc-600 text-xs font-mono">or</span>
                      <kbd className="px-2 py-1 bg-zinc-900 border border-white/10 rounded font-mono text-[11px] text-zinc-300 shadow-md">K</kbd>
                    </div>
                  </div>
                </div>

                {/* Section 2: Direct Anchors */}
                <div className="space-y-3">
                  <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-1">Direct Section Anchors</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {SECTIONS.map((sec) => (
                      <div key={sec.id} className="flex items-center justify-between text-xs text-zinc-300 py-1 border-b border-white/[0.02]">
                        <span className="font-light">{sec.label}</span>
                        <div className="flex items-center gap-1">
                          {sec.id === 'hero' && (
                            <>
                              <kbd className="px-1.5 py-0.5 bg-zinc-900 border border-white/10 rounded font-mono text-[10px] text-zinc-400 shadow-sm">Home</kbd>
                              <span className="text-zinc-600 text-[10px] font-mono">/</span>
                            </>
                          )}
                          <kbd className="px-2 py-0.5 bg-zinc-900 border border-white/10 rounded font-mono text-[10px] text-zinc-300 uppercase shadow-sm">{sec.key}</kbd>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 3: Utilities */}
                <div className="space-y-3">
                  <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest border-b border-white/5 pb-1">General Utilities</h4>
                  
                  <div className="flex items-center justify-between text-sm text-zinc-300">
                    <span className="font-light">Toggle Shortcuts Help Menu</span>
                    <kbd className="px-2 py-1 bg-zinc-900 border border-white/10 rounded font-mono text-[11px] text-zinc-300 shadow-md">?</kbd>
                  </div>

                  <div className="flex items-center justify-between text-sm text-zinc-300">
                    <span className="font-light">Close Shortcuts / Overlays</span>
                    <kbd className="px-2 py-1 bg-zinc-900 border border-white/10 rounded font-mono text-[11px] text-zinc-300 shadow-md">Esc</kbd>
                  </div>
                </div>

              </div>

              {/* Info Tips Footer */}
              <div className="mt-8 pt-4 border-t border-white/5 flex items-center gap-2 justify-center text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                <span>Active Anchor: {activeSection}</span>
                <span>//</span>
                <span>Fully Accessible via Standard Tab indices</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
