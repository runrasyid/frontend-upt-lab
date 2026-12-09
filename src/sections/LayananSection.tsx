import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CpuIcon,
  CubeIcon,
  ShieldCheckIcon,
  WaveformIcon,
} from '@phosphor-icons/react';
import { facilities, type Facility } from '../data/labData';
import { KineticHeadline } from '../components/KineticHeadline';
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  scrollByDelta,
  scrollToTarget,
} from '../animations/smoothScroll';

const DWELL = 0.04;
const GLIDE_SPAN = 1 - DWELL * 2;

function FacilityDiagram({ kind }: { kind: Facility['visual'] }) {
  if (kind === 'compute') {
    return (
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <pattern id="grid-hpc" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" stroke="var(--color-ink)" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="180" fill="var(--color-canvas)" />
        <rect width="320" height="180" fill="url(#grid-hpc)" />
        {/* Unit workstation racks */}
        {[0, 1, 2, 3].map((col) => (
          <g key={col} transform={`translate(${34 + col * 66}, 32)`}>
            <rect width="52" height="116" rx="8" fill="var(--color-surface)" stroke="var(--color-ink)" strokeOpacity="0.14" />
            {[0, 1, 2, 3, 4].map((row) => (
              <g key={row} transform={`translate(8, ${12 + row * 19})`}>
                <rect width="36" height="11" rx="3" fill={col === 1 && row < 3 ? 'var(--color-accent)' : 'var(--color-canvas-2)'} />
                <circle cx="30" cy="5.5" r="2" fill={col === 1 && row < 3 ? '#FFFFFF' : 'var(--color-ink-muted)'} opacity="0.75" />
              </g>
            ))}
          </g>
        ))}
        <path d="M60 156 H260" stroke="var(--color-accent)" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="126" cy="156" r="3.5" fill="var(--color-accent-deep)" />
        <circle cx="192" cy="156" r="3.5" fill="var(--color-accent-deep)" />
      </svg>
    );
  }

  if (kind === 'iot') {
    return (
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" className="h-full w-full" fill="none" aria-hidden="true">
        <rect width="320" height="180" fill="var(--color-canvas)" />
        {/* Concentric support rings */}
        <circle cx="160" cy="90" r="68" stroke="var(--color-accent)" strokeOpacity="0.25" strokeDasharray="3 5" />
        <circle cx="160" cy="90" r="46" stroke="var(--color-accent)" strokeOpacity="0.42" />
        <circle cx="160" cy="90" r="24" fill="var(--color-surface)" stroke="var(--color-ink)" strokeOpacity="0.18" />
        <rect x="150" y="80" width="20" height="20" rx="4" fill="var(--color-ink)" />
        <rect x="155" y="85" width="10" height="10" rx="2" fill="var(--color-accent)" />
        {/* Connected client nodes */}
        {[
          [66, 48],
          [254, 48],
          [78, 136],
          [242, 134],
          [160, 22],
        ].map(([cx, cy], i) => (
          <g key={i}>
            <line x1="160" y1="90" x2={cx} y2={cy} stroke="var(--color-ink)" strokeOpacity="0.16" />
            <circle cx={cx} cy={cy} r="10" fill="var(--color-surface)" stroke="var(--color-ink)" strokeOpacity="0.18" />
            <circle cx={cx} cy={cy} r="3.5" fill={i % 2 === 0 ? 'var(--color-accent-deep)' : 'var(--color-ink)'} />
          </g>
        ))}
      </svg>
    );
  }

  if (kind === 'network') {
    return (
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" className="h-full w-full" fill="none" aria-hidden="true">
        <rect width="320" height="180" fill="#111214" />
        <g stroke="#FFFFFF" strokeOpacity="0.08">
          <path d="M24 45 H296 M24 90 H296 M24 135 H296" />
          <path d="M80 20 V160 M160 20 V160 M240 20 V160" />
        </g>
        {/* Shield & signal waveform */}
        <path
          d="M160 34 L208 52 V92 C208 122 186 140 160 150 C134 140 112 122 112 92 V52 Z"
          fill="#1B1D24"
          stroke="#7E7CA8"
          strokeWidth="1.5"
        />
        <path
          d="M44 102 L76 102 L90 78 L106 118 L124 88 L144 96 L160 66 L176 110 L194 84 L212 102 L276 102"
          stroke="#A8A6D6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="160" cy="66" r="4" fill="#F8F9FA" />
        <text x="30" y="34" fill="#9FA6B2" fontFamily="JetBrains Mono, monospace" fontSize="9" letterSpacing="1.4">
          JARINGAN &amp; KELISTRIKAN · SIAGA
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" className="h-full w-full" fill="none" aria-hidden="true">
      <rect width="320" height="180" fill="var(--color-canvas)" />
      {/* Isometric module + calibration ticks */}
      <g transform="translate(160, 92)">
        <polygon points="0,-54 64,-22 0,10 -64,-22" fill="var(--color-surface)" stroke="var(--color-ink)" strokeOpacity="0.22" />
        <polygon points="-64,-22 0,10 0,56 -64,24" fill="var(--color-canvas-2)" stroke="var(--color-ink)" strokeOpacity="0.22" />
        <polygon points="64,-22 0,10 0,56 64,24" fill="var(--color-accent)" fillOpacity="0.24" stroke="var(--color-accent-deep)" strokeOpacity="0.55" />
        <ellipse cx="0" cy="-22" rx="22" ry="11" fill="var(--color-canvas)" stroke="var(--color-accent-deep)" strokeWidth="1.5" />
        <path d="M-84,-22 H-70 M70,-22 H84 M0,-66 V-58" stroke="var(--color-accent-deep)" strokeWidth="1.5" />
      </g>
      <g stroke="var(--color-ink)" strokeOpacity="0.25" strokeWidth="1">
        <path d="M28 156 H292" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((t) => (
          <path key={t} d={`M${28 + t * 26.4} 152 V${t % 2 === 0 ? 162 : 158}`} />
        ))}
      </g>
    </svg>
  );
}

