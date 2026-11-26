import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-white/10 bg-[#040814]/75"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center max-w-2xl sm:mx-auto">
          <p className="text-sm font-semibold text-amber-300">Frequently Asked Questions</p>
          <h2
            className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight text-white leading-[1.12]"
            style={{ textWrap: 'balance' }}
          >
            Answers Before We Begin
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Clear details on our services, process, custom quotes, AI automation, and ongoing
            support.
          </p>
        </div>

        <div className="mt-12 space-y-3.5" data-testid="faq-accordion">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-cyan-400/40 bg-[#091229]/90 shadow-[0_14px_34px_-18px_rgba(56,189,248,0.28)]'
                    : 'border-white/10 bg-[#070D1F]/80 hover:border-white/20'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-2xl"
                  >
                    <span className="font-display font-semibold text-base sm:text-lg text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-amber-300 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 pb-5 pt-0 text-sm sm:text-base text-slate-300 leading-relaxed border-t border-white/8"
                  >
                    <p className="pt-4">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
