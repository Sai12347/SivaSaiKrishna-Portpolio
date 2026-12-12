import { ArrowUpRight, Search, X } from 'lucide-react';
import { useState } from 'react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectCardVisual } from './ProjectCardVisual';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Systems' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'cloud', label: 'Cloud & APIs' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = filterProjects(PROJECTS, category, query);
  const hasFilters = category !== 'all' || query.trim().length > 0;

  const handleReset = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28"
    >
      {/* Section Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#9AA1B2]">
          01. Selected Engineering Work
        </p>
        <h2
          id="projects-heading"
          className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5F4F0] sm:text-5xl text-balance"
        >
          Production-minded systems engineered for{' '}
          <span className="italic text-[#F2B705]">clarity and speed.</span>
        </h2>
      </div>

      {/* Dedicated Single-Row Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-lg border border-[#1E222B] bg-[#0D1016] p-1 sm:flex-nowrap shrink-0"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = category === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(option.id)}
                className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2B705] ${
                  active
                    ? 'bg-[#F2B705] text-[#090A0D] font-semibold'
                    : 'text-[#A1A7B5] hover:text-[#F5F4F0]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <label htmlFor="project-search" className="sr-only">
            Search projects by technology or keyword
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E95A5]"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Java, Docker, AWS..."
            className="min-h-[44px] w-full rounded-lg border border-[#252A36] bg-[#0D1016] pl-9 pr-9 text-sm text-[#F5F4F0] placeholder:text-[#788092] transition-colors focus:border-[#F2B705] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear project search"
              onClick={() => setQuery('')}
              className="absolute right-2 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#8E95A5] hover:bg-[#1B202B] hover:text-[#F5F4F0] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-5 flex items-center justify-between border-b border-[#1E222B] pb-3 text-xs text-[#9AA1B2]">
        <span className="tabular-nums" data-testid="project-count">
          Showing {filtered.length} of {PROJECTS.length} systems
        </span>
        {hasFilters && filtered.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="font-medium text-[#F2B705] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Asymmetric Widescreen Bento Grid or Empty State */}
      {filtered.length === 0 ? (
        <div
          data-testid="projects-empty-state"
          className="mt-8 rounded-2xl border border-[#1E222B] bg-[#0D1016] px-6 py-14 text-center"
        >
          <p className="font-display text-2xl font-semibold text-[#F5F4F0]">
            No matching systems found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#9AA1B2]">
            Try searching for Java, Spring Boot, DynamoDB, MySQL, or Docker, or reset the active category filter.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#F2B705] px-4 py-2 text-sm font-semibold text-[#090A0D] transition-colors hover:bg-[#FACC15] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          data-testid="projects-grid"
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          {filtered.map((project) => {
            const isWide = project.featured && filtered.length > 2;
            const visibleStack = isWide
              ? project.stack.slice(0, 3)
              : project.stack.slice(0, 2);
            return (
              <article
                key={project.id}
                className={`group flex flex-col justify-between rounded-2xl border border-[#1F242E] bg-[#0D1016] p-6 transition-colors duration-200 hover:border-[#4A3C15] ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  {/* Quiet 1-line Unboxed Metadata Kicker */}
                  <div className="flex items-center justify-between gap-3 text-xs text-[#9AA1B2]">
                    <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
                      <span className="font-mono-tabular font-medium text-[#F5F4F0]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                    </div>
                    <span className="font-mono-tabular truncate text-right text-[#F2B705]">
                      {visibleStack.join(' / ')}
                    </span>
                  </div>

                  {/* Primary Title & Summary */}
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F5F4F0] sm:text-[1.75rem] leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B4B9C5]">
                    {project.summary}
                  </p>

                  {/* Custom Dark Architectural Schematic */}
                  <div className="mt-5">
                    <ProjectCardVisual projectId={project.id} />
                  </div>
                </div>

                {/* Footer Row: Unboxed Proof & Case Study Action */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#1E222B] pt-4">
                  <p className="text-xs text-[#9AA1B2]">{project.impactMetric}</p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Read case study for ${project.title}`}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#F5F4F0] transition-colors duration-150 hover:bg-[#1B180F] hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Case Study
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
