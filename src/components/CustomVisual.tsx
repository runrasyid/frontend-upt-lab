import { useMemo, useState, type ReactNode } from 'react';
import type { VisualMode } from '../data/demo.js';

interface CustomVisualProps {
  mode?: VisualMode;
  customSvg?: string;
  imageUrl?: string;
  alt?: string;
  fallback: ReactNode;
}

/**
 * Sanitizes user-provided <svg> markup so it safely fits its card frame
 * without script execution or dimension overflow.
 */
function sanitizeSvgMarkup(raw: string): string | null {
  if (typeof window === 'undefined' || !raw) return null;
  const trimmed = raw.trim();
  if (!trimmed.toLowerCase().includes('<svg')) return null;

  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(trimmed, 'image/svg+xml');
    if (doc.querySelector('parsererror')) return null;

    const svg = doc.querySelector('svg');
    if (!svg) return null;

    // Strip unsafe tags
    svg.querySelectorAll('script, foreignObject, iframe, object, embed').forEach((node) => node.remove());

    // Strip inline event handlers and javascript: URLs
    const allElements = [svg, ...Array.from(svg.querySelectorAll('*'))];
    for (const el of allElements) {
      for (const attr of Array.from(el.attributes)) {
        const name = attr.name.toLowerCase();
        const val = attr.value.trim().toLowerCase();
        if (name.startsWith('on') || val.startsWith('javascript:')) {
          el.removeAttribute(attr.name);
        }
      }
    }

    // Ensure responsive fit inside card visual container
    if (!svg.getAttribute('viewBox')) {
      const w = parseFloat(svg.getAttribute('width') || '') || 320;
      const h = parseFloat(svg.getAttribute('height') || '') || 180;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    if (!svg.getAttribute('preserveAspectRatio')) {
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    }

    return svg.outerHTML;
  } catch {
    return null;
  }
}

export function CustomVisual({
  mode = 'preset',
  customSvg = '',
  imageUrl = '',
  alt = '',
  fallback,
}: CustomVisualProps) {
  const [failedImgSrc, setFailedImgSrc] = useState<string | null>(null);

  const sanitizedSvg = useMemo(() => {
    if (mode !== 'svg') return null;
    return sanitizeSvgMarkup(customSvg);
  }, [mode, customSvg]);

  const trimmedImg = imageUrl.trim();
  if (mode === 'image' && trimmedImg && failedImgSrc !== trimmedImg) {
    return (
      <img
        src={trimmedImg}
        alt={alt}
        loading="lazy"
        onError={() => setFailedImgSrc(trimmedImg)}
        className="h-full w-full object-cover"
      />
    );
  }

  if (mode === 'svg' && sanitizedSvg) {
    return (
      <div
        className="flex h-full w-full items-center justify-center p-2 [&>svg]:max-h-full [&>svg]:max-w-full"
        aria-hidden={alt ? undefined : true}
        dangerouslySetInnerHTML={{ __html: sanitizedSvg }}
      />
    );
  }

  return <>{fallback}</>;
}
