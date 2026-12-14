import type { PortfolioCategory, PortfolioProject, ReelChapter } from '../types/site';

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  category: PortfolioCategory
): PortfolioProject[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getCategoryCounts(
  projects: PortfolioProject[],
  categories: PortfolioCategory[]
): Record<PortfolioCategory, number> {
  const counts = {} as Record<PortfolioCategory, number>;
  for (const category of categories) {
    counts[category] =
      category === 'All'
        ? projects.length
        : projects.filter((project) => project.category === category).length;
  }
  return counts;
}

export function formatTimecode(totalSeconds: number): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(clamped / 60);
  const seconds = clamped % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function getActiveChapter(chapters: ReelChapter[], currentSec: number): ReelChapter {
  if (chapters.length === 0) {
    throw new Error('Portfolio project must contain at least one chapter.');
  }
  let active = chapters[0];
  for (const chapter of chapters) {
    if (currentSec >= chapter.startSec) {
      active = chapter;
    } else {
      break;
    }
  }
  return active;
}

export function getAdjacentProject(
  projects: PortfolioProject[],
  currentId: string,
  direction: 'next' | 'prev'
): PortfolioProject | null {
  if (projects.length === 0) return null;
  const idx = projects.findIndex((item) => item.id === currentId);
  if (idx === -1) return projects[0];
  const offset = direction === 'next' ? 1 : -1;
  const nextIndex = (idx + offset + projects.length) % projects.length;
  return projects[nextIndex];
}
