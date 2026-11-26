import React from 'react';
import type { ProjectMockupType } from '../data/siteData';

interface ProjectVisualPreviewProps {
  mockupType: ProjectMockupType;
  title: string;
}

export const ProjectVisualPreview: React.FC<ProjectVisualPreviewProps> = ({
  mockupType,
  title,
}) => {
  return (
    <div
      className="relative w-full aspect-[4/3] overflow-hidden bg-[#040712] border-b border-white/10 select-none"
      role="img"
      aria-label={`Project interface mockup for ${title}`}
    >
      {mockupType === 'ai-voice' && (
        <svg viewBox="0 0 640 480" className="w-full h-full" fill="none" aria-hidden="true">
          <defs>
            <radialGradient id="pv-voice-core" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(320 212) scale(240)">
              <stop stopColor="#22D3EE" stopOpacity="0.34" />
              <stop offset="0.5" stopColor="#6366F1" stopOpacity="0.2" />
              <stop offset="1" stopColor="#030612" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pv-voice-wave" x1="180" y1="212" x2="460" y2="212" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.52" stopColor="#A78BFA" />
              <stop offset="1" stopColor="#FBBF24" />
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="#030714" />
          <rect width="640" height="480" fill="url(#pv-voice-core)" />

          <circle cx="320" cy="212" r="154" stroke="rgba(56,189,248,0.18)" strokeWidth="1.5" strokeDasharray="6 8" />
          <circle cx="320" cy="212" r="116" stroke="rgba(167,139,250,0.34)" strokeWidth="2" />
          <circle cx="320" cy="212" r="80" fill="#081229" stroke="url(#pv-voice-wave)" strokeWidth="2.5" />

          {[36, 62, 46, 86, 58, 74, 42, 64, 34].map((h, i) => (
            <rect
              key={i}
              x={260 + i * 14}
              y={212 - h / 2}
              width="7"
              height={h}
              rx="3.5"
              fill="url(#pv-voice-wave)"
            />
          ))}

          <rect x="108" y="384" width="424" height="48" rx="12" fill="rgba(10,18,38,0.92)" stroke="rgba(56,189,248,0.3)" />
          <text x="320" y="413" textAnchor="middle" fill="#E0F2FE" fontSize="13" fontFamily="monospace" letterSpacing="1.8">
            VOICE AI · CALL QUALIFICATION &amp; ROUTING
          </text>
        </svg>
      )}

      {mockupType === 'ai-email' && (
        <svg viewBox="0 0 640 480" className="w-full h-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pv-email-bg" x1="0" y1="0" x2="640" y2="480" gradientUnits="userSpaceOnUse">
              <stop stopColor="#050816" />
              <stop offset="1" stopColor="#110E2A" />
            </linearGradient>
            <linearGradient id="pv-email-pipe" x1="90" y1="230" x2="550" y2="230" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.5" stopColor="#A855F7" />
              <stop offset="1" stopColor="#FBBF24" />
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="url(#pv-email-bg)" />

          {/* Main Inbox Automation Frame */}
          <g transform="translate(52, 62)">
            <rect width="536" height="356" rx="18" fill="#091024" stroke="rgba(167,139,250,0.35)" strokeWidth="1.5" />
            <rect width="536" height="42" rx="18" fill="#0E1733" />
            <rect y="26" width="536" height="16" fill="#0E1733" />
            <circle cx="24" cy="21" r="4.5" fill="#F59E0B" />
            <circle cx="40" cy="21" r="4.5" fill="#38BDF8" />
            <circle cx="56" cy="21" r="4.5" fill="#A78BFA" />
            <text x="82" y="25" fill="#CBD5E1" fontSize="11" fontFamily="monospace" letterSpacing="1.5">
              AI INBOX TRIAGE &amp; DRAFT PIPELINE
            </text>

            {/* Incoming Email Queue Column */}
            <rect x="24" y="64" width="190" height="72" rx="10" fill="#101B3B" stroke="rgba(56,189,248,0.4)" />
            <rect x="38" y="80" width="94" height="8" rx="4" fill="#38BDF8" />
            <rect x="38" y="96" width="152" height="8" rx="4" fill="#E2E8F0" />
            <rect x="38" y="112" width="120" height="7" rx="3.5" fill="#64748B" />

            <rect x="24" y="150" width="190" height="72" rx="10" fill="#0D1630" stroke="rgba(255,255,255,0.1)" />
            <rect x="38" y="166" width="84" height="8" rx="4" fill="#A78BFA" />
            <rect x="38" y="182" width="144" height="8" rx="4" fill="#CBD5E1" fillOpacity="0.8" />
            <rect x="38" y="198" width="110" height="7" rx="3.5" fill="#64748B" />

            <rect x="24" y="236" width="190" height="72" rx="10" fill="#0D1630" stroke="rgba(255,255,255,0.1)" />
            <rect x="38" y="252" width="102" height="8" rx="4" fill="#FBBF24" />
            <rect x="38" y="268" width="136" height="8" rx="4" fill="#CBD5E1" fillOpacity="0.7" />
            <rect x="38" y="284" width="96" height="7" rx="3.5" fill="#64748B" />

            {/* Connecting Flow Arrows */}
            <path d="M222 100 L264 146" stroke="url(#pv-email-pipe)" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M222 186 L264 186" stroke="url(#pv-email-pipe)" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M222 272 L264 226" stroke="url(#pv-email-pipe)" strokeWidth="2.5" strokeLinecap="round" />

            {/* AI Response Composer Panel */}
            <rect x="270" y="64" width="242" height="244" rx="14" fill="#121436" stroke="url(#pv-email-pipe)" strokeWidth="1.8" />
            <text x="290" y="92" fill="#C4B5FD" fontSize="11" fontFamily="monospace" letterSpacing="1.5">
              SMART REPLY DRAFT
            </text>
            <rect x="290" y="110" width="188" height="10" rx="4" fill="#F8FAFC" />
            <rect x="290" y="130" width="202" height="8" rx="4" fill="#94A3B8" />
            <rect x="290" y="146" width="190" height="8" rx="4" fill="#94A3B8" />
            <rect x="290" y="162" width="164" height="8" rx="4" fill="#94A3B8" />
            <rect x="290" y="188" width="174" height="8" rx="4" fill="#38BDF8" fillOpacity="0.65" />
            <rect x="290" y="204" width="142" height="8" rx="4" fill="#38BDF8" fillOpacity="0.45" />
            <rect x="290" y="246" width="126" height="36" rx="9" fill="#F59E0B" />
            <text x="353" y="268" textAnchor="middle" fill="#02040A" fontSize="12" fontWeight="700" fontFamily="sans-serif">
              AUTO LOG &amp; SEND
            </text>
          </g>
        </svg>
      )}

      {mockupType === 'ai-news' && (
        <svg viewBox="0 0 640 480" className="w-full h-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pv-news-bg" x1="0" y1="0" x2="640" y2="480" gradientUnits="userSpaceOnUse">
              <stop stopColor="#060812" />
              <stop offset="0.55" stopColor="#121024" />
              <stop offset="1" stopColor="#040710" />
            </linearGradient>
            <radialGradient id="pv-news-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(460 120) scale(260)">
              <stop stopColor="#F59E0B" stopOpacity="0.28" />
              <stop offset="0.55" stopColor="#38BDF8" stopOpacity="0.14" />
              <stop offset="1" stopColor="#040712" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="480" fill="url(#pv-news-bg)" />
          <rect width="640" height="480" fill="url(#pv-news-glow)" />

          {/* Left Feed Sources */}
          <g transform="translate(46, 86)">
            <rect width="164" height="88" rx="14" fill="#0B1328" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" />
            <text x="18" y="32" fill="#38BDF8" fontSize="11" fontFamily="monospace">FEED 01</text>
            <rect x="18" y="46" width="122" height="8" rx="4" fill="#E2E8F0" />
            <rect x="18" y="62" width="96" height="7" rx="3.5" fill="#64748B" />
          </g>
          <g transform="translate(46, 196)">
            <rect width="164" height="88" rx="14" fill="#0B1328" stroke="rgba(167,139,250,0.4)" strokeWidth="1.5" />
            <text x="18" y="32" fill="#A78BFA" fontSize="11" fontFamily="monospace">FEED 02</text>
            <rect x="18" y="46" width="128" height="8" rx="4" fill="#E2E8F0" />
            <rect x="18" y="62" width="88" height="7" rx="3.5" fill="#64748B" />
          </g>
          <g transform="translate(46, 306)">
            <rect width="164" height="88" rx="14" fill="#0B1328" stroke="rgba(251,191,36,0.4)" strokeWidth="1.5" />
            <text x="18" y="32" fill="#FBBF24" fontSize="11" fontFamily="monospace">CRON 07:00</text>
            <rect x="18" y="46" width="116" height="8" rx="4" fill="#E2E8F0" />
            <rect x="18" y="62" width="102" height="7" rx="3.5" fill="#64748B" />
          </g>

          {/* Feed Merge Lines */}
          <path d="M210 130 C252 130, 248 240, 286 240" stroke="#38BDF8" strokeWidth="2.5" strokeOpacity="0.7" />
          <path d="M210 240 L286 240" stroke="#A78BFA" strokeWidth="2.5" strokeOpacity="0.8" />
          <path d="M210 350 C252 350, 248 240, 286 240" stroke="#FBBF24" strokeWidth="2.5" strokeOpacity="0.7" />

          {/* Right Daily AI Digest Card */}
          <g transform="translate(292, 64)">
            <rect width="302" height="352" rx="18" fill="#0B1124" stroke="rgba(251,191,36,0.45)" strokeWidth="1.8" />
            <rect x="22" y="24" width="118" height="22" rx="6" fill="rgba(245,158,11,0.16)" stroke="rgba(251,191,36,0.4)" />
            <text x="34" y="39" fill="#FDE68A" fontSize="10" fontFamily="monospace" letterSpacing="1.2">DAILY BRIEFING</text>
            <text x="22" y="76" fill="#FFFFFF" fontSize="18" fontWeight="700" fontFamily="sans-serif">
              AI Morning Digest
            </text>
            <line x1="22" y1="94" x2="280" y2="94" stroke="rgba(255,255,255,0.1)" />

            {[0, 1, 2].map((idx) => (
              <g key={idx} transform={`translate(22, ${114 + idx * 74})`}>
                <circle cx="8" cy="10" r="4" fill={idx === 0 ? '#38BDF8' : idx === 1 ? '#A78BFA' : '#FBBF24'} />
                <rect x="22" y="4" width="186" height="10" rx="4" fill="#F8FAFC" />
                <rect x="22" y="22" width="234" height="7" rx="3.5" fill="#94A3B8" />
                <rect x="22" y="36" width="198" height="7" rx="3.5" fill="#64748B" />
              </g>
            ))}
          </g>
        </svg>
      )}

      {mockupType === 'business-web' && (
        <svg viewBox="0 0 640 480" className="w-full h-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pv-biz-bg" x1="0" y1="0" x2="640" y2="480" gradientUnits="userSpaceOnUse">
              <stop stopColor="#04091A" />
              <stop offset="0.55" stopColor="#091533" />
              <stop offset="1" stopColor="#050814" />
            </linearGradient>
            <radialGradient id="pv-biz-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(460 150) rotate(130) scale(290)">
              <stop stopColor="#38BDF8" stopOpacity="0.34" />
              <stop offset="0.5" stopColor="#6366F1" stopOpacity="0.16" />
              <stop offset="1" stopColor="#040712" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="pv-biz-line" x1="120" y1="310" x2="520" y2="140" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="0.55" stopColor="#818CF8" />
              <stop offset="1" stopColor="#FBBF24" />
            </linearGradient>
          </defs>
          <rect width="640" height="480" fill="url(#pv-biz-bg)" />
          <rect width="640" height="480" fill="url(#pv-biz-glow)" />

          <g transform="translate(58, 66)">
            <rect x="0" y="0" width="524" height="332" rx="18" fill="#071024" stroke="rgba(148,163,184,0.28)" strokeWidth="1.5" />
            <rect x="0" y="0" width="524" height="40" rx="18" fill="#0B1632" />
            <rect x="0" y="24" width="524" height="16" fill="#0B1632" />
            <circle cx="24" cy="20" r="4.5" fill="#F59E0B" />
            <circle cx="40" cy="20" r="4.5" fill="#38BDF8" />
            <circle cx="56" cy="20" r="4.5" fill="#818CF8" />
            <rect x="172" y="13" width="180" height="14" rx="7" fill="rgba(255,255,255,0.06)" />

            <rect x="26" y="64" width="208" height="240" rx="12" fill="rgba(15,23,48,0.85)" stroke="rgba(56,189,248,0.2)" />
            <rect x="44" y="88" width="76" height="8" rx="4" fill="#38BDF8" />
            <rect x="44" y="110" width="166" height="16" rx="4" fill="#F8FAFC" />
            <rect x="44" y="134" width="128" height="16" rx="4" fill="#CBD5E1" fillOpacity="0.8" />
            <rect x="44" y="166" width="154" height="8" rx="4" fill="#64748B" />
            <rect x="44" y="182" width="132" height="8" rx="4" fill="#64748B" fillOpacity="0.7" />
            <rect x="44" y="218" width="108" height="34" rx="8" fill="#F59E0B" />
            <rect x="64" y="232" width="68" height="6" rx="3" fill="#02040A" />
            <rect x="44" y="268" width="168" height="1" fill="rgba(255,255,255,0.08)" />
            <rect x="44" y="280" width="52" height="10" rx="4" fill="#38BDF8" fillOpacity="0.5" />
            <rect x="108" y="280" width="64" height="10" rx="4" fill="#818CF8" fillOpacity="0.5" />

            <rect x="252" y="64" width="246" height="154" rx="12" fill="rgba(11,20,44,0.9)" stroke="rgba(129,140,248,0.3)" />
            <path d="M270 184 C308 176, 332 126, 376 138 C416 148, 438 96, 480 86" stroke="url(#pv-biz-line)" strokeWidth="4" strokeLinecap="round" />
            <circle cx="376" cy="138" r="6" fill="#38BDF8" />
            <circle cx="480" cy="86" r="7" fill="#FBBF24" />
            <circle cx="480" cy="86" r="14" fill="#FBBF24" fillOpacity="0.18" />

            <rect x="252" y="232" width="116" height="72" rx="10" fill="rgba(15,23,48,0.88)" stroke="rgba(56,189,248,0.25)" />
            <rect x="268" y="250" width="42" height="7" rx="3.5" fill="#38BDF8" />
            <rect x="268" y="270" width="76" height="14" rx="4" fill="#F8FAFC" />

            <rect x="382" y="232" width="116" height="72" rx="10" fill="rgba(15,23,48,0.88)" stroke="rgba(251,191,36,0.28)" />
            <rect x="398" y="250" width="46" height="7" rx="3.5" fill="#FBBF24" />
            <rect x="398" y="270" width="74" height="14" rx="4" fill="#F8FAFC" />
          </g>

          <path d="M90 416 L550 416 L576 432 L64 432 Z" fill="rgba(56,189,248,0.16)" />
          <rect x="252" y="422" width="136" height="4" rx="2" fill="#38BDF8" />
        </svg>
      )}

      {mockupType === 'education-web' && (
        <svg viewBox="0 0 640 480" className="w-full h-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pv-edu-bg" x1="0" y1="0" x2="640" y2="480" gradientUnits="userSpaceOnUse">
              <stop stopColor="#040B1A" />
              <stop offset="0.55" stopColor="#0B1936" />
              <stop offset="1" stopColor="#050814" />
            </linearGradient>
            <radialGradient id="pv-edu-glow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(200 150) scale(280)">
              <stop stopColor="#22D3EE" stopOpacity="0.28" />
              <stop offset="0.55" stopColor="#F59E0B" stopOpacity="0.14" />
              <stop offset="1" stopColor="#040712" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="480" fill="url(#pv-edu-bg)" />
          <rect width="640" height="480" fill="url(#pv-edu-glow)" />

          {/* Desktop Study Abroad Portal */}
          <g transform="translate(48, 56)">
            <rect width="468" height="334" rx="18" fill="#081229" stroke="rgba(56,189,248,0.35)" strokeWidth="1.5" />
            <text x="26" y="34" fill="#38BDF8" fontSize="13" fontWeight="700" fontFamily="sans-serif" letterSpacing="1.6">
              GLOBAL ADMISSIONS PORTAL
            </text>
            <rect x="364" y="18" width="80" height="22" rx="7" fill="#F59E0B" />
            <text x="404" y="33" textAnchor="middle" fill="#02040A" fontSize="10" fontWeight="700" fontFamily="sans-serif">
              BOOK CALL
            </text>
            <line x1="0" y1="52" x2="468" y2="52" stroke="rgba(255,255,255,0.08)" />

            {/* Destination Cards */}
            {['UK · Masters', 'Canada · Tech', 'Germany · STEM'].map((label, idx) => (
              <g key={label} transform={`translate(${24 + idx * 144}, 76)`}>
                <rect width="132" height="148" rx="12" fill="#0E1B3A" stroke={idx === 0 ? 'rgba(56,189,248,0.5)' : 'rgba(255,255,255,0.1)'} />
                <circle cx="66" cy="52" r="24" fill={idx === 0 ? 'rgba(56,189,248,0.22)' : idx === 1 ? 'rgba(251,191,36,0.22)' : 'rgba(167,139,250,0.22)'} stroke={idx === 0 ? '#38BDF8' : idx === 1 ? '#FBBF24' : '#A78BFA'} strokeWidth="1.5" />
                <path d="M52 52 L66 44 L80 52 L66 60 Z" fill="#F8FAFC" fillOpacity="0.85" />
                <text x="66" y="102" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700" fontFamily="sans-serif">
                  {label}
                </text>
                <rect x="24" y="116" width="84" height="7" rx="3.5" fill="#64748B" />
              </g>
            ))}

            {/* Admissions Roadmap Bar */}
            <rect x="24" y="244" width="420" height="66" rx="12" fill="#0C1732" stroke="rgba(255,255,255,0.08)" />
            <text x="42" y="268" fill="#94A3B8" fontSize="10" fontFamily="monospace" letterSpacing="1.2">
              ADMISSIONS ROADMAP · PROFILE → SHORTLIST → VISA
            </text>
            <rect x="42" y="282" width="110" height="10" rx="5" fill="#38BDF8" />
            <rect x="164" y="282" width="120" height="10" rx="5" fill="#818CF8" />
            <rect x="296" y="282" width="128" height="10" rx="5" fill="#FBBF24" />
          </g>

          {/* Floating Mobile Counselling Card */}
          <g transform="translate(460, 166)">
            <rect width="136" height="248" rx="20" fill="#070E21" stroke="rgba(251,191,36,0.5)" strokeWidth="1.8" />
            <rect x="42" y="12" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
            <text x="68" y="48" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily="monospace">COUNSELLING</text>
            <rect x="16" y="64" width="104" height="32" rx="8" fill="#0F1B3A" stroke="rgba(56,189,248,0.3)" />
            <rect x="16" y="106" width="104" height="32" rx="8" fill="#0F1B3A" stroke="rgba(56,189,248,0.3)" />
            <rect x="16" y="148" width="104" height="32" rx="8" fill="#0F1B3A" stroke="rgba(56,189,248,0.3)" />
            <rect x="16" y="196" width="104" height="34" rx="9" fill="#F59E0B" />
            <rect x="38" y="210" width="60" height="6" rx="3" fill="#02040A" />
          </g>
        </svg>
      )}
    </div>
  );
};
