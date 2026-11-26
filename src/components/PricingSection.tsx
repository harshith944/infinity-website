import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { PRICING_PACKAGES, type PricingPackage } from '../data/siteData';
import { TiltCard } from './TiltCard';

interface PricingSectionProps {
  onChoosePlan: (selectionLabel: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onChoosePlan }) => {
  const getCardStyle = (pkg: PricingPackage) => {
    if (pkg.highlighted) {
      return 'border-amber-400/55 shadow-[0_28px_70px_-24px_rgba(245,158,11,0.32)] bg-gradient-to-b from-[#17162A] via-[#0B0E20] to-[#050814]';
    }
    return 'glass-panel glass-panel-hover';
  };

  return (
    <section
      id="pricing"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-white/10 bg-[#030612]/68"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-300">Flexible Packages</p>
            <h2
              className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-white leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Tailored Packages Built Around Your Scope
            </h2>
          </div>
          <p className="text-base text-slate-300 max-w-md lg:text-right">
            Every business has unique goals. Choose a starting direction below and request a clear,
            custom quote with zero guesswork.
          </p>
        </div>

        {/* 3 Quote-Based Service Packages — No Invented Prices */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PRICING_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <TiltCard
                maxTilt={4.5}
                className={`h-full rounded-2xl border ${getCardStyle(pkg)}`}
              >
                <div className="p-7 sm:p-8 flex flex-col h-full">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display font-bold text-xl text-white">{pkg.name}</h3>
                    {pkg.highlightLabel && (
                      <span className="text-xs font-semibold text-amber-300 tracking-wide">
                        {pkg.highlightLabel}
                      </span>
                    )}
                  </div>

                  <div className="mt-5">
                    <p
                      className={`font-display font-bold text-2xl sm:text-[1.75rem] tracking-tight ${
                        pkg.highlighted ? 'text-gradient-gold' : 'text-cyan-200'
                      }`}
                    >
                      {pkg.priceLabel}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Custom pricing based on features &amp; timeline
                    </p>
                  </div>

                  <p className="mt-4 text-sm text-slate-300 leading-relaxed">{pkg.summary}</p>

                  <div className="my-6 h-px bg-white/10" />

                  <ul className="space-y-3 flex-1">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <Check
                          className={`w-4 h-4 mt-0.5 shrink-0 ${
                            pkg.highlighted
                              ? 'text-amber-300'
                              : pkg.accent === 'violet'
                                ? 'text-violet-300'
                                : 'text-cyan-300'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onChoosePlan(`${pkg.name} Package`)}
                    aria-label={`Request a Quote for ${pkg.name}`}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-bold rounded-xl transition-all hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                      pkg.highlighted
                        ? 'bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 text-[#02040A] shadow-[0_12px_28px_rgba(245,158,11,0.3)]'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] text-white border border-white/15 hover:border-cyan-400/50'
                    }`}
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Custom Project Option Band */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-2xl glass-panel glass-panel-hover p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-cyan-400/25"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-cyan-300">Custom Project Option</p>
            <h3 className="mt-1 font-display font-bold text-xl sm:text-2xl text-white">
              Need a Custom Software, App, or Multi-System Automation Build?
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
              Have a unique combination of web engineering, UI/UX design, branding, and custom AI
              workflows? Tell us what you are planning and we will prepare a scoped custom proposal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChoosePlan('Custom Project Inquiry')}
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white rounded-xl border border-cyan-400/45 bg-cyan-500/12 hover:bg-cyan-500/20 hover:-translate-y-0.5 active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <span>Discuss a Custom Project</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
