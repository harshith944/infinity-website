import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Compass, Rocket, Search } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';

const STEP_ICONS = [Search, Compass, Code2, Rocket];

export const ProcessSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section
      id="process"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-white/10 bg-[#040814]/75"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-300">How We Work</p>
            <h2
              className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight text-white leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              A Clear 4-Step Path From Idea to Launch
            </h2>
          </div>
          <p className="text-base text-slate-300 max-w-md lg:text-right">
            Every engagement follows a transparent process so you always know what is being built
            and what comes next.
          </p>
        </div>

        {/* Desktop Animated Horizontal Timeline + Mobile Animated Vertical Timeline */}
        <div className="mt-14 relative">
          {/* Desktop horizontal track + animated luminous progress line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-9 left-[10%] right-[10%] h-[2px] bg-white/10 overflow-hidden rounded-full"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'left center' }}
              className="h-full w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-300 shadow-[0_0_16px_rgba(56,189,248,0.6)]"
            />
          </div>

          {/* Mobile/tablet vertical track + animated progress spine */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute top-6 bottom-6 left-5 w-[2px] bg-white/10 overflow-hidden rounded-full"
          >
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center' }}
              className="h-full w-full bg-gradient-to-b from-cyan-400 via-blue-500 to-amber-300"
            />
          </div>

          <ol className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-7">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = STEP_ICONS[index] ?? Rocket;
              const isHighlighted = activeStep === index;

              return (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  onViewportEnter={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                  transition={{ duration: 0.45, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
                  className="relative pl-14 lg:pl-0"
                >
                  {/* Mobile glowing timeline node */}
                  <div
                    aria-hidden="true"
                    className={`lg:hidden absolute left-1.5 top-6 w-7 h-7 rounded-full border-2 flex items-center justify-center font-mono text-[10px] font-bold z-10 transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-cyan-400/20 border-cyan-300 text-white shadow-[0_0_18px_rgba(56,189,248,0.55)]'
                        : 'bg-[#060E24] border-cyan-400/60 text-cyan-200'
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Desktop glowing step indicator positioned over the animated rail */}
                  <div className="hidden lg:flex items-center justify-between mb-6 relative z-10">
                    <div
                      className={`w-[4.5rem] h-[4.5rem] rounded-2xl border flex items-center justify-center transition-all duration-300 ${
                        isHighlighted
                          ? 'bg-[#0A1838] border-cyan-300 text-cyan-200 shadow-[0_0_34px_rgba(56,189,248,0.42)] scale-[1.04]'
                          : 'bg-[#060E24] border-cyan-400/35 text-cyan-300 shadow-[0_0_24px_rgba(56,189,248,0.16)]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className={`font-mono text-sm font-bold tabular-nums bg-[#040814] px-2 transition-colors ${
                        isHighlighted ? 'text-amber-300' : 'text-slate-400'
                      }`}
                    >
                      {step.number}
                    </span>
                  </div>

                  <div
                    className={`rounded-2xl p-6 h-full flex flex-col border transition-all duration-300 ${
                      isHighlighted
                        ? 'glass-panel border-cyan-400/45 shadow-[0_24px_55px_-20px_rgba(56,189,248,0.28)]'
                        : 'glass-panel glass-panel-hover'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 lg:hidden mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-cyan-400/35 flex items-center justify-center text-cyan-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                        Step {step.number}
                      </span>
                    </div>

                    <p className="text-xs font-medium text-cyan-300/85">{step.focus}</p>
                    <h3 className="mt-1.5 font-display font-bold text-xl text-white">
                      {step.number} {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};
