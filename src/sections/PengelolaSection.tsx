import { useEffect, useRef } from 'react';
import { team } from '../data/labData';
import { KineticHeadline } from '../components/KineticHeadline';
import { HangingCard } from '../components/HangingCard';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';

/** Quadratic Bezier Y on the catenary wire M 0 18 Q 700 84 1400 18 at normalized x in [0..1]. */
function wireY(t: number) {
  const y0 = 18;
  const y1 = 84;
  const y2 = 18;
  return (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * y1 + t * t * y2;
}

const DESKTOP_X_STOPS = [0.118, 0.373, 0.627, 0.882];

export function PengelolaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const mobilePinRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobileCounterRef = useRef<HTMLSpanElement>(null);
  const mobileBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      // Desktop: gentle pendulum entrance for the 4 hanging badges
      mm.add('(min-width: 768px)', () => {
        if (prefersReducedMotion() || !desktopStageRef.current) return;
        const hangers = desktopStageRef.current.querySelectorAll<HTMLElement>('[data-hanger]');
        hangers.forEach((el, i) => {
          const restTilt = team[i]?.tilt ?? 0;
          gsap.fromTo(
            el,
            { rotate: restTilt + (i % 2 === 0 ? -6 : 6), y: -22, opacity: 0 },
            {
              rotate: restTilt,
              y: 0,
              opacity: 1,
              duration: 1.25,
              delay: i * 0.1,
              ease: 'elastic.out(1, 0.58)',
              scrollTrigger: { trigger: desktopStageRef.current, start: 'top 78%', once: true },
            },
          );
        });
      });

      // Mobile (< 768px): 1 centered hanging card at a time, pinned + scrubbed + snapped
      mm.add('(max-width: 767px)', () => {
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
  }, []);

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
            <p className="max-w-[24rem] text-[14.5px] leading-relaxed text-ink-muted md:ml-auto">
              Dikelola oleh tenaga kependidikan yang berdedikasi dalam menjamin kelancaran administrasi, operasional, serta
              pemeliharaan teknis laboratorium.
            </p>
            <p className="eyebrow mt-3 inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              04 PENGELOLA, SATU UNIT
            </p>
          </div>
        </div>

        {/* DESKTOP (>= 768px): 4 cards hanging on catenary wire */}
        <div ref={desktopStageRef} className="relative mt-14 hidden md:block">
          {/* Catenary wire SVG */}
          <svg
            viewBox="0 0 1400 100"
            className="pointer-events-none absolute inset-x-0 top-0 h-[100px] w-full overflow-visible"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 0 18 Q 700 84 1400 18"
              fill="none"
              stroke="var(--color-ink)"
              strokeOpacity="0.22"
              strokeWidth="1.8"
            />
            {DESKTOP_X_STOPS.map((t, i) => {
              const cx = t * 1400;
              const cy = wireY(t);
              return (
                <g key={i}>
                  <circle cx={cx} cy={cy} r="4.5" fill="var(--color-accent)" />
                  <circle cx={cx} cy={cy} r="2" fill="var(--color-surface)" />
                </g>
              );
            })}
          </svg>

          <div className="grid grid-cols-4 gap-5 pt-[18px] lg:gap-7">
            {team.map((member, i) => {
              const yOnWire = wireY(DESKTOP_X_STOPS[i]);
              const stringLength = Math.max(24, member.drop + 26);
              return (
                <div
                  key={member.id}
                  data-hanger
                  className="hanger flex flex-col items-center"
                  style={{
                    marginTop: `${Math.round(yOnWire - 18)}px`,
                    transform: `rotate(${member.tilt}deg)`,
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
              );
            })}
          </div>
        </div>

        {/* MOBILE (< 768px): 1 centered hanging card at a time, pinned horizontal scroll slide */}
        <div ref={mobilePinRef} className="relative mt-8 flex min-h-[100svh] flex-col justify-center overflow-hidden py-16 md:hidden">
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

        {/* Section micro-footer */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 md:mt-16">
          <span className="eyebrow">DEDIKASI UNTUK LAYANAN LABORATORIUM.</span>
          <span className="eyebrow">ARAHKAN KURSOR &middot; KLIK / KETUK UNTUK MEMBALIK</span>
        </div>
      </div>
    </section>
  );
}
