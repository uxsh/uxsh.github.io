import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="liquid-glass flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
      <span className="liquid-glass inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shrink-0">
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex flex-col gap-1">
        <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface break-all hover:text-light-primary dark:hover:text-dark-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            {value}
          </a>
        ) : (
          <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface">
            {value}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * MODULAR BLOCK: WORK WITH ME VIEW
 * Shows direct contact details and social profiles without collecting form data.
 */
export function WorkView() {
  return (
    <section
      aria-label="Contact"
      className="animate-panel-fade flex flex-col gap-gutter-md lg:gap-gutter-lg"
    >
      <header className="liquid-glass p-gutter-lg sm:p-gutter-xl rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30">
        <h2 className="font-headline text-headline-lg-mobile sm:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
          Work With Me
        </h2>
        <p className="mt-gutter-xs max-w-2xl font-body text-body-md sm:text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
          I’m open to software engineering roles and project collaborations. Reach out through any of the channels below.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
        <ContactCard
          icon={Mail}
          label="Email"
          value={PROFILE.email}
          href={`mailto:${PROFILE.email}`}
        />
        <ContactCard
          icon={Phone}
          label="Phone"
          value={PROFILE.phone}
          href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
        />
        <ContactCard
          icon={MapPin}
          label="Location"
          value={PROFILE.location}
        />
        <a
          href={PROFILE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="liquid-glass inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shrink-0">
            <Linkedin className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1 flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              LinkedIn
            </span>
            <span className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface break-all">
              @0xshubhamsingh
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" aria-hidden="true" />
        </a>
        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="liquid-glass inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shrink-0">
            <Github className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1 flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              GitHub
            </span>
            <span className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface break-all">
              @uxsh
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" aria-hidden="true" />
        </a>
        <a
          href={PROFILE.links.x}
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass flex items-start gap-gutter-md p-gutter-lg rounded-xl bg-light-surface-container/58 dark:bg-dark-surface-container/50 border border-light-outline-variant/30 dark:border-dark-outline-variant/30 hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors duration-120 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="liquid-glass inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shrink-0">
            <X className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1 flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              X
            </span>
            <span className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface break-all">
              @theshubsingh
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
