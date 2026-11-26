export const BRAND = {
  name: 'Infinity Software Solutions',
  shortName: 'Infinity',
  tagline: 'Innovate • Build • Grow',
  mainMessage: 'Your Trusted Tech Partner for Digital Growth',
  phoneDisplay: '9347772851',
  phoneHref: '+919347772851',
  whatsappNumber: '919347772851',
  email: 'infinitysoftwaresolutions0@gmail.com',
  location: 'Hyderabad, Telangana, India',
  workingHours: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const FOOTER_QUICK_LINKS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'How We Work', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export interface SocialLinkItem {
  id: 'whatsapp' | 'instagram' | 'linkedin' | 'github';
  label: string;
  href: string;
  handle: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    href: `https://wa.me/${BRAND.whatsappNumber}`,
    handle: BRAND.phoneDisplay,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://instagram.com',
    handle: '@infinitysoftwaresolutions',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    handle: 'Infinity Software Solutions',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com',
    handle: 'infinity-software-solutions',
  },
];

export type ServiceVisualKey =
  | 'web'
  | 'automation'
  | 'branding'
  | 'marketing'
  | 'uiux'
  | 'business-ops';

export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  extendedOverview: string;
  deliverables: string[];
  accent: 'blue' | 'violet' | 'cyan' | 'gold';
  visualKey: ServiceVisualKey;
  idealFor: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    title: 'Website Development',
    shortDescription:
      'Business websites, landing pages, e-commerce stores, and responsive web platforms built for speed and conversion.',
    extendedOverview:
      'We engineer modern, responsive websites tailored to your brand and conversion goals — from focused landing pages and multi-page company sites to full e-commerce storefronts with clean SEO foundations.',
    deliverables: [
      'Business websites',
      'Landing pages',
      'E-commerce stores',
      'Responsive websites',
    ],
    accent: 'blue',
    visualKey: 'web',
    idealFor: 'Startups, growing businesses, service providers, and online stores.',
  },
  {
    id: 'ai-and-automation',
    title: 'AI & Automation',
    shortDescription:
      'Practical AI agents, voice agents, WhatsApp automation, and intelligent workflows that save hours every week.',
    extendedOverview:
      'Replace repetitive manual tasks with dependable AI systems. We design conversational voice agents, automated WhatsApp enquiry handling, email triage, and multi-step AI workflows tailored around how your team operates.',
    deliverables: [
      'AI agents',
      'Voice agents',
      'WhatsApp automation',
      'Workflow automation',
    ],
    accent: 'violet',
    visualKey: 'automation',
    idealFor: 'High-enquiry businesses ready to automate lead handling and daily tasks.',
  },
  {
    id: 'branding-graphic-design',
    title: 'Branding & Graphic Design',
    shortDescription:
      'Distinctive logo design, cohesive brand systems, promotional creatives, and polished visual identity.',
    extendedOverview:
      'Stand out with an intentional, memorable visual language. We craft custom logos, brand guidelines, social creatives, and business collateral that give your company immediate credibility across digital and print.',
    deliverables: [
      'Logo design',
      'Brand identity systems',
      'Marketing creatives',
      'Visual identity guidelines',
    ],
    accent: 'gold',
    visualKey: 'branding',
    idealFor: 'New ventures, rebranding companies, and product launches.',
  },
  {
    id: 'digital-marketing-seo',
    title: 'Digital Marketing & SEO',
    shortDescription:
      'Search visibility, social media execution, lead generation campaigns, and sustainable online growth.',
    extendedOverview:
      'Connect your brand with customers actively searching for your services. We pair technical and on-page SEO fundamentals with focused social media strategy and lead generation campaigns designed for real enquiries.',
    deliverables: [
      'Search engine optimization (SEO)',
      'Social media growth',
      'Lead generation campaigns',
      'Online growth strategy',
    ],
    accent: 'cyan',
    visualKey: 'marketing',
    idealFor: 'Local businesses, clinics, consultancies, and consumer brands.',
  },
  {
    id: 'ui-ux-app-design',
    title: 'UI/UX & App Design',
    shortDescription:
      'Intuitive mobile UI, clean web application interfaces, and interactive prototypes built around real users.',
    extendedOverview:
      'Great digital products start with clarity. We map user journeys, create interactive wireframes and clickable prototypes, and craft responsive mobile and web UI systems ready for smooth engineering handoff.',
    deliverables: [
      'Mobile app UI design',
      'Web application design',
      'Interactive prototypes',
      'Design systems & flows',
    ],
    accent: 'blue',
    visualKey: 'uiux',
    idealFor: 'Founders building web apps, mobile products, or redesigning interfaces.',
  },
  {
    id: 'business-automation',
    title: 'Business Automation',
    shortDescription:
      'Connected CRM pipelines, custom dashboards, API integrations, and operational workflows built for scale.',
    extendedOverview:
      'Bring scattered spreadsheets, forms, and messaging tools into one streamlined system. We build custom dashboards, CRM pipelines, webhook integrations, and automated reporting workflows that simplify daily operations.',
    deliverables: [
      'CRM pipeline setup',
      'Custom business dashboards',
      'Third-party API integrations',
      'Custom operational workflows',
    ],
    accent: 'violet',
    visualKey: 'business-ops',
    idealFor: 'Teams eliminating manual data entry and unifying sales & operations.',
  },
];

