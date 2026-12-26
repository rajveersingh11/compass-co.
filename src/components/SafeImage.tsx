import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-gradient-to-br from-[#0b2b26] via-[#165a51] to-[#0b2b26] flex flex-col items-center justify-center text-[#f9f8f4]/80 p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <MapPin className="w-6 h-6 text-[#e06d3b] mb-1.5" />
        <span className="text-xs font-semibold tracking-wide text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
