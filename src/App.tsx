/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import PortfolioGrid from './components/PortfolioGrid';
import Services from './components/Services';
import AboutSection from './components/AboutSection';
import ContactForm from './components/ContactForm';
import Testimonials from './components/Testimonials';
import WhatsAppWidget from './components/WhatsAppWidget';
import KeyboardNavigation from './components/KeyboardNavigation';
import PrintResume from './components/PrintResume';
import ProjectStats from './components/ProjectStats';
import NotFound from './components/NotFound';
import FAQView from './components/FAQView';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  ArrowDownRight, 
  Sparkles, 
  Check, 
  Layers, 
  ShieldAlert, 
  Flame, 
  Compass, 
  ExternalLink,
  ChevronRight,
  Monitor,
  Smartphone,
  Cpu
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  // Apply theme class to document elements
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('theme-cyber-light');
    } else {
      root.classList.remove('theme-cyber-light');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
  });

  // Keep path state in sync with history changes (e.g. back button)
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', path);
      setCurrentPath(path);
    }
  };

  const handleBackToHome = () => {
    navigateTo('/');
    setTimeout(() => {
      handleScrollToSection('hero');
    }, 100);
  };

  // Track active section via scroll positions
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'works', 'services', 'about', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className={`min-h-screen ${theme === 'light' ? 'theme-cyber-light' : ''} bg-zinc-950 text-zinc-100 selection:bg-violet-500/30 selection:text-white overflow-x-hidden relative font-sans transition-colors duration-300`}>
      {/* Clean printable resume document for print media */}
      <PrintResume />

      {currentPath !== '/' && currentPath !== '/faq' ? (
        <NotFound theme={theme} onBackToHome={handleBackToHome} />
      ) : currentPath === '/faq' ? (
        /* FAQ Screen layout (completely hidden in print mode) */
        <div className="print:hidden relative w-full">
          {/* Decorative Outer Cyberpunk Grids & Lights */}
          <div className="absolute inset-0 bg-cyber-radial pointer-events-none z-0" />
          <div className="absolute inset-0 bg-cyber-grid pointer-events-none z-0" />

          {/* Floating Ambient Glowing Orbs */}
          <div className="absolute top-[15%] left-[-10%] w-[45%] h-[45%] rounded-full bg-cyber-glow-violet blur-[150px] pointer-events-none animate-pulse duration-[6s] z-0" />
          <div className="absolute bottom-[25%] right-[-10%] w-[45%] h-[45%] rounded-full bg-cyber-glow-sky blur-[150px] pointer-events-none animate-pulse duration-[9s] z-0" />

          {/* Sticky Header Nav */}
          <Header 
            onScrollTo={(sectionId) => {
              navigateTo('/');
              setTimeout(() => {
                handleScrollToSection(sectionId);
              }, 150);
            }} 
            activeSection="" 
            theme={theme}
            onToggleTheme={toggleTheme}
          />

          {/* Interactive FAQ view */}
          <FAQView 
            theme={theme} 
            onBackToHome={handleBackToHome} 
            onScrollToSection={handleScrollToSection} 
          />

          {/* Full scale multi-column footer */}
          <Footer 
            onScrollToSection={handleScrollToSection} 
            onNavigateTo={navigateTo} 
            theme={theme}
          />

          {/* Floating WhatsApp Chat & Form Widget */}
          <WhatsAppWidget />
        </div>
      ) : (
        /* Screen layout (completely hidden in print mode) */
        <div className="print:hidden relative w-full">
          {/* Decorative Outer Cyberpunk Grids & Lights */}
        <div className="absolute inset-0 bg-cyber-radial pointer-events-none z-0" />
        <div 
          className="absolute inset-0 bg-cyber-grid pointer-events-none z-0" 
        />

        {/* Floating Ambient Glowing Orbs */}
        <div className="absolute top-[15%] left-[-10%] w-[45%] h-[45%] rounded-full bg-cyber-glow-violet blur-[150px] pointer-events-none animate-pulse duration-[6s] z-0" />
        <div className="absolute bottom-[25%] right-[-10%] w-[45%] h-[45%] rounded-full bg-cyber-glow-sky blur-[150px] pointer-events-none animate-pulse duration-[9s] z-0" />

        {/* Sticky Header Nav */}
        <Header 
          onScrollTo={handleScrollToSection} 
          activeSection={activeSection} 
          theme={theme}
          onToggleTheme={toggleTheme}
        />

      {/* Hero Section */}
      <section 
        id="hero" 
        className="relative min-h-screen flex items-center justify-center pt-24 px-6 md:px-12 z-10"
      >
        <div className="max-w-5xl mx-auto text-center space-y-10 py-16 md:py-24">
          
          {/* Top Pill Accent */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md shadow-md"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-mono text-[10px] tracking-widest text-emerald-400 uppercase font-bold">
              Available for Freelance Work // GOWTHAM S
            </span>
          </motion.div>

          {/* Huge Display Headlines */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans font-black text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-white tracking-tight leading-none"
            >
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-sky-400 drop-shadow-xl">
                Gowtham S
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-sans font-extrabold text-2xl sm:text-3xl md:text-4xl text-zinc-300 tracking-tight"
            >
              Web Developer | UI/UX Designer | Logo Designer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl mx-auto text-zinc-400 text-sm sm:text-base md:text-lg leading-relaxed font-sans font-light"
            >
              Building modern websites, intuitive UI/UX designs, and scalable digital solutions for businesses and startups. Incorporating a robust React/Java Full Stack background to implement premium experiences.
            </motion.p>
          </div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => handleScrollToSection('works')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-zinc-950 font-mono text-xs uppercase tracking-wider hover:bg-zinc-200 transition-all font-bold flex items-center justify-center gap-2 group shadow-lg cursor-pointer"
            >
              View Projects
              <ArrowDownRight className="w-4 h-4 text-zinc-950 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={() => handleScrollToSection('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900/60 hover:bg-zinc-900 border border-white/5 hover:border-white/15 text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Contact Me
              <span className="text-zinc-500 font-normal">// 10+ Projects</span>
            </button>
          </motion.div>

          {/* Micro details panel */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="pt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-white/5"
          >
            {[
              { label: "CORE DEVELOPMENT", val: "React / Java Stack" },
              { label: "DESIGN SUITE", val: "Figma Professional" },
              { label: "SEO & AUDITING", val: "Optimized Load" },
              { label: "AVAILABILITY", val: "Freelance Work" },
            ].map((d) => (
              <div key={d.label} className="text-center md:text-left space-y-1">
                <span className="block font-mono text-[9px] text-zinc-500 tracking-widest uppercase">
                  {d.label}
                </span>
                <span className="block font-sans font-bold text-xs text-white uppercase tracking-tight">
                  {d.val}
                </span>
              </div>
            ))}
          </motion.div>

        </div>

        {/* Dynamic down indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition duration-250">
          <span className="font-mono text-[9px] text-zinc-500 tracking-widest uppercase">Scroll to initiate</span>
          <div className="w-5 h-8 rounded-full border border-zinc-700 p-1 flex justify-center">
            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-1 h-1.5 rounded-full bg-violet-400"
            />
          </div>
        </div>
      </section>

      {/* Selected Case Studies Section */}
      <section 
        id="works" 
        className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Section Heading */}
          <div className="space-y-3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-sky-400">
              <Flame className="w-4 h-4 animate-pulse" />
              <span className="font-mono text-[10px] tracking-widest uppercase font-semibold">
                Creative Archives
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-5xl text-white tracking-tight">
              Crafted Engagements
            </h2>
            <p className="max-w-xl text-zinc-400 text-xs sm:text-sm font-light font-sans leading-relaxed">
              Explore concrete case study files showcasing our visual accuracy, optimized state speeds, and responsive layouts.
            </p>
          </div>

          {/* Works Grid with Filters and Modals */}
          <PortfolioGrid />

          {/* Dynamic Project Performance Stats */}
          <ProjectStats />

        </div>
      </section>

      {/* Core Capability Services Section */}
      <section 
        id="services" 
        className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5 bg-zinc-950/20"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Section Heading */}
          <div className="space-y-3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-400">
              <Compass className="w-4 h-4" />
              <span className="font-mono text-[10px] tracking-widest uppercase font-semibold">
                Value Propositions
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-5xl text-white tracking-tight">
              Operational Spectrum
            </h2>
            <p className="max-w-xl text-zinc-400 text-xs sm:text-sm font-light font-sans leading-relaxed">
              Targeted capability pipelines delivering world-class visuals, absolute layout density, and zero-flicker client executions.
            </p>
          </div>

          {/* Services Matrix */}
          <Services />

        </div>
      </section>

      {/* Biographical Profile Section */}
      <section 
        id="about" 
        className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Section Heading */}
          <div className="space-y-3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-violet-400">
              <Sparkles className="w-4 h-4" />
              <span className="font-mono text-[10px] tracking-widest uppercase font-semibold">
                Biographical Node
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-5xl text-white tracking-tight">
              The Mind Behind
            </h2>
            <p className="max-w-xl text-zinc-400 text-xs sm:text-sm font-light font-sans leading-relaxed">
              Weaving mathematics, graphics engineering, and human-centric design interfaces to craft products that endure.
            </p>
          </div>

          {/* About Creator Layout */}
          <AboutSection />

        </div>
      </section>

      {/* Verified Client Testimonials Section */}
      <section 
        id="reviews" 
        className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5 bg-zinc-950/20"
      >
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Section Heading */}
          <div className="space-y-3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-violet-400">
              <Terminal className="w-4 h-4" />
              <span className="font-mono text-[10px] tracking-widest uppercase font-semibold">
                Client Testimonials // Validated Social Proof
              </span>
            </div>
            <h2 className="font-sans font-black text-3xl sm:text-5xl text-white tracking-tight">
              Client Reviews
            </h2>
            <p className="max-w-xl text-zinc-400 text-xs sm:text-sm font-light font-sans leading-relaxed">
              Verified client reviews highlighting high performance delivery speed, brand alignment quality, and visual details.
            </p>
          </div>

          {/* Testimonials Grid */}
          <Testimonials />

        </div>
      </section>

      {/* Contact Inquiry Section */}
      <section 
        id="contact" 
        className="py-24 px-6 md:px-12 relative z-10 border-t border-white/5 bg-gradient-to-b from-zinc-950 to-zinc-900"
      >
        <div className="max-w-4xl mx-auto space-y-12">
          
          {/* Section Heading */}
          <div className="space-y-3 text-center">
            <span className="font-mono text-[10px] tracking-widest text-violet-400 uppercase font-semibold">
              Project Initiation
            </span>
            <h2 className="font-sans font-black text-3xl sm:text-5xl text-white tracking-tight">
              Let's Construct Next
            </h2>
            <p className="max-w-lg mx-auto text-zinc-400 text-xs sm:text-sm font-light font-sans leading-relaxed">
              Have a visionary project briefing? Secure your Q3 2026 development slot today. Fill out our telemetry form to enqueue immediately.
            </p>
          </div>

          {/* Terminal styled Contact Form */}
          <ContactForm />

        </div>
      </section>

      {/* Full scale multi-column footer */}
      <Footer 
        onScrollToSection={handleScrollToSection} 
        onNavigateTo={navigateTo} 
        theme={theme}
      />

        {/* Floating WhatsApp Chat & Form Widget */}
        <WhatsAppWidget />

        {/* Accessible Keyboard Navigation Widget */}
        <KeyboardNavigation onScrollTo={handleScrollToSection} activeSection={activeSection} />
      </div>
      )}

    </div>
  );
}
