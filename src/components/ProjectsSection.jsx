import { ArrowUpRight, Search, X } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectCardVisual } from './ProjectCardVisual';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Systems' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'backend', label: 'Backend & Data' },
  { id: 'cloud', label: 'Cloud & APIs' },
];

export function ProjectsSection({ onSelectProject }) {
  const [category, setCategory] = useState('all');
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
      className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24"
    >
      {/* Apple Store / Google Store Two-Tone Section Heading */}
      <div className="max-w-3xl">
        <p className="text-xs font-medium text-[#6E6E73]">
          01. Selected Work
        </p>
        <h2
          id="projects-heading"
          className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl text-balance"
        >
          The latest builds.{' '}
          <span className="text-[#6E6E73]">
            Systems engineered for clarity and speed.
          </span>
        </h2>
      </div>

      {/* Dedicated Single-Row Light Segmented Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 self-start rounded-full bg-[#F5F5F7] p-1 sm:flex-nowrap shrink-0"
        >
          {FILTER_OPTIONS.map((option) => {
            const active = category === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(option.id)}
                className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0071E3] ${
                  active
                    ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                    : 'text-[#515154] hover:text-[#1D1D1F]'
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
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]"
            aria-hidden="true"
          />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Java, Docker, AWS..."
            className="min-h-[44px] w-full rounded-full border border-[#D2D2D7] bg-white pl-10 pr-9 text-sm text-[#1D1D1F] placeholder:text-[#86868B] transition-colors focus:border-[#0071E3] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              aria-label="Clear project search"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#6E6E73] hover:bg-[#F5F5F7] hover:text-[#1D1D1F] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-5 flex items-center justify-between border-b border-[#E8E8ED] pb-3 text-xs text-[#6E6E73]">
        <span className="tabular-nums" data-testid="project-count">
          Showing {filtered.length} of {PROJECTS.length} systems
        </span>
        {hasFilters && filtered.length > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="font-medium text-[#0071E3] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Sculptural Product-Showcase Bento Grid or Empty State */}
      {filtered.length === 0 ? (
        <div
          data-testid="projects-empty-state"
          className="mt-8 rounded-[28px] bg-[#F5F5F7] px-6 py-16 text-center"
        >
          <p className="font-display text-2xl font-semibold text-[#1D1D1F]">
            No matching systems found
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6E6E73]">
            Try searching for Java, Spring Boot, DynamoDB, MySQL, or Docker, or reset the active category filter.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#0071E3] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0077ED] cursor-pointer"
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
                className={`group flex flex-col justify-between rounded-[28px] bg-[#F5F5F7] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-26px_rgba(0,0,0,0.18)] sm:p-7 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  {/* Quiet 1-line Unboxed Metadata Kicker */}
                  <div className="flex items-center justify-between gap-3 text-xs text-[#6E6E73]">
                    <div className="flex items-center gap-2 whitespace-nowrap shrink-0">
                      <span className="font-mono-tabular font-medium text-[#1D1D1F]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.categoryLabel}</span>
                    </div>
                    <span className="font-mono-tabular truncate text-right text-[#0071E3]">
                      {visibleStack.join(' / ')}
                    </span>
                  </div>

                  {/* Primary Title & Summary */}
                  <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F] leading-snug">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#424245]">
                    {project.summary}
                  </p>

                  {/* Clean White Embedded Technical Visual */}
                  <div className="mt-5">
                    <ProjectCardVisual projectId={project.id} />
                  </div>
                </div>

                {/* Footer Row: Proof Line & Flagship Link Action */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5EA] pt-4">
                  <p className="text-xs text-[#6E6E73]">{project.impactMetric}</p>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Read case study for ${project.title}`}
                    className="inline-flex min-h-[40px] items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-[#0071E3] transition-colors duration-150 hover:bg-[#0071E3]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] whitespace-nowrap shrink-0 cursor-pointer"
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
