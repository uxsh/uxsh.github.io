import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  FEATURED_PROJECT,
  ProjectItem,
  PROJECTS,
} from '../data/portfolioData';
import { ProjectCard } from './ProjectCard';

interface ProjectsViewProps {
  onOpenProject: (project: ProjectItem) => void;
}

/**
 * MODULAR BLOCK: EXPANDED LIVE AI PROJECTS VIEW
 * Triggered from the sidebar/rail "Live AI Projects" item.
 * Lists all builds (including the featured project) with live text search.
 */
export function ProjectsView({ onOpenProject }: ProjectsViewProps) {
  const [query, setQuery] = useState('');

  const allBuilds = useMemo(() => [FEATURED_PROJECT, ...PROJECTS], []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allBuilds;
    return allBuilds.filter(
      (project) =>
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.stackFull.some((tech) => tech.toLowerCase().includes(q))
    );
  }, [allBuilds, query]);

  return (
    <section
      aria-label="All live AI projects"
      className="animate-panel-fade flex flex-col gap-gutter-lg"
    >
      <div className="liquid-glass flex flex-wrap items-center justify-between gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
        <div className="flex flex-col gap-gutter-xs max-w-xl">
          <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Projects
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Production prototypes and open-source tools across multi-agent orchestration, hybrid retrieval, and continuous LLM evaluation.
          </p>
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or stack..."
            aria-label="Search projects"
            className="liquid-glass w-full pl-10 pr-9 py-2 rounded-full bg-light-surface-container-high/68 dark:bg-dark-surface-container-high/68 border border-light-outline-variant/50 dark:border-dark-outline-variant/50 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/70 dark:placeholder:text-dark-on-surface-variant/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md items-stretch">
          {filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={onOpenProject}
            />
          ))}
        </div>
      ) : (
        <div className="liquid-glass p-gutter-xl rounded-xl bg-light-surface-container/50 dark:bg-dark-surface-container/42 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 flex flex-col items-center justify-center gap-gutter-sm text-center">
          <p className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
            No builds match your search
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Try clearing the search query to see all builds.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="liquid-glass mt-gutter-xs px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm cursor-pointer hover:opacity-90 transition-opacity duration-120 ease-out"
          >
            Show All Builds
          </button>
        </div>
      )}
    </section>
  );
}
