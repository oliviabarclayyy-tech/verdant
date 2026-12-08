import { useState } from 'react';
import { Compass } from 'lucide-react';
import { FILM_SCAN_CROP_SRCS } from '../config/siteConfig';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  imageClassName = '',
  fallbackTitle = 'Verdant Studio',
  fallbackSubtitle,
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const needsBorderTrim = FILM_SCAN_CROP_SRCS.has(src);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#15382D] border border-[#C6A45A]/30 p-8 text-center ${className}`}
      >
        <Compass className="w-8 h-8 text-[#C6A45A] mb-3" strokeWidth={1.35} />
        <p className="font-display text-2xl text-[#F5F0E4] tracking-tight">
          {fallbackTitle}
        </p>
        {fallbackSubtitle && (
          <p className="mt-1 text-xs text-[#E5D2A0]/80">{fallbackSubtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B1F19] ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#15382D] transition-opacity duration-300"
        />
      )}
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onLoad={() => setLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          needsBorderTrim ? 'scale-[1.06]' : ''
        } ${loaded ? 'opacity-100' : 'opacity-0'} ${imageClassName}`}
      />
    </div>
  );
}
