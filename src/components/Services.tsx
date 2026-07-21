/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SERVICES } from '../data';
import { Cpu, Layout, Globe, Sparkles, Server, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';

const iconMap: Record<string, any> = {
  Cpu: Cpu,
  Layout: Layout,
  Globe: Globe,
  Server: Server,
  Smartphone: Smartphone,
};

export default function Services() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {SERVICES.map((srv, idx) => {
        const IconComponent = iconMap[srv.iconName] || Cpu;
        return (
          <motion.div
            key={srv.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className={`group rounded-2xl border border-white/5 bg-zinc-950/40 p-8 backdrop-blur-xl hover:border-violet-500/20 transition-all duration-300 relative overflow-hidden flex flex-col justify-between h-full hover:shadow-2xl hover:shadow-violet-500/5`}
          >
            {/* Subtle Gradient Backlight */}
            <div className={`absolute -right-12 -top-12 w-32 h-32 rounded-full bg-gradient-to-tr ${srv.color} blur-3xl opacity-30 group-hover:opacity-60 transition duration-300`} />

            <div className="space-y-6 relative z-10">
              {/* Icon Panel */}
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white group-hover:text-violet-400 group-hover:border-violet-500/30 transition-all duration-300">
                <IconComponent className="w-5 h-5 group-hover:scale-110 transition duration-300" />
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="font-sans font-extrabold text-xl text-white tracking-tight">
                  {srv.title}
                </h3>
                <p className="text-zinc-400 text-xs font-sans leading-relaxed">
                  {srv.description}
                </p>
              </div>
            </div>

            {/* List of Skills */}
            <div className="mt-8 pt-6 border-t border-white/5 space-y-3 relative z-10 flex-grow-0">
              <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                Technical Mastery
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {srv.skills.map((sk) => (
                  <span
                    key={sk}
                    className="px-2.5 py-1 rounded bg-zinc-900/60 text-[10px] font-mono text-zinc-400 border border-white/5 flex items-center gap-1 hover:text-white transition duration-200"
                  >
                    <span className="w-1 h-1 rounded-full bg-violet-400" />
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
