import { EDUCATION, EXPERIENCE } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#9AA1B2]">
          03. Background &amp; Credentials
        </p>
        <h2
          id="experience-heading"
          className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5F4F0] sm:text-5xl text-balance"
        >
          Full-stack training grounded in{' '}
          <span className="italic text-[#F2B705]">software engineering.</span>
        </h2>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Training & Experience Column */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#1F242E] bg-[#0D1016] p-6 sm:p-8 lg:col-span-6">
          <div>
            <p className="text-xs font-medium text-[#9AA1B2]">
              Industry Training
            </p>
            {EXPERIENCE.map((item) => (
              <div key={item.organization} className="mt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-[#F5F4F0]">
                    {item.role}
                  </h3>
                  <span className="font-mono-tabular text-xs font-medium text-[#F2B705]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-1.5 text-sm font-medium text-[#9AA1B2]">
                  {item.organization} · {item.type}
                </p>

                <ul className="mt-6 space-y-4 border-t border-[#1E222B] pt-6 text-sm leading-relaxed text-[#C2C7D2]">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F2B705]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-8 border-t border-[#1E222B] pt-4 text-xs text-[#9AA1B2]">
            Core stack in practice: Core Java · REST APIs · MySQL · React · TypeScript · Postman · Git/GitHub
          </div>
        </div>

        {/* Education Column */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#1F242E] bg-[#0D1016] p-6 sm:p-8 lg:col-span-6">
          <div>
            <p className="text-xs font-medium text-[#9AA1B2]">
              Academic Foundation
            </p>
            <div className="mt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-3xl font-semibold tracking-tight text-[#F5F4F0]">
                  {EDUCATION.degree}
                </h3>
                <span className="font-mono-tabular text-xs font-medium text-[#F2B705]">
                  {EDUCATION.period}
                </span>
              </div>

              <p className="mt-1.5 text-sm font-medium text-[#9AA1B2]">
                {EDUCATION.institution} · {EDUCATION.location}
              </p>

              <div className="mt-6 flex items-baseline justify-between border-t border-[#1E222B] pt-6">
                <span className="text-sm text-[#9AA1B2]">Cumulative GPA</span>
                <span className="font-mono-tabular text-2xl font-semibold text-[#F5F4F0]">
                  {EDUCATION.cgpa}
                </span>
              </div>

              <div className="mt-6 border-t border-[#1E222B] pt-6">
                <p className="text-xs font-medium text-[#9AA1B2]">
                  Relevant Coursework
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#D6D9E0]">
                  {EDUCATION.coursework.join('  ·  ')}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#1E222B] pt-4 text-xs text-[#9AA1B2]">
            5-year integrated graduate software engineering program focused on CS fundamentals and system reliability.
          </div>
        </div>
      </div>
    </section>
  );
}
