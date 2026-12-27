import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

/**
 * MODULAR BLOCK: SPATIAL ATMOSPHERIC BACKDROP
 * Fixed ambient wallpaper behind the frosted glass portfolio window.
 * To swap the background image, update `PROFILE.backdropUrl` in src/data/portfolioData.ts.
 */
export function SpatialBackdrop() {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const previousBackdrop = root.style.getPropertyValue('--spatial-backdrop-image');
    root.style.setProperty(
      '--spatial-backdrop-image',
      imgError ? 'none' : `url("${PROFILE.backdropUrl}")`,
    );

    return () => {
      if (previousBackdrop) {
        root.style.setProperty('--spatial-backdrop-image', previousBackdrop);
      } else {
        root.style.removeProperty('--spatial-backdrop-image');
      }
    };
  }, [imgError]);

  return (
    <div className="no-print pointer-events-none select-none" aria-hidden="true">
      {!imgError ? (
        <img
          src={PROFILE.backdropUrl}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="fixed inset-0 w-screen h-screen object-cover opacity-75 lg:opacity-80"
        />
      ) : (
        <div className="fixed inset-0 bg-gradient-to-br from-light-surface-container-high via-light-background to-light-secondary-container/40 dark:from-[#0d0c16] dark:via-[#17152c] dark:to-[#13121b]" />
      )}
      <div className="fixed inset-0 bg-light-surface/22 dark:bg-dark-surface/35 backdrop-blur-[3px]" />
    </div>
  );
}
