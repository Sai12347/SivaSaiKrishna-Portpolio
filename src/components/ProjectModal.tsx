import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { ArchitectureBlueprint } from './ArchitectureBlueprint';
import { ProjectCardVisual } from './ProjectCardVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (project: ProjectItem) => void;
}

export function ProjectModal({
  project,
  onClose,
  onNavigate,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#262C38] bg-[#0B0E14] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Metadata + Close Button */}
        <div className="flex items-start justify-between gap-4 border-b border-[#1E222B] pb-5">
          <div>
            <p className="text-xs text-[#9AA1B2]">
              <span className="font-mono-tabular font-medium text-[#F2B705]">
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
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F5F4F0] sm:text-4xl"
            >
              {project.title}
            </h2>
            <p className="mt-1.5 text-sm text-[#B4B9C5]">{project.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#282F3D] bg-[#121620] text-[#F5F4F0] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] cursor-pointer"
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
        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-b border-[#1E222B] py-6 sm:grid-cols-3">
          <div>
            <h3 className="text-xs font-semibold text-[#F2B705]">
              Architecture
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#C2C7D2]">
              {project.engineeringFocus.architecture}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-[#F2B705]">
              Testing &amp; Reliability
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#C2C7D2]">
              {project.engineeringFocus.reliability}
            </p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-[#F2B705]">
              Result
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#C2C7D2]">
              {project.engineeringFocus.outcome}
            </p>
          </div>
        </div>

        {/* Detailed Highlights */}
        <div className="mt-6">
          <h3 className="font-display text-xl font-semibold text-[#F5F4F0]">
            Implementation Highlights
          </h3>
          <ul className="mt-3 space-y-3 text-sm leading-relaxed text-[#C2C7D2]">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2B705]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Unboxed Tech Stack */}
        <div className="mt-6 border-t border-[#1E222B] pt-5">
          <h3 className="text-xs font-semibold text-[#9AA1B2]">
            Technologies &amp; Tooling
          </h3>
          <p className="mt-2 font-mono-tabular text-xs leading-relaxed text-[#E4E6EB]">
            {project.stack.join('  ·  ')}
          </p>
        </div>

        {/* Modal Footer: Prev / GitHub / Next */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E222B] pt-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate(prevProject)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#282F3D] bg-[#10141C] px-3.5 py-2 text-xs font-medium text-[#F5F4F0] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextProject)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#282F3D] bg-[#10141C] px-3.5 py-2 text-xs font-medium text-[#F5F4F0] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#F2B705] px-4 py-2 text-xs font-semibold text-[#090A0D] transition-colors hover:bg-[#FACC15] whitespace-nowrap shrink-0"
          >
            View GitHub Profile
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
