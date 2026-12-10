 /**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, ChangeEvent, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Check, AlertCircle, RefreshCw, Terminal } from 'lucide-react';
import emailjs from '@emailjs/browser';

const SERVICE_ID = 'service_tfdtm4i';
const ADMIN_TEMPLATE_ID = 'template_ar2hr3t';
const AUTOREPLY_TEMPLATE_ID = 'template_o72imgl';
const PUBLIC_KEY = 'Cm26VHgs2a0AFA1sU';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Web Development',
    budget: 'Standard Business Budget',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const projectTypes = [
    'Web Development',
    'UI/UX Design',
    'Logo Design & Branding',
    'App Development',
    'SEO Optimization',
  ];

  const budgets = [
    'Flexible / Startup Support',
    'Standard Business Budget',
    'Premium / Custom System',
  ];

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill in all mandatory fields.');
      return;
    }

    setStatus('submitting');

    const templateParams = {
      name: formData.name,
      email: formData.email,
      projectType: formData.projectType,
      budget: formData.budget,
      message: formData.message,
    };

    try {
      // 1. Notify admin
      await emailjs.send(SERVICE_ID, ADMIN_TEMPLATE_ID, templateParams, PUBLIC_KEY);

      // 2. Auto-reply to the sender
      await emailjs.send(SERVICE_ID, AUTOREPLY_TEMPLATE_ID, templateParams, PUBLIC_KEY);

      setStatus('success');
      setFormData({
        name: '',
        email: '',
        projectType: 'Web Development',
        budget: 'Standard Business Budget',
        message: '',
      });
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setErrorMessage('Something went wrong sending your message. Please try again.');
    }
  };

  return (
    <div className="relative rounded-2xl border border-white/5 bg-zinc-950/40 p-6 md:p-8 backdrop-blur-xl shadow-2xl overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-violet-500/10 to-sky-500/5 rounded-full blur-3xl pointer-events-none" />

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center py-12 px-4 space-y-6 flex flex-col items-center"
          >
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-lg shadow-emerald-500/10">
              <Check className="w-8 h-8 animate-bounce" />
            </div>
            <div className="space-y-2 max-w-md">
              <h3 className="font-sans font-black text-2xl text-white tracking-tight">
                Transmission Received
              </h3>
              <p className="text-zinc-400 font-sans text-xs leading-relaxed">
                Thank you for your project query! Your brief has been dispatched directly to <span className="text-violet-400 font-mono font-bold">Gowtham S</span>. Expect a comprehensive review and response in under 12 hours.
              </p>
            </div>
            <div className="pt-4">
              <button
                onClick={() => setStatus('idle')}
                className="px-6 py-2 rounded-lg border border-white/10 hover:border-white/30 text-white text-xs font-mono uppercase tracking-wider transition-all hover:bg-zinc-900 cursor-pointer flex items-center gap-2"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Submit New Query
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white flex items-center gap-2">
                <Terminal className="w-4 h-4 text-violet-400 animate-pulse" />
                Inquiry Terminal // Open
              </h3>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">
                Protocol SECURE-SSL
              </span>
            </div>

            {status === 'error' && (
              <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs flex items-center gap-2 font-mono">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                  Identifier <span className="text-violet-400">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-zinc-900/60 border border-white/5 focus:border-violet-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-violet-500/30 transition duration-200 font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                  Email Target <span className="text-violet-400">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-zinc-900/60 border border-white/5 focus:border-violet-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-violet-500/30 transition duration-200 font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                  Project Domain
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full bg-zinc-900/60 border border-white/5 focus:border-violet-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-violet-500/30 transition duration-200 font-sans"
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-zinc-950 text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                  Budget Spectrum
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full bg-zinc-900/60 border border-white/5 focus:border-violet-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-violet-500/30 transition duration-200 font-sans"
                >
                  {budgets.map((b) => (
                    <option key={b} value={b} className="bg-zinc-950 text-white">
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest block">
                Project Specs <span className="text-violet-400">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Briefly describe your objectives, timelines, and styling requirements..."
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-zinc-900/60 border border-white/5 focus:border-violet-500/50 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-violet-500/30 transition duration-200 font-sans resize-none"
              />
            </div>

            <p className="text-[10px] font-mono text-zinc-500 text-center leading-relaxed">
              ⚡ Submitting will securely transmit your inquiry brief via EmailJS — you'll also get an auto-reply confirmation.
            </p>

            <div className="pt-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full py-4 rounded-xl bg-white hover:bg-zinc-200 disabled:bg-zinc-800 text-zinc-950 disabled:text-zinc-600 font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 group font-bold cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-zinc-950" />
                    Encrypting Transmission...
                  </>
                ) : (
                  <>
                    Transmit Inquiry Brief
                    <Send className="w-4 h-4 text-violet-600 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </AnimatePresence>
    </div>
  );
}