export interface AdvantageItem {
  id: string;
  number: string;
  title: string;
  description: string;
  accent: 'blue' | 'cyan' | 'violet' | 'gold';
}

export const WHY_CHOOSE_US: AdvantageItem[] = [
  {
    id: 'tailored-solutions',
    number: '01',
    title: 'Tailored Solutions',
    description:
      'Every website, brand system, and automation workflow is shaped around your specific business requirements rather than recycled templates.',
    accent: 'blue',
  },
  {
    id: 'modern-technology',
    number: '02',
    title: 'Modern Technology',
    description:
      'We build with reliable web frameworks, clean responsive architecture, and practical AI tooling engineered for long-term maintainability.',
    accent: 'cyan',
  },
  {
    id: 'transparent-communication',
    number: '03',
    title: 'Transparent Communication',
    description:
      'Clear project milestones, honest timelines, and direct access via WhatsApp, phone, and email from kickoff through post-launch support.',
    accent: 'violet',
  },
  {
    id: 'growth-focused-approach',
    number: '04',
    title: 'Growth-Focused Approach',
    description:
      'Design and automation decisions prioritize practical outcomes — clearer positioning, smoother customer journeys, and reduced manual overhead.',
    accent: 'gold',
  },
];

export type PortfolioCategory = 'All' | 'AI & Automation' | 'Websites';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'AI & Automation',
  'Websites',
];

export type ProjectMockupType =
  | 'ai-voice'
  | 'ai-email'
  | 'ai-news'
  | 'business-web'
  | 'education-web';

