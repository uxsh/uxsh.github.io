import { useEffect, useState } from 'react';
import { Code2, Play, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBuildSimilar: (projectTitle: string) => void;
}

type ModalTab = 'overview' | 'architecture' | 'sandbox';

/**
 * MODULAR BLOCK: INTERACTIVE PROJECT PREVIEW MODAL
 * Responsive dialog (bottom sheet on mobile, centered window on desktop).
 * Lets visitors inspect overview, architecture highlights, and interactive sample traces.
 */
export function ProjectModal({
  project,
  onClose,
  onBuildSimilar,
}: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [sampleIndex, setSampleIndex] = useState(0);
  const [runCount, setRunCount] = useState(0);

  useEffect(() => {
    setActiveTab('overview');
    setSampleIndex(0);
    setRunCount(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  if (!project) return null;

  const currentSample =
    project.sandboxSamples[sampleIndex] ?? project.sandboxSamples[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-gutter-md sm:p-gutter-lg bg-dark-surface-container-lowest/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="liquid-glass animate-modal-enter w-full max-w-xl max-h-[90vh] overflow-y-auto p-gutter-lg sm:p-gutter-xl rounded-xl bg-light-surface-container-low/85 dark:bg-dark-surface-container-low/85 backdrop-blur-2xl border border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex flex-col gap-gutter-md"
      >
        {/* Modal Top Row */}
        <div className="flex items-center justify-between gap-gutter-sm">
          <span className="liquid-glass inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
            <span className="w-2 h-2 rounded-full bg-live shrink-0" aria-hidden="true" />
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
              Live
            </span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project preview"
            className="liquid-glass inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-120 ease-out cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Title & Metric */}
        <div className="flex items-start justify-between gap-gutter-sm">
          <div>
            <h2
              id="project-modal-title"
              className="font-headline text-headline-lg-mobile sm:text-headline-md text-light-on-surface dark:text-dark-on-surface"
            >
              {project.title}
            </h2>
            <p className="font-mono text-mono-sm text-light-primary dark:text-dark-primary mt-1">
              {project.stackFull.join(' · ')}
            </p>
          </div>
          <span className="liquid-glass px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface tabular-nums whitespace-nowrap shrink-0">
            {project.badgeText}
          </span>
        </div>

        {/* Segmented Modal Tabs */}
        <div
          role="tablist"
          aria-label="Project details"
          className="liquid-glass inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container-high/58 dark:bg-dark-surface-container-high/58 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 self-start"
        >
          {(
            [
              { id: 'overview', label: 'Overview' },
              { id: 'architecture', label: 'Architecture' },
              { id: 'sandbox', label: 'Sample Trace' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-gutter-md py-1.5 rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-120 ease-out cursor-pointer ${
                activeTab === tab.id
                  ? 'liquid-glass bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="flex flex-col gap-gutter-md">
            <div className="relative h-40 w-full rounded-lg overflow-hidden border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
              <img
                src={project.imageUrl}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="font-body text-body-md sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {project.modalDescription}
            </p>
          </div>
        )}

        {activeTab === 'architecture' && (
          <ul className="liquid-glass flex flex-col gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container/58 dark:bg-dark-surface-container/58 border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
            {project.architectureHighlights.map((highlight) => (
              <li
                key={highlight}
                className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface flex items-start gap-2.5"
              >
                <span
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-light-primary dark:bg-dark-primary shrink-0"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {activeTab === 'sandbox' && currentSample && (
          <div className="liquid-glass flex flex-col gap-gutter-sm p-gutter-md rounded-lg bg-light-surface-container/68 dark:bg-dark-surface-container/68 border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
            {project.sandboxSamples.length > 1 && (
              <div className="flex flex-wrap items-center gap-gutter-xs pb-gutter-xs">
                {project.sandboxSamples.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSampleIndex(idx);
                      setRunCount((c) => c + 1);
                    }}
                    className={`px-gutter-sm py-1 rounded-full font-mono text-mono-sm cursor-pointer border transition-colors duration-120 ease-out ${
                      sampleIndex === idx
                        ? 'liquid-glass bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container border-transparent'
                        : 'bg-transparent text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant/40 dark:border-dark-outline-variant/40'
                    }`}
                  >
                    Case {idx + 1}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Sample Query
              </span>
              <p className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
                {currentSample.prompt}
              </p>
            </div>

            <div
              key={`${project.id}-${sampleIndex}-${runCount}`}
              className="animate-panel-fade flex flex-col gap-2 pt-gutter-xs border-t border-light-outline-variant/25 dark:border-dark-outline-variant/25"
            >
              {currentSample.steps.map((step) => (
                <div
                  key={step.label}
                  className="flex items-start justify-between gap-gutter-sm text-body-md"
                >
                  <div className="min-w-0">
                    <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                      {step.label}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {' '}
                      — {step.detail}
                    </span>
                  </div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums shrink-0">
                    {step.duration}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-gutter-xs border-t border-light-outline-variant/25 dark:border-dark-outline-variant/25 flex flex-col gap-1">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Output Summary
                </span>
                <span className="font-mono text-mono-sm text-light-primary dark:text-dark-primary tabular-nums">
                  {currentSample.metric}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {currentSample.output}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setRunCount((c) => c + 1)}
              className="liquid-glass self-start inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-sm border border-light-outline-variant/40 dark:border-dark-outline-variant/40 hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
              <span>Replay Trace</span>
            </button>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-xs">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface"
          >
            <Code2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>View Source</span>
          </a>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={onClose}
              className="liquid-glass px-gutter-lg py-gutter-sm rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-lg whitespace-nowrap cursor-pointer hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-120 ease-out"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBuildSimilar(project.title);
              }}
              className="liquid-glass px-gutter-lg py-gutter-sm rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg whitespace-nowrap cursor-pointer hover:opacity-90 transition-opacity duration-120 ease-out"
            >
              Build Something Similar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
