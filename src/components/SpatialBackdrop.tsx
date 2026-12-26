import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/**
 * MODULAR BLOCK: SPATIAL ATMOSPHERIC BACKDROP
 * Fixed ambient wallpaper behind the frosted glass portfolio window.
 * To swap the background image, update `PROFILE.backdropUrl` in src/data/portfolioData.ts.
 */
export function SpatialBackdrop() {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="no-print pointer-events-none select-none" aria-hidden="true">
      {!imgError ? (
        <img
          src={PROFILE.backdropUrl}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="fixed inset-0 w-full h-full object-cover opacity-55 lg:opacity-60"
        />
      ) : (
        <div className="fixed inset-0 bg-gradient-to-br from-light-surface-container-high via-light-background to-light-secondary-container/40 dark:from-[#0d0c16] dark:via-[#17152c] dark:to-[#13121b]" />
      )}
      <div className="fixed inset-0 bg-light-surface/40 dark:bg-dark-surface/65 backdrop-blur-sm" />
    </div>
  );
}
