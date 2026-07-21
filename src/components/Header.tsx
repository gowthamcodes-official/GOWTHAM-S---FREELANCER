/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Code2, Sparkles, Terminal, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onScrollTo: (sectionId: string) => void;
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Header({ onScrollTo, activeSection, theme, onToggleTheme }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'works', label: 'Work' },
    { id: 'services', label: 'Services' },
    { id: 'reviews', label: 'Review' },
    { id: 'contact', label: 'Inquire' },
  ];

  const handleNavItemClick = (id: string) => {
    onScrollTo(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-350 border-b ${
          isScrolled
            ? 'bg-zinc-950/80 backdrop-blur-xl border-white/5 py-4'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavItemClick('hero')}
            className="flex items-center gap-2.5 focus:outline-none group text-left"
          >
            <div className={`relative w-8 h-8 rounded-lg bg-gradient-to-tr ${
              theme === 'light'
                ? 'from-orange-500 to-amber-400 shadow-orange-500/10'
                : 'from-violet-600 to-sky-400 shadow-violet-500/10'
            } flex items-center justify-center overflow-hidden shadow-md`}>
              <Code2 className="w-4 h-4 text-white relative z-10 group-hover:scale-110 transition duration-300" />
              <div className={`absolute inset-0 bg-gradient-to-tr ${
                theme === 'light'
                  ? 'from-amber-400 to-orange-500'
                  : 'from-sky-400 to-violet-600'
              } opacity-0 group-hover:opacity-100 transition duration-300`} />
            </div>
            <div>
              <span className="font-sans font-bold tracking-tight text-white theme-cyber-light:text-zinc-950 text-sm block">
                Gowtham <span className="text-violet-400 theme-cyber-light:text-orange-600">S</span>
              </span>
              <span className="font-mono text-[9px] text-zinc-500 block uppercase tracking-wider mt-0.5">
                Freelancer & Creator
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 bg-zinc-900/40 p-1 rounded-full border border-white/5 backdrop-blur-md">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-250 relative ${
                  activeSection === item.id
                    ? 'text-white'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavBg"
                    className="absolute inset-0 bg-white/10 border border-white/5 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* CTA Header Button & Theme Switcher */}
          <div className="hidden md:flex items-center gap-3">
            <button
              id="desktop-theme-switcher"
              onClick={onToggleTheme}
              className="p-2 rounded-lg border border-white/5 bg-zinc-900/40 hover:bg-zinc-900/80 text-zinc-400 hover:text-white transition-all duration-200 flex items-center justify-center cursor-pointer"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Cyber-Light'}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-violet-500" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400 animate-[spin_10s_linear_infinite]" />
              )}
            </button>
            <button
              onClick={() => handleNavItemClick('contact')}
              className="px-4 py-2 rounded-lg border border-violet-500/30 bg-violet-500/10 hover:bg-violet-500/20 text-xs font-mono uppercase tracking-wider text-violet-300 hover:text-white transition-all duration-250 flex items-center gap-2 group shadow-sm shadow-violet-500/5 cursor-pointer"
            >
              <Terminal className="w-3.5 h-3.5 animate-pulse" />
              Get Quote
            </button>
          </div>

          {/* Mobile Theme Toggle & Menu Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-theme-switcher"
              onClick={onToggleTheme}
              className="p-2 rounded-lg border border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-white transition-all cursor-pointer flex items-center justify-center"
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Cyber-Light'}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-violet-500" />
              ) : (
                <Sun className="w-4 h-4 text-amber-400" />
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 rounded-lg border border-white/10 bg-zinc-900/60 text-zinc-400 hover:text-white transition-all focus:outline-none cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[73px] z-40 md:hidden bg-zinc-950/95 backdrop-blur-2xl border-b border-white/5 p-6 flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <button
                   key={item.id}
                   onClick={() => handleNavItemClick(item.id)}
                   className={`py-3 px-4 rounded-xl text-left text-sm font-mono uppercase tracking-widest border transition duration-200 ${
                     activeSection === item.id
                       ? 'bg-violet-500/10 border-violet-500/30 text-white'
                       : 'bg-zinc-900/30 border-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/60'
                   }`}
                >
                  <span className="flex items-center justify-between">
                    {item.label}
                    {activeSection === item.id && (
                      <Sparkles className="w-3.5 h-3.5 text-violet-400 animate-pulse" />
                    )}
                  </span>
                </button>
              ))}
            </div>

            <button
              onClick={() => handleNavItemClick('contact')}
              className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-violet-600 to-sky-500 hover:from-violet-500 hover:to-sky-400 text-white font-mono uppercase tracking-widest text-xs font-bold transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <Terminal className="w-4 h-4" />
              Get Quote
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
