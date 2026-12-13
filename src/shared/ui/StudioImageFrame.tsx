import { useState } from 'react';
import type { StudioImage } from '@/src/data/images';
import { cn } from '@/src/shared/lib/cn';

export interface StudioImageFrameProps {
  image: StudioImage;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function StudioImageFrame({
  image,
  aspectClass = 'aspect-[4/3]',
  className,
  imgClassName,
  priority = false,
}: StudioImageFrameProps) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <div
      className={cn(
        'editorial-image-wrap w-full relative overflow-hidden rounded-[var(--radius-md)] border border-border bg-surface-sage',
        aspectClass,
        className
      )}
    >
      {!hasFailed ? (
        <img
          src={image.src}
          alt={image.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasFailed(true)}
          className={cn('w-full h-full object-cover block', imgClassName)}
        />
      ) : (
        <div
          role="img"
          aria-label={image.alt}
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-surface-sage text-accent"
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
            className="mb-3 opacity-70"
          >
            <path
              d="M23.5 18C18.8 18 15.5 21.6 15.5 26.5C15.5 32.8 18.6 38.6 20.6 44.8C21.3 47 22.9 48 24.4 48C26.1 48 27.1 46.5 27.9 43.2C28.8 39.4 29.9 37 32 37C34.1 37 35.2 39.4 36.1 43.2C36.9 46.5 37.9 48 39.6 48C41.1 48 42.7 47 43.4 44.8C45.4 38.6 48.5 32.8 48.5 26.5C48.5 21.6 45.2 18 40.5 18C37.4 18 35.2 19.6 32 19.6C28.8 19.6 26.6 18 23.5 18Z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
          <p className="text-xs font-medium text-accent max-w-[24ch]">{image.alt}</p>
        </div>
      )}
    </div>
  );
}
