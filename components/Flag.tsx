import type { CountryCode } from '@/content/types';

/** Drawn, because Windows shows flag emoji as plain letters. */
export function Flag({ code, className = 'h-4 w-6' }: { code: CountryCode; className?: string }) {
  return (
    <svg viewBox="0 0 60 40" aria-hidden="true" className={`shrink-0 overflow-hidden rounded-[3px] ${className}`}>
      {code === 'ie' && (
        <>
          <rect width="20" height="40" fill="#00C862" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#FF8614" />
        </>
      )}
      {code === 'uk' && (
        <>
          <rect width="60" height="40" fill="#012169" />
          <path d="M0 0 60 40M60 0 0 40" stroke="#fff" strokeWidth="8" />
          <path d="M0 0 60 40M60 0 0 40" stroke="#C8102E" strokeWidth="3" />
          <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="13" />
          <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="8" />
        </>
      )}
    </svg>
  );
}
