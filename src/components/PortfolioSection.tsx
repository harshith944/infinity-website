import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/siteData';
import { filterProjectsByCategory } from '../utils/agencyLogic';
import { ProjectVisualPreview } from './ProjectVisualPreview';

interface PortfolioSectionProps {
  onViewProject: (project: PortfolioProject) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onViewProject }) => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const visibleProjects = useMemo(
    () => filterProjectsByCategory(PORTFOLIO_PROJECTS, activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="portfolio"
      className="relative scroll-mt-20 py-20 sm:py-24 lg:py-28 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-cyan-300">Selected Work &amp; Demos</p>
            <h2
              className="mt-2 font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight text-white leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Featured Projects &amp; Technical Prototypes
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Explore our personal builds and interactive demo architectures across AI automation
              and responsive web development.
            </p>
          </div>

          {/* Interactive segmented filter tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#070C1A] border border-white/10"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-300 to-amber-400 text-[#02040A] shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          data-testid="portfolio-grid"
          data-count={visibleProjects.length}
        >
          {visibleProjects.map((project) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="group glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="transition-transform duration-300 group-hover:scale-[1.02]">
                <ProjectVisualPreview
                  mockupType={project.mockupType}
                  title={project.name}
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                {/* Clean unboxed metadata (zero pill badges) */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
                  <span className="text-cyan-300">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-300 font-semibold">{project.projectLabel}</span>
                </div>

                <h3 className="mt-2.5 font-display font-semibold text-xl text-white">
                  {project.name}
                </h3>

                <p className="mt-2.5 text-sm text-slate-300 leading-relaxed flex-1">
                  {project.shortDescription}
                </p>

                {/* Tools & Technologies used */}
                <div className="mt-4 pt-3 border-t border-white/8">
                  <p className="text-[11px] font-medium text-slate-400">Tools &amp; Tech</p>
                  <p className="mt-1 text-xs font-mono text-slate-200 leading-relaxed">
                    {project.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/80 flex items-center justify-between gap-3">
                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors whitespace-nowrap"
                    >
                      Live Demo ↗
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400 truncate">
                      {project.deliverables[0]}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onViewProject(project)}
                    aria-label={`View Project: ${project.name}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
