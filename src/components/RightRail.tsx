import { ArrowRight } from 'lucide-react';
import {
  CORE_STACK,
  HIGHLIGHTS,
  PortfolioView,
  PROFILE,
} from '../data/portfolioData';

interface RightRailProps {
  onSelectView: (view: PortfolioView) => void;
  onOpenWorkModal: () => void;
}

/**
 * MODULAR BLOCK: RIGHT RAIL (Desktop Overview)
 * Displays Core Stack tags, Highlights & Credentials, and the Work With Me CTA card.
 * Edit `CORE_STACK`, `HIGHLIGHTS`, and `PROFILE` in src/data/portfolioData.ts.
 */
export function RightRail({ onSelectView, onOpenWorkModal }: RightRailProps) {
  return (
    <div className="xl:col-span-4 grid grid-cols-1 md:grid-cols-2 xl:flex xl:flex-col gap-gutter-md lg:gap-gutter-lg">
      {/* Core Stack */}
      <section className="liquid-glass p-gutter-md rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col gap-gutter-sm">
        <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
          Core Stack
        </h2>
        <div className="flex flex-wrap gap-gutter-xs">
          {CORE_STACK.map((tech) => (
            <span
              key={tech}
              className="liquid-glass px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-high/68 dark:bg-dark-surface-container-high/58 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Highlights & Credentials */}
      <section className="liquid-glass p-gutter-md rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            Highlights
          </h2>
          <button
            type="button"
            onClick={() => onSelectView('resume')}
            className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline cursor-pointer whitespace-nowrap"
          >
            Full Resume
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.id}
              className="liquid-glass flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container-high/38 dark:bg-dark-surface-container-high/30"
            >
              <div className="min-w-0">
                <p className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                  {item.title}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {item.subtitle}
                </p>
              </div>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums whitespace-nowrap shrink-0">
                {item.period}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Work With Me Card */}
      <article className="liquid-glass md:col-span-2 xl:col-span-1 p-gutter-lg rounded-xl bg-light-primary-container/15 dark:bg-dark-primary-container/25 backdrop-blur-xl border border-light-primary/35 dark:border-dark-primary/40 flex flex-col justify-between gap-gutter-md">
        <header className="flex flex-col gap-gutter-xs">
          <h2 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
            {PROFILE.workCardTitle}
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {PROFILE.workCardCopy}
          </p>
        </header>
        <footer className="flex items-center gap-gutter-sm">
          <button
            type="button"
            onClick={onOpenWorkModal}
            className="liquid-glass w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 active:scale-[0.99] transition-all duration-120 ease-out cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span>{PROFILE.workCardButton}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </footer>
      </article>
    </div>
  );
}
