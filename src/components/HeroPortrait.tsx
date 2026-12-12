import { useState } from 'react';
import { PORTRAIT_IMAGE_PATH, PROFILE } from '../data/portfolioData';

export function HeroPortrait() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <figure
      data-testid="hero-portrait"
      className="relative flex h-full min-h-[420px] w-full flex-col overflow-hidden rounded-2xl border border-[#262B36] bg-[#0D1016] lg:min-h-[470px]"
    >
      {imageFailed ? (
        <div className="flex h-full min-h-[420px] flex-1 flex-col items-center justify-center bg-gradient-to-b from-[#141822] to-[#080A0F] p-8 text-center">
          <span className="font-display text-5xl font-semibold text-[#F2B705]">
            SK
          </span>
          <p className="mt-3 text-sm font-medium text-[#F5F4F0]">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#9AA1B2]">{PROFILE.role}</p>
        </div>
      ) : (
        <img
          src={PORTRAIT_IMAGE_PATH}
          alt={`Editorial portrait of ${PROFILE.fullName}`}
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="h-full w-full flex-1 object-cover object-[50%_18%] contrast-[1.03] saturate-[0.94]"
        />
      )}

      {/* Measured contrast scrim for crisp bottom editorial caption */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#060709]/95 via-[#060709]/55 to-transparent"
      />

      <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div>
          <p className="font-display text-2xl font-semibold leading-tight text-[#F5F4F0]">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 text-xs text-[#D6D9E0]">
            {PROFILE.role} · {PROFILE.location}
          </p>
        </div>
        <span className="font-mono-tabular text-xs font-medium text-[#F2B705] whitespace-nowrap shrink-0">
          M.Tech ’26
        </span>
      </figcaption>
    </figure>
  );
}
