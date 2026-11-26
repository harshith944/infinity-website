import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Compass, MapPin, Target } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { InfinityLogo } from './InfinityLogo';

interface AboutSectionProps {
  onStartConsultation: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onStartConsultation }) => {
  return (
    <section
      id="about"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-white/10 bg-[#050918]/75 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Futuristic Architectural Infinity Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl glass-panel p-8 sm:p-10 overflow-hidden aspect-[4/3] lg:aspect-square flex flex-col items-center justify-center">
              <div className="absolute inset-0 ambient-grid opacity-50" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-55"
                style={{
                  background:
                    'radial-gradient(circle at 50% 44%, rgba(56, 189, 248, 0.24) 0%, rgba(245, 158, 11, 0.16) 42%, rgba(2, 4, 10, 0) 72%)',
                }}
              />

              <svg
                viewBox="0 0 360 360"
                className="absolute w-[92%] h-[92%]"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="180" cy="180" r="150" stroke="rgba(251,191,36,0.22)" strokeWidth="1" strokeDasharray="5 8" />
                <circle cx="180" cy="180" r="118" stroke="rgba(56,189,248,0.28)" strokeWidth="1.2" />
                <polygon points="180,34 306,107 306,253 180,326 54,253 54,107" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <ellipse cx="180" cy="180" rx="144" ry="56" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="1.2" transform="rotate(-24 180 180)" />
                <ellipse cx="180" cy="180" rx="144" ry="56" stroke="#FBBF24" strokeOpacity="0.28" strokeWidth="1.2" transform="rotate(24 180 180)" />
              </svg>

              <div className="relative z-10 flex flex-col items-center text-center animate-float-slow">
                <div className="p-7 rounded-3xl bg-[#040815]/95 border border-cyan-400/35 shadow-[0_0_60px_rgba(56,189,248,0.2)]">
                  <InfinityLogo size={146} animated />
                </div>
                <p className="mt-6 font-brand font-extrabold text-xl tracking-[0.16em] uppercase text-white">
                  INFINITY
                </p>
                <p className="mt-1 font-brand-sub font-semibold text-xs tracking-[0.24em] uppercase text-cyan-300">
                  SOFTWARE SOLUTIONS
                </p>
                <p className="mt-2 text-sm font-medium text-amber-300">{BRAND.tagline}</p>
              </div>
            </div>
          </motion.div>

          {/* About Introduction + Mission + Approach */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="text-sm font-semibold text-amber-300">About Infinity Software Solutions</p>
            <h2
              className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-white leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              One Technology &amp; Digital Solutions Partner for Modern Businesses
            </h2>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Infinity Software Solutions is a technology and digital solutions agency based in
              Hyderabad, helping startups and businesses grow through responsive websites, creative
              branding, digital marketing, and intelligent AI automation.
            </p>

            {/* Dedicated Mission & Approach Blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="rounded-2xl border border-cyan-400/20 bg-[#070E22]/85 p-5">
                <div className="flex items-center gap-2.5 text-cyan-300">
                  <Target className="w-4 h-4 shrink-0" />
                  <h3 className="font-display font-semibold text-base text-white">Our Mission</h3>
                </div>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  Empower growing businesses with dependable digital products and practical AI
                  automation that simplify daily operations, elevate brand trust, and drive
                  sustainable customer acquisition.
                </p>
              </div>

              <div className="rounded-2xl border border-amber-400/20 bg-[#070E22]/85 p-5">
                <div className="flex items-center gap-2.5 text-amber-300">
                  <Compass className="w-4 h-4 shrink-0" />
                  <h3 className="font-display font-semibold text-base text-white">Our Approach</h3>
                </div>
                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                  We combine web engineering, visual identity, SEO, and workflow automation under
                  one focused team — prioritizing clean architecture, clear communication, and
                  real-world usability over unnecessary complexity.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onStartConsultation}
                className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#02040A] rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 hover:-translate-y-0.5 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </button>

              <div className="flex items-center gap-2 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-amber-300 shrink-0" />
                <span>{BRAND.location}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
