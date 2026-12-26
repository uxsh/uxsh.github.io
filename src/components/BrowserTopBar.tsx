import { ChevronLeft, ChevronRight, Lock, Moon, Sun } from 'lucide-react';
import { PortfolioView, PROFILE } from '../data/portfolioData';

interface BrowserTopBarProps {
  activeView: PortfolioView;
  canGoBack: boolean;
  canGoForward: boolean;
  onBack: () => void;
  onForward: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const VIEW_SLUGS: Record<PortfolioView, string> = {
  overview: '/home',
  projects: '/projects',
  resume: '/resume',
  work: '/work',
};

/**
 * MODULAR BLOCK: FLOATING TOP SPATIAL BROWSER BAR (All Devices)
 * Single sleek glass capsule across mobile, tablet, and desktop.
 * On narrow mobile screens, the availability pill sits gracefully inside
 * MobileHeader right below so this address bar stays slim and natural.
 */
export function BrowserTopBar({
  activeView,
  canGoBack,
  canGoForward,
  onBack,
  onForward,
  isDark,
  onToggleTheme,
}: BrowserTopBarProps) {
  return (
    <div className="no-print relative z-10 flex w-full max-w-6xl mb-gutter-sm sm:mb-gutter-md items-center justify-between gap-gutter-xs sm:gap-gutter-md px-gutter-sm sm:px-gutter-md py-gutter-xs sm:py-gutter-sm rounded-full bg-light-surface-container-low/75 dark:bg-dark-surface-container-low/70 backdrop-blur-2xl border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
      {/* Back / Forward Navigation History */}
      <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
        <button
          type="button"
          onClick={onBack}
          disabled={!canGoBack}
          aria-label="Go back"
          className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-light-surface-container-high/80 dark:bg-dark-surface-container-high/70 text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-120 ease-out hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onForward}
          disabled={!canGoForward}
          aria-label="Go forward"
          className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-light-surface-container-high/80 dark:bg-dark-surface-container-high/70 text-light-on-surface-variant dark:text-dark-on-surface-variant transition-colors duration-120 ease-out hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Centered Dynamic Address Pill */}
      <div className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 sm:gap-gutter-sm px-2.5 sm:px-gutter-lg py-1 sm:py-gutter-xs rounded-full bg-light-surface-container-high/60 dark:bg-dark-surface-container-high/60 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 min-w-0">
        <Lock
          className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-light-primary dark:text-dark-primary shrink-0"
          aria-hidden="true"
        />
        <span className="font-mono text-[11px] sm:text-mono-sm text-light-on-surface dark:text-dark-on-surface truncate">
          {PROFILE.domain}
          {VIEW_SLUGS[activeView]}
        </span>
      </div>

      {/* Right Zone: Theme Toggle (+ Availability Pill on sm+) */}
      <div className="flex items-center gap-gutter-sm shrink-0">
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="inline-flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/60 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-120 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          {isDark ? (
            <Sun className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Moon className="w-3.5 h-3.5" aria-hidden="true" />
          )}
        </button>

        <span className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-high/70 dark:bg-dark-surface-container-high/60 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 whitespace-nowrap shrink-0">
          {PROFILE.showLiveDot && (
            <span className="w-2 h-2 rounded-full bg-live shrink-0" aria-hidden="true" />
          )}
          <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
            {PROFILE.availabilityText}
          </span>
        </span>
      </div>
    </div>
  );
}
