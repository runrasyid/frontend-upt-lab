import { useEffect, useRef } from 'react';
import { ArrowDownIcon, ArrowRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react';
import { KineticHeadline } from '../components/KineticHeadline';
import { gsap, prefersReducedMotion, scrollToTarget } from '../animations/smoothScroll';
import { useDemoDb } from '../hooks/useDemoDb';
import { isExternalHref, openSmartHref } from '../router';

function DivisionMarquee({ itemsList }: { itemsList: string[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const safeList = itemsList.length > 0 ? itemsList : ['UPT Laboratorium', 'Institut Widya Pratama'];

  useEffect(() => {
    const track = trackRef.current;
    if (!track || prefersReducedMotion()) return;
    const tween = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
    const slow = () => gsap.to(tween, { timeScale: 0.22, duration: 0.6, ease: 'power2.out' });
    const fast = () => gsap.to(tween, { timeScale: 1, duration: 0.8, ease: 'power2.out' });
    const host = track.parentElement;
    host?.addEventListener('pointerenter', slow);
    host?.addEventListener('pointerleave', fast);
    return () => {
      host?.removeEventListener('pointerenter', slow);
      host?.removeEventListener('pointerleave', fast);
      tween.kill();
    };
  }, [safeList.length]);

  const items = [...safeList, ...safeList];
  return (
    <div className="glass-pill relative overflow-hidden rounded-full py-3.5 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div ref={trackRef} className="marquee-track">
        {items.map((d, i) => (
          <span key={i} className="flex shrink-0 items-center gap-6 pr-6 text-[13px] font-semibold tracking-tight text-ink/80 md:text-[15px]">
            <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted">
              {String((i % safeList.length) + 1).padStart(2, '0')}
            </span>
            {d}
            <span className="h-1 w-1 rounded-full bg-accent" aria-hidden />
          </span>
        ))}
      </div>
    </div>
  );
}

export function BerandaSection() {
  const ref = useRef<HTMLElement>(null);
  const { db } = useDemoDb();
  const { about } = db;

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-fade]', {
        y: 18,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.65,
      });
      gsap.from('[data-hero-hud]', {
        opacity: 0,
        scale: 0.96,
        duration: 1.2,
        ease: 'power2.out',
        stagger: 0.12,
        delay: 0.9,
      });
      gsap.to('[data-hero-copy]', {
        yPercent: -8,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: 0.6 },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const primaryExt = about.heroPrimaryCta.newTab || isExternalHref(about.heroPrimaryCta.href);

  return (
    <section ref={ref} id="beranda" className="relative z-20 flex min-h-[100svh] flex-col overflow-hidden pt-20 md:pt-28">
      <div className="noise-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_45%,#000_10%,transparent_65%)]" />

      <div className="mx-auto grid w-full max-w-[1400px] flex-1 grid-cols-1 gap-8 px-5 md:grid-cols-[1.02fr_1fr] md:px-10">
        <div data-hero-copy className="flex flex-col justify-start pt-6 md:justify-center md:pt-0 md:pb-16">
          <p data-hero-fade className="eyebrow flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {about.heroEyebrow}
          </p>

          <KineticHeadline
            as="h1"
            play="load"
            delay={0.25}
            className="display mt-4 text-[clamp(2.25rem,6.4vw,5.6rem)] text-ink md:mt-7"
            lines={[
              'Pelaksana Teknis',
              '& Pengelolaan',
              <>
               <span className="text-accent">Laboratorium.</span>
              </>,
            ]}
          />

          <p data-hero-fade className="mt-5 max-w-[32rem] text-[15px] leading-relaxed text-ink-muted md:mt-7 md:text-[17px]">
            {about.heroDescription}
          </p>

          <div data-hero-fade className="mt-6 flex flex-wrap items-center gap-3 md:mt-9">
            {about.heroPrimaryCta.enabled && about.heroPrimaryCta.label.trim() && (
              <a
                href={about.heroPrimaryCta.href || '#daftar'}
                target={about.heroPrimaryCta.newTab ? '_blank' : undefined}
                rel={about.heroPrimaryCta.newTab ? 'noopener noreferrer' : undefined}
                onClick={(e) =>
                  openSmartHref(about.heroPrimaryCta.href || '#daftar', {
                    newTab: about.heroPrimaryCta.newTab,
                    event: e,
                  })
                }
                className="btn-press group inline-flex items-center gap-3 rounded-full bg-accent-blue py-2 pr-2 pl-5 text-[14px] font-semibold text-[#FFF3E3] shadow-[0_14px_30px_-14px_rgba(15,66,192,0.6)] md:text-[15px] dark:bg-accent-gold dark:text-[#080616] dark:shadow-[0_14px_30px_-14px_rgba(245,196,107,0.4)]"
              >
                {about.heroPrimaryCta.label}
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFF3E3]/18 transition-transform duration-300 group-hover:translate-x-0.5 dark:bg-[#080616]/15">
                  {primaryExt ? <ArrowUpRightIcon size={15} weight="bold" /> : <ArrowRightIcon size={15} weight="bold" />}
                </span>
              </a>
            )}

            {about.heroSecondaryCta.enabled && about.heroSecondaryCta.label.trim() && (
              <a
                href={about.heroSecondaryCta.href || '#tentang'}
                target={about.heroSecondaryCta.newTab ? '_blank' : undefined}
                rel={about.heroSecondaryCta.newTab ? 'noopener noreferrer' : undefined}
                onClick={(e) =>
                  openSmartHref(about.heroSecondaryCta.href || '#tentang', {
                    newTab: about.heroSecondaryCta.newTab,
                    event: e,
                  })
                }
                className="btn-press glass-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-[14px] font-semibold text-ink md:text-[15px]"
              >
                {about.heroSecondaryCta.label}
              </a>
            )}
          </div>
        </div>

        {/* Mobile 3D laptop viewing window */}
        <div className="h-[265px] sm:h-[300px] md:hidden" aria-hidden="true" />

        {/* 3D stage area: the persistent laptop canvas renders behind this column */}
        <div className="relative hidden md:block" aria-hidden="true">
          <div data-hero-hud className="absolute top-[10%] right-[2%] text-right font-mono text-[10.5px] leading-relaxed tracking-[0.14em] text-ink-muted">
            <span className="text-ink">LAYAR</span> &middot; AKTIF
            <br />
            LAB KOMPUTER &amp; BAHASA
          </div>
          <div data-hero-hud className="absolute bottom-[10%] right-[2%] text-right font-mono text-[10.5px] leading-relaxed tracking-[0.14em] text-ink-muted">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#5FAF8C]" />
            SELURUH SISTEM SIAP
            <br />
            KESIAPAN 99% &middot; IWP
          </div>
          <div
            data-hero-hud
            className="absolute top-1/2 left-1/2 aspect-square w-[74%] -translate-x-1/2 -translate-y-[48%] rounded-full border border-ink/[0.07]"
          />
        </div>
      </div>

      <div className="mx-auto mt-auto w-full max-w-[1400px] px-5 pb-6 md:px-10 md:pb-8">
        <div className="mb-4 flex items-end justify-between">
          <span className="eyebrow hidden md:inline">Bidang operasional</span>
          <button
            type="button"
            onClick={() => scrollToTarget('#tentang')}
            className="eyebrow ml-auto inline-flex items-center gap-2 hover:text-ink"
          >
            Gulir untuk menjelajah <ArrowDownIcon size={12} weight="bold" />
          </button>
        </div>
        <DivisionMarquee itemsList={about.divisions} />
      </div>
    </section>
  );
}
