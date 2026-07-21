/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, MessageCircle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [projectType, setProjectType] = useState('Web Development');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Construct pre-filled WhatsApp message
    const phoneNumber = "919677964825"; // Gowtham's phone number
    const introText = `Hi Gowtham, my name is ${name || 'Client'}. I would like to discuss a ${projectType} project.`;
    const detailsText = description ? `\n\nProject Brief:\n${description}` : '';
    const fullMessage = encodeURIComponent(`${introText}${detailsText}\n\nSent via Gowtham S Portfolio`);
    
    // Open WhatsApp in new window
    const waUrl = `https://wa.me/${phoneNumber}?text=${fullMessage}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    
    setStatus('success');
    setTimeout(() => {
      setStatus('idle');
      setIsOpen(false);
      setName('');
      setDescription('');
    }, 2000);
  };

  const handleDirectChat = () => {
    const phoneNumber = "919677964825";
    const directMessage = encodeURIComponent("Hi Gowtham, I visited your portfolio and would like to chat about a new project!");
    window.open(`https://wa.me/${phoneNumber}?text=${directMessage}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            className="mb-4 w-80 sm:w-96 rounded-2xl border border-emerald-500/20 bg-zinc-950/95 p-5 shadow-2xl backdrop-blur-xl max-h-[85vh] overflow-y-auto"
          >
            {/* Popover Header */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/30">
                    <svg className="h-5 w-5 text-emerald-400" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.967C16.63 2.016 14.17 1 11.572 1 6.134 1 1.713 5.371 1.71 10.8c-.001 1.768.463 3.497 1.345 5.024l-.994 3.634 3.73-.976-.144-.228z" />
                    </svg>
                  </div>
                  <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-zinc-950 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white">Gowtham S</h4>
                  <p className="text-[10px] font-mono text-emerald-400">Online // Quick Support</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 border border-white/5 bg-zinc-900/60 text-zinc-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Support Message Bubble */}
            <div className="rounded-xl bg-zinc-900/40 border border-white/5 p-3.5 mb-4 text-xs text-zinc-400 leading-relaxed font-sans font-light">
              ⚡ <span className="font-semibold text-zinc-200">Hello!</span> Fill out this brief to instantly send a formatted inquiry to my WhatsApp, or click below to chat directly.
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-8 text-center space-y-3"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h5 className="text-sm font-sans font-bold text-white">Redirecting to WhatsApp...</h5>
                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Inquiry brief enqueued</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-white/5 bg-zinc-900/40 px-3.5 py-2 text-xs text-white placeholder-zinc-600 focus:border-emerald-500/30 focus:outline-none transition-all duration-200"
                  />
                </div>

                {/* Project Category */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Inquiry Topic</label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-lg border border-white/5 bg-zinc-900/40 px-3 py-2 text-xs text-white focus:border-emerald-500/30 focus:outline-none transition-all duration-200 cursor-pointer"
                  >
                    <option value="Web Development">Web Development</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Logo Design">Logo Design</option>
                    <option value="E-Commerce Store">E-Commerce Store</option>
                    <option value="Consultation">General Consultation</option>
                  </select>
                </div>

                {/* Short Brief */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Short Brief (Optional)</label>
                  <textarea
                    rows={3}
                    placeholder="What are you building? e.g., A minimalist corporate design..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-lg border border-white/5 bg-zinc-900/40 px-3.5 py-2 text-xs text-white placeholder-zinc-600 focus:border-emerald-500/30 focus:outline-none transition-all duration-200 resize-none"
                  />
                </div>

                {/* Action CTA Row */}
                <div className="pt-2 space-y-2">
                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer transition-all duration-250"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Submit to WhatsApp
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectChat}
                    className="w-full py-2.5 rounded-lg border border-white/5 hover:border-white/10 bg-zinc-900/30 text-zinc-300 hover:text-white font-mono text-[10px] uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-200"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                    Skip Brief & Chat Directly
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <div className="relative">
        {/* Ring Animations */}
        {!isOpen && (
          <>
            <span className="absolute -inset-1.5 rounded-full bg-emerald-500/20 blur-md animate-pulse pointer-events-none" />
            <span className="absolute -inset-1 rounded-full border border-emerald-500/30 animate-ping opacity-75 pointer-events-none duration-1000" />
          </>
        )}
        <button
          id="whatsapp-floating-trigger"
          onClick={() => setIsOpen(!isOpen)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 hover:scale-110 shadow-2xl transition-all duration-300 cursor-pointer group"
          title="Connect on WhatsApp"
        >
          {isOpen ? (
            <X className="w-6 h-6 transition-transform group-hover:rotate-90 duration-300" />
          ) : (
            <svg className="w-7 h-7 transition-transform group-hover:scale-105 duration-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.004 2c-5.518 0-9.996 4.477-9.996 9.996 0 1.764.459 3.49 1.332 5.013l-1.34 4.896 5.011-1.314c1.472.802 3.12 1.226 4.801 1.226 5.518 0 9.996-4.477 9.996-9.996C22 6.477 17.522 2 12.004 2zm5.82 14.33c-.242.68-1.224 1.325-1.683 1.405-.444.078-.999.117-2.914-.64-2.45-.967-4.015-3.418-4.137-3.579-.121-.161-.99-1.312-.99-2.502.001-1.19.626-1.772.846-2.014.22-.24.484-.301.643-.301.16 0 .32.001.46.007.147.006.345-.056.541.414.2.48.682 1.656.743 1.777.06.12.1.261.02.421-.08.16-.12.261-.24.401-.12.14-.251.312-.358.419-.12.12-.246.251-.106.491.14.24.622 1.018 1.333 1.647.915.81 1.687 1.059 1.928 1.179.24.12.38.101.521-.06.14-.16.602-.702.762-.942.16-.24.32-.2.541-.12.22.08 1.403.662 1.643.782.24.12.4.18.46.28.06.1.06.58-.18 1.26z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
