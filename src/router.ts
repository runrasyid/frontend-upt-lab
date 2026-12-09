import { useEffect, useState, type MouseEvent } from 'react';
import { ScrollTrigger, scrollToTarget } from './animations/smoothScroll';

const NAV_EVENT = 'upt:navigate';

export function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function navigateTo(path: string) {
  if (typeof window === 'undefined') return;
  const target = normalizePath(path);
  const current = normalizePath(window.location.pathname);
  if (target !== current) {
    window.history.pushState({}, '', target);
    window.dispatchEvent(new Event(NAV_EVENT));
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  scrollToTarget(0, 0);
  window.requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

export function isExternalHref(href: string): boolean {
  const trimmed = href.trim();
  return /^(https?:\/\/|mailto:|tel:)/i.test(trimmed);
}

function scrollToSectionId(hash: string) {
  if (typeof document === 'undefined') return;
  const id = hash.replace(/^#/, '').trim();
  if (!id || id === 'top' || id === 'beranda') {
    const topEl = id ? document.getElementById(id) : null;
    if (topEl) {
      const y = topEl.getBoundingClientRect().top + window.scrollY;
      scrollToTarget(y);
    } else {
      scrollToTarget(0);
    }
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(y);
  }
}

/**
 * Safely navigates to an anchor (#tentang), internal SPA route (/organisasiupt),
 * or external website URL (https://...) without ever throwing selector errors.
 */
export function openSmartHref(
  rawHref: string,
  options?: { newTab?: boolean; event?: MouseEvent<HTMLElement> },
) {
  if (typeof window === 'undefined') return;
  const href = rawHref.trim();
  if (!href) return;

  const ev = options?.event;
  if (ev && (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || ('button' in ev && ev.button !== 0))) {
    return;
  }
  ev?.preventDefault();

  const newTab = Boolean(options?.newTab);

  // External URLs (https://, http://, mailto:, tel:)
  if (isExternalHref(href)) {
    if (newTab && /^https?:\/\//i.test(href)) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.assign(href);
    }
    return;
  }

  // Pure hash (#tentang) or root hash (/#tentang)
  if (href.startsWith('#') || href.startsWith('/#')) {
    const hash = href.startsWith('/#') ? href.slice(1) : href;
    const current = normalizePath(window.location.pathname);
    if (current !== '/') {
      navigateTo('/');
      window.setTimeout(() => scrollToSectionId(hash), 120);
    } else {
      scrollToSectionId(hash);
    }
    return;
  }

  // Internal route (/organisasiupt, /)
  if (href.startsWith('/')) {
    if (newTab) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      navigateTo(href);
    }
    return;
  }

  // Domain typed without protocol (e.g. "portal.iwima.ac.id")
  if (/^[a-z0-9.-]+\.[a-z]{2,}(\/.*)?$/i.test(href)) {
    const normalizedUrl = `https://${href}`;
    if (newTab) {
      window.open(normalizedUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.location.assign(normalizedUrl);
    }
    return;
  }

  // Fallback: treat as section id
  scrollToSectionId(`#${href}`);
}

export function usePathname(): string {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  );

  useEffect(() => {
    const sync = () => {
      setPathname(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener('popstate', sync);
    window.addEventListener(NAV_EVENT, sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener(NAV_EVENT, sync);
    };
  }, []);

  return pathname;
}
