import { Code2, FileText, Handshake, Home } from 'lucide-react';
import { PortfolioView } from '../data/portfolioData';

interface FloatingNavRailProps {
  activeView: PortfolioView;
  onSelectView: (view: PortfolioView) => void;
}

/**
 * MODULAR BLOCK: DETACHED FLOATING VERTICAL PILL RAIL (Desktop)
 * Navigates between Overview, Live AI Projects, Resume, and Work With Me screens.
 */
export function FloatingNavRail({
  activeView,
  onSelectView,
}: FloatingNavRailProps) {
  const navItems: {
    id: PortfolioView;
    label: string;
    icon: typeof Home;
  }[] = [
    { id: 'overview', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: Code2 },
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'work', label: 'Hire', icon: Handshake },
  ];

  return (
    <nav
      aria-label="Quick spatial sections"
      className="liquid-glass floating-nav-rail no-print hidden lg:flex flex-col items-center gap-gutter-sm p-gutter-sm rounded-full bg-light-surface-container-low/62 dark:bg-dark-surface-container-low/58 backdrop-blur-xl border border-light-outline-variant/40 dark:border-dark-outline-variant/40"
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectView(item.id)}
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
            title={item.label}
            className={`inline-flex items-center justify-center w-10 h-10 rounded-full transition-colors duration-120 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
              isActive
                ? 'liquid-glass bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                : 'bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high'
            }`}
          >
            <Icon className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}
