import React, { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  draggable?: boolean;
  className?: string;
}

function getModernVariants(src: string): {
  isLocalAsset: boolean;
  avifSrcSet?: string;
  webpSrcSet?: string;
} {
  if (src.startsWith('/src/assets/images/') && src.endsWith('.jpg')) {
    const base = src.slice(0, -4);
    const maxWidth = base.includes('hero_luxury_living') ? '1376w' : '1200w';
    return {
      isLocalAsset: true,
      avifSrcSet: `${base}-720w.avif 720w, ${base}.avif ${maxWidth}`,
      webpSrcSet: `${base}-720w.webp 720w, ${base}.webp ${maxWidth}`,
    };
  }
  return { isLocalAsset: false };
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  draggable = true,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const { isLocalAsset, avifSrcSet, webpSrcSet } = getModernVariants(src);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EFE8DC] to-[#DDD2C0] p-6 text-center text-xs font-medium text-[#6B645B] ${className}`}
      >
        <span>{alt}</span>
      </div>
    );
  }

  const imgProps: React.ImgHTMLAttributes<HTMLImageElement> = {
    src,
    alt,
    width,
    height,
    draggable,
    referrerPolicy: 'no-referrer',
    loading: priority ? 'eager' : 'lazy',
    decoding: priority ? 'sync' : 'async',
    fetchPriority: priority ? 'high' : 'auto',
    onError: () => setHasError(true),
    className,
  };

  if (!isLocalAsset) {
    return <img {...imgProps} />;
  }

  return (
    <picture className="block h-full w-full">
      {avifSrcSet && (
        <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      )}
      {webpSrcSet && (
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      )}
      <img {...imgProps} />
    </picture>
  );
};
