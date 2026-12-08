import { useEffect, useRef, useState } from 'react';
import { ArrowUpRightIcon, ListIcon, MoonIcon, SunIcon, XIcon } from '@phosphor-icons/react';
import { navLinks } from '../data/labData';
import { scrollToTarget, startScroll, stopScroll, gsap } from '../animations/smoothScroll';
import { useTheme } from '../hooks/useTheme';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLElement>(null);
  const { isDark, toggleTheme } = useTheme();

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

  const go = (href: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToTarget(href), open ? 260 : 0);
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
          onClick={(e) => {
            e.preventDefault();
            go('#beranda');
          }}
          className="glass-pill justify-self-start rounded-full px-4 py-2.5 text-[15px] font-extrabold tracking-tight text-ink md:bg-transparent md:px-0 md:py-0 md:shadow-none md:backdrop-blur-none md:[border:none]"
        >
          UPT LAB<span className="text-accent">.</span>
        </a>

        <ul data-nav-item className="glass-pill hidden items-center gap-1 rounded-full p-1.5 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.href);
                }}
                className="block rounded-full px-5 py-2 text-[14px] font-medium text-ink-muted transition-colors duration-300 hover:bg-surface hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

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
          <a
            href="#daftar"
            onClick={(e) => {
              e.preventDefault();
              go('#daftar');
            }}
            className="btn-press group hidden items-center gap-2 rounded-full bg-ink py-2 pr-2 pl-5 text-[14px] font-semibold text-paper shadow-[0_10px_24px_-10px_rgba(17,18,20,0.6)] sm:inline-flex"
          >
            Daftar UPT 2026
            <span className="grid h-8 w-8 place-items-center rounded-full bg-paper/15 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRightIcon size={16} weight="bold" />
            </span>
          </a>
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
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-3 top-[76px] origin-top rounded-3xl md:hidden ${
          open ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-[0.97] opacity-0'
        } glass-pill p-3 transition-all duration-300 ease-out`}
        aria-hidden={!open}
      >
        <ul className="grid gap-1">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  go(link.href);
                }}
                className="flex items-center justify-between rounded-2xl px-4 py-4 text-[22px] font-semibold tracking-tight text-ink transition-colors hover:bg-surface/70"
              >
                {link.label}
                <span className="font-mono text-[11px] tracking-[0.16em] text-ink-muted">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#daftar"
          tabIndex={open ? 0 : -1}
          onClick={(e) => {
            e.preventDefault();
            go('#daftar');
          }}
          className="btn-press mt-2 flex items-center justify-between rounded-2xl bg-ink px-5 py-4 text-[16px] font-semibold text-paper"
        >
          Daftar UPT 2026
          <ArrowUpRightIcon size={18} weight="bold" />
        </a>
      </div>
    </header>
  );
}
