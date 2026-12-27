import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

/**
 * MODULAR BLOCK: REUSABLE PROJECT CARD
 * Renders the exact same layout and data across mobile, tablet, and desktop.
 */
export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="liquid-glass group h-full rounded-xl bg-light-surface-container/66 dark:bg-dark-surface-container/58 backdrop-blur-lg border border-light-outline-variant/40 dark:border-dark-outline-variant/40 overflow-hidden flex flex-col justify-between transition-transform duration-120 ease-out hover:-translate-y-0.5">
      <div>
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Inspect ${project.title}`}
          className="relative block h-36 sm:h-32 w-full overflow-hidden text-left cursor-pointer"
        >
          {!imgError ? (
            <img
              src={project.imageUrl}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-light-secondary-container/40 via-light-surface-container-high to-light-surface-container-highest dark:from-dark-secondary-container/40 dark:via-dark-surface-container-high dark:to-dark-surface-container-lowest flex items-center justify-center">
              <Layers
                className="w-8 h-8 text-light-primary/60 dark:text-dark-primary/60"
                aria-hidden="true"
              />
            </div>
          )}
          <span
            className={`liquid-glass absolute top-gutter-sm right-gutter-sm px-gutter-sm py-gutter-xs rounded-full bg-dark-surface-container-lowest/80 backdrop-blur-md font-mono text-mono-sm tabular-nums whitespace-nowrap ${
              project.badgeTone === 'tertiary'
                ? 'text-dark-tertiary'
                : 'text-dark-primary'
            }`}
          >
            {project.badgeText}
          </span>
        </button>

        <div className="p-gutter-md flex flex-col gap-gutter-xs">
          <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            {project.title}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {project.description}
          </p>
        </div>
      </div>

      <div className="px-gutter-md pb-gutter-md flex items-center justify-between gap-gutter-sm">
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
          {project.stackShort}
        </span>
        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Open ${project.title} demo`}
          className="liquid-glass inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-high/68 dark:bg-dark-surface-container-high/65 text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:bg-light-primary-container dark:hover:bg-dark-primary-container hover:text-light-on-primary-container dark:hover:text-dark-on-primary-container transition-colors duration-120 ease-out shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
