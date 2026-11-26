import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Bot, Code2, TrendingUp } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { HeroScene3D, type HeroLightingTheme } from './HeroScene3D';
import { InfinityLogo } from './InfinityLogo';

interface HeroSectionProps {
  onStartProject: () => void;
}

const LIGHTING_PRESETS: { id: HeroLightingTheme; label: string }[] = [
  { id: 'sapphire', label: 'Sapphire' },
  { id: 'violet', label: 'Ultraviolet' },
  { id: 'gold', label: 'Obsidian Gold' },
];

const HERO_MINI_CARDS = [
  {
    id: 'ai-automation',
    title: 'AI Automation',
    subtitle: 'Voice & WhatsApp Agents',
    icon: Bot,
    accentClass: 'border-cyan-400/35 text-cyan-300',
    iconBgClass: 'bg-cyan-500/15 border-cyan-400/30 text-cyan-300',
    positionClass: 'top-4 left-4',
    floatClass: 'animate-float-card-a',
    delay: 0.2,
  },
  {
    id: 'web-development',
    title: 'Web Development',
    subtitle: 'Fast, Responsive Builds',
    icon: Code2,
    accentClass: 'border-blue-400/35 text-blue-300',
    iconBgClass: 'bg-blue-500/15 border-blue-400/30 text-blue-300',
    positionClass: 'bottom-4 left-4',
    floatClass: 'animate-float-card-b',
    delay: 0.3,
  },
  {
    id: 'digital-growth',
    title: 'Digital Growth',
    subtitle: 'Brand, SEO & Lead Flow',
    icon: TrendingUp,
    accentClass: 'border-amber-400/35 text-amber-300',
    iconBgClass: 'bg-amber-500/15 border-amber-400/30 text-amber-300',
    positionClass: 'bottom-4 right-4',
    floatClass: 'animate-float-card-c',
    delay: 0.4,
  },
] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onStartProject }) => {
  const [lightingTheme, setLightingTheme] = useState<HeroLightingTheme>('sapphire');

  return (
    <section
      id="home"
      className="relative pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Subtle contrast scrim for crisp WCAG AA+ headline legibility */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 24% 46%, rgba(2, 4, 10, 0.54) 0%, rgba(2, 4, 10, 0.16) 68%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3 text-sm font-medium text-amber-300">
              <InfinityLogo size={36} animated />
              <span>{BRAND.mainMessage}</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[1.04]"
              style={{
                fontSize: 'clamp(2.45rem, 4.4vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              We Build Digital Experiences That{' '}
              <span className="text-gradient-brand">Grow Your Business.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              From stunning websites and branding to AI-powered automation, we help businesses
              simplify operations, attract customers, and grow smarter.
            </p>

            {/* Primary Gold & Secondary Electric-Blue CTAs with tactile hover/press feedback */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onStartProject}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-[#02040A] rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_14px_34px_rgba(245,158,11,0.34)] transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="#services"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white rounded-xl border border-white/15 bg-white/[0.04] hover:border-cyan-400/55 hover:bg-cyan-500/10 hover:text-cyan-200 hover:-translate-y-0.5 active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                Explore Our Services
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-400">
              <span className="text-slate-200 font-semibold">{BRAND.tagline}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.location}</span>
            </div>
          </motion.div>

          {/* Right Interactive Frameless 3D AI Robot Stage + Smoothly Animated Floating Service Cards */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-[0_32px_90px_-24px_rgba(56,189,248,0.28)]">
              <div className="relative">
                <HeroScene3D lightingTheme={lightingTheme} />

                {/* Floating mini-cards on desktop/tablet corners with smooth float motion */}
                {HERO_MINI_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: card.delay,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className={`pointer-events-none hidden sm:block absolute ${card.positionClass} z-20`}
                    >
                      <div
                        className={`flex items-center gap-3 rounded-xl border ${card.accentClass} bg-[#040917]/92 px-3.5 py-2.5 shadow-[0_14px_30px_rgba(0,0,0,0.62)] ${card.floatClass}`}
                      >
                        <div
                          className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${card.iconBgClass}`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="leading-tight">
                          <p className="text-xs font-display font-semibold text-white">
                            {card.title}
                          </p>
                          <p className="text-[11px] text-slate-400 mt-0.5">{card.subtitle}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Compact mobile capability strip so all 3 mini-cards remain readable on small screens */}
              <div className="grid grid-cols-3 gap-2 px-3 py-3 bg-[#040814]/95 sm:hidden">
                {HERO_MINI_CARDS.map((card) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={card.id}
                      className="rounded-lg border border-white/10 bg-[#070E22] p-2.5 text-center"
                    >
                      <div
                        className={`w-7 h-7 mx-auto rounded-md border flex items-center justify-center ${card.iconBgClass}`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <p className="mt-1.5 text-[11px] font-display font-semibold text-white leading-tight">
                        {card.title}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Interactive 3D Stage Lighting Dock */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#030610]/95 text-xs">
                <span className="text-slate-400">
                  Interactive 3D AI Robot · Drag to explore depth
                </span>

                <div
                  role="group"
                  aria-label="3D Studio Lighting Mode"
                  className="flex items-center gap-1 p-1 rounded-lg bg-white/[0.04] border border-white/10"
                >
                  {LIGHTING_PRESETS.map((preset) => {
                    const active = lightingTheme === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setLightingTheme(preset.id)}
                        aria-pressed={active}
                        className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all active:scale-95 whitespace-nowrap cursor-pointer ${
                          active
                            ? 'bg-amber-400 text-[#02040A]'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
