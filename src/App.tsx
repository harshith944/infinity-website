/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ProjectDetailModal, ServiceDetailModal } from './components/DetailModals';
import { FaqSection } from './components/FaqSection';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InteractiveAura } from './components/InteractiveAura';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import type { PortfolioProject, ServiceItem } from './data/siteData';

export default function App() {
  const [selectedServiceModal, setSelectedServiceModal] = useState<ServiceItem | null>(null);
  const [selectedProjectModal, setSelectedProjectModal] = useState<PortfolioProject | null>(null);
  const [preselectedService, setPreselectedService] = useState<string>('Website Development');

  const scrollToContactWithService = useCallback((serviceLabel?: string) => {
    if (serviceLabel) {
      setPreselectedService(serviceLabel);
    }
    setSelectedServiceModal(null);
    setSelectedProjectModal(null);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleProjectInquiry = useCallback(
    (project: PortfolioProject) => {
      const mapping: Record<PortfolioProject['category'], string> = {
        'AI & Automation': 'AI & Automation',
        Websites: 'Website Development',
      };
      scrollToContactWithService(mapping[project.category]);
    },
    [scrollToContactWithService]
  );

  return (
    <div className="relative min-h-screen bg-[#02040A] text-slate-100">
      {/* Site-wide architectural obsidian-sapphire & gold background image */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src="/src/assets/images/infinity-backdrop.svg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(2, 4, 10, 0.24) 0%, rgba(2, 4, 10, 0.45) 48%, rgba(2, 4, 10, 0.68) 100%)',
          }}
        />
      </div>

      {/* Subtle desktop cursor electric-blue ambient glow & drifting background particles */}
      <InteractiveAura />

      <div className="relative z-10">
        <Navbar onStartConsultation={scrollToContactWithService} />

        <main>
          <HeroSection onStartProject={() => scrollToContactWithService()} />
          <ServicesSection onSelectService={setSelectedServiceModal} />
          <PortfolioSection onViewProject={setSelectedProjectModal} />
          <ProcessSection />
          <AboutSection onStartConsultation={() => scrollToContactWithService()} />
          <WhyChooseUsSection />
          <PricingSection onChoosePlan={scrollToContactWithService} />
          <TestimonialsSection onStartProject={() => scrollToContactWithService()} />
          <FaqSection />
          <ContactSection preselectedService={preselectedService} />
        </main>

        <Footer onSelectServiceLink={scrollToContactWithService} />
      </div>

      <FloatingWhatsAppButton />

      <ServiceDetailModal
        service={selectedServiceModal}
        onClose={() => setSelectedServiceModal(null)}
        onInquire={(serviceTitle) => scrollToContactWithService(serviceTitle)}
      />

      <ProjectDetailModal
        project={selectedProjectModal}
        onClose={() => setSelectedProjectModal(null)}
        onStartSimilar={handleProjectInquiry}
      />
    </div>
  );
}
