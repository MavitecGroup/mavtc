import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

function useHasDarkPixels(src?: string): boolean {
  const [hasDark, setHasDark] = useState(false);

  useEffect(() => {
    if (!src) {
      setHasDark(false);
      return;
    }

    let cancelled = false;
    const img = new Image();
    if (!src.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }

    img.onload = () => {
      if (cancelled) return;
      try {
        const size = 48;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        let visibleCount = 0;
        let darkCount = 0;
        let lumSum = 0;

        for (let i = 0; i < data.length; i += 4) {
          const alpha = data[i + 3];
          if (alpha < 40) continue;

          const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
          visibleCount++;
          lumSum += lum;
          if (lum < 85) darkCount++;
        }

        if (visibleCount === 0) {
          setHasDark(false);
          return;
        }

        const avgLum = lumSum / visibleCount;
        const darkRatio = darkCount / visibleCount;
        setHasDark(avgLum < 120 || darkRatio >= 0.3);
      } catch {
        setHasDark(false);
      }
    };

    img.onerror = () => {
      if (!cancelled) setHasDark(false);
    };

    img.src = src;
    return () => {
      cancelled = true;
    };
  }, [src]);

  return hasDark;
}

interface AdaptiveLogoProps {
  src: string;
  alt: string;
  className?: string;
}

export function AdaptiveLogo({ src, alt, className }: AdaptiveLogoProps) {
  const hasDarkPixels = useHasDarkPixels(src);

  return (
    <div className="relative inline-flex items-center justify-center">
      {hasDarkPixels && (
        <span
          aria-hidden="true"
          className="absolute -inset-1.5 rounded-2xl bg-white/30 blur-md pointer-events-none"
        />
      )}
      <img
        src={src}
        alt={alt}
        className={cn(
          'relative z-10',
          hasDarkPixels &&
            'drop-shadow-[0_0_2px_rgba(255,255,255,0.95)] drop-shadow-[0_0_10px_rgba(255,255,255,0.75)]',
          className
        )}
      />
    </div>
  );
}
