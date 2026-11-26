import React from 'react';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BRAND,
  FOOTER_QUICK_LINKS,
  SERVICES,
  SOCIAL_LINKS,
} from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/agencyLogic';
import { InfinityLogo } from './InfinityLogo';

interface FooterProps {
  onSelectServiceLink: (serviceTitle: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectServiceLink }) => {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(BRAND.whatsappNumber);

  return (
    <footer className="border-t border-slate-800/90 bg-[#030610]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="group inline-flex items-center gap-3.5">
              <InfinityLogo
                size={54}
                className="w-[48px] sm:w-[54px] h-auto shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
              <span className="flex flex-col leading-none">
                <span className="font-brand font-extrabold text-[17px] sm:text-[19px] tracking-[0.14em] uppercase text-white">
                  INFINITY
                </span>
                <span className="font-brand-sub font-semibold text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-cyan-300/90 mt-1">
                  SOFTWARE SOLUTIONS
                </span>
              </span>
            </a>
            <p className="text-sm font-medium text-amber-300">{BRAND.tagline}</p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Technology and digital solutions agency building modern websites, creative branding,
              digital marketing systems, and AI-powered business automation.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs text-slate-300 rounded-lg border border-white/10 bg-white/[0.02] hover:border-cyan-400/45 hover:text-cyan-200 transition-colors"
                >
                  <span>{social.label}</span>
                  <ExternalLink className="w-3 h-3 opacity-65" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-semibold text-sm text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-cyan-300 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-semibold text-sm text-white">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceLink(service.title)}
                    className="text-left text-sm text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-semibold text-sm text-white">Contact</h3>
            <div className="space-y-3 text-sm text-slate-400">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                <span>{BRAND.location}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-300 shrink-0" />
                <a
                  href={`tel:${BRAND.phoneHref}`}
                  className="font-mono text-slate-200 hover:text-cyan-300 transition-colors tabular-nums"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="text-slate-300 hover:text-cyan-300 transition-colors break-all"
                >
                  {BRAND.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-300 hover:text-emerald-200 transition-colors"
                >
                  WhatsApp Direct Chat
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
};
