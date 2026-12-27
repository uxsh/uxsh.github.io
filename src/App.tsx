import { useEffect, useState } from 'react';
import { BrowserTopBar } from './components/BrowserTopBar';
import { FeaturedHero } from './components/FeaturedHero';
import { FloatingNavRail } from './components/FloatingNavRail';
import { MobileBottomDock } from './components/MobileBottomDock';
import { MobileHeader } from './components/MobileHeader';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsView } from './components/ProjectsView';
import { ResumeView } from './components/ResumeView';
import { RightRail } from './components/RightRail';
import { Sidebar } from './components/Sidebar';
import { SpatialBackdrop } from './components/SpatialBackdrop';
import { WorkView } from './components/WorkView';
import {
  FEATURED_PROJECT,
  PortfolioView,
  ProjectItem,
  PROJECTS,
} from './data/portfolioData';

const THEME_STORAGE_KEY = 'portfolio_theme_v2';

/**
 * ============================================================================
 * MAIN APPLICATION SHELL
 * ----------------------------------------------------------------------------
 * Renders one single source of truth responsively across mobile, tablet, and
 * desktop — matching the desktop spatial glass layout at every breakpoint.
 * Edit portfolio content in `src/data/portfolioData.ts` and theme tokens in
 * `src/index.css`.
 * ============================================================================
 */
