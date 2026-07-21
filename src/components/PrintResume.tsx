import { CREATOR_INFO, PROJECTS } from '../data';

export default function PrintResume() {
  const c = CREATOR_INFO;

  // Group skills by category for clean resume structure
  const skillsByCategory = c.skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof c.skills>);

  return (
    <div className="hidden print:block max-w-4xl mx-auto p-4 sm:p-8 bg-white text-zinc-950 font-sans print-resume-document">
      {/* 1. Resume Header */}
      <div className="text-center border-b-2 border-zinc-900 pb-5 mb-6">
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 uppercase">{c.name}</h1>
        <p className="text-md font-medium text-zinc-700 tracking-wider mt-1 uppercase">{c.title}</p>
        
        {/* Contact Links & Locations */}
        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-zinc-600 mt-3 font-mono">
          <span>📍 {c.location}</span>
          <span>•</span>
          <span>📞 {c.phone}</span>
          <span>•</span>
          <span>✉️ gowthamofficial077@gmail.com</span>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 text-xs text-zinc-600 mt-1.5 font-mono">
          {c.socials.map((soc, idx) => (
            <span key={soc.name} className="flex items-center gap-1">
              {idx > 0 && <span className="mr-4">•</span>}
              <span className="font-semibold">{soc.name}:</span>
              <span className="underline">{soc.url.replace(/^https?:\/\//, '')}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Professional Bio / Philosophy */}
      <div className="mb-6 page-break-inside-avoid">
        <h2 className="text-lg font-bold uppercase border-b border-zinc-300 pb-1 mb-2 tracking-wide text-zinc-900">
          Professional Statement
        </h2>
        <p className="text-xs text-zinc-700 leading-relaxed font-light text-justify">
          {c.bio}
        </p>
      </div>

      {/* 3. Skills Matrix Section */}
      <div className="mb-6 page-break-inside-avoid">
        <h2 className="text-lg font-bold uppercase border-b border-zinc-300 pb-1 mb-2.5 tracking-wide text-zinc-900">
          Technical Skills Matrix
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(skillsByCategory).map(([category, list]) => (
            <div key={category} className="space-y-1">
              <h3 className="text-xs font-bold text-zinc-800 uppercase tracking-wider">{category}</h3>
              <ul className="list-disc pl-4 space-y-0.5">
                {list.map((sk) => (
                  <li key={sk.name} className="text-xs text-zinc-600">
                    <span className="font-medium text-zinc-800">{sk.name}</span>
                    <span className="text-[10px] text-zinc-400 font-mono ml-1.5">({sk.level}%)</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Timeline / Professional Experience */}
      <div className="mb-6 page-break-inside-avoid">
        <h2 className="text-lg font-bold uppercase border-b border-zinc-300 pb-1 mb-3 tracking-wide text-zinc-900">
          Chronicles of Professional Experience
        </h2>
        <div className="space-y-4">
          {[
            {
              year: '2024 - Present',
              role: 'Freelance Web Developer & UI/UX Designer',
              location: 'Salem, Tamil Nadu',
              desc: 'Spearheading design and full-stack implementation of high-conversion business portals, custom e-commerce engines, and high-fidelity branding systems. Delivering optimized SEO architectures, fluid responsive layouts, and zero-flicker client side states.'
            },
            {
              year: '2022 - 2024',
              role: 'Full Stack Java & React Developer',
              location: 'Tech Solutions Private Ltd.',
              desc: 'Engineered secure and optimized backend REST APIs using Java Spring Boot frameworks. Structured robust state routing models in React, managed database persistence, and mapped high-density tabular visualizations for fintech and SaaS platforms.'
            },
            {
              year: '2020 - 2022',
              role: 'Junior UI/UX Designer & Brand Specialist',
              location: 'Creative Media Studios',
              desc: 'Designed user research campaigns, mapped interactive high-fidelity user flows in Figma, and created memorable high-resolution luxury corporate identity guidelines and trademarked brand vector designs.'
            }
          ].map((job) => (
            <div key={job.role} className="page-break-inside-avoid">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xs font-bold text-zinc-900">{job.role}</h3>
                  <p className="text-[10px] text-zinc-500 font-medium">{job.location}</p>
                </div>
                <span className="text-[10px] font-mono text-zinc-600 font-semibold bg-zinc-100 px-2 py-0.5 rounded">
                  {job.year}
                </span>
              </div>
              <p className="text-xs text-zinc-600 mt-1.5 leading-relaxed text-justify">
                {job.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Highlighted Projects Catalog */}
      <div className="mb-6">
        <h2 className="text-lg font-bold uppercase border-b border-zinc-300 pb-1 mb-3 tracking-wide text-zinc-900">
          Selected Engineering Engagements
        </h2>
        <div className="space-y-4">
          {PROJECTS.map((proj) => (
            <div key={proj.id} className="page-break-inside-avoid border-b border-zinc-100 pb-3 last:border-none">
              <div className="flex justify-between items-baseline">
                <div>
                  <h3 className="text-xs font-bold text-zinc-900">
                    {proj.title} <span className="text-[10px] font-normal text-zinc-500">({proj.subtitle})</span>
                  </h3>
                  <p className="text-[10px] text-zinc-500 font-mono mt-0.5">
                    Category: <span className="font-semibold text-zinc-700">{proj.category}</span>
                  </p>
                </div>
                {proj.demoUrl && (
                  <span className="text-[9px] font-mono text-zinc-400 underline">
                    {proj.demoUrl.replace(/^https?:\/\/(www\.)?/, '')}
                  </span>
                )}
              </div>
              
              <p className="text-xs text-zinc-600 mt-1 leading-relaxed">
                {proj.longDescription || proj.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-wider font-semibold mr-1">Stack:</span>
                {proj.tech.map((t) => (
                  <span key={t} className="text-[9px] font-mono text-zinc-600 bg-zinc-100 px-1.5 py-0.5 rounded border border-zinc-200">
                    {t}
                  </span>
                ))}
              </div>

              {/* Metrics */}
              {proj.metrics && proj.metrics.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-2 bg-zinc-50 p-2 rounded border border-zinc-100">
                  {proj.metrics.map((m) => (
                    <div key={m.label} className="text-center">
                      <span className="block text-[8px] font-mono text-zinc-400 uppercase tracking-wider">{m.label}</span>
                      <span className="block text-[10px] font-bold text-zinc-800 font-sans">{m.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 6. Verified Client Endorsements */}
      <div className="mb-4 page-break-inside-avoid">
        <h2 className="text-lg font-bold uppercase border-b border-zinc-300 pb-1 mb-3 tracking-wide text-zinc-900">
          Client Testimonials & Social Proof
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              name: 'Raja K.',
              role: 'Founder & MD',
              company: 'KSR Dress Shop',
              quote: 'Gowtham transformed our traditional showroom into an incredibly smooth digital e-commerce storefront. Our local sales increased by 40% in just two months!'
            },
            {
              name: 'Dinesh Kumar',
              role: 'Marketing Director',
              company: 'Chikoo Dhoti & Ethnic Wear',
              quote: 'We hired Gowtham for our brand overhaul. The golden identity he crafted is an absolute masterpiece of geometry. He provided precise guidelines and luxury print strategy.'
            },
            {
              name: 'Sriram S.',
              role: 'Co-Founder',
              company: 'Money Mate Finance',
              quote: 'An outstanding full-stack React engineer. Mapped transaction states with zero latency. His visual density, dark mode contrast, and dashboard engineering are world-class.'
            },
            {
              name: 'Aisha Begum',
              role: 'Operations Lead',
              company: 'NovaTech Solutions',
              quote: 'His attention to layout precision is extraordinary. The fluid responsive breakpoints mean our web application runs flawlessly on all high-res viewports and mobiles.'
            }
          ].map((testi) => (
            <div key={testi.name} className="p-3 bg-zinc-50 border border-zinc-200 rounded-lg">
              <p className="text-[11px] text-zinc-600 italic leading-relaxed">
                "{testi.quote}"
              </p>
              <div className="mt-2 text-[9px] font-mono">
                <span className="font-bold text-zinc-800">{testi.name}</span>
                <span className="text-zinc-400"> — {testi.role}, {testi.company}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resume Footer */}
      <div className="text-center border-t border-zinc-300 pt-4 mt-8">
        <p className="text-[9px] font-mono text-zinc-400 uppercase tracking-widest">
          Document generated directly from live portfolio website // Compiled on-demand
        </p>
      </div>
    </div>
  );
}