function FacilityIcon({ kind }: { kind: Facility['visual'] }) {
  if (kind === 'compute') return <CpuIcon size={18} weight="bold" />;
  if (kind === 'iot') return <WaveformIcon size={18} weight="bold" />;
  if (kind === 'network') return <ShieldCheckIcon size={18} weight="bold" />;
  return <CubeIcon size={18} weight="bold" />;
}

export function LayananSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bgWordRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const activeIdxRef = useRef(0);
  const wasDraggingRef = useRef(false);
  const dragState = useRef<{ active: boolean; dragging: boolean; lastX: number; pointerId: number }>({
    active: false,
    dragging: false,
    lastX: 0,
    pointerId: -1,
  });

  const [activeIndex, setActiveIndex] = useState(0);

  const getDistance = useCallback(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return 0;
    return Math.max(0, track.scrollWidth - pin.clientWidth);
  }, []);

  const scrollToCard = useCallback((index: number) => {
    const st = stRef.current;
    if (!st) return;
    const clamped = Math.max(0, Math.min(facilities.length - 1, index));
    const maxIdx = Math.max(1, facilities.length - 1);
    const cardRatio = clamped / maxIdx;
    const targetProgress =
      clamped === 0 ? 0.01 : clamped === facilities.length - 1 ? 0.99 : DWELL + cardRatio * GLIDE_SPAN;
    const targetY = st.start + targetProgress * (st.end - st.start);
    scrollToTarget(targetY, 0.95);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const diagrams = track.querySelectorAll<HTMLElement>('[data-card-diagram]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${Math.max(getDistance() * 1.25, window.innerHeight * 1.65)}`,
          pin: true,
          scrub: reduce ? 0.35 : 0.85,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onRefresh: (self) => {
            stRef.current = self;
          },
          onUpdate: (self) => {
            stRef.current = self;
            const glide = gsap.utils.clamp(0, 1, (self.progress - DWELL) / GLIDE_SPAN);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, glide).toFixed(4)})`;
            }
            const idx = Math.min(
              facilities.length - 1,
              Math.max(0, Math.round(glide * (facilities.length - 1))),
            );
            if (idx !== activeIdxRef.current) {
              activeIdxRef.current = idx;
              setActiveIndex(idx);
            }
          },
        },
      });

      stRef.current = tl.scrollTrigger ?? null;

      // Hold slightly on entry, glide smoothly across all cards, hold slightly on exit
      tl.set({}, {}, 0);
      tl.fromTo(
        track,
        { x: 0 },
        { x: () => -getDistance(), duration: GLIDE_SPAN, ease: 'none' },
        DWELL,
      );
      tl.set({}, {}, 1);

      if (diagrams.length > 0 && !reduce) {
        tl.fromTo(
          diagrams,
          { xPercent: 4.5 },
          { xPercent: -4.5, duration: GLIDE_SPAN, ease: 'none' },
          DWELL,
        );
      }

      if (bgWordRef.current) {
        tl.fromTo(
          bgWordRef.current,
          { xPercent: -12 },
          { xPercent: 12, duration: 1, ease: 'none' },
          0,
        );
      }
    }, section);

    // Keep horizontal distance accurate if card fonts/layout resize
    let lastWidth = track.scrollWidth;
    const ro = new ResizeObserver(() => {
      if (Math.abs(track.scrollWidth - lastWidth) > 2) {
        lastWidth = track.scrollWidth;
        ScrollTrigger.refresh();
      }
    });
    ro.observe(track);

    // Support two-finger horizontal swipe / Shift+Wheel directly on pinned section
    const onWheel = (e: WheelEvent) => {
      const st = stRef.current;
      if (!st || !st.isActive) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 2) return;
      const canScrollRight = e.deltaX > 0 && st.progress < 0.995;
      const canScrollLeft = e.deltaX < 0 && st.progress > 0.005;
      if (!canScrollRight && !canScrollLeft) return;
      e.preventDefault();
      const distance = Math.max(1, getDistance());
      const scrollSpan = Math.max(1, st.end - st.start);
      const ratio = (scrollSpan * GLIDE_SPAN) / distance;
      scrollByDelta(e.deltaX * ratio);
    };
    pin.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      pin.removeEventListener('wheel', onWheel);
      ro.disconnect();
      stRef.current = null;
      ctx.revert();
    };
  }, [getDistance]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragState.current = {
      active: true,
      dragging: false,
      lastX: e.clientX,
      pointerId: e.pointerId,
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    if (!state.active) return;
    const dx = e.clientX - state.lastX;
    if (!state.dragging) {
      if (Math.abs(dx) < 6) return;
      state.dragging = true;
      wasDraggingRef.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    state.lastX = e.clientX;
    const st = stRef.current;
    if (!st) return;
    const distance = Math.max(1, getDistance());
    const scrollSpan = Math.max(1, st.end - st.start);
    const ratio = (scrollSpan * GLIDE_SPAN) / distance;
    scrollByDelta(-dx * ratio);
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const state = dragState.current;
    if (!state.active) return;
    if (state.dragging) {
      if (e.currentTarget.hasPointerCapture(state.pointerId)) {
        e.currentTarget.releasePointerCapture(state.pointerId);
      }
      requestAnimationFrame(() => {
        wasDraggingRef.current = false;
      });
    }
    dragState.current = { active: false, dragging: false, lastX: 0, pointerId: -1 };
  };

  return (
    <section ref={sectionRef} id="layanan" className="relative z-20">
      <div
        ref={pinRef}
        className="relative flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden pt-[4.5rem] pb-4 md:pt-20 md:pb-6"
      >
        {/* Kinetic parallax background display type */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none overflow-hidden"
        >
          <div
            ref={bgWordRef}
            className="whitespace-nowrap text-[clamp(6.5rem,18vw,16rem)] leading-none font-extrabold tracking-[-0.06em] text-ink/[0.045]"
          >
            UPT LABORATORIUM &middot; INSTITUT WIDYA PRATAMA &middot; UPT LABORATORIUM
          </div>
        </div>

        {/* Header + Interactive Horizontal Controls */}
        <div className="mx-auto flex w-full max-w-[1400px] shrink-0 flex-wrap items-end justify-between gap-3 px-5 md:px-10">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              02 &middot; Ruang &amp; Layanan Utama
            </p>
            <KineticHeadline
              className="display mt-2.5 text-[clamp(1.75rem,3.6vw,3.35rem)] text-ink"
              lines={['Layanan teknis menyeluruh', <span className="text-ink-muted">untuk aktivitas akademik.</span>]}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <span className="eyebrow hidden lg:inline">Gulir / geser ke kanan</span>

            {/* Clickable 01..04 quick-jump pills */}
            <div className="glass-pill hidden items-center gap-1 rounded-full p-1 sm:flex" role="tablist" aria-label="Pilih layanan">
              {facilities.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.index}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Layanan ${item.index}: ${item.title}`}
                    onClick={() => scrollToCard(idx)}
                    className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] transition-all duration-300 ${
                      isActive
                        ? 'bg-ink text-paper shadow-sm'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.index}
                  </button>
                );
              })}
            </div>

            {/* Prev / Next buttons */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollToCard(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Kartu layanan sebelumnya"
                className="glass-pill btn-press grid h-9 w-9 place-items-center rounded-full text-ink transition-opacity disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowLeftIcon size={15} weight="bold" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(activeIndex + 1)}
                disabled={activeIndex === facilities.length - 1}
                aria-label="Kartu layanan berikutnya"
                className="glass-pill btn-press grid h-9 w-9 place-items-center rounded-full text-ink transition-opacity disabled:pointer-events-none disabled:opacity-35"
              >
                <ArrowRightIcon size={15} weight="bold" />
              </button>
            </div>

            <span className="glass-pill rounded-full px-3.5 py-1.5 font-mono text-[11.5px] font-semibold tracking-[0.14em] text-ink">
              0{activeIndex + 1} / 0{facilities.length}
            </span>
          </div>
        </div>

        {/* Horizontal track */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="flex min-h-0 w-full flex-1 cursor-grab items-center py-2 select-none active:cursor-grabbing md:py-3"
        >
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-5 px-5 will-change-transform md:gap-7 md:px-10 lg:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]"
          >
            {facilities.map((lab, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={lab.index}
                  data-active={isActive}
                  onClick={() => {
                    if (wasDraggingRef.current) return;
                    if (!isActive) scrollToCard(idx);
                  }}
                  className="service-card card-light group flex w-[84vw] max-w-[500px] shrink-0 flex-col justify-between rounded-[26px] bg-surface/95 p-4 backdrop-blur-sm sm:w-[68vw] sm:p-5 md:w-[465px] lg:w-[480px] lg:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[24px] leading-none font-semibold tracking-tight text-ink md:text-[30px]">
                        {lab.index}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-canvas px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-ink-muted uppercase">
                          {lab.capacity}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.12em] text-ink uppercase">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${lab.status === 'Aktif' ? 'bg-[#5FAF8C]' : 'bg-accent-deep'}`}
                          />
                          {lab.status}
                        </span>
                      </div>
                    </div>

                    {/* Technical SVG visual with subtle horizontal counter-parallax */}
                    <div
                      className={`mt-3 h-[clamp(108px,18svh,184px)] w-full overflow-hidden rounded-2xl border border-line ${
                        lab.visual === 'network' ? 'bg-[#111214]' : 'bg-canvas'
                      }`}
                    >
                      <div data-card-diagram className="h-full w-full scale-[1.06] will-change-transform">
                        <FacilityDiagram kind={lab.visual} />
                      </div>
                    </div>

                    <div className="mt-3.5 flex items-start justify-between gap-3">
                      <h3 className="text-[clamp(1.15rem,1.75vw,1.45rem)] leading-[1.18] font-semibold tracking-tight text-ink">
                        {lab.title}
                      </h3>
                      <span
                        className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-300 md:h-9 md:w-9 ${
                          isActive ? 'bg-ink text-paper' : 'bg-canvas text-ink'
                        }`}
                      >
                        <FacilityIcon kind={lab.visual} />
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-ink-muted lg:line-clamp-none">
                      {lab.description}
                    </p>
                  </div>

                  <div className="mt-4 border-t border-line pt-3.5">
                    <dl className="grid grid-cols-3 gap-2">
                      {lab.specs.map((spec) => (
                        <div key={spec.label} className="rounded-xl bg-canvas/75 px-2.5 py-1.5 md:px-3 md:py-2">
                          <dt className="font-mono text-[9px] tracking-[0.14em] text-ink-muted uppercase">{spec.label}</dt>
                          <dd className="mt-0.5 text-[11.5px] leading-snug font-semibold text-ink md:text-[12px]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">{lab.short}</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          scrollToTarget('#daftar');
                        }}
                        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:text-accent-deep"
                      >
                        Ajukan / Daftar <ArrowUpRightIcon size={13} weight="bold" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom horizontal progress bar */}
        <div className="mx-auto w-full max-w-[1400px] shrink-0 px-5 md:px-10">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">Daftar Layanan</span>
            <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10">
              <div
                ref={progressBarRef}
                className="absolute inset-y-0 left-0 w-full origin-left bg-accent-deep will-change-transform"
                style={{ transform: 'scaleX(0.04)' }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
              0{facilities.length} Bidang
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
