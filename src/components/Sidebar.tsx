import { useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  FileText,
  GraduationCap,
  Handshake,
  Home,
  LayoutGrid,
} from 'lucide-react';
import { PortfolioView, PROFILE } from '../data/portfolioData';

interface SidebarProps {
  activeView: PortfolioView;
  onSelectView: (view: PortfolioView) => void;
}

/**
 * MODULAR BLOCK: LEFT TRANSLUCENT SIDEBAR (Desktop)
 * Contains identity card, Workspace navigation links, Proof & Links,
 * and the bottom status/fresher card. All copy pulls from PROFILE in portfolioData.ts.
 */
export function Sidebar({ activeView, onSelectView }: SidebarProps) {
  const [avatarError, setAvatarError] = useState(false);

  const initials = PROFILE.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const workspaceItems: {
    id: PortfolioView;
    label: string;
    icon: typeof Home;
  }[] = [
    { id: 'overview', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: LayoutGrid },
    { id: 'resume', label: 'Resume', icon: GraduationCap },
    { id: 'work', label: 'Hire', icon: Handshake },
  ];

  return (
    <aside className="liquid-glass no-print hidden lg:flex lg:col-span-3 p-gutter-lg border-r border-light-outline-variant/30 dark:border-dark-outline-variant/30 bg-light-surface-container-lowest/30 dark:bg-dark-surface-container-lowest/22 flex-col justify-between gap-gutter-lg">
      <div className="flex flex-col gap-gutter-lg">
        {/* Engineer Identity */}
        <div className="flex items-center gap-gutter-md">
          {!avatarError ? (
            <img
              src={PROFILE.avatarUrl}
              alt={`${PROFILE.name} portrait`}
              referrerPolicy="no-referrer"
              onError={() => setAvatarError(true)}
              className="w-12 h-12 rounded-full object-cover border border-light-outline-variant/50 dark:border-dark-outline-variant/50 shrink-0"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center justify-center font-title text-title-md shrink-0">
              {initials}
            </div>
          )}
          <div className="min-w-0">
            <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
              {PROFILE.name}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
              {PROFILE.role}
            </p>
          </div>
        </div>

        {/* Primary Workspace Navigation */}
        <nav aria-label="Portfolio sections" className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant px-gutter-sm mb-gutter-xs">
            Workspace
          </span>
          {workspaceItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full font-label text-label-lg text-left transition-colors duration-120 ease-out whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                  isActive
                    ? 'liquid-glass bg-light-surface-container-high/90 dark:bg-dark-surface-container-high/80 text-light-on-surface dark:text-dark-on-surface'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high/50 dark:hover:bg-dark-surface-container-high/50'
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    isActive ? 'text-light-primary dark:text-dark-primary' : ''
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Proof & External Links */}
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant px-gutter-sm mb-gutter-xs">
            Proof &amp; Links
          </span>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high/50 dark:hover:bg-dark-surface-container-high/50 transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="flex items-center gap-gutter-sm whitespace-nowrap">
              <Code2 className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">{PROFILE.links.githubLabel}</span>
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onSelectView('resume')}
            className="flex items-center justify-between px-gutter-md py-gutter-sm rounded-full text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-high/50 dark:hover:bg-dark-surface-container-high/50 transition-colors duration-120 ease-out text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="flex items-center gap-gutter-sm whitespace-nowrap">
              <FileText className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span className="font-label text-label-lg">Resume PDF</span>
            </span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom Identity Status Card */}
      <div className="liquid-glass p-gutter-md rounded-lg bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col gap-gutter-sm">
        <div className="flex items-center gap-gutter-xs">
          {PROFILE.showLiveDot && (
            <span className="w-2 h-2 rounded-full bg-live shrink-0" aria-hidden="true" />
          )}
          <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
            {PROFILE.statusBadgeTitle}
          </span>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {PROFILE.statusBadgeCopy}
        </p>
      </div>
    </aside>
  );
}
