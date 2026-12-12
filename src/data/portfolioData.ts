export type ProjectCategory = 'all' | 'fullstack' | 'backend' | 'cloud';

export type SkillDomain = 'all' | 'core' | 'backend-data' | 'cloud-testing';

export interface ArchitectureNode {
  id: string;
  label: string;
  layer: string;
  detail: string;
  tech: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface SystemBlueprint {
  id: string;
  projectId: string;
  shortName: string;
  title: string;
  caption: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  featured: boolean;
  summary: string;
  impactMetric: string;
  stack: string[];
  highlights: string[];
  engineeringFocus: {
    architecture: string;
    reliability: string;
    outcome: string;
  };
  githubUrl: string;
  blueprintId?: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  domain: Exclude<SkillDomain, 'all'>;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  cgpa: string;
  coursework: string[];
}

export const RESUME_PDF_PATH =
  '/assets/aistudio/SivaSaiKrishna_Amazon_Resume_a2ba6f40.pdf';

export const PORTRAIT_IMAGE_PATH =
  '/assets/aistudio/siva_portrait_cropped.jpg';

export const PROFILE = {
  fullName: 'Chenchu Siva Sai Krishna',
  brandMark: 'Siva Sai Krishna',
  role: 'Software Engineer',
  location: 'Hyderabad, Telangana',
  availability: 'Available for on-site roles in Hyderabad',
  phone: '+91-8688284366',
  email: 'krishnasivasai1@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/siva-sai-krishna-580045275',
  linkedinDisplay: 'linkedin.com/in/siva-sai-krishna-580045275',
  githubUrl: 'https://github.com/Sai12347',
  githubDisplay: 'github.com/Sai12347',
  summary:
    'Software Engineering graduate (Integrated M.Tech, VIT-AP, 2026) with strong computer science fundamentals and Java expertise. I build tested, documented full-stack and backend systems using Java, Spring Boot, MySQL, REST APIs, Docker, and AWS—focused on clean maintainability, root-cause debugging, and dependable reliability.',
};

export const PROOF_METRICS = [
  {
    value: '40%',
    label: 'Lower API Response Latency',
    context: 'InfoQuest caching layer with DynamoDB & S3',
  },
  {
    value: '7.5 / 10',
    label: 'Integrated M.Tech CGPA',
    context: 'Software Engineering · VIT-AP (2021–2026)',
  },
  {
    value: '4',
    label: 'End-to-End Engineering Systems',
    context: 'Java 21, Spring Boot, AWS, JDBC, React',
  },
  {
    value: 'CI + Metrics',
    label: 'Tested & Observable Delivery',
    context: 'JUnit, Vitest, GitHub Actions, Prometheus',
  },
];

export const SYSTEM_BLUEPRINTS: SystemBlueprint[] = [
  {
    id: 'codesystem',
    projectId: 'codesystem',
    shortName: 'CodeSystem',
    title: 'CodeSystem Platform',
    caption:
      'Docker Compose stack behind Nginx with Spring Security JWT auth, indexed MySQL, Prometheus/Grafana telemetry, and GitHub Actions CI.',
    nodes: [
      {
        id: 'nginx',
        label: 'Nginx Proxy',
        layer: 'Edge Routing',
        tech: 'Nginx · Reverse Proxy',
        detail:
          'Routes incoming HTTP traffic across the React/TypeScript frontend and Spring Boot REST API inside a unified Docker Compose network.',
        x: 20,
        y: 90,
        w: 118,
        h: 56,
      },
      {
        id: 'react',
        label: 'React + TS UI',
        layer: 'Client Engine',
        tech: 'React · TypeScript · Vitest',
        detail:
          'Interactive learning interface featuring a unit-tested, step-by-step algorithm visualizer engine written in TypeScript.',
        x: 184,
        y: 34,
        w: 146,
        h: 56,
      },
      {
        id: 'spring',
        label: 'Spring Boot API',
        layer: 'Core Backend',
        tech: 'Java 21 · JWT · BCrypt',
        detail:
          'RESTful backend secured with Spring Security (JWT + BCrypt) and integrated with the Google Gemini API for guided AI tutoring.',
        x: 184,
        y: 148,
        w: 146,
        h: 56,
      },
      {
        id: 'mysql',
        label: 'Indexed MySQL',
        layer: 'Persistence',
        tech: 'MySQL · Schema Indexing',
        detail:
          'Relational schema with targeted indexing for fast user progress tracking, problem sets, and authentication queries.',
        x: 386,
        y: 148,
        w: 158,
        h: 56,
      },
      {
        id: 'obs',
        label: 'Prometheus + Grafana',
        layer: 'Observability',
        tech: 'Health Checks · Metrics',
        detail:
          'Scrapes exposed Spring Boot health-check and Prometheus metrics endpoints for live operational visibility and debugging.',
        x: 386,
        y: 34,
        w: 158,
        h: 56,
      },
    ],
    edges: [
      { from: 'nginx', to: 'react' },
      { from: 'nginx', to: 'spring' },
      { from: 'react', to: 'spring', label: 'REST / JWT' },
      { from: 'spring', to: 'mysql', label: 'SQL' },
      { from: 'spring', to: 'obs', label: '/metrics' },
    ],
  },
  {
    id: 'infoquest',
    projectId: 'infoquest',
    shortName: 'InfoQuest',
    title: 'InfoQuest Retrieval API',
    caption:
      'Java REST service parsing Wikipedia JSON payloads with resilient exception handling, 40% latency reduction via caching, AWS DynamoDB/S3, and JUnit CI.',
    nodes: [
      {
        id: 'client',
        label: 'REST Client',
        layer: 'Request Entry',
        tech: 'HTTP · JSON Contract',
        detail:
          'Submits structured lookup queries to the InfoQuest Java REST service with predictable JSON response contracts.',
        x: 20,
        y: 90,
        w: 118,
        h: 56,
      },
      {
        id: 'service',
        label: 'Java Retrieval API',
        layer: 'Parser & Guards',
        tech: 'Java · JUnit · CI',
        detail:
          'Parses external JSON payloads with defensive exception handling for failed calls and malformed responses, verified by JUnit tests on every commit.',
        x: 184,
        y: 90,
        w: 148,
        h: 56,
      },
      {
        id: 'dynamo',
        label: 'DynamoDB Cache',
        layer: '-40% Latency',
        tech: 'AWS DynamoDB',
        detail:
          'Serves repeat queries from a low-latency cache layer, reducing API response latency by 40% over direct external fetches.',
        x: 386,
        y: 28,
        w: 158,
        h: 52,
      },
      {
        id: 'wiki',
        label: 'Wikipedia API',
        layer: 'Upstream Source',
        tech: 'External JSON API',
        detail:
          'Upstream information source queried on cache misses with guarded parsing and graceful failure isolation.',
        x: 386,
        y: 94,
        w: 158,
        h: 50,
      },
      {
        id: 's3',
        label: 'AWS S3 Exports',
        layer: 'Object Storage',
        tech: 'AWS S3',
        detail:
          'Persists structured retrieval exports to Amazon S3 for durable archival and downstream consumption.',
        x: 386,
        y: 158,
        w: 158,
        h: 50,
      },
    ],
    edges: [
      { from: 'client', to: 'service' },
      { from: 'service', to: 'dynamo', label: 'Cache' },
      { from: 'service', to: 'wiki', label: 'Fetch' },
      { from: 'service', to: 's3', label: 'Export' },
    ],
  },
  {
    id: 'bank-portfolio',
    projectId: 'bank-portfolio',
    shortName: 'Bank Portfolio',
    title: 'Bank Portfolio Engine',
    caption:
      'Java and JDBC backend aggregating large-scale customer financial records through complex joins and reusable MySQL stored procedures.',
    nodes: [
      {
        id: 'reporting',
        label: 'Reporting Modules',
        layer: 'Business Layer',
        tech: 'Java · Clean Refactoring',
        detail:
          'Extended and refactored backend modules to introduce new financial reporting requirements without disrupting existing functionality.',
        x: 20,
        y: 90,
        w: 136,
        h: 56,
      },
      {
        id: 'jdbc',
        label: 'JDBC Data Layer',
        layer: 'Query Bridge',
        tech: 'Java JDBC · Parameterized',
        detail:
          'Executes reusable database routines and maps aggregated financial datasets cleanly into application reporting objects.',
        x: 198,
        y: 90,
        w: 140,
        h: 56,
      },
      {
        id: 'procs',
        label: 'Stored Procedures',
        layer: 'MySQL Optimization',
        tech: 'MySQL · Complex Joins',
        detail:
          'Encapsulates multi-table SQL joins and financial aggregations directly in MySQL to accelerate dashboard and reporting queries.',
        x: 386,
        y: 44,
        w: 158,
        h: 54,
      },
      {
        id: 'records',
        label: 'Financial Ledger',
        layer: 'Customer Data',
        tech: 'Relational Schema',
        detail:
          'Normalized MySQL tables storing large-scale customer account holdings and transaction histories for accurate rollups.',
        x: 386,
        y: 142,
        w: 158,
        h: 54,
      },
    ],
    edges: [
      { from: 'reporting', to: 'jdbc' },
      { from: 'jdbc', to: 'procs', label: 'CALL' },
      { from: 'procs', to: 'records', label: 'JOIN' },
      { from: 'jdbc', to: 'records' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'codesystem',
    index: '01',
    title: 'CodeSystem — Interactive DSA Learning Platform',
    subtitle: 'Full-stack algorithm platform with observability and automated CI',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    featured: true,
    summary:
      'Built a containerized DSA learning platform pairing a Spring Boot REST API (JWT + BCrypt security) with a React/TypeScript frontend, indexed MySQL persistence, Prometheus/Grafana monitoring, and a step-by-step algorithm visualizer.',
    impactMetric: 'Full Docker Compose stack · Nginx · Prometheus · GitHub Actions CI',
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'React',
      'TypeScript',
      'MySQL',
      'Docker Compose',
      'Nginx',
      'Prometheus',
      'Grafana',
      'Vitest',
      'Maven',
      'GitHub Actions',
    ],
    highlights: [
      'Built a full-stack platform with a Spring Boot REST API (JWT + BCrypt authentication via Spring Security), a React/TypeScript frontend, and an indexed MySQL schema.',
      'Containerized frontend, backend, MySQL, Prometheus, and Grafana with Docker Compose behind an Nginx proxy; exposed health-check and Prometheus metrics endpoints for monitoring.',
      'Set up GitHub Actions CI to run lint, Vitest, and Maven tests, and build on every push.',
      'Integrated the Google Gemini API for an AI tutor and built a unit-tested, step-by-step algorithm visualizer engine in TypeScript.',
    ],
    engineeringFocus: {
      architecture:
        'Single Nginx entry point routing to isolated React and Spring Boot services backed by an indexed MySQL database.',
      reliability:
        'Automated lint, Vitest, and Maven builds on every push, paired with Prometheus health and metrics scraping.',
      outcome:
        'Reproducible multi-service deployment and deterministic step-by-step algorithm execution in the browser.',
    },
    githubUrl: 'https://github.com/Sai12347',
    blueprintId: 'codesystem',
  },
  {
    id: 'infoquest',
    index: '02',
    title: 'InfoQuest Information Retrieval API',
    subtitle: 'Cached Wikipedia retrieval service on Java and AWS',
    category: 'cloud',
    categoryLabel: 'Cloud & APIs',
    featured: false,
    summary:
      'Designed a clean, resilient Java REST service integrating the Wikipedia API with defensive JSON parsing, a DynamoDB-backed caching tier that lowered response latency by 40%, S3 exports, and CI-verified JUnit tests.',
    impactMetric: '40% latency reduction · AWS DynamoDB & S3 · JUnit CI',
    stack: ['Java', 'REST API', 'AWS DynamoDB', 'AWS S3', 'JUnit', 'JSON', 'GitHub Actions'],
    highlights: [
      'Integrated the Wikipedia API, parsing JSON responses with structured exception handling for failed calls and malformed payloads.',
      'Implemented caching that reduced response latency by 40%, moving the cache layer to AWS DynamoDB and storing exports in Amazon S3.',
      'Wrote JUnit tests covering parsing logic and edge cases, with GitHub Actions CI running tests on every commit while keeping the design simple and documented.',
    ],
    engineeringFocus: {
      architecture:
        'Stateless Java REST API front-ending external Wikipedia queries with DynamoDB lookup caching and S3 export persistence.',
      reliability:
        'Explicit exception handling for network failures and malformed JSON, guarded by automated JUnit edge-case coverage.',
      outcome:
        '40% faster repeat response times with maintainable, well-documented service boundaries.',
    },
    githubUrl: 'https://github.com/Sai12347',
    blueprintId: 'infoquest',
  },
  {
    id: 'bank-portfolio',
    index: '03',
    title: 'Bank Portfolio Management System',
    subtitle: 'High-volume financial record aggregation via JDBC and MySQL',
    category: 'backend',
    categoryLabel: 'Backend & Data',
    featured: false,
    summary:
      'Engineered a Java and JDBC backend to aggregate large-scale customer financial records using complex SQL joins and reusable MySQL stored procedures for faster financial reporting and dashboards.',
    impactMetric: 'Complex SQL Joins · Reusable Stored Procedures · Safe Refactoring',
    stack: ['Java', 'JDBC', 'MySQL', 'Stored Procedures', 'SQL Query Optimization'],
    highlights: [
      'Built a backend to aggregate large-scale customer financial records accurately across normalized tables.',
      'Created complex SQL joins and reusable stored procedures via JDBC to accelerate financial reporting and dashboard queries.',
      'Extended and refactored existing modules to support new reporting requirements without breaking current functionality.',
    ],
    engineeringFocus: {
      architecture:
        'Modular Java/JDBC data-access layer delegating heavy multi-table rollups to reusable MySQL stored procedures.',
      reliability:
        'Incremental refactoring discipline ensuring backward compatibility across existing financial reporting modules.',
      outcome:
        'Streamlined dashboard reporting queries and cleaner separation between business logic and relational aggregation.',
    },
    githubUrl: 'https://github.com/Sai12347',
    blueprintId: 'bank-portfolio',
  },
  {
    id: 'befit',
    index: '04',
    title: 'Daily Diet Adjustment System (BeFit)',
    subtitle: 'Authenticated RESTful API for nutrition tracking and meal plans',
    category: 'backend',
    categoryLabel: 'Backend & APIs',
    featured: true,
    summary:
      'Developed a RESTful Java API to manage user nutrition data and personalized daily meal plans, translating business requirements into clean endpoints, efficient data models, and protected health profile access.',
    impactMetric: 'Protected Health Profiles · Clean REST Endpoints · JSON Models',
    stack: ['Java', 'REST API', 'JSON', 'Authentication & Authorization', 'Data Modeling'],
    highlights: [
      'Developed a RESTful API to manage user nutrition data and meal plans, translating business requirements into well-structured endpoints and efficient data models.',
      'Implemented authentication and authorization controls to protect sensitive user health profiles.',
    ],
    engineeringFocus: {
      architecture:
        'Resource-oriented REST endpoints structured around user profiles, nutrition entries, and daily meal plan adjustments.',
      reliability:
        'Role- and session-guarded access boundaries keeping sensitive personal health records isolated per user.',
      outcome:
        'Clear JSON API contracts that translate nutrition domain rules into maintainable backend endpoints.',
    },
    githubUrl: 'https://github.com/Sai12347',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    domain: 'core',
    summary: 'Primary depth in Java alongside full-stack TypeScript, Python, SQL, and shell scripting.',
    items: ['Java (Primary)', 'Python', 'SQL', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Bash'],
  },
  {
    id: 'dsa',
    index: '02',
    title: 'Data Structures & Algorithms',
    domain: 'core',
    summary: 'Strong computer science fundamentals applied to clean problem solving and performance trade-offs.',
    items: ['Arrays', 'Hash Maps', 'Trees', 'Graphs', 'Sorting & Searching', 'Complexity Analysis'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & APIs',
    domain: 'backend-data',
    summary: 'Designing secure, maintainable RESTful services with Spring Boot, JDBC, and token-based access control.',
    items: ['RESTful APIs', 'Spring Boot', 'JDBC', 'JWT Authentication', 'Authorization', 'JSON & XML', 'Node.js'],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    domain: 'backend-data',
    summary: 'Relational schema design, indexing, stored procedures, and NoSQL caching/document stores.',
    items: ['MySQL', 'Schema Design & Indexing', 'Joins & Stored Procedures', 'Query Optimization', 'DynamoDB', 'MongoDB'],
  },
  {
    id: 'cloud-devops',
    index: '05',
    title: 'Cloud & DevOps',
    domain: 'cloud-testing',
    summary: 'Containerized multi-service deployments, reverse proxying, cloud persistence, and metrics monitoring.',
    items: ['AWS S3', 'AWS DynamoDB', 'AWS EC2', 'Docker', 'Docker Compose', 'Nginx', 'Prometheus', 'Grafana'],
  },
  {
    id: 'testing-debugging',
    index: '06',
    title: 'Testing & Debugging',
    domain: 'cloud-testing',
    summary: 'Systematic root-cause analysis spanning React UIs, REST layers, logs, and SQL queries.',
    items: ['JUnit', 'Postman', 'Log Analysis', 'Root Cause Analysis', 'Cross-Stack Troubleshooting'],
  },
  {
    id: 'tools-practices',
    index: '07',
    title: 'Tools & Engineering Practices',
    domain: 'cloud-testing',
    summary: 'CI automation, code review responsiveness, and readable design and test documentation.',
    items: ['Git & GitHub', 'GitHub Actions (CI)', 'Maven', 'Vitest', 'Linux', 'Code Reviews', 'Agile Workflow', 'Design & Test Docs'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Java Full Stack Trainee',
    organization: 'Codegnan IT Solutions',
    period: 'Aug 2026 – Present',
    type: 'Training & Hands-On Engineering',
    highlights: [
      'Build and debug full-stack modules using Core Java, REST APIs, MySQL, React, and TypeScript, applying object-oriented design and clean-code practices.',
      'Test APIs thoroughly with Postman, manage collaborative workflows with Git/GitHub, and incorporate feedback from mentor-led code reviews.',
    ],
  },
];

export const EDUCATION: EducationItem = {
  institution: 'Vellore Institute of Technology (VIT-AP)',
  location: 'Andhra Pradesh, India',
  degree: 'Integrated M.Tech in Software Engineering',
  period: 'Aug 2021 – Jun 2026',
  cgpa: '7.5 / 10.0',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
  ],
};
