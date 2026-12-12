import { useState } from 'react';
import { PORTRAIT_IMAGE_PATH, PROFILE } from '../data/portfolioData';

export function HeroPortrait() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <figure
      data-testid="hero-portrait"
      className="relative flex h-full min-h-[420px] w-full flex-col overflow-hidden rounded-[28px] bg-[#E8E8ED] shadow-[0_24px_48px_-24px_rgba(0,0,0,0.22)] lg:min-h-[470px]"
    >
      {imageFailed ? (
        <div className="flex h-full min-h-[420px] flex-1 flex-col items-center justify-center bg-[#F5F5F7] p-8 text-center">
          <span className="font-display text-5xl font-semibold text-[#0071E3]">
            SK
          </span>
          <p className="mt-3 text-sm font-semibold text-[#1D1D1F]">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#6E6E73]">{PROFILE.role}</p>
        </div>
      ) : (
        <img
          src={PORTRAIT_IMAGE_PATH}
          alt={`Editorial portrait of ${PROFILE.fullName}`}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="h-full w-full flex-1 object-cover object-[50%_18%]"
        />
      )}

      {/* Measured contrast scrim for crisp bottom caption */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 via-black/40 to-transparent"
      />

      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
        <div>
          <p className="font-display text-xl font-semibold leading-tight tracking-tight text-white">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-white/85">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>
        <span className="font-mono-tabular text-xs font-medium text-white/90 whitespace-nowrap shrink-0">
          M.Tech ’26
        </span>
      </figcaption>
    </figure>
  );
}