export interface PortfolioProject {
  id: string;
  name: string;
  category: Exclude<PortfolioCategory, 'All'>;
  projectLabel: 'Demo Project' | 'Personal Project';
  shortDescription: string;
  fullSummary: string;
  technologies: string[];
  capabilities: string[];
  deliverables: string[];
  mockupType: ProjectMockupType;
  accent: 'blue' | 'violet' | 'cyan' | 'gold';
  liveDemoUrl?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ai-voice-agent',
    name: 'AI Voice Agent',
    category: 'AI & Automation',
    projectLabel: 'Demo Project',
    shortDescription:
      'Conversational voice assistant demo designed to answer common enquiries, capture caller intent, and route appointment requests automatically.',
    fullSummary:
      'A working demonstration of an AI-powered voice receptionist that greets callers naturally, answers business FAQs from a structured knowledge base, qualifies enquiry details, and sends structured call summaries to the team.',
    technologies: ['Voice AI APIs', 'LLM Prompting', 'Webhooks', 'Node.js'],
    capabilities: [
      'Natural conversational call handling',
      'FAQ & service inquiry qualification',
      'Structured call summary routing',
    ],
    deliverables: [
      'Voice conversation flow & guardrails',
      'Business knowledge base integration',
      'Webhook notification handoff',
    ],
    mockupType: 'ai-voice',
    accent: 'cyan',
  },
  {
    id: 'ai-email-automation',
    name: 'AI Email Automation',
    category: 'AI & Automation',
    projectLabel: 'Demo Project',
    shortDescription:
      'Automated inbox workflow that classifies incoming enquiries, drafts contextual responses, and logs lead details for rapid follow-up.',
    fullSummary:
      'Built to demonstrate how small teams can handle high email volume without losing responsiveness. Incoming emails are categorized by intent, paired with brand-aligned draft replies, and organized into a clean tracking sheet.',
    technologies: ['n8n / Make', 'OpenAI API', 'Gmail API', 'Google Sheets'],
    capabilities: [
      'Automatic enquiry intent classification',
      'Context-aware response drafting',
      'CRM & spreadsheet lead logging',
    ],
    deliverables: [
      'Automated trigger & routing workflow',
      'Custom reply prompt templates',
      'Structured lead tracking pipeline',
    ],
    mockupType: 'ai-email',
    accent: 'violet',
  },
  {
    id: 'daily-ai-news-automation',
    name: 'Daily AI News Automation',
    category: 'AI & Automation',
    projectLabel: 'Personal Project',
    shortDescription:
      'Scheduled automation pipeline that collects curated industry news feeds, summarizes key headlines with AI, and delivers a clean daily digest.',
    fullSummary:
      'A personal automation build that runs on a daily schedule to fetch fresh technology and business articles from RSS and API feeds, deduplicate stories, summarize key takeaways using an LLM, and publish a morning briefing.',
    technologies: ['Python / Node.js', 'RSS & News APIs', 'LLM Summarization', 'Scheduled Cron'],
    capabilities: [
      'Multi-source feed aggregation & filtering',
      'Concise AI-powered topic summaries',
      'Automated daily email or chat digest',
    ],
    deliverables: [
      'Scheduled data ingestion pipeline',
      'Deduplication & summarization engine',
      'Formatted daily briefing delivery',
    ],
    mockupType: 'ai-news',
    accent: 'gold',
  },
  {
    id: 'business-website',
    name: 'Business Website',
    category: 'Websites',
    projectLabel: 'Demo Project',
    shortDescription:
      'Modern, responsive corporate website demo engineered with clear service architecture, fast page performance, and lead capture workflows.',
    fullSummary:
      'A full-featured business website showcase demonstrating crisp visual hierarchy, mobile-first layouts, SEO-friendly page semantics, interactive service sections, and frictionless WhatsApp and enquiry form integration.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'SEO Architecture'],
    capabilities: [
      'Mobile-first responsive layout system',
      'Conversion-oriented service presentation',
      'Direct WhatsApp & enquiry form capture',
    ],
    deliverables: [
      'Custom responsive web interface',
      'On-page SEO & Open Graph structure',
      'Validated lead enquiry workflow',
    ],
    mockupType: 'business-web',
    accent: 'blue',
  },
  {
    id: 'education-consultancy-website',
    name: 'Education Consultancy Website',
    category: 'Websites',
    projectLabel: 'Demo Project',
    shortDescription:
      'Dedicated study-abroad and admissions consultancy web demo featuring destination guides, program discovery, and student counselling booking.',
    fullSummary:
      'Designed to illustrate how education consultancies can guide prospective students clearly — organizing study destinations, university admission steps, eligibility FAQs, and consultation enquiry forms into one trustworthy experience.',
    technologies: ['React', 'Tailwind CSS', 'Interactive Filtering', 'Responsive UI'],
    capabilities: [
      'Study destination & course exploration',
      'Step-by-step admissions guidance flow',
      'Student counselling enquiry intake',
    ],
    deliverables: [
      'Multi-section consultancy web layout',
      'Program & destination showcase cards',
      'Counselling request & WhatsApp routing',
    ],
    mockupType: 'education-web',
    accent: 'cyan',
  },
];

