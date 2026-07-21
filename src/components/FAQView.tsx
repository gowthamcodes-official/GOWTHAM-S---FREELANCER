import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, ArrowLeft, Terminal } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Do you offer refunds?",
    answer: "If we haven't started work, yes. Once a project kicks off, we refund any unearned portion based on completed milestones."
  },
  {
    question: "How do revisions work?",
    answer: "We work in structured iterations. Every visual design stage or code milestone is presented to you for review. We implement feedback at each phase before moving forward to ensure you are 100% satisfied with the outcome."
  },
  {
    question: "Do you sign NDAs?",
    answer: "Yes, absolutely. We respect your intellectual property and confidential business requirements. We are fully prepared to sign standard Non-Disclosure Agreements prior to project details exchange."
  },
  {
    question: "Who owns the final work?",
    answer: "You do! Once the final milestone payments are cleared, complete ownership of all Figma designs, codebase files, logos, and visual assets is fully transferred to you."
  },
  {
    question: "Can I pay in installments?",
    answer: "Yes, we typically structure payments around milestones to keep it secure: 30% upfront deposit to secure the development slot, 40% upon design approval, and 30% upon final delivery and launch."
  },
  {
    question: "What is your typical project timeline?",
    answer: "Timelines depend on complexity. Simple websites or brand designs take 1-2 weeks. Fully custom cross-platform mobile apps (like Uzhavan Connect) or complete full-stack web platforms typically range between 4 to 8 weeks."
  }
];

interface FAQViewProps {
  theme: 'dark' | 'light';
  onBackToHome: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export default function FAQView({ theme, onBackToHome, onScrollToSection }: FAQViewProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First item open by default like the screenshot!

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleAskDirectly = () => {
    onBackToHome();
    setTimeout(() => {
      onScrollToSection('contact');
    }, 150);
  };

  return (
    <div className="min-h-screen py-24 px-6 md:px-12 relative z-10 flex flex-col items-center">
      {/* Back button */}
      <div className="w-full max-w-3xl mb-12 flex justify-start">
        <button
          onClick={onBackToHome}
          className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-white transition group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </button>
      </div>

      <div className="w-full max-w-3xl space-y-12 text-center">
        {/* Main Header */}
        <div className="space-y-4">
          <h1 className="font-sans font-black text-4xl sm:text-6xl text-white tracking-tight leading-none">
            Questions <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent theme-cyber-light:from-orange-600 theme-cyber-light:to-amber-500">we get a lot.</span>
          </h1>
          <p className="text-zinc-400 text-xs sm:text-sm font-light font-sans max-w-lg mx-auto">
            Don't see your question here?{" "}
            <button 
              onClick={handleAskDirectly}
              className="text-violet-400 hover:text-violet-300 theme-cyber-light:text-orange-600 theme-cyber-light:hover:text-orange-500 font-medium underline transition cursor-pointer"
            >
              Ask us directly.
            </button>
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4 text-left pt-6">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 ${
                  isOpen 
                    ? 'border-violet-500/30 bg-zinc-900/40 theme-cyber-light:border-orange-600/20 theme-cyber-light:bg-orange-50/20 shadow-lg shadow-violet-500/2 theme-cyber-light:shadow-orange-500/2' 
                    : 'border-white/5 bg-zinc-900/15 theme-cyber-light:border-zinc-200 theme-cyber-light:bg-white/80 hover:border-white/10 theme-cyber-light:hover:border-zinc-300'
                }`}
              >
                <button
                  onClick={() => toggleItem(idx)}
                  className="w-full p-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-sans font-bold text-sm sm:text-base text-white tracking-tight">
                    {item.question}
                  </span>
                  <div className={`p-1.5 rounded-full transition-all ${
                    isOpen 
                      ? 'bg-violet-500/10 text-violet-400 theme-cyber-light:bg-orange-600/10 theme-cyber-light:text-orange-600' 
                      : 'bg-white/5 text-zinc-400 theme-cyber-light:bg-zinc-100 theme-cyber-light:text-zinc-500'
                  }`}>
                    {isOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-white/5 theme-cyber-light:border-zinc-100 text-xs sm:text-sm text-zinc-400 theme-cyber-light:text-zinc-600 leading-relaxed font-light">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Quick Footer-style info block */}
        <div className="pt-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900/60 border border-white/5 text-[10px] font-mono text-zinc-500 theme-cyber-light:bg-zinc-100 theme-cyber-light:border-zinc-200 uppercase tracking-widest">
            <Terminal className="w-3.5 h-3.5 text-violet-400 theme-cyber-light:text-orange-500" />
            Support response latency: ~2 hours
          </div>
        </div>
      </div>
    </div>
  );
}
