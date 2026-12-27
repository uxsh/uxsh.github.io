import { useState } from 'react';
import { Code2, Play } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface FeaturedHeroProps {
  project: ProjectItem;
  onLaunchDemo: (project: ProjectItem) => void;
}

/**
 * MODULAR BLOCK: FEATURED HERO BANNER
 * Showcases your flagship project (`FEATURED_PROJECT` in src/data/portfolioData.ts).
 * Uses a dark gradient scrim over the artwork so text always passes high contrast.
 */
export function FeaturedHero({ project, onLaunchDemo }: FeaturedHeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      aria-label={`Featured project ${project.title}`}
      className="relative rounded-xl overflow-hidden border border-light-outline-variant/40 dark:border-dark-outline-variant/40 min-h-64 sm:min-h-72 flex flex-col justify-end p-gutter-lg sm:p-gutter-xl"
    >
      {!imgError ? (
        <img
          src={project.imageUrl}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#1d1b3a] via-[#13121b] to-[#2e2766]"
        />
      )}

      {/* Measured contrast scrim matching mobile (bottom-up) & desktop (left-to-right) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-dark-surface-container-lowest/95 via-dark-surface-container-lowest/75 to-transparent"
      />

      <div className="relative z-10 max-w-lg flex flex-col gap-gutter-sm sm:gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="liquid-glass inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-high/80 backdrop-blur-md border border-dark-outline-variant/40 whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-live shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              Live
            </span>
          </span>
          <span className="liquid-glass inline-flex items-center px-gutter-sm sm:px-gutter-md py-gutter-xs rounded-full bg-dark-surface-container-high/80 backdrop-blur-md border border-dark-outline-variant/40 font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums whitespace-nowrap">
            {project.badgeText}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-dark-on-surface text-balance">
            {project.title}
          </h1>
          <p className="font-body text-body-md sm:text-body-lg text-dark-on-surface-variant text-pretty">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs sm:pt-0">
          <button
            type="button"
            onClick={() => onLaunchDemo(project)}
            className="liquid-glass inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-120 ease-out hover:opacity-90 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <Play className="w-4 h-4 fill-current shrink-0" aria-hidden="true" />
            <span>Demo</span>
          </button>

          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-dark-surface-container-high/80 backdrop-blur-md text-light-on-surface dark:text-dark-on-surface font-label text-label-lg border border-dark-outline-variant/50 whitespace-nowrap shrink-0 hover:bg-dark-surface-container-highest transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dark-primary"
          >
            <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
