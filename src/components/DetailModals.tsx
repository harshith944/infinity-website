import React, { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { PortfolioProject, ServiceItem } from '../data/siteData';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { ServiceGlyph3D } from './ServiceGlyph3D';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onInquire: (serviceTitle: string) => void;
}

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({
  service,
  onClose,
  onInquire,
}) => {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl border border-slate-700/80 bg-[#080F24] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-2.5 rounded-2xl bg-[#0C1736] border border-slate-700/80">
              <ServiceGlyph3D visualKey={service.visualKey} />
            </div>
            <div>
              <p className="text-xs font-medium text-cyan-300">Service Overview</p>
              <h3 id="service-modal-title" className="font-display font-bold text-2xl text-white">
                {service.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-10 h-10 rounded-xl border border-slate-700 bg-slate-900/90 text-slate-300 hover:text-white hover:border-cyan-400/50 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed">
          {service.extendedOverview}
        </p>

        <div className="mt-6 pt-5 border-t border-slate-800">
          <h4 className="font-display font-semibold text-sm text-white">What&apos;s Included</h4>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-slate-200">
                <Check className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-800 text-sm text-slate-400">
          <span className="text-slate-200 font-medium">Ideal for: </span>
          {service.idealFor}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white rounded-xl border border-slate-700 cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => onInquire(service.title)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#02040A] rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 cursor-pointer"
          >
            <span>Request a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ProjectDetailModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onStartSimilar: (project: PortfolioProject) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onStartSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl border border-slate-700/80 bg-[#080F24] overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <ProjectVisualPreview mockupType={project.mockupType} title={project.name} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="absolute top-4 right-4 w-10 h-10 rounded-xl border border-slate-700 bg-[#060B1B]/95 text-slate-200 hover:text-white hover:border-cyan-400/50 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
            <span className="text-cyan-300">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="text-amber-300 font-semibold">{project.projectLabel}</span>
          </div>

          <h3 id="project-modal-title" className="mt-2 font-display font-bold text-2xl text-white">
            {project.name}
          </h3>

          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            {project.fullSummary}
          </p>

          <div className="mt-5 pt-4 border-t border-slate-800">
            <h4 className="font-display font-semibold text-sm text-white">
              Technologies &amp; Tools Used
            </h4>
            <p className="mt-1.5 text-sm font-mono text-cyan-200">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-slate-800">
            <div>
              <h4 className="font-display font-semibold text-sm text-white">Key Capabilities</h4>
              <ul className="mt-2.5 space-y-2">
                {project.capabilities.map((cap) => (
                  <li key={cap} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-violet-300 shrink-0" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm text-white">Deliverables</h4>
              <ul className="mt-2.5 space-y-2">
                {project.deliverables.map((del) => (
                  <li key={del} className="flex items-center gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-cyan-300 shrink-0" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white rounded-xl border border-slate-700 cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => onStartSimilar(project)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#02040A] rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-yellow-300 hover:from-amber-200 hover:via-amber-300 hover:to-yellow-200 cursor-pointer"
            >
              <span>Build Something Similar</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
