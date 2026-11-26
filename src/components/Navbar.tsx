import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';
import { InfinityLogo } from './InfinityLogo';

interface NavbarProps {
  onStartConsultation: (service?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onStartConsultation }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-28% 0px -54% 0px',
        threshold: [0.1, 0.3, 0.55],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href: string) => {
    setActiveSection(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#02040A]/95 border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.85)]'
          : 'bg-[#02040A]/65 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: High-definition brand emblem & uppercase geometric wordmark */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="group flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-lg py-1"
          aria-label="INFINITY SOFTWARE SOLUTIONS Home"
        >
          <InfinityLogo
            size={50}
            className="w-[42px] sm:w-[50px] h-auto shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="flex flex-col leading-none">
            <span className="font-brand font-extrabold text-[15px] sm:text-[18px] tracking-[0.14em] uppercase text-white">
              INFINITY
            </span>
            <span className="font-brand-sub font-semibold text-[9px] sm:text-[10.5px] tracking-[0.22em] uppercase text-cyan-300/90 mt-1">
              SOFTWARE SOLUTIONS
            </span>
          </span>
        </a>

        {/* Zone 2: Clean single-line text nav links with active section indicator */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1.5 transition-colors relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded ${
                  isActive ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-400 to-amber-300 transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Highlighted primary consultation CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => onStartConsultation()}
            className="px-5 py-2.5 text-sm font-bold text-[#02040A] rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_8px_24px_rgba(245,158,11,0.28)] transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200"
          >
            Get a Free Consultation
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-700/80 bg-slate-900/80 text-slate-100 hover:border-cyan-400/50 active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Smooth Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-slate-800/80 bg-[#050918]/98 px-4 pt-3 pb-6 shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3.5 py-3 text-base font-medium rounded-xl transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-cyan-500/12 text-white border border-cyan-400/30'
                        : 'text-slate-200 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="text-[11px] font-mono text-cyan-300">Active</span>
                    )}
                  </a>
                );
              })}
            </nav>
            <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onStartConsultation();
                }}
                className="w-full px-4 py-3 text-sm font-bold text-[#02040A] rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 active:scale-[0.98] transition-transform cursor-pointer"
              >
                Get a Free Consultation
              </button>
              <p className="text-xs text-slate-400 text-center pt-1">
                {BRAND.tagline} · {BRAND.location}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
