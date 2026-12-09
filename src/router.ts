import { useEffect, useState } from 'react';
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
