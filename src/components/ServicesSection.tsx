import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';
import { ServiceGlyph3D } from './ServiceGlyph3D';
import { TiltCard } from './TiltCard';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const ACCENT_TOP_BAR: Record<ServiceItem['accent'], string> = {
  blue: 'from-cyan-400 via-blue-500 to-transparent',
  violet: 'from-violet-400 via-indigo-500 to-transparent',
  cyan: 'from-cyan-300 via-teal-400 to-transparent',
  gold: 'from-amber-300 via-amber-500 to-transparent',
};

const ACCENT_TEXT: Record<ServiceItem['accent'], string> = {
  blue: 'text-cyan-300',
  violet: 'text-violet-300',
  cyan: 'text-cyan-300',
  gold: 'text-amber-300',
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-amber-300">Our Services</p>
            <h2
              className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight text-white leading-[1.1]"
              style={{ textWrap: 'balance' }}
            >
              Digital Solutions Engineered to Scale Your Business
            </h2>
          </div>
          <p className="text-base text-slate-300 max-w-md lg:text-right">
            Six focused capabilities spanning web engineering, design, marketing, and AI automation.
          </p>
        </div>

        {/* Clean 6-Card Services Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <TiltCard className="group h-full rounded-2xl glass-panel glass-panel-hover">
                <div
                  aria-hidden="true"
                  className={`h-[2px] w-full bg-gradient-to-r ${ACCENT_TOP_BAR[service.accent]} opacity-80`}
                />

                <div className="p-6 sm:p-7 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="p-2.5 rounded-2xl bg-[#040917] border border-white/10 group-hover:scale-105 transition-transform duration-200">
                      <ServiceGlyph3D visualKey={service.visualKey} />
                    </div>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display font-bold text-xl text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-5 space-y-2.5 flex-1">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-200">
                        <Check className={`w-4 h-4 shrink-0 ${ACCENT_TEXT[service.accent]}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      aria-label={`Explore Service: ${service.title}`}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold ${ACCENT_TEXT[service.accent]} hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded`}
                    >
                      <span>Explore Service</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
