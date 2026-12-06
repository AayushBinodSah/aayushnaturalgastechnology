import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  fallbackMode?: 'logo' | 'photo';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  fallbackMode = 'photo',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (fallbackMode === 'logo') {
      return (
        <div className="inline-flex items-center gap-2.5 py-1">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#006c4a] text-white shrink-0">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <span className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-[#0b1c30] whitespace-nowrap">
            {fallbackTitle || 'Aayush Natural Gas Technology'}
          </span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0b1c30] via-[#132844] to-[#005137] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="h-9 w-9 text-emerald-400 mb-2.5 shrink-0" />
        <span className="font-heading text-sm font-bold text-white">
          {fallbackTitle || alt}
        </span>
        {fallbackSubtitle && (
          <span className="font-mono text-[11px] text-emerald-300 mt-1">
            {fallbackSubtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
