import { useState, type ReactNode } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ProjectImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  fallbackHint?: string;
  fallbackNode?: ReactNode;
}

/**
 * Lazy-loaded project image with a clean fallback surface when local placeholder
 * image files have not been added yet (prevents broken image icons or console noise).
 */
export function ProjectImage({
  src,
  alt,
  className = 'h-full w-full object-cover',
  fallbackLabel = 'Preview Pending',
  fallbackHint,
  fallbackNode,
}: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    if (fallbackNode) {
      return <>{fallbackNode}</>;
    }

    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#121620] via-[#0C0F16] to-[#080A0F] p-5 text-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#E2B86B]/80">
          <ImageIcon className="h-5 w-5" />
        </span>
        <p className="mt-3 font-mono text-[11px] tracking-[0.16em] text-[#D1D5DB] uppercase">
          {fallbackLabel}
        </p>
        {fallbackHint && (
          <p className="mt-1.5 max-w-[24ch] text-[11px] leading-relaxed text-[#6B7280]">
            {fallbackHint}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
