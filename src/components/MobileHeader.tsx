import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface MobileHeaderProps {
  onOpenWorkView: () => void;
  isWorkActive: boolean;
}

/**
 * MODULAR BLOCK: MOBILE & TABLET COMPACT IDENTITY BAR
 * Displays avatar, name, role, and the availability badge on mobile (< sm) so
 * the browser address bar above stays sleek and single-line. On tablet (sm–lg)
 * where the availability badge already sits in BrowserTopBar, shows the quick
 * Work With Me action button instead.
 */
export function MobileHeader({ onOpenWorkView, isWorkActive }: MobileHeaderProps) {
  const [avatarError, setAvatarError] = useState(false);
  const initials = PROFILE.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="liquid-glass no-print lg:hidden flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-surface-container-low/65 dark:bg-dark-surface-container-low/62 backdrop-blur-xl border border-light-outline-variant/40 dark:border-dark-outline-variant/40">
      <div className="flex items-center gap-gutter-sm min-w-0">
        {!avatarError ? (
          <img
            src={PROFILE.avatarUrl}
            alt={PROFILE.name}
            referrerPolicy="no-referrer"
            onError={() => setAvatarError(true)}
            className="w-9 h-9 rounded-full object-cover border border-light-outline-variant/40 dark:border-dark-outline-variant/40 shrink-0"
          />
        ) : (
          <div className="w-9 h-9 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center font-title text-label-sm shrink-0">
            {initials}
          </div>
        )}
        <div className="min-w-0">
          <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface truncate leading-tight">
            {PROFILE.name}
          </p>
          <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate leading-tight">
            {PROFILE.role}
          </p>
        </div>
      </div>

      {/* Availability pill on mobile (< sm) — pairs naturally with the single-row BrowserTopBar */}
      <button
        type="button"
        onClick={onOpenWorkView}
        className="liquid-glass sm:hidden inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-high/68 dark:bg-dark-surface-container-high/58 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 whitespace-nowrap shrink-0 cursor-pointer"
      >
        {PROFILE.showLiveDot && (
          <span className="w-2 h-2 rounded-full bg-live shrink-0" aria-hidden="true" />
        )}
        <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
          {PROFILE.availabilityText}
        </span>
      </button>

      {/* Tablet (sm–lg) action pill */}
      <button
        type="button"
        onClick={onOpenWorkView}
        aria-current={isWorkActive ? 'page' : undefined}
        className={`liquid-glass hidden sm:inline-flex items-center justify-center px-gutter-md py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-120 ease-out ${
          isWorkActive
            ? 'bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
            : 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container hover:opacity-90'
        }`}
      >
        Work With Me
      </button>
    </header>
  );
}
