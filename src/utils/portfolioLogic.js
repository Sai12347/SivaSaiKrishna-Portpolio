export function filterProjects(projects, category, query) {
  const normalizedQuery = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystack = [
      project.title,
      project.subtitle,
      project.summary,
      project.categoryLabel,
      ...project.stack,
      ...project.highlights,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export function filterSkillGroups(groups, domain) {
  if (domain === 'all') {
    return groups;
  }
  return groups.filter((group) => group.domain === domain);
}

const SKILL_KEYWORDS = {
  'java (primary)': ['java'],
  'restful apis': ['rest'],
  'jwt authentication': ['jwt', 'authentication', 'spring security'],
  authorization: ['authorization', 'spring security'],
  'json & xml': ['json'],
  'schema design & indexing': ['mysql'],
  'joins & stored procedures': ['stored procedures', 'mysql'],
  'query optimization': ['query optimization', 'mysql'],
  'aws s3': ['s3'],
  'aws dynamodb': ['dynamodb'],
  docker: ['docker'],
  'docker compose': ['docker'],
  'git & github': ['github'],
  'github actions (ci)': ['github actions'],
};

export function getProjectsUsingSkill(projects, skillLabel) {
  const normalized = skillLabel.trim().toLowerCase();
  if (!normalized) {
    return [];
  }

  const tokens = SKILL_KEYWORDS[normalized] ?? [normalized];

  return projects.filter((project) => {
    const searchable = [
      project.title,
      project.summary,
      ...project.stack,
      ...project.highlights,
    ]
      .join(' ')
      .toLowerCase();

    return tokens.some((token) => searchable.includes(token));
  });
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject or role.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please write a brief message.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Please include at least 15 characters so I have context to respond.';
  }

  return errors;
}

export function buildMailtoHref(recipientEmail, values) {
  const subject = encodeURIComponent(values.subject.trim());
  const body = encodeURIComponent(
    `Hi Siva Sai Krishna,\n\n${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`,
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
