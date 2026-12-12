import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { ArchitectureBlueprint } from './ArchitectureBlueprint';
import { ProjectCardVisual } from './ProjectCardVisual';

export function ProjectModal({ project, onClose, onNavigate }) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) {
    return null;
  }

  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Metadata + Close Button */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E8E8ED] pb-5">
          <div>
            <p className="text-xs text-[#6E6E73]">
              <span className="font-mono-tabular font-medium text-[#0071E3]">
                {project.index}
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{project.categoryLabel}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{project.impactMetric}</span>
            </p>
            <h2
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-3xl"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#6E6E73]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F5F5F7] text-[#1D1D1F] transition-colors hover:bg-[#E8E8ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Interactive Schematic or Static Technical Visual */}
        <div className="mt-6">
          {project.blueprintId ? (
            <ArchitectureBlueprint
              key={project.blueprintId}
              initialBlueprintId={project.blueprintId}
              allowSwitching={false}
            />
          ) : (
            <ProjectCardVisual projectId={project.id} />
          )}
        </div>

        {/* Three-Column Engineering Breakdown */}
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-b border-[#E8E8ED] py-6 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold text-[#0071E3]">
              Architecture
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">
              {project.engineeringFocus.architecture}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-[#0071E3]">
              Testing &amp; Reliability
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">
              {project.engineeringFocus.reliability}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-[#0071E3]">
              Result
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">
              {project.engineeringFocus.outcome}
            </p>
          </div>
        </div>

        {/* Detailed Highlights */}
        <div className="mt-6">
          <h3 className="font-display text-lg font-semibold text-[#1D1D1F]">
            Implementation Highlights
          </h3>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#424245]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071E3]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Unboxed Tech Stack */}
        <div className="mt-6 border-t border-[#E8E8ED] pt-5">
          <h3 className="text-xs font-semibold text-[#6E6E73]">
            Technologies &amp; Tooling
          </h3>
          <p className="mt-2 font-mono-tabular text-xs leading-relaxed text-[#1D1D1F]">
            {project.stack.join('  ·  ')}
          </p>
        </div>

        {/* Modal Footer: Prev / GitHub / Next */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8E8ED] pt-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate(prevProject)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-white px-4 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextProject)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-white px-4 py-2 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#0071E3] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0077ED] whitespace-nowrap shrink-0"
          >
            View GitHub Profile
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
