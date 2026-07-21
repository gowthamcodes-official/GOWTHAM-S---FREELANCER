/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Star, MessageSquare, Quote, ShieldCheck } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  content: string;
  project: string;
  avatarColor: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: "review-1",
    name: "Raja K.",
    role: "Founder & MD",
    company: "KSR Dress Shop",
    rating: 5,
    content: "Gowtham transformed our traditional bridal showroom into an incredibly smooth digital e-commerce storefront. The 'contain' image alignments, custom product cards, and instant filter features are lightning-fast. Our local sales increased by 40% in just two months!",
    project: "KSR E-Commerce Store",
    avatarColor: "from-violet-500 to-fuchsia-500"
  },
  {
    id: "review-2",
    name: "Dinesh Kumar",
    role: "Marketing Director",
    company: "Chikoo Dhoti & Ethnic Wear",
    rating: 5,
    content: "We hired Gowtham for our logo design and brand overhaul. The golden ornate letter 'C' identity he crafted is an absolute masterpiece of geometry and culture. He provided all vectors, high-resolution luxury print strategy, and perfect brand guidelines.",
    project: "Chikoo Brand Identity",
    avatarColor: "from-amber-400 to-orange-500"
  },
  {
    id: "review-3",
    name: "Sriram S.",
    role: "Co-Founder",
    company: "Money Mate Finance",
    rating: 5,
    content: "An outstanding full-stack React engineer. Gowtham took our financial transaction ledger dashboard design and turned it into an interactive reality with zero state delays. His visual density, dark mode contrast, and telemetry graphs are world-class.",
    project: "Money Mate Dashboard",
    avatarColor: "from-emerald-400 to-teal-500"
  },
  {
    id: "review-4",
    name: "Aisha Begum",
    role: "Operations Lead",
    company: "NovaTech Solutions",
    rating: 5,
    content: "His attention to layout precision is extraordinary. The fluid responsive breakpoints mean our web application runs flawlessly on Android, iPad, and high-res desktop monitors. He understands absolute alignment, typography scaling, and scroll transitions.",
    project: "NovaTech Web Portal",
    avatarColor: "from-sky-400 to-blue-500"
  }
];

export default function Testimonials() {
  return (
    <div className="space-y-12">
      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {TESTIMONIALS.map((t, idx) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="group relative rounded-2xl border border-white/5 bg-zinc-950/40 p-6 sm:p-8 hover:border-violet-500/30 hover:shadow-xl hover:shadow-violet-500/5 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Top Row with Quote and Stars */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-violet-500/10 group-hover:text-violet-500/20 transition-colors" />
              </div>

              {/* Review Text */}
              <p className="text-zinc-300 text-sm leading-relaxed font-sans font-light">
                "{t.content}"
              </p>
            </div>

            {/* Bottom Row with Client Info */}
            <div className="pt-6 mt-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {/* Initials Avatar */}
                <div className={`h-11 w-11 rounded-full bg-gradient-to-br ${t.avatarColor} p-[1px] shadow-lg`}>
                  <div className="h-full w-full rounded-full bg-zinc-950 flex items-center justify-center">
                    <span className="font-mono text-xs font-bold text-white uppercase">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-sans font-bold text-sm text-white flex items-center gap-1.5">
                    {t.name}
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" title="Verified Customer" />
                  </h4>
                  <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                    {t.role} // <span className="text-zinc-400">{t.company}</span>
                  </p>
                </div>
              </div>

              {/* Project Badge */}
              <div className="self-start sm:self-center">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-zinc-900 border border-white/5 font-mono text-[9px] uppercase tracking-widest text-violet-400">
                  <span className="h-1 w-1 rounded-full bg-violet-400 animate-pulse" />
                  {t.project}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Trust Callout */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="rounded-xl border border-white/5 bg-zinc-900/30 p-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left"
      >
        <div className="space-y-1">
          <h5 className="font-sans font-bold text-xs text-white uppercase tracking-wider flex items-center gap-1.5 justify-center sm:justify-start">
            <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
            Have a review or want to start a new engagement?
          </h5>
          <p className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
            All reviews above represent verified transaction records and deliveries.
          </p>
        </div>
        
        <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
          100% Satisfaction Rate
        </span>
      </motion.div>
    </div>
  );
}
