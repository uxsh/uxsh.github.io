import { Code2, FileText, Handshake, Home } from 'lucide-react';
import { PortfolioView } from '../data/portfolioData';

interface MobileBottomDockProps {
  activeView: PortfolioView;
  onSelectView: (view: PortfolioView) => void;
}

/**
 * MODULAR BLOCK: FLOATING MOBILE & TABLET BOTTOM PILL DOCK
 * Switches between Home, Projects, Resume, and Work screens.
 */
export function MobileBottomDock({
  activeView,
  onSelectView,
}: MobileBottomDockProps) {
  const dockItems: {
    id: PortfolioView;
    label: string;
    icon: typeof Home;
  }[] = [
    { id: 'overview', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: Code2 },
    { id: 'resume', label: 'Resume', icon: FileText },
    { id: 'work', label: 'Work', icon: Handshake },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="liquid-glass no-print lg:hidden fixed bottom-gutter-md left-gutter-md right-gutter-md z-30 grid grid-cols-4 gap-1 p-1.5 rounded-full bg-light-surface-container-low/70 dark:bg-dark-surface-container-low/70 backdrop-blur-xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50"
    >
      {dockItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeView === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectView(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-gutter-xs px-2 sm:px-gutter-md py-1.5 sm:py-gutter-sm rounded-full font-label text-[11px] sm:text-label-sm whitespace-nowrap cursor-pointer transition-colors duration-120 ease-out min-h-[44px] ${
              isActive
                ? 'liquid-glass bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high/50 dark:hover:bg-dark-surface-container-high/50'
            }`}
          >
            <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
            
          </button>
        );
      })}
    </nav>
  );
}
