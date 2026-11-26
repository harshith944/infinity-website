import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageSquareQuote } from 'lucide-react';

interface TestimonialsSectionProps {
  onStartProject: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ onStartProject }) => {
  return (
    <section
      id="testimonials"
      className="relative scroll-mt-20 py-20 sm:py-24 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-cyan-300">Client Feedback</p>
          <h2
            className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight text-white leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Built for Real Partnerships
          </h2>
        </div>

        {/* Honest, ready-for-feedback card — zero invented testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 rounded-3xl glass-panel p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-400/12 border border-amber-400/30 flex items-center justify-center text-amber-300">
              <MessageSquareQuote className="w-6 h-6" />
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white">
              Your success story could be next.
            </h3>
            <p className="text-base text-slate-300 leading-relaxed">
              We publish only genuine, verified feedback from real client engagements — never
              placeholder quotes. Partner with us on your next website, brand identity, or AI
              automation build and share your experience here once we launch together.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-[#02040A] rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 shadow-[0_12px_28px_rgba(245,158,11,0.28)] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
