/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CREATOR_INFO } from '../data';
import { Github, Linkedin, Mail, Sparkles, MapPin, Code2, Award, Phone, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

const socialIconMap: Record<string, any> = {
  Github: Github,
  Linkedin: Linkedin,
  Email: Mail,
  WhatsApp: MessageSquare,
};

export default function AboutSection() {
  const c = CREATOR_INFO;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      {/* Bio / Avatar Card */}
      <div className="lg:col-span-5 space-y-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="relative rounded-2xl border border-white/5 bg-zinc-950/40 p-6 backdrop-blur-xl overflow-hidden shadow-2xl hover:border-white/10 transition-all duration-300"
        >
          {/* Decorative Corner Lights */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-violet-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-sky-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-6 relative z-10 flex flex-col items-center text-center">
            {/* Creator Photo Frame */}
            <div className="relative w-32 h-32 rounded-2xl overflow-hidden border-2 border-white/10 shadow-xl group">
              <img
                src={c.avatar}
                alt={c.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center p-2">
                <span className="font-mono text-[8px] text-white uppercase tracking-widest bg-zinc-950/80 px-2 py-0.5 rounded border border-white/10">
                  Creator Profile
                </span>
              </div>
            </div>

            {/* Profile Meta */}
            <div className="space-y-1">
              <h3 className="font-sans font-extrabold text-2xl text-white tracking-tight">
                {c.name}
              </h3>
              <p className="font-mono text-[10px] text-violet-400 uppercase tracking-widest font-semibold">
                {c.title}
              </p>
              <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider flex items-center justify-center gap-1">
                <MapPin className="w-3 h-3 text-sky-400" />
                {c.location}
              </p>
              {c.phone && (
                <p className="font-mono text-[9px] text-zinc-500 uppercase tracking-wider flex items-center justify-center gap-1 mt-0.5">
                  <Phone className="w-3 h-3 text-emerald-400" />
                  {c.phone}
                </p>
              )}
            </div>

            {/* Micro Stats Banner */}
            <div className="grid grid-cols-3 gap-3 w-full border-t border-b border-white/5 py-4 my-2">
              <div className="text-center">
                <span className="block font-sans font-black text-white text-lg">{c.experienceYears}+</span>
                <span className="block font-mono text-[8px] text-zinc-500 uppercase tracking-wider">Years Exp</span>
              </div>
              <div className="text-center border-l border-r border-white/5">
                <span className="block font-sans font-black text-white text-lg">{c.completedProjects}+</span>
                <span className="block font-mono text-[8px] text-zinc-500 uppercase tracking-wider">Deployments</span>
              </div>
              <div className="text-center">
                <span className="block font-sans font-black text-white text-lg">{c.clientSatisfaction}</span>
                <span className="block font-mono text-[8px] text-zinc-500 uppercase tracking-wider">Score</span>
              </div>
            </div>

            {/* Social Channels Link Row */}
            <div className="flex gap-2.5">
              {c.socials.map((soc) => {
                const IconComponent = socialIconMap[soc.icon] || Github;
                return (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    title={soc.name}
                    className="p-2.5 rounded-lg border border-white/5 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-violet-500/30 hover:bg-violet-500/10 hover:shadow-inner hover:shadow-violet-500/10 transition-all duration-200"
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Technical Skills & Bio Details */}
      <div className="lg:col-span-7 space-y-8">
        <div className="space-y-4">
          <h4 className="font-mono text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <Code2 className="w-3.5 h-3.5 text-violet-400" />
            Engineering Philosophy
          </h4>
          <p className="text-zinc-300 font-sans font-light text-sm md:text-base leading-relaxed">
            {c.bio}
          </p>
        </div>

        {/* Skill Progression Bars */}
        <div className="space-y-5">
          <h4 className="font-mono text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            Skill Matrix Spectrum
          </h4>

          <div className="space-y-4">
            {c.skills.map((skill) => (
              <div key={skill.name} className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-white font-medium">{skill.name}</span>
                  <span className="text-zinc-500 text-[10px] uppercase tracking-wider">
                    {skill.category} / <span className="text-violet-400 font-semibold">{skill.level}%</span>
                  </span>
                </div>
                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden border border-white/5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="h-full bg-gradient-to-r from-violet-500 to-sky-400"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Accolades */}
        <div className="space-y-5 pt-4">
          <h4 className="font-mono text-xs text-zinc-500 uppercase tracking-wider flex items-center gap-2">
            <Award className="w-3.5 h-3.5 text-emerald-400" />
            Chronicles of Craft
          </h4>
          <div className="relative border-l border-white/5 ml-3 pl-6 space-y-6">
            {[
              { year: '2025 - Present', title: 'Freelance Web Developer & UI/UX Designer // Salem', desc: 'Building responsive e-commerce platforms, custom web solutions, and sleek brand logos for startups and business clients.' }
            ].map((evt) => (
              <div key={evt.title} className="relative group">
                {/* Visual node anchor */}
                <div className="absolute -left-[31px] top-1 w-2.5 h-2.5 rounded-full bg-zinc-950 border border-white/20 group-hover:bg-violet-400 group-hover:border-violet-400 transition duration-200" />
                <div className="space-y-1">
                  <span className="block font-mono text-[9px] text-violet-400 uppercase tracking-widest font-bold">
                    {evt.year}
                  </span>
                  <h5 className="font-sans font-bold text-sm text-white tracking-tight">
                    {evt.title}
                  </h5>
                  <p className="font-sans font-light text-xs text-zinc-400 leading-relaxed">
                    {evt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
