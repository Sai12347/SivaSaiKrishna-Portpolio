import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolioData.js';
import {
  buildMailtoHref,
  filterProjects,
  filterSkillGroups,
  getProjectsUsingSkill,
  validateContactForm,
} from './portfolioLogic.js';

test('filterProjects returns all projects when category is all and query is empty', () => {
  const result = filterProjects(PROJECTS, 'all', '');
  assert.equal(result.length, 4);
});

test('filterProjects narrows by category accurately', () => {
  const backendProjects = filterProjects(PROJECTS, 'backend', '');
  assert.equal(backendProjects.length, 2);
  assert.deepEqual(
    backendProjects.map((p) => p.id),
    ['bank-portfolio', 'befit'],
  );

  const cloudProjects = filterProjects(PROJECTS, 'cloud', '');
  assert.equal(cloudProjects.length, 1);
  assert.equal(cloudProjects[0].id, 'infoquest');
});

test('filterProjects searches across stack and highlights case-insensitively', () => {
  const prometheusMatches = filterProjects(PROJECTS, 'all', '  PROMETHEUS ');
  assert.equal(prometheusMatches.length, 1);
  assert.equal(prometheusMatches[0].id, 'codesystem');

  const noMatches = filterProjects(PROJECTS, 'all', 'kubernetes-nonexistent');
  assert.equal(noMatches.length, 0);
});

test('filterSkillGroups filters domains cleanly', () => {
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'all').length, 7);
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'core').length, 2);
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'backend-data').length, 2);
  assert.equal(filterSkillGroups(SKILL_GROUPS, 'cloud-testing').length, 3);
});

test('getProjectsUsingSkill maps resume skills to supporting projects', () => {
  const javaProjects = getProjectsUsingSkill(PROJECTS, 'Java (Primary)');
  assert.equal(javaProjects.length, 4);

  const s3Projects = getProjectsUsingSkill(PROJECTS, 'AWS S3');
  assert.deepEqual(
    s3Projects.map((p) => p.id),
    ['infoquest'],
  );

  const dockerProjects = getProjectsUsingSkill(PROJECTS, 'Docker Compose');
  assert.deepEqual(
    dockerProjects.map((p) => p.id),
    ['codesystem'],
  );
});

test('validateContactForm flags missing and malformed fields without silent bypass', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const badEmailErrors = validateContactForm({
    name: 'Ananya',
    email: 'not-an-email',
    subject: 'SDE Role',
    message: 'Too short',
  });
  assert.equal(badEmailErrors.name, undefined);
  assert.ok(badEmailErrors.email);
  assert.equal(badEmailErrors.subject, undefined);
  assert.ok(badEmailErrors.message);

  const validErrors = validateContactForm({
    name: 'Ananya Rao',
    email: 'ananya@example.com',
    subject: 'Java Backend Engineer — Hyderabad',
    message: 'Hi Siva, we loved your CodeSystem and InfoQuest projects and would like to chat.',
  });
  assert.deepEqual(validErrors, {});
});

test('buildMailtoHref encodes subject and message safely', () => {
  const href = buildMailtoHref('krishnasivasai1@gmail.com', {
    name: 'Ananya Rao',
    email: 'ananya@example.com',
    subject: 'SDE-1 & Backend Role',
    message: 'Let us schedule a 30-min conversation this week.',
  });
  assert.ok(href.startsWith('mailto:krishnasivasai1@gmail.com?subject='));
  assert.ok(href.includes('SDE-1%20%26%20Backend%20Role'));
  assert.ok(href.includes('Ananya%20Rao'));
});