export default function App() {
  /* Navigation history stack powering the floating browser bar < > buttons */
  const [history, setHistory] = useState<PortfolioView[]>(['overview']);
  const [historyIndex, setHistoryIndex] = useState(0);
  const activeView = history[historyIndex];

  /* Project detail modal */
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  /* Dark / Light mode toggle (defaults to dark, matching the design export) */
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light') return false;
      if (saved === 'dark') return true;
    } catch {
      // Ignore storage access errors
    }
    return true;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  }, [isDark]);

  const navigateTo = (view: PortfolioView) => {
    if (view !== activeView) {
      const nextHistory = history.slice(0, historyIndex + 1);
      nextHistory.push(view);
      setHistory(nextHistory);
      setHistoryIndex(nextHistory.length - 1);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (historyIndex > 0) setHistoryIndex((idx) => idx - 1);
  };

  const handleForward = () => {
    if (historyIndex < history.length - 1) setHistoryIndex((idx) => idx + 1);
  };

  /* Dynamic build count derived from actual data (featured + grid projects) */
  const totalLiveBuilds = 1 + PROJECTS.length;

  return (
    <>
      {/* MODULAR BLOCK: Atmospheric Backdrop */}
      <SpatialBackdrop />

      {/* Fixed desktop navigation stays anchored to the viewport while scrolling */}
      <FloatingNavRail
        activeView={activeView}
        onSelectView={(view) => navigateTo(view)}
      />

      <div className="relative min-h-screen w-full flex flex-col items-center lg:justify-start p-gutter-md lg:p-gutter-lg pb-24 lg:pb-gutter-lg overflow-x-hidden">
      {/* MODULAR BLOCK: Floating Spatial Browser Bar (All Devices) */}
      <BrowserTopBar
        activeView={activeView}
        canGoBack={historyIndex > 0}
        canGoForward={historyIndex < history.length - 1}
        onBack={handleBack}
        onForward={handleForward}
        onOpenWorkView={() => navigateTo('work')}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      {/* Mobile / Tablet Compact Identity Header */}
      <div className="relative z-10 w-full max-w-6xl mb-gutter-md lg:hidden">
        <MobileHeader
          onOpenWorkView={() => navigateTo('work')}
          isWorkActive={activeView === 'work'}
        />
      </div>

      {/* Main Spatial Stage: Detached Pill Rail + Frosted Glass Application Window */}
      <div className="relative z-10 w-full max-w-6xl flex items-center lg:items-stretch gap-gutter-md lg:min-h-[calc(100vh-7.125rem)]">
        <div className="hidden lg:block w-14 shrink-0" aria-hidden="true" />

        {/* Consistent Frosted Glass Application Window across mobile, tablet, and desktop */}
        <div className="liquid-glass flex-1 min-w-0 rounded-xl bg-light-surface-container-low/65 dark:bg-dark-surface-container-low/62 backdrop-blur-xl border border-light-outline-variant/40 dark:border-dark-outline-variant/40 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* MODULAR BLOCK: Desktop Left Translucent Sidebar */}
          <Sidebar
            activeView={activeView}
            onSelectView={(view) => navigateTo(view)}
          />

          {/* Main Workspace Area */}
          <main className="lg:col-span-9 p-gutter-md sm:p-gutter-lg flex flex-col gap-gutter-md lg:gap-gutter-lg min-w-0">
            {/* Desktop Action Header (clean right-aligned quick actions, no filter chips) */}
            <header className="no-print hidden lg:flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => navigateTo('resume')}
                aria-current={activeView === 'resume' ? 'page' : undefined}
                className={`liquid-glass inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full backdrop-blur-md font-label text-label-lg border whitespace-nowrap shrink-0 transition-colors duration-120 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                  activeView === 'resume'
                    ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface border-transparent'
                    : 'bg-light-surface-container-high/68 dark:bg-dark-surface-container-high/58 text-light-on-surface dark:text-dark-on-surface border-light-outline-variant/50 dark:border-dark-outline-variant/50 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest'
                }`}
              >
                Resume
              </button>
              <button
                type="button"
                onClick={() => navigateTo('work')}
                aria-current={activeView === 'work' ? 'page' : undefined}
                className={`liquid-glass inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full font-label text-label-lg border whitespace-nowrap shrink-0 transition-all duration-120 ease-out active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                  activeView === 'work'
                    ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface border-transparent'
                    : 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:opacity-90'
                }`}
              >
                Work With Me
              </button>
            </header>

            {/* VIEW 1: OVERVIEW (Unified structure across mobile, tablet, and desktop) */}
            {activeView === 'overview' && (
              <div className="animate-panel-fade grid grid-cols-1 xl:grid-cols-12 gap-gutter-md lg:gap-gutter-lg">
                {/* Center Column */}
                <div className="xl:col-span-8 flex flex-col gap-gutter-md lg:gap-gutter-lg min-w-0">
                  {/* Featured Hero Banner */}
                  <FeaturedHero
                    project={FEATURED_PROJECT}
                    onLaunchDemo={setSelectedProject}
                  />

                  {/* Live AI Projects Section */}
                  <section
                    aria-label="Live AI projects"
                    className="flex flex-col gap-gutter-md"
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <h2 className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        Featured Projects
                      </h2>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums whitespace-nowrap">
                        {totalLiveBuilds} LIVE BUILDS
                      </span>
                    </div>

                    {/* Consistent Project Grid: 1-col mobile, 2-col tablet, 3-col desktop */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
                      {PROJECTS.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onOpen={setSelectedProject}
                        />
                      ))}
                    </div>
                  </section>
                </div>

                {/* Right Rail (Core Stack, Highlights, Work With Me) — visible on ALL screen sizes */}
                <RightRail
                  onSelectView={(view) => navigateTo(view)}
                  onOpenWorkModal={() => navigateTo('work')}
                />
              </div>
            )}

            {/* VIEW 2: EXPANDED PROJECTS DIRECTORY */}
            {activeView === 'projects' && (
              <ProjectsView onOpenProject={setSelectedProject} />
            )}

            {/* VIEW 3: EDUCATION & RESUME */}
            {activeView === 'resume' && (
              <ResumeView onOpenWorkModal={() => navigateTo('work')} />
            )}

            {/* VIEW 4: WORK WITH ME (Full Screen) */}
            {activeView === 'work' && (
              <WorkView />
            )}
          </main>
        </div>
      </div>

      {/* Mobile / Tablet Floating Bottom Pill Dock */}
      <MobileBottomDock
        activeView={activeView}
        onSelectView={(view) => navigateTo(view)}
      />

      {/* Interactive Project Preview Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onBuildSimilar={() => navigateTo('work')}
      />
      </div>
    </>
  );
}
