import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/portfolio';
import {
  filterPortfolioProjects,
  formatTimecode,
  getActiveChapter,
  getAdjacentProject,
  getCategoryCounts,
} from './portfolio';

test('filterPortfolioProjects returns all items for All and filters specific categories', () => {
  const all = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'All');
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);

  const waterfront = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Waterfront');
  assert.equal(waterfront.length, 1);
  assert.equal(waterfront[0].id, 'bayview-bluff-estate');

  const shortForm = filterPortfolioProjects(PORTFOLIO_PROJECTS, 'Short-Form Ads');
  assert.equal(shortForm.length, 1);
  assert.equal(shortForm[0].aspectRatio, '9:16');
});

test('getCategoryCounts totals match All count across categories', () => {
  const counts = getCategoryCounts(PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES);
  assert.equal(counts.All, PORTFOLIO_PROJECTS.length);
  const sumSpecific =
    counts['Luxury Walkthroughs'] +
    counts['Modern Residential'] +
    counts.Waterfront +
    counts.Commercial +
    counts['Short-Form Ads'];
  assert.equal(sumSpecific, counts.All);
});

test('formatTimecode formats zero, single-digit, and multi-minute durations cleanly', () => {
  assert.equal(formatTimecode(0), '00:00');
  assert.equal(formatTimecode(-4), '00:00');
  assert.equal(formatTimecode(9), '00:09');
  assert.equal(formatTimecode(65), '01:05');
  assert.equal(formatTimecode(128.9), '02:08');
});

test('getActiveChapter resolves chapter transitions accurately', () => {
  const chapters = PORTFOLIO_PROJECTS[0].chapters;
  assert.equal(getActiveChapter(chapters, 0).id, 'ch-1');
  assert.equal(getActiveChapter(chapters, 35).id, 'ch-1');
  assert.equal(getActiveChapter(chapters, 36).id, 'ch-2');
  assert.equal(getActiveChapter(chapters, 90).id, 'ch-3');
});

test('getAdjacentProject wraps around forward and backward', () => {
  const first = PORTFOLIO_PROJECTS[0];
  const last = PORTFOLIO_PROJECTS[PORTFOLIO_PROJECTS.length - 1];

  assert.equal(getAdjacentProject(PORTFOLIO_PROJECTS, last.id, 'next')?.id, first.id);
  assert.equal(getAdjacentProject(PORTFOLIO_PROJECTS, first.id, 'prev')?.id, last.id);
});
