import { Terminal, Globe, Heart, Smartphone, Code2 } from 'lucide-react';

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
  onNavigateTo: (path: string) => void;
  theme?: 'dark' | 'light';
}

export default function Footer({ onScrollToSection, onNavigateTo, theme = 'dark' }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleServiceClick = (serviceId: string) => {
    onNavigateTo('/');
    setTimeout(() => {
      onScrollToSection('services');
      const el = document.getElementById(serviceId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleCompanyClick = (sectionId: string) => {
    onNavigateTo('/');
    setTimeout(() => {
      onScrollToSection(sectionId);
    }, 100);
  };

  return (
    <footer className="border-t border-white/5 theme-cyber-light:border-zinc-200 py-16 px-6 md:px-12 relative z-10 bg-zinc-950 theme-cyber-light:bg-white text-zinc-400 theme-cyber-light:text-zinc-600">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 pb-16">
          
          {/* Column 1: Brand Info (Left Column) - Spans 4 cols */}
          <div className="md:col-span-4 space-y-6">
            <div 
              onClick={() => onNavigateTo('/')} 
              className="flex items-center gap-2.5 cursor-pointer group w-fit text-left"
            >
              {/* Custom Studio Logo */}
              <div className={`relative h-9 w-9 rounded-xl bg-gradient-to-tr ${
                theme === 'light'
                  ? 'from-orange-500 to-amber-400 shadow-orange-500/10'
                  : 'from-violet-600 to-sky-400 shadow-violet-500/10'
              } flex items-center justify-center overflow-hidden shadow-md`}>
                <Code2 className="w-5 h-5 text-white relative z-10 group-hover:scale-110 transition duration-300" />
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
                <span className="font-mono text-[9px] uppercase tracking-widest text-violet-400 theme-cyber-light:text-orange-500 block mt-0.5">
                  Freelancer & Creator
                </span>
              </div>
            </div>

            <p className="text-sm font-light leading-relaxed max-w-sm text-zinc-400 theme-cyber-light:text-zinc-600">
              Crafted with passion. Built for growth. Tailoring custom web platforms and mobile companion experiences.
            </p>

            <div className="space-y-1.5 font-mono text-xs text-zinc-500 theme-cyber-light:text-zinc-500">
              <p className="font-medium text-zinc-400 theme-cyber-light:text-zinc-800">
                Salem, Tamil Nadu 636005, India
              </p>
              <p className="pt-2 hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer">
                pg3259060@gmail.com <span className="text-zinc-600 theme-cyber-light:text-zinc-300">· general</span>
              </p>
              <p className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer">
                gowthamofficial077@gmail.com <span className="text-zinc-600 theme-cyber-light:text-zinc-300">· projects</span>
              </p>
              <p className="font-bold text-zinc-300 theme-cyber-light:text-zinc-700 hover:text-emerald-400 theme-cyber-light:hover:text-emerald-600 transition cursor-pointer">
                +91 96779 64825 <span className="text-zinc-600 theme-cyber-light:text-zinc-400 font-normal">· WhatsApp</span>
              </p>
            </div>

            {/* Social Badges */}
            <div className="flex gap-3 pt-2">
              <a 
                href="https://www.instagram.com/__gowtham__freelancer?igsh=MXZ2MjQzOTUzcXBhdw==" 
                target="_blank" 
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="px-4 py-1.5 rounded-full border border-white/5 bg-zinc-900/40 theme-cyber-light:border-zinc-200 theme-cyber-light:bg-zinc-50 hover:border-violet-500/30 hover:bg-violet-500/5 hover:text-white theme-cyber-light:hover:text-orange-600 theme-cyber-light:hover:border-orange-500/30 text-xs font-mono transition duration-200 cursor-pointer text-center"
              >
                Instagram
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="px-4 py-1.5 rounded-full border border-white/5 bg-zinc-900/40 theme-cyber-light:border-zinc-200 theme-cyber-light:bg-zinc-50 hover:border-violet-500/30 hover:bg-violet-500/5 hover:text-white theme-cyber-light:hover:text-orange-600 theme-cyber-light:hover:border-orange-500/30 text-xs font-mono transition duration-200 cursor-pointer text-center"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Column 2: Services - Spans 3 cols with left offset spacing */}
          <div className="md:col-span-3 md:pl-8 space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-white theme-cyber-light:text-zinc-950 pb-1 border-b border-white/5 theme-cyber-light:border-zinc-100">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <button 
                  onClick={() => handleServiceClick('web-development')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer text-left"
                >
                  Website Development
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleServiceClick('app-development')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer text-left"
                >
                  Mobile App Development
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleServiceClick('ui-ux-design')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer text-left"
                >
                  UI/UX Design
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleServiceClick('branding-logos')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer text-left"
                >
                  Logo Design & Branding
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company - Spans 3 cols with left offset spacing */}
          <div className="md:col-span-3 md:pl-8 space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-white theme-cyber-light:text-zinc-950 pb-1 border-b border-white/5 theme-cyber-light:border-zinc-100">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <button 
                  onClick={() => handleCompanyClick('about')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer text-left"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCompanyClick('works')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer text-left"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCompanyClick('reviews')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer text-left"
                >
                  Reviews
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleCompanyClick('contact')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 transition cursor-pointer text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources - Spans 2 cols with left offset spacing */}
          <div className="md:col-span-2 md:pl-4 space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-widest text-white theme-cyber-light:text-zinc-950 pb-1 border-b border-white/5 theme-cyber-light:border-zinc-100">
              Resources
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li>
                <button 
                  onClick={() => onNavigateTo('/faq')} 
                  className="hover:text-violet-400 theme-cyber-light:hover:text-orange-600 font-medium text-violet-400/90 theme-cyber-light:text-orange-600 transition cursor-pointer text-left flex items-center gap-1.5"
                >
                  FAQ
                  <span className="inline-block h-1 w-1 rounded-full bg-violet-500 theme-cyber-light:bg-orange-500 animate-pulse" />
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Panel */}
        <div className="border-t border-white/5 theme-cyber-light:border-zinc-100 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[10px] text-zinc-500">
          <div className="flex items-center gap-1.5">
            <span>© {currentYear} Gowtham S. All rights reserved.</span>
            <span className="text-zinc-700 theme-cyber-light:text-zinc-200">|</span>
            <span className="flex items-center gap-1">
              Crafted with <Heart className="w-3 h-3 text-violet-500 fill-violet-500 theme-cyber-light:text-orange-500 theme-cyber-light:fill-orange-500" /> in Salem
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[9px] text-zinc-600 uppercase tracking-widest">
              STATUS: <span className="text-emerald-500 font-bold">ACTIVE-STABLE</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
