import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolioData';
import {
  filterSkillGroups,
  getProjectsUsingSkill,
} from '../utils/portfolioLogic';

const DOMAIN_TABS = [
  { id: 'all', label: 'All Domains' },
  { id: 'core', label: 'Core & CS' },
  { id: 'backend-data', label: 'Backend & Data' },
  { id: 'cloud-testing', label: 'Cloud, DevOps & Testing' },
];

export function SkillsSection({ onSelectProject }) {
  const [domain, setDomain] = useState('all');
  const [selectedSkill, setSelectedSkill] = useState('Java (Primary)');

  const visibleGroups = filterSkillGroups(SKILL_GROUPS, domain);
  const relatedProjects = getProjectsUsingSkill(PROJECTS, selectedSkill);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#6E6E73]">
            02. Technical Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl text-balance"
          >
            Core Java depth.{' '}
            <span className="text-[#6E6E73]">
              Paired with cloud and testing rigor.
            </span>
          </h2>
        </div>

        <div className="mt-8">
          <div
            role="group"
            aria-label="Filter technical skills by domain"
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[#F5F5F7] p-1 sm:flex-nowrap"
          >
            {DOMAIN_TABS.map((tab) => {
              const active = domain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDomain(tab.id)}
                  className={`min-h-[36px] rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0071E3] ${
                    active
                      ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                      : 'text-[#515154] hover:text-[#1D1D1F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Claim-to-Proof Skill Inspector Bar */}
        <div
          data-testid="skill-proof-bar"
          className="mt-8 flex flex-col gap-3 rounded-[20px] bg-[#F5F5F7] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="text-sm text-[#424245]">
            <span className="font-semibold text-[#1D1D1F]">
              Selected capability:{' '}
            </span>
            <span className="font-mono-tabular font-medium text-[#0071E3]">
              {selectedSkill}
            </span>
            <span className="mx-2 text-[#AEAEB2]" aria-hidden="true">
              ·
            </span>
            <span>
              {relatedProjects.length > 0
                ? `Applied in ${relatedProjects.length} ${relatedProjects.length === 1 ? 'project' : 'projects'}`
                : 'Core engineering foundation across coursework & training'}
            </span>
          </div>

          {relatedProjects.length > 0 && (
            <div className="flex flex-wrap items-center gap-4">
              {relatedProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {project.title.split('—')[0].trim()}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Hairline-Divided Skills Ledger */}
        <div className="mt-8 divide-y divide-[#E8E8ED] border-t border-b border-[#E8E8ED]">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono-tabular text-xs font-medium text-[#0071E3]">
                    {group.index}
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                    {group.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6E6E73]">
                  {group.summary}
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm leading-relaxed">
                  {group.items.map((item, idx) => {
                    const isSelected = selectedSkill === item;
                    return (
                      <span key={item} className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(item)}
                          aria-pressed={isSelected}
                          className={`rounded-md px-2 py-0.5 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0071E3] ${
                            isSelected
                              ? 'bg-[#EEF6FF] font-semibold text-[#0071E3]'
                              : 'font-medium text-[#1D1D1F] hover:text-[#0071E3]'
                          }`}
                        >
                          {item}
                        </button>
                        {idx < group.items.length - 1 && (
                          <span className="text-[#D2D2D7]" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
