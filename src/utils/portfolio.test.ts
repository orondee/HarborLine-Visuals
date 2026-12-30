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
  assert.equal(shortForm.length, 2);
  assert.ok(shortForm.every((item) => item.aspectRatio === '9:16'));
});

test('getCategoryCounts totals match All count across active categories', () => {
  const counts = getCategoryCounts(PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES);
  assert.equal(counts.All, PORTFOLIO_PROJECTS.length);
  const sumSpecific = PORTFOLIO_CATEGORIES.filter((cat) => cat !== 'All').reduce(
    (sum, cat) => sum + counts[cat],
    0
  );
  assert.equal(sumSpecific, counts.All);
  assert.equal(
    PORTFOLIO_PROJECTS.some((p) => p.id === 'cypress-pavilion-residence'),
    false
  );
  assert.equal(
    PORTFOLIO_PROJECTS.some((p) => p.id === 'meridian-tower-atrium'),
    false
  );
});

test('formatTimecode formats zero, single-digit, and multi-minute durations cleanly', () => {
  assert.equal(formatTimecode(0), '00:00');
  assert.equal(formatTimecode(-4), '00:00');
  assert.equal(formatTimecode(9), '00:09');
  assert.equal(formatTimecode(65), '01:05');
  assert.equal(formatTimecode(128.9), '02:08');
});

test('uploaded videos are registered in Modern Residential and Short-Form Ads with matching durations', () => {
  const modern = PORTFOLIO_PROJECTS.find((p) => p.id === 'modern-living-showcase');
  assert.ok(modern);
  assert.equal(modern.videoUrl, '/assets/modern-living-30s.mp4');
  assert.equal(modern.durationSec, 30);
  assert.equal(modern.aspectRatio, '16:9');

  const reel = PORTFOLIO_PROJECTS.find((p) => p.id === 'harborline-property-reel');
  assert.ok(reel);
  assert.equal(reel.videoUrl, '/assets/aistudio/689e9283-5864-4c0c-a618-a73632797da4_5a9685c3.mp4');
  assert.equal(reel.durationSec, 20);
  assert.equal(reel.aspectRatio, '9:16');

  const estateReel = PORTFOLIO_PROJECTS.find((p) => p.id === 'wilmington-property-tour-reel');
  assert.ok(estateReel);
  assert.equal(
    estateReel.videoUrl,
    '/assets/aistudio/a38ebb9d-8cad-4bb3-9dcf-5ae775547054_960869da.mp4'
  );
  assert.equal(estateReel.durationSec, 27);
  assert.equal(estateReel.aspectRatio, '9:16');
  assert.ok(estateReel.summary.includes('$349,000'));
});

test('getActiveChapter resolves chapter transitions accurately', () => {
  const bayview = PORTFOLIO_PROJECTS.find((p) => p.id === 'bayview-bluff-estate');
  assert.ok(bayview);
  assert.equal(bayview.location, 'Wilmington, NC');
  assert.equal(bayview.durationSec, 40);
  const chapters = bayview.chapters;
  assert.equal(getActiveChapter(chapters, 0).id, 'ch-1');
  assert.equal(getActiveChapter(chapters, 13).id, 'ch-1');
  assert.equal(getActiveChapter(chapters, 14).id, 'ch-2');
  assert.equal(getActiveChapter(chapters, 28).id, 'ch-3');
});

test('getAdjacentProject wraps around forward and backward', () => {
  const first = PORTFOLIO_PROJECTS[0];
  const last = PORTFOLIO_PROJECTS[PORTFOLIO_PROJECTS.length - 1];

  assert.equal(getAdjacentProject(PORTFOLIO_PROJECTS, last.id, 'next')?.id, first.id);
  assert.equal(getAdjacentProject(PORTFOLIO_PROJECTS, first.id, 'prev')?.id, last.id);
});
