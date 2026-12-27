import { Code2, Download } from 'lucide-react';
import {
  PROFILE,
  RESUME_ENTRIES,
  RESUME_INTRO,
  RESUME_SKILL_GROUPS,
} from '../data/portfolioData';

interface ResumeViewProps {
  onOpenWorkModal: () => void;
}

/**
 * MODULAR BLOCK: EDUCATION & RESUME VIEW
 * Edit `RESUME_INTRO`, `RESUME_ENTRIES`, and `RESUME_SKILL_GROUPS` inside
 * src/data/portfolioData.ts to customize your credentials.
 */
export function ResumeView({ onOpenWorkModal }: ResumeViewProps) {
  return (
    <section
      aria-label="Education and Resume"
      className="animate-panel-fade flex flex-col gap-gutter-md lg:gap-gutter-lg"
    >
      {/* Header Banner */}
      <div className="liquid-glass print-surface flex flex-wrap items-center justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
        <div className="flex flex-col gap-gutter-xs max-w-xl">
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Resume / CV
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {RESUME_INTRO}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-gutter-sm">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-glass inline-flex items-center justify-center gap-gutter-xs px-gutter-md sm:px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-lg border border-light-outline-variant/40 dark:border-dark-outline-variant/40 whitespace-nowrap hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-120 ease-out"
          >
            <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>GitHub Profile</span>
          </a>

          <a
            href={PROFILE.resumeUrl}
            download
            className="liquid-glass inline-flex items-center justify-center gap-gutter-xs px-gutter-md sm:px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-lg border border-light-outline-variant/40 dark:border-dark-outline-variant/40 whitespace-nowrap hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-120 ease-out cursor-pointer"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={onOpenWorkModal}
            className="liquid-glass inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg whitespace-nowrap hover:opacity-90 transition-opacity duration-120 ease-out cursor-pointer"
          >
            Work With Me
          </button>
        </div>
      </div>

      {/* Education & Achievements Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        {RESUME_ENTRIES.map((entry) => (
          <article
            key={entry.id}
            className="liquid-glass print-surface p-gutter-md sm:p-gutter-lg rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col gap-gutter-sm"
          >
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="min-w-0">
                <h3 className="font-title text-title-md sm:text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {entry.title}
                </h3>
                <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {entry.organization}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums whitespace-nowrap shrink-0">
                {entry.period}
              </span>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {entry.description}
            </p>

            <ul className="pt-gutter-xs flex flex-col gap-1.5 border-t border-light-outline-variant/25 dark:border-dark-outline-variant/25">
              {entry.highlights.map((bullet) => (
                <li
                  key={bullet}
                  className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface flex items-start gap-2"
                >
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-light-primary/70 dark:bg-dark-primary/70 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Technical Capabilities Grid */}
      <div className="liquid-glass print-surface p-gutter-md sm:p-gutter-lg rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col gap-gutter-md">
        <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
          Technical Capabilities
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md">
          {RESUME_SKILL_GROUPS.map((group) => (
            <div key={group.category} className="flex flex-col gap-gutter-xs">
              <p className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                {group.category}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
                {group.items.join(' · ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