export interface PricingPackage {
  id: string;
  name: string;
  priceLabel: string;
  summary: string;
  highlighted?: boolean;
  highlightLabel?: string;
  features: string[];
  accent: 'blue' | 'gold' | 'violet';
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'starter-website',
    name: 'Starter Website',
    priceLabel: 'Request a Quote',
    summary:
      'Ideal for startups, freelancers, and local businesses launching a clean, credible, mobile-ready online presence.',
    features: [
      'Responsive business website or landing page',
      'Clean UI/UX tailored to your brand',
      'Mobile & speed optimization',
      'Contact form & WhatsApp integration',
      'Foundational on-page SEO setup',
    ],
    accent: 'blue',
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    priceLabel: 'Request a Quote',
    summary:
      'Built for growing companies combining a high-converting website, cohesive brand design, and digital marketing foundations.',
    highlighted: true,
    highlightLabel: 'Most Popular',
    features: [
      'Multi-page custom website or e-commerce setup',
      'Brand identity & promotional creative assets',
      'SEO optimization & lead generation setup',
      'Conversion-focused landing architecture',
      'Dedicated launch guidance & support',
    ],
    accent: 'gold',
  },
  {
    id: 'ai-and-automation',
    name: 'AI & Automation',
    priceLabel: 'Request a Quote',
    summary:
      'Custom AI agents, automated customer communication, and operational workflows engineered around your team.',
    features: [
      'AI voice agents or conversational assistants',
      'WhatsApp & email enquiry automation',
      'CRM, dashboard & third-party integrations',
      'Custom operational workflow automation',
      'Testing, handover & ongoing maintenance',
    ],
    accent: 'violet',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    description: "Understand the client's goals and requirements.",
    focus: 'Goals & Requirements',
  },
  {
    number: '02',
    title: 'Design',
    description: 'Create a solution and design the experience.',
    focus: 'UX & Solution Architecture',
  },
  {
    number: '03',
    title: 'Build',
    description: 'Build, test, and optimize the project.',
    focus: 'Engineering & Quality',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description: 'Deploy and provide ongoing support.',
    focus: 'Deployment & Care',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'services-offered',
    question: 'What services do you offer?',
    answer:
      'We provide end-to-end digital solutions across six core areas: Website Development, AI & Automation (voice agents, WhatsApp and workflow automation), Branding & Graphic Design, Digital Marketing & SEO, UI/UX & App Design, and Business Automation Solutions such as CRM pipelines and custom dashboards.',
  },
  {
    id: 'website-cost',
    question: 'How much does a website cost?',
    answer:
      'Project pricing depends on scope, number of pages, custom integrations, and whether you also need branding or automation. Because every business has different goals, we provide transparent custom quotes after a quick free consultation where we review your exact requirements.',
  },
  {
    id: 'project-timeline',
    question: 'How long does a project take?',
    answer:
      'Timelines vary based on complexity. Focused landing pages and brand kits move quickly, while multi-page business websites, e-commerce builds, or custom AI automation workflows require additional design, integration, and testing stages. You receive a clear milestone schedule before work begins.',
  },
  {
    id: 'ai-agents-automation',
    question: 'Do you develop AI agents and automation?',
    answer:
      'Yes. We design and build practical AI voice agents, automated WhatsApp enquiry flows, AI email classification and drafting pipelines, scheduled research or news digests, and custom CRM/business automations tailored to reduce repetitive manual tasks.',
  },
  {
    id: 'small-businesses-startups',
    question: 'Do you work with small businesses and startups?',
    answer:
      'Absolutely. We partner closely with early-stage founders, local businesses, consultancies, and growing companies — structuring phased deliverables so you can launch quickly with strong quality and expand features as your business grows.',
  },
  {
    id: 'maintenance-support',
    question: 'Do you provide maintenance and support?',
    answer:
      'Yes. After launch, we remain available for updates, technical maintenance, performance checks, content adjustments, and workflow improvements so your website and automations stay dependable over time.',
  },
];

export const BUDGET_OPTIONS: string[] = [
  'Not sure yet — Request a custom quote',
  'Starter / Small Project Scope',
  'Standard Business Build',
  'Comprehensive Growth & AI Automation',
];

export const SERVICE_FORM_OPTIONS: string[] = [
  'Website Development',
  'AI & Automation',
  'Branding & Graphic Design',
  'Digital Marketing & SEO',
  'UI/UX & App Design',
  'Business Automation',
  'Starter Website Package',
  'Business Growth Package',
  'AI & Automation Package',
  'Custom Project Inquiry',
];
