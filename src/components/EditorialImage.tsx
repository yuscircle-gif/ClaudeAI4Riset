import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  aspectClassName?: string;
  fit?: 'cover' | 'contain';
}

export function EditorialImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  fit = 'cover',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0B172A] via-[#13233D] to-[#1E3354] p-6 text-slate-100 ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex items-center justify-between border-b border-white/15 pb-3 text-xs font-mono text-amber-300/90">
          <span>birudaun.my.id</span>
          <span>EDISI AKADEMIK</span>
        </div>
        <div className="my-auto py-4">
          <BookOpen className="mb-3 h-7 w-7 text-amber-400/90" aria-hidden="true" />
          <p className="font-editorial text-lg font-semibold leading-snug text-white">
            {fallbackTitle}
          </p>
          {fallbackSubtitle && (
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{fallbackSubtitle}</p>
          )}
        </div>
        <div className="border-t border-white/15 pt-3 text-[11px] font-mono text-slate-400">
          Scopus Q1–Q3 · Human-in-the-Loop Protocol
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#07101F] ${aspectClassName} ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
      />
    </div>
  );
}
