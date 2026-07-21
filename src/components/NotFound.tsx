import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  AlertTriangle, 
  ArrowLeft, 
  Home, 
  Terminal, 
  ShieldAlert, 
  Compass, 
  Search, 
  Sparkles,
  RefreshCw
} from 'lucide-react';

interface NotFoundProps {
  theme: 'dark' | 'light';
  onBackToHome: () => void;
}

export default function NotFound({ theme, onBackToHome }: NotFoundProps) {
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [typedInput, setTypedInput] = useState('');
  const [diagnosticProgress, setDiagnosticProgress] = useState(0);
  const [isScanning, setIsScanning] = useState(true);

  // Simulated retro cyber diagnostics sequence
  useEffect(() => {
    const logs = [
      '⚡ Booting cyber-telemetry sector check...',
      '🔍 Querying global index clusters...',
      '❌ Directory signature check failed: 0x8F04B',
      '🚨 Sector 404: ADDR_NOT_FOUND',
      '🌐 Calibrating Salem, Tamil Nadu coordinates...',
      '🗺️ Found developer hub coordinates: 11.6643° N, 78.1460° E',
      '✨ Suggestion: Initiate return to stable home-grid coordinates.'
    ];

    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < logs.length) {
        setTerminalLogs(prev => [...prev, logs[logIndex]]);
        setDiagnosticProgress(Math.min(100, Math.round(((logIndex + 1) / logs.length) * 100)));
        logIndex++;
      } else {
        setIsScanning(false);
        clearInterval(interval);
      }
    }, 600);

    return () => clearInterval(interval);
  }, []);

  const handleCommandSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!typedInput.trim()) return;

    const cmd = typedInput.trim().toLowerCase();
    let response = '';

    if (cmd === 'help') {
      response = 'Available commands: [home] [theme] [scan] [clear]';
    } else if (cmd === 'home') {
      response = 'Initiating home-grid sequence...';
      setTimeout(onBackToHome, 800);
    } else if (cmd === 'theme') {
      response = `Current active theme mode: ${theme.toUpperCase()}`;
    } else if (cmd === 'scan') {
      setIsScanning(true);
      setDiagnosticProgress(0);
      setTerminalLogs(['♻️ Refreshing telemetry checks...']);
      let idx = 0;
      const scanLogs = [
        '🛰️ Pinging remote edge networks...',
        '🔒 Decrypting routing tables...',
        '⚠️ Error unresolved. Return node remains offline.'
      ];
      const timer = setInterval(() => {
        if (idx < scanLogs.length) {
          setTerminalLogs(prev => [...prev, scanLogs[idx]]);
          idx++;
        } else {
          setIsScanning(false);
          clearInterval(timer);
        }
      }, 500);
    } else if (cmd === 'clear') {
      setTerminalLogs([]);
    } else {
      response = `Unknown command "${cmd}". Type "help" for a list of diagnostics.`;
    }

    setTerminalLogs(prev => [...prev, `> ${typedInput}`, ...(response ? [response] : [])]);
    setTypedInput('');
  };

  return (
    <div className={`min-h-screen w-full flex items-center justify-center p-4 sm:p-8 font-sans transition-colors duration-300 relative overflow-hidden ${
      theme === 'light' 
        ? 'bg-zinc-50 text-zinc-900' 
        : 'bg-zinc-950 text-zinc-100'
    }`}>
      {/* Dynamic light grids & ambient glows matching home style */}
      <div className="absolute inset-0 bg-cyber-radial pointer-events-none z-0 opacity-40" />
      <div className="absolute inset-0 bg-cyber-grid pointer-events-none z-0 opacity-30" />
      
      {/* Animated glowing backdrop circles */}
      <div className="absolute top-[20%] left-[10%] w-[40%] h-[40%] rounded-full bg-violet-600/10 blur-[130px] pointer-events-none animate-pulse z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[40%] h-[40%] rounded-full bg-sky-600/10 blur-[130px] pointer-events-none animate-pulse duration-[8s] z-0" />

      <div className="max-w-2xl w-full z-10 relative space-y-8">
        
        {/* Massive 404 Display Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 mb-2 animate-bounce">
            <AlertTriangle className="w-8 h-8" />
          </div>
          
          {/* Glitch-styled 404 display */}
          <h1 className="text-8xl sm:text-9xl font-black tracking-tighter leading-none select-none bg-gradient-to-r from-violet-500 via-pink-500 to-sky-500 bg-clip-text text-transparent relative animate-pulse">
            404
            <span className="absolute -top-[2px] -left-[2px] w-full h-full text-zinc-600 opacity-20 -z-10 select-none">404</span>
          </h1>

          <p className="text-lg font-mono uppercase tracking-widest font-bold text-zinc-400">
            Sector Lost // Link Severed
          </p>
          <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest max-w-md mx-auto leading-relaxed">
            The coordinate path you entered does not exist or has been archived in the Salem regional grid.
          </p>
        </div>

        {/* Retro Terminal Simulator Interface */}
        <div className="rounded-2xl border border-white/5 bg-zinc-900/60 backdrop-blur-xl overflow-hidden shadow-2xl">
          {/* Terminal Window Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-950/80 border-b border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/30 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-amber-500/30 border border-amber-500/50" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/30 border border-emerald-500/50" />
              <span className="ml-2 font-mono text-[10px] text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                <Terminal className="w-3 h-3 text-violet-400" />
                Diagnostics_Console.sh
              </span>
            </div>
            
            {/* Progress Percentage */}
            <div className="flex items-center gap-2 font-mono text-[9px] text-zinc-400">
              <span className="uppercase">Progress:</span>
              <span className="font-bold text-violet-400">{diagnosticProgress}%</span>
            </div>
          </div>

          {/* Terminal Body */}
          <div className="p-4 sm:p-5 font-mono text-xs space-y-2.5 h-60 overflow-y-auto flex flex-col justify-between">
            <div className="space-y-1.5">
              {terminalLogs.map((log, index) => (
                <div key={index} className="text-zinc-300 leading-relaxed break-all flex items-start gap-2">
                  <span className="text-zinc-600 select-none">[{index + 1}]</span>
                  <span className={log.startsWith('❌') || log.startsWith('🚨') ? 'text-rose-400' : log.startsWith('>') ? 'text-emerald-400 font-bold' : ''}>
                    {log}
                  </span>
                </div>
              ))}
              {isScanning && (
                <div className="flex items-center gap-2 text-zinc-500 italic text-[11px] animate-pulse">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-violet-400" />
                  <span>Scanning network sector...</span>
                </div>
              )}
            </div>

            {/* Interactive Shell Terminal Prompt */}
            <form onSubmit={handleCommandSubmit} className="flex items-center gap-2 border-t border-white/5 pt-3 mt-3">
              <span className="text-emerald-400 font-bold select-none">guest@gowtham:~#</span>
              <input
                type="text"
                value={typedInput}
                onChange={(e) => setTypedInput(e.target.value)}
                placeholder='Type "help" or "home"...'
                className="flex-1 bg-transparent border-none outline-none text-white focus:ring-0 placeholder-zinc-700 font-mono text-xs"
                disabled={isScanning}
                aria-label="Interactive command prompt input"
              />
            </form>
          </div>
        </div>

        {/* Dynamic Navigational Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          
          <button
            onClick={onBackToHome}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-violet-600 to-sky-600 hover:from-violet-500 hover:to-sky-500 text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-violet-500/20 transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home Grid</span>
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition duration-300 ml-1 order-first" />
          </button>

          <button
            onClick={() => {
              setIsScanning(true);
              setDiagnosticProgress(0);
              setTerminalLogs(['♻️ Re-initiating self-check routine...']);
              let idx = 0;
              const logs = [
                '📡 Querying secondary load-balancer DNS...',
                '🔮 Analysing cloud network containers...',
                '🌌 System diagnostic healthy. Page is indeed offline.'
              ];
              const interval = setInterval(() => {
                if (idx < logs.length) {
                  setTerminalLogs(prev => [...prev, logs[idx]]);
                  idx++;
                } else {
                  setIsScanning(false);
                  clearInterval(interval);
                }
              }, 650);
            }}
            disabled={isScanning}
            className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/5 bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-white/10 text-zinc-300 hover:text-white font-mono text-xs uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
          >
            <Compass className="w-4 h-4 text-sky-400" />
            <span>Re-Run Diagnostics</span>
          </button>

        </div>

      </div>
    </div>
  );
}
