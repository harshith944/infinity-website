import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/agencyLogic';

export const FloatingWhatsAppButton: React.FC = () => {
  const href = buildWhatsAppUrl(BRAND.whatsappNumber);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${BRAND.name} on WhatsApp`}
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 h-12 px-3.5 sm:px-4 rounded-full bg-[#0D7A48] hover:bg-[#0F8E54] text-white border border-emerald-300/40 shadow-[0_14px_34px_rgba(13,122,72,0.45)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
};
