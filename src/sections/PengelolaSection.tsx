import { useCallback, useEffect, useMemo, useRef, type MouseEvent } from 'react';
import { ArrowUpRightIcon, UsersThreeIcon } from '@phosphor-icons/react';
import { KineticHeadline } from '../components/KineticHeadline';
import { HangingCard } from '../components/HangingCard';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';
import { useDemoDb } from '../hooks/useDemoDb';
import { navigateTo } from '../router';

/** Quadratic Bezier Y on the catenary wire M 0 18 Q 700 88 1400 18 at normalized x in [0..1]. */
function wireY(t: number) {
  const y0 = 18;
  const y1 = 88;
  const y2 = 18;
  return (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
}

export function PengelolaSection() {
  const { db } = useDemoDb();
  const team = db.team;

  const desktopXStops = useMemo(
    () => team.map((_, idx) => (idx + 0.5) / Math.max(1, team.length)),
    [team],
  );
  const restZIndex = useCallback((index: number) => 10 + (team.length - index), [team.length]);
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const hangerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(SVGGElement | null)[]>([]);
  const activeHoverRef = useRef<number | null>(null);
  const entranceDoneRef = useRef(false);

  const mobilePinRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileCounterRef = useRef<HTMLSpanElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Desktop (>= 1024px): 5 hanging badges in a single slightly edge-overlapping row
      mm.add('(min-width: 1024px)', () => {
        entranceDoneRef.current = false;
        if (prefersReducedMotion() || !desktopStageRef.current) {
          entranceDoneRef.current = true;
          return;
        }
        const hangers = hangerRefs.current.filter((el): el is HTMLDivElement => el !== null);
        hangers.forEach((el, i) => {
          const restTilt = team[i]?.tilt ?? 0;
          gsap.fromTo(
            el,
            { rotate: restTilt + (i % 2 === 0 ? -6 : 6), y: -22, opacity: 0 },
            {
              rotate: restTilt,
              y: 0,
              opacity: 1,
              duration: 1.15,
              delay: i * 0.08,
              ease: 'elastic.out(1, 0.6)',
              scrollTrigger: { trigger: desktopStageRef.current, start: 'top 78%', once: true },
              onComplete: () => {
                if (i === hangers.length - 1) entranceDoneRef.current = true;
              },
            },
          );
        });
      });

      // Mobile & Tablet (< 1024px): 1 centered hanging card at a time, pinned + scrubbed + snapped
      mm.add('(max-width: 1023px)', () => {
        const pin = mobilePinRef.current;
        const track = mobileTrackRef.current;
        if (!pin || !track) return;
        const reduce = prefersReducedMotion();

        gsap.to(track, {
          xPercent: -((team.length - 1) / team.length) * 100,
          ease: 'none',
          scrollTrigger: {
            trigger: pin,
            start: 'top top',
            end: () => `+=${window.innerHeight * (team.length - 0.6)}`,
            pin: true,
            scrub: reduce ? 0.3 : 1,
            snap: {
              snapTo: 1 / (team.length - 1),
              duration: { min: 0.25, max: 0.55 },
              ease: 'power2.inOut',
            },
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(team.length, Math.max(1, Math.round(self.progress * (team.length - 1)) + 1));
              if (mobileCounterRef.current) {
                mobileCounterRef.current.textContent = `0${idx} / 0${team.length}`;
              }
              if (mobileBarRef.current) {
                mobileBarRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress).toFixed(4)})`;
              }
            },
          },
        });
      });
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [team]);

  /**
   * Lightweight GPU-only hover choreography:
   * - Hovered badge pulls forward/up, straightens, and highlights.
   * - Adjacent left/right badges part slightly so edges clear, and swing like a physical pendulum from the wire.
   */
  const handleCardEnter = useCallback((hoveredIndex: number) => {
    if (activeHoverRef.current === hoveredIndex) return;
    activeHoverRef.current = hoveredIndex;
    const reduce = prefersReducedMotion();

    hangerRefs.current.forEach((el, i) => {
      if (!el) return;
      const restTilt = team[i]?.tilt ?? 0;
      const dot = dotRefs.current[i];

      if (i === hoveredIndex) {
        el.style.zIndex = '40';
        el.dataset.state = 'active';
        if (dot) dot.style.transform = 'translateY(-2px)';

        gsap.to(el, {
          x: 0,
          y: reduce ? -6 : -14,
          scale: reduce ? 1.02 : 1.055,
          rotate: 0,
          opacity: 1,
          duration: 0.38,
          ease: 'back.out(1.55)',
          overwrite: true,
        });
        return;
      }

      if (dot) dot.style.transform = 'translateY(0px)';
      const diff = i - hoveredIndex;
      const dist = Math.abs(diff);
      const dir = diff < 0 ? -1 : 1; // -1 = left of hovered, +1 = right of hovered

      if (dist === 1) {
        el.style.zIndex = '25';
        el.dataset.state = 'neighbor';

        if (reduce) {
          gsap.to(el, {
            x: dir * 14,
            y: 0,
            scale: 0.985,
            rotate: restTilt,
            opacity: 0.9,
            duration: 0.25,
            overwrite: true,
          });
          return;
        }

        // Around top-center (50% 0): +deg swings bottom LEFT, -deg swings bottom RIGHT.
        const kick = -dir * 5.6;
        const settleTilt = restTilt + -dir * 1.5;

        gsap.to(el, {
          keyframes: [
            {
              x: dir * 18,
              y: 3,
              rotate: restTilt + kick,
              scale: 0.985,
              opacity: 0.92,
              duration: 0.17,
              ease: 'power2.out',
            },
            {
              x: dir * 13,
              y: 1,
              rotate: restTilt - kick * 0.42,
              duration: 0.21,
              ease: 'sine.inOut',
            },
            {
              x: dir * 15,
              y: 1.5,
              rotate: restTilt + kick * 0.24,
              duration: 0.21,
              ease: 'sine.inOut',
            },
            {
              x: dir * 14,
              y: 1,
              rotate: settleTilt,
              duration: 0.28,
              ease: 'sine.out',
            },
          ],
          overwrite: true,
        });
      } else {
        el.style.zIndex = String(15 - dist);
        el.dataset.state = 'idle';

        if (reduce) {
          gsap.to(el, {
            x: dir * 5,
            y: 0,
            scale: 0.98,
            rotate: restTilt,
            opacity: 0.84,
            duration: 0.25,
            overwrite: true,
          });
          return;
        }

        const softKick = -dir * (dist === 2 ? 2.3 : 1.1);
        const shift = dir * (dist === 2 ? 7 : 3);

        gsap.to(el, {
          keyframes: [
            {
              x: shift,
              y: 1.5,
              rotate: restTilt + softKick,
              scale: 0.98,
              opacity: 0.84,
              duration: 0.19,
              ease: 'power2.out',
            },
            {
              x: shift * 0.75,
              y: 0,
              rotate: restTilt - softKick * 0.32,
              duration: 0.24,
              ease: 'sine.inOut',
            },
            {
              x: shift * 0.85,
              y: 0,
              rotate: restTilt,
              duration: 0.28,
              ease: 'sine.out',
            },
          ],
          overwrite: true,
        });
      }
    });
  }, [team]);

  const handleStageLeave = useCallback(() => {
    if (activeHoverRef.current === null) return;
    activeHoverRef.current = null;
    const reduce = prefersReducedMotion();

    hangerRefs.current.forEach((el, i) => {
      if (!el) return;
      const restTilt = team[i]?.tilt ?? 0;
      el.style.zIndex = String(restZIndex(i));
      delete el.dataset.state;
      const dot = dotRefs.current[i];
      if (dot) dot.style.transform = 'translateY(0px)';

      gsap.to(el, {
        x: 0,
        y: 0,
        scale: 1,
        rotate: restTilt,
        opacity: 1,
        duration: reduce ? 0.25 : 0.7,
        ease: reduce ? 'power2.out' : 'elastic.out(1, 0.68)',
        overwrite: true,
      });
    });
  }, [restZIndex, team]);

  const handleGoOrganisasi = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateTo('/organisasiupt');
  };

  return (
    <section
      ref={sectionRef}
      id="pengelola"
      className="relative z-20 bg-gradient-to-b from-canvas via-canvas-2 to-canvas px-5 pt-28 pb-24 md:px-10 md:pt-36 md:pb-32"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              UPT LABORATORIUM &middot; STRUKTUR PENGELOLA
            </p>
            <KineticHeadline
              className="display mt-4 text-[clamp(2.35rem,5.4vw,4.8rem)] text-ink"
              lines={['Struktur Pengelola', <span className="text-accent">UPT Laboratorium.</span>]}
            />
          </div>
          <div className="md:col-span-5 md:justify-self-end md:text-right">
            <p className="max-w-[25rem] text-[14.5px] leading-relaxed text-ink-muted md:ml-auto">
              Dipimpin oleh Kepala UPT bersama jajaran Admin, Koordinator, Teknisi, dan Anggota aktif dalam menjamin kelancaran
              layanan laboratorium.
            </p>
            <p className="eyebrow mt-3 inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              05 PERAN INTI, SATU UNIT TERPADU
            </p>
          </div>
        </div>

        {/* DESKTOP (>= 1024px): 1 row of 5 hanging cards with light edge overlap + pull & neighbor pendulum sway */}
        <div
          ref={desktopStageRef}
          onPointerLeave={handleStageLeave}
          className="relative mt-14 hidden pb-4 lg:block"
        >
          {/* Single Catenary wire SVG */}
          <svg
            viewBox="0 0 1400 104"
            className="pointer-events-none absolute inset-x-0 top-0 h-[104px] w-full overflow-visible"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 0 18 Q 700 88 1400 18"
              fill="none"
              stroke="var(--color-ink)"
              strokeOpacity="0.22"
              strokeWidth="1.8"
            />
            {desktopXStops.map((t, i) => {
              const cx = t * 1400;
              const cy = wireY(t);
              return (
                <g
                  key={i}
                  ref={(el) => {
                    dotRefs.current[i] = el;
                  }}
                  className="transition-transform duration-300 ease-out"
                >
                  <circle cx={cx} cy={cy} r="4.8" fill="var(--color-accent-deep)" />
                  <circle cx={cx} cy={cy} r="2" fill="var(--color-surface)" />
                </g>
              );
            })}
          </svg>

          {/* Equal columns whose centers match desktopXStops; cards expand ~108% so only outer edges overlap gently */}
          <div
            className="grid pt-[18px]"
            style={{ gridTemplateColumns: `repeat(${Math.max(1, team.length)}, minmax(0, 1fr))` }}
          >
            {team.map((member, i) => {
              const yOnWire = wireY(desktopXStops[i] ?? 0.5);
              const stringLength = Math.max(24, member.drop + 22);
              return (
                <div key={member.id} className="flex flex-col items-center">
                  <div
                    ref={(el) => {
                      hangerRefs.current[i] = el;
                    }}
                    data-hanger
                    onPointerEnter={() => handleCardEnter(i)}
                    onFocus={() => handleCardEnter(i)}
                    className="hanger relative flex w-[108%] max-w-[292px] flex-col items-center xl:w-[107%]"
                    style={{
                      marginTop: `${Math.round(yOnWire - 18)}px`,
                      transform: `rotate(${member.tilt}deg)`,
                      zIndex: restZIndex(i),
                    }}
                  >
                    {/* Vertical hanging string */}
                    <div className="w-[1.5px] bg-ink/25" style={{ height: `${stringLength}px` }} aria-hidden="true" />
                    {/* Metallic clip + eyelet */}
                    <div className="relative z-10 -mb-2.5 flex flex-col items-center" aria-hidden="true">
                      <div className="h-3 w-3 rounded-full border-2 border-[#8D929D] bg-canvas" />
                      <div className="metal-clip -mt-1 h-5 w-7 rounded-[5px] border border-black/15" />
                    </div>
                    {/* Interactive badge */}
                    <HangingCard member={member} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MOBILE & TABLET (< 1024px): 1 centered hanging card at a time across all 5 roles */}
        <div ref={mobilePinRef} className="relative mt-8 flex min-h-[100svh] flex-col justify-center overflow-hidden py-16 lg:hidden">
          <div className="mb-4 flex items-center justify-between">
            <span className="eyebrow">GULIR UNTUK GESER &middot; KETUK UNTUK MEMBALIK</span>
            <span
              ref={mobileCounterRef}
              className="glass-pill rounded-full px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.14em] text-ink"
            >
              01 / 0{team.length}
            </span>
          </div>

          {/* Mobile catenary wire */}
          <div className="relative">
            <svg
              viewBox="0 0 400 56"
              className="pointer-events-none block h-[56px] w-full overflow-visible"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M -10 12 Q 200 50 410 12" fill="none" stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="1.8" />
              <circle cx="200" cy="31" r="4.5" fill="var(--color-accent)" />
              <circle cx="200" cy="31" r="2" fill="var(--color-surface)" />
            </svg>

            <div className="-mt-6 overflow-hidden pt-1 pb-6">
              <div
                ref={mobileTrackRef}
                className="flex will-change-transform"
                style={{ width: `${team.length * 100}%` }}
              >
                {team.map((member) => (
                  <div
                    key={member.id}
                    className="flex shrink-0 flex-col items-center px-4"
                    style={{ width: `${100 / team.length}%` }}
                  >
                    <div className="h-9 w-[1.5px] bg-ink/25" aria-hidden="true" />
                    <div className="relative z-10 -mb-2.5 flex flex-col items-center" aria-hidden="true">
                      <div className="h-3 w-3 rounded-full border-2 border-[#8D929D] bg-canvas" />
                      <div className="metal-clip -mt-1 h-5 w-7 rounded-[5px] border border-black/15" />
                    </div>
                    <div className="w-full max-w-[295px]" style={{ transform: `rotate(${member.tilt * 0.55}deg)` }}>
                      <HangingCard member={member} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-ink/10">
            <div
              ref={mobileBarRef}
              className="h-full w-full origin-left bg-accent-deep will-change-transform"
              style={{ transform: 'scaleX(0.08)' }}
            />
          </div>
        </div>

        {/* Link callout to /organisasiupt */}
        <div className="card-light mt-10 flex flex-col items-start justify-between gap-4 rounded-[26px] p-6 sm:flex-row sm:items-center md:mt-14 md:px-8 md:py-6">
          <div className="flex items-start gap-4 sm:items-center">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-canvas text-accent-deep">
              <UsersThreeIcon size={22} weight="bold" />
            </span>
            <div>
              <p className="text-[16px] font-semibold tracking-tight text-ink">
                Lihat Struktur &amp; Seluruh Anggota UPT Laboratorium
              </p>
              <p className="mt-0.5 text-[13.5px] text-ink-muted">
                Daftar lengkap Kepala UPT, staf Admin, Koordinator, Teknisi, beserta seluruh Anggota aktif.
              </p>
            </div>
          </div>

          <a
            href="/organisasiupt"
            onClick={handleGoOrganisasi}
            className="btn-press group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-accent-blue py-2.5 pr-2.5 pl-5 text-[14px] font-semibold text-[#FFF3E3] shadow-[0_12px_26px_-12px_rgba(15,66,192,0.55)] dark:bg-accent-gold dark:text-[#080616] dark:shadow-[0_12px_26px_-12px_rgba(245,196,107,0.35)]"
          >
            Selengkapnya
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#FFF3E3]/18 transition-transform duration-300 group-hover:rotate-45 dark:bg-[#080616]/15">
              <ArrowUpRightIcon size={15} weight="bold" />
            </span>
          </a>
        </div>

        {/* Section micro-footer */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
          <span className="eyebrow">DEDIKASI UNTUK LAYANAN LABORATORIUM.</span>
          <span className="eyebrow">ARAHKAN KURSOR &middot; KLIK / KETUK UNTUK MEMBALIK</span>
        </div>
      </div>
    </section>
  );
}
