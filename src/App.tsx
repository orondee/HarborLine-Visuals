import { useEffect, useState } from 'react';
import { PORTFOLIO_PROJECTS } from './data/portfolio';
import type { PageRoute, PortfolioProject } from './types/site';
import { getAdjacentProject } from './utils/portfolio';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { InboxPage } from './pages/InboxPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PricingPage } from './pages/PricingPage';
import { ServicesPage } from './pages/ServicesPage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'services',
  'portfolio',
  'pricing',
  'about',
  'contact',
  'inbox',
];

function resolveInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace('#', '').trim().toLowerCase() as PageRoute;
  return VALID_ROUTES.includes(hash) ? hash : 'home';
}

function mapCategoryToProjectType(category: PortfolioProject['category']): string {
  switch (category) {
    case 'Waterfront':
    case 'Luxury Walkthroughs':
      return 'Luxury Real Estate Video Editing';
    case 'Modern Residential':
      return 'Standard Property Walkthrough Editing';
    case 'Commercial':
      return 'Promotional Property Videos';
    case 'Short-Form Ads':
      return 'Social Media Property Reels';
    default:
      return 'Custom Editing Packages';
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>(resolveInitialRoute);
  const [activeVideoProject, setActiveVideoProject] = useState<PortfolioProject | null>(null);
  const [preselectedProjectType, setPreselectedProjectType] = useState<string | undefined>(
    undefined
  );

  const PAGE_TITLES: Record<PageRoute, string> = {
    home: 'HarborLine Visuals | Real Estate Video Editing Studio',
    services: 'Services | HarborLine Visuals',
    portfolio: 'Portfolio | HarborLine Visuals',
    pricing: 'Pricing | HarborLine Visuals',
    about: 'About Us | HarborLine Visuals',
    contact: 'Contact & Project Inquiry | HarborLine Visuals',
    inbox: 'Studio Inbox | HarborLine Visuals',
  };

  // Sync browser hash navigation (back/forward buttons)
  useEffect(() => {
    const onHashChange = () => {
      setActivePage(resolveInitialRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  const navigateTo = (page: PageRoute) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const targetHash = `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleInquireService = (projectType: string) => {
    setPreselectedProjectType(projectType);
    navigateTo('contact');
  };

  const handleInquireSimilarProject = (project: PortfolioProject) => {
    setActiveVideoProject(null);
    setPreselectedProjectType(mapCategoryToProjectType(project.category));
    navigateTo('contact');
  };

  const handleSelectAdjacentVideo = (direction: 'next' | 'prev') => {
    if (!activeVideoProject) return;
    const next = getAdjacentProject(PORTFOLIO_PROJECTS, activeVideoProject.id, direction);
    if (next) {
      setActiveVideoProject(next);
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-white text-[#202B35]">
      <Navbar
        activePage={activePage}
        onNavigate={navigateTo}
        onRequestQuote={() => navigateTo('contact')}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenProject={setActiveVideoProject}
            onInquireService={handleInquireService}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage
            onInquireService={handleInquireService}
            onStartProject={() => navigateTo('contact')}
          />
        )}

        {activePage === 'portfolio' && (
          <PortfolioPage
            onOpenProject={setActiveVideoProject}
            onStartProject={() => navigateTo('contact')}
          />
        )}

        {activePage === 'pricing' && (
          <PricingPage
            onSelectPackage={handleInquireService}
            onStartProject={() => navigateTo('contact')}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onNavigateContact={() => navigateTo('contact')}
            onNavigatePortfolio={() => navigateTo('portfolio')}
          />
        )}

        {activePage === 'contact' && (
          <ContactPage preselectedProjectType={preselectedProjectType} />
        )}

        {activePage === 'inbox' && <InboxPage />}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectServiceQuote={handleInquireService}
      />

      <VideoPlayerModal
        project={activeVideoProject}
        onClose={() => setActiveVideoProject(null)}
        onSelectProject={handleSelectAdjacentVideo}
        onInquireSimilar={handleInquireSimilarProject}
      />
      </div>
    </ErrorBoundary>
  );
}
