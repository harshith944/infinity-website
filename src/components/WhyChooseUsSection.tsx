import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Layers, MessageSquareText, TrendingUp } from 'lucide-react';
import { WHY_CHOOSE_US, type AdvantageItem } from '../data/siteData';

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'tailored-solutions': Layers,
  'modern-technology': Cpu,
  'transparent-communication': MessageSquareText,
  'growth-focused-approach': TrendingUp,
};

const ICON_COLORS: Record<AdvantageItem['accent'], string> = {
  blue: 'text-blue-300 bg-blue-500/12 border-blue-400/25',
  cyan: 'text-cyan-300 bg-cyan-500/12 border-cyan-400/25',
  violet: 'text-violet-300 bg-violet-500/12 border-violet-400/25',
  gold: 'text-amber-300 bg-amber-500/12 border-amber-400/25',
};

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="relative py-20 sm:py-24 border-t border-white/10 bg-[#050918]/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-300">Why Choose Us</p>
            <h2
              className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight text-white leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Built on Craft, Clarity, and Modern Engineering
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-300 max-w-md lg:text-right">
            A focused technology partner committed to honest execution and practical results.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICONS[item.id] ?? Layers;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center ${ICON_COLORS[item.accent]}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display font-semibold text-lg text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
