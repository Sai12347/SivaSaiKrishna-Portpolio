interface ProjectCardVisualProps {
  projectId: string;
}

export function ProjectCardVisual({ projectId }: ProjectCardVisualProps) {
  if (projectId === 'codesystem') {
    return (
      <div className="overflow-hidden rounded-xl border border-[#1E222B] bg-[#07090D] p-4">
        <svg
          viewBox="0 0 584 154"
          role="img"
          aria-label="CodeSystem architecture flow: Nginx reverse proxy to React TypeScript UI and Spring Boot API, backed by MySQL and Prometheus Grafana monitoring"
          className="h-auto w-full"
        >
          <defs>
            <pattern id="cs-grid" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#151922" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="584" height="154" fill="url(#cs-grid)" rx="6" />

          {/* Connectors */}
          <line x1="120" y1="77" x2="162" y2="44" stroke="#3D4657" strokeWidth="1.4" />
          <line x1="120" y1="77" x2="162" y2="110" stroke="#F2B705" strokeWidth="1.6" />
          <line x1="328" y1="110" x2="372" y2="44" stroke="#3D4657" strokeWidth="1.4" strokeDasharray="4 3" />
          <line x1="328" y1="110" x2="372" y2="110" stroke="#F2B705" strokeWidth="1.6" />

          {/* Nginx */}
          <rect x="18" y="50" width="102" height="54" rx="7" fill="#10141C" stroke="#282F3D" />
          <text x="30" y="73" fontSize="11.5" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">Nginx</text>
          <text x="30" y="90" fontSize="9.5" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">Reverse Proxy</text>

          {/* React UI */}
          <rect x="162" y="18" width="166" height="52" rx="7" fill="#10141C" stroke="#282F3D" />
          <text x="174" y="40" fontSize="11.5" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">React + TypeScript</text>
          <text x="174" y="56" fontSize="9.5" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">DSA Step Visualizer</text>

          {/* Spring Boot */}
          <rect x="162" y="84" width="166" height="52" rx="7" fill="#1A170D" stroke="#F2B705" strokeWidth="1.5" />
          <text x="174" y="106" fontSize="11.5" fontWeight="600" fill="#FEF3C7" fontFamily="Plus Jakarta Sans, sans-serif">Spring Boot REST</text>
          <text x="174" y="122" fontSize="9.5" fill="#F2B705" fontFamily="IBM Plex Mono, monospace">Java 21 · JWT + BCrypt</text>

          {/* Prometheus + Grafana */}
          <rect x="372" y="18" width="194" height="52" rx="7" fill="#10141C" stroke="#282F3D" />
          <text x="384" y="40" fontSize="11.5" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">Prometheus + Grafana</text>
          <text x="384" y="56" fontSize="9.5" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">/health · /metrics · Docker</text>

          {/* MySQL */}
          <rect x="372" y="84" width="194" height="52" rx="7" fill="#10141C" stroke="#282F3D" />
          <text x="384" y="106" fontSize="11.5" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">Indexed MySQL</text>
          <text x="384" y="122" fontSize="9.5" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">CI: Lint · Vitest · Maven</text>
        </svg>
      </div>
    );
  }

  if (projectId === 'infoquest') {
    return (
      <div className="overflow-hidden rounded-xl border border-[#1E222B] bg-[#07090D] p-4">
        <svg
          viewBox="0 0 320 154"
          role="img"
          aria-label="InfoQuest latency reduction flow showing 40 percent faster responses via DynamoDB cache and S3 export storage"
          className="h-auto w-full"
        >
          <rect width="320" height="154" fill="#07090D" rx="6" />
          <text x="14" y="24" fontSize="10.5" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">
            Cached Retrieval Latency Profile
          </text>
          <text x="14" y="46" fontSize="9.5" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">
            Direct Wikipedia Fetch
          </text>
          <rect x="14" y="53" width="248" height="14" rx="4" fill="#1E2430" />
          <text x="270" y="64" fontSize="9.5" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">100%</text>

          <text x="14" y="88" fontSize="9.5" fill="#F2B705" fontFamily="IBM Plex Mono, monospace">
            DynamoDB Cache Hit (-40% Latency)
          </text>
          <rect x="14" y="95" width="149" height="14" rx="4" fill="#F2B705" />
          <text x="172" y="106" fontSize="9.5" fontWeight="500" fill="#FDE68A" fontFamily="IBM Plex Mono, monospace">60%</text>

          <line x1="14" y1="124" x2="306" y2="124" stroke="#1E222B" strokeWidth="1" />
          <text x="14" y="142" fontSize="9.5" fill="#9AA1B2" fontFamily="IBM Plex Mono, monospace">
            Java REST · AWS DynamoDB · S3 · JUnit CI
          </text>
        </svg>
      </div>
    );
  }

  if (projectId === 'bank-portfolio') {
    return (
      <div className="overflow-hidden rounded-xl border border-[#1E222B] bg-[#07090D] p-4">
        <svg
          viewBox="0 0 320 154"
          role="img"
          aria-label="Bank Portfolio SQL aggregation pipeline from financial tables through stored procedures and JDBC to reporting dashboards"
          className="h-auto w-full"
        >
          <rect width="320" height="154" fill="#07090D" rx="6" />
          <text x="14" y="24" fontSize="10.5" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">
            Relational Financial Aggregation
          </text>

          <rect x="14" y="40" width="82" height="66" rx="7" fill="#10141C" stroke="#282F3D" />
          <text x="24" y="63" fontSize="10.5" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">MySQL</text>
          <text x="24" y="79" fontSize="9" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">Multi-table</text>
          <text x="24" y="93" fontSize="9" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">SQL Joins</text>

          <line x1="96" y1="73" x2="118" y2="73" stroke="#F2B705" strokeWidth="1.5" />

          <rect x="118" y="40" width="90" height="66" rx="7" fill="#1A170D" stroke="#F2B705" strokeWidth="1.4" />
          <text x="128" y="63" fontSize="10.5" fontWeight="600" fill="#FEF3C7" fontFamily="Plus Jakarta Sans, sans-serif">Stored Procs</text>
          <text x="128" y="79" fontSize="9" fill="#F2B705" fontFamily="IBM Plex Mono, monospace">Reusable</text>
          <text x="128" y="93" fontSize="9" fill="#F2B705" fontFamily="IBM Plex Mono, monospace">JDBC Calls</text>

          <line x1="208" y1="73" x2="230" y2="73" stroke="#F2B705" strokeWidth="1.5" />

          <rect x="230" y="40" width="76" height="66" rx="7" fill="#10141C" stroke="#282F3D" />
          <text x="240" y="63" fontSize="10.5" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">Reports</text>
          <text x="240" y="79" fontSize="9" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">Portfolio</text>
          <text x="240" y="93" fontSize="9" fill="#8E95A5" fontFamily="IBM Plex Mono, monospace">Rollups</text>

          <line x1="14" y1="124" x2="306" y2="124" stroke="#1E222B" strokeWidth="1" />
          <text x="14" y="142" fontSize="9.5" fill="#9AA1B2" fontFamily="IBM Plex Mono, monospace">
            Java · JDBC · MySQL · Safe Module Refactoring
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[#1E222B] bg-[#07090D] p-4">
      <svg
        viewBox="0 0 560 154"
        role="img"
        aria-label="BeFit Daily Diet Adjustment REST API contract showing authenticated endpoints for health profiles, nutrition logs, and meal plan adjustments"
        className="h-auto w-full"
      >
        <rect width="560" height="154" fill="#07090D" rx="6" />
        <text x="18" y="26" fontSize="11" fontWeight="600" fill="#F5F4F0" fontFamily="Plus Jakarta Sans, sans-serif">
          Authenticated Nutrition &amp; Meal Plan API Surface
        </text>

        <rect x="18" y="40" width="524" height="30" rx="6" fill="#10141C" stroke="#242A37" />
        <text x="30" y="59" fontSize="10" fontWeight="600" fill="#F2B705" fontFamily="IBM Plex Mono, monospace">POST</text>
        <text x="78" y="59" fontSize="10" fill="#F5F4F0" fontFamily="IBM Plex Mono, monospace">/api/v1/auth/session</text>
        <text x="310" y="59" fontSize="9.5" fill="#9AA1B2" fontFamily="Plus Jakarta Sans, sans-serif">Protected health profile authentication &amp; authorization</text>

        <rect x="18" y="76" width="524" height="30" rx="6" fill="#10141C" stroke="#242A37" />
        <text x="30" y="95" fontSize="10" fontWeight="600" fill="#34D399" fontFamily="IBM Plex Mono, monospace">GET</text>
        <text x="78" y="95" fontSize="10" fill="#F5F4F0" fontFamily="IBM Plex Mono, monospace">/api/v1/nutrition/profile</text>
        <text x="310" y="95" fontSize="9.5" fill="#9AA1B2" fontFamily="Plus Jakarta Sans, sans-serif">Structured JSON nutrition baselines &amp; daily targets</text>

        <rect x="18" y="112" width="524" height="30" rx="6" fill="#1A170D" stroke="#6E5409" />
        <text x="30" y="131" fontSize="10" fontWeight="600" fill="#F2B705" fontFamily="IBM Plex Mono, monospace">PUT</text>
        <text x="78" y="131" fontSize="10" fill="#FEF3C7" fontFamily="IBM Plex Mono, monospace">/api/v1/meal-plans/adjust</text>
        <text x="310" y="131" fontSize="9.5" fill="#E5D5A3" fontFamily="Plus Jakarta Sans, sans-serif">Daily diet adjustments translated into clean data models</text>
      </svg>
    </div>
  );
}
