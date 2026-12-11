import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  ArrowUpRightIcon,
  CaretDownIcon,
  ListIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from '@phosphor-icons/react';
import { startScroll, stopScroll, gsap } from '../animations/smoothScroll';
import { useTheme } from '../hooks/useTheme';
import { useDemoDb } from '../hooks/useDemoDb';
import { isExternalHref, openSmartHref } from '../router';
import { BrandLogo } from './BrandLogo';
import type { NavLinkItem } from '../data/demo.js';

const MAX_INLINE_LINKS = 5;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const moreRef = useRef<HTMLLIElement>(null);
  const { isDark, toggleTheme } = useTheme();
  const { db } = useDemoDb();

  const { brandText, links, cta } = db.navigation;
  const hasOverflow = links.length > MAX_INLINE_LINKS;
  const primaryLinks = hasOverflow ? links.slice(0, MAX_INLINE_LINKS - 1) : links;
  const overflowLinks = hasOverflow ? links.slice(MAX_INLINE_LINKS - 1) : [];

  useEffect(() => {
    if (open) stopScroll();
    else startScroll();
  }, [open]);

  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const tween = gsap.from(el.querySelectorAll('[data-nav-item]'), {
      y: -24,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      stagger: 0.08,
      delay: 0.15,
    });
    return () => {
      tween.revert();
    };
  }, []);

  useEffect(() => {
    if (!moreOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [moreOpen]);

  const handleLinkClick = (item: Pick<NavLinkItem, 'href' | 'newTab'>, e: MouseEvent<HTMLAnchorElement>) => {
    const wasMobileOpen = open;
    setOpen(false);
    setMoreOpen(false);

    if (wasMobileOpen && !item.newTab && !isExternalHref(item.href)) {
      e.preventDefault();
      window.setTimeout(() => {
        openSmartHref(item.href, { newTab: item.newTab });
      }, 240);
      return;
    }

    openSmartHref(item.href, { newTab: item.newTab, event: e });
  };

  return (
    <header ref={barRef} className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8 md:pt-5">
      <nav
        className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]"
        aria-label="Navigasi utama"
      >
        <a
          href="#beranda"
          data-nav-item
          onClick={(e) => handleLinkClick({ href: '#beranda', newTab: false }, e)}
          className="glass-pill max-w-[16rem] justify-self-start rounded-full px-3.5 py-2 text-ink md:bg-transparent md:px-0 md:py-0 md:shadow-none md:backdrop-blur-none md:[border:none]"
        >
          <BrandLogo variant="navbar" brandText={brandText} />
        </a>

        {/* Center pill: auto-hides if empty, groups extra items cleanly into "Lainnya" if > 5 links */}
        {links.length > 0 ? (
          <ul data-nav-item className="glass-pill hidden items-center gap-1 rounded-full p-1.5 md:flex">
            {primaryLinks.map((link) => {
              const showExtIcon = link.newTab || isExternalHref(link.href);
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.newTab ? '_blank' : undefined}
                    rel={link.newTab ? 'noopener noreferrer' : undefined}
                    title={link.label}
                    onClick={(e) => handleLinkClick(link, e)}
                    className={`flex items-center gap-1 rounded-full py-2 text-[14px] font-medium whitespace-nowrap text-ink-muted transition-colors duration-300 hover:bg-surface hover:text-ink ${
                      primaryLinks.length >= 5 ? 'px-3.5 lg:px-4' : 'px-4 lg:px-5'
                    }`}
                  >
                    <span className="max-w-[9.5rem] truncate">{link.label}</span>
                    {showExtIcon && <ArrowUpRightIcon size={12} weight="bold" className="shrink-0 opacity-70" />}
                  </a>
                </li>
              );
            })}

            {overflowLinks.length > 0 && (
              <li ref={moreRef} className="relative">
                <button
                  type="button"
                  onClick={() => setMoreOpen((v) => !v)}
                  aria-expanded={moreOpen}
                  aria-haspopup="menu"
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-medium whitespace-nowrap text-ink-muted transition-colors duration-300 hover:bg-surface hover:text-ink lg:px-4"
                >
                  Lainnya
                  <CaretDownIcon
                    size={13}
                    weight="bold"
                    className={`transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {moreOpen && (
                  <ul
                    role="menu"
                    className="glass-pill absolute top-[calc(100%+10px)] right-0 min-w-[200px] rounded-2xl p-1.5 shadow-lg"
                  >
                    {overflowLinks.map((link) => {
                      const showExtIcon = link.newTab || isExternalHref(link.href);
                      return (
                        <li key={link.id} role="none">
                          <a
                            role="menuitem"
                            href={link.href}
                            target={link.newTab ? '_blank' : undefined}
                            rel={link.newTab ? 'noopener noreferrer' : undefined}
                            onClick={(e) => handleLinkClick(link, e)}
                            className="flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-ink transition-colors hover:bg-surface"
                          >
                            <span className="truncate">{link.label}</span>
                            {showExtIcon && (
                              <ArrowUpRightIcon size={12} weight="bold" className="shrink-0 text-ink-muted" />
                            )}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            )}
          </ul>
        ) : (
          <div className="hidden md:block" aria-hidden="true" />
        )}

        <div data-nav-item className="flex items-center justify-self-end gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
            aria-pressed={isDark}
            className="glass-pill btn-press grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:text-accent-deep"
          >
            {isDark ? <SunIcon size={18} weight="bold" /> : <MoonIcon size={18} weight="bold" />}
          </button>

          {cta.enabled && cta.label.trim() && (
            <a
              href={cta.href || '#daftar'}
              target={cta.newTab ? '_blank' : undefined}
              rel={cta.newTab ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleLinkClick(cta, e)}
              className="btn-press group hidden items-center gap-2 rounded-full bg-accent-blue py-2 pr-2 pl-5 text-[14px] font-semibold whitespace-nowrap text-[#FFF3E3] shadow-[0_10px_24px_-10px_rgba(15,66,192,0.55)] sm:inline-flex dark:bg-accent-gold dark:text-[#080616] dark:shadow-[0_10px_24px_-10px_rgba(245,196,107,0.38)]"
            >
              <span className="max-w-[11rem] truncate">{cta.label}</span>
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFF3E3]/18 transition-transform duration-300 group-hover:rotate-45 dark:bg-[#080616]/15">
                <ArrowUpRightIcon size={16} weight="bold" />
              </span>
            </a>
          )}

          {(links.length > 0 || (cta.enabled && cta.label.trim())) && (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="glass-pill btn-press grid h-11 w-11 place-items-center rounded-full text-ink md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Tutup menu' : 'Buka menu'}
            >
              {open ? <XIcon size={20} weight="bold" /> : <ListIcon size={20} weight="bold" />}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-3 top-[76px] origin-top rounded-3xl md:hidden ${
          open ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-[0.97] opacity-0'
        } glass-pill max-h-[calc(100svh-96px)] overflow-y-auto p-3 transition-all duration-300 ease-out`}
        aria-hidden={!open}
      >
        {links.length > 0 && (
          <ul className="grid gap-1">
            {links.map((link, i) => {
              const showExtIcon = link.newTab || isExternalHref(link.href);
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    target={link.newTab ? '_blank' : undefined}
                    rel={link.newTab ? 'noopener noreferrer' : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={(e) => handleLinkClick(link, e)}
                    className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[20px] font-semibold tracking-tight text-ink transition-colors hover:bg-surface/70"
                  >
                    <span className="truncate">{link.label}</span>
                    <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] tracking-[0.16em] text-ink-muted">
                      {showExtIcon && <ArrowUpRightIcon size={14} weight="bold" />}
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        {cta.enabled && cta.label.trim() && (
          <a
            href={cta.href || '#daftar'}
            target={cta.newTab ? '_blank' : undefined}
            rel={cta.newTab ? 'noopener noreferrer' : undefined}
            tabIndex={open ? 0 : -1}
            onClick={(e) => handleLinkClick(cta, e)}
            className="btn-press mt-2 flex items-center justify-between rounded-2xl bg-accent-blue px-5 py-4 text-[16px] font-semibold text-[#FFF3E3] dark:bg-accent-gold dark:text-[#080616]"
          >
            <span className="truncate">{cta.label}</span>
            <ArrowUpRightIcon size={18} weight="bold" className="shrink-0" />
          </a>
        )}
      </div>
    </header>
  );
}
