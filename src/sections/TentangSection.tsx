import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from '@phosphor-icons/react';
import type { DemoPillar } from '../data/demo.js';
import { KineticHeadline } from '../components/KineticHeadline';
import { ScrubRevealText } from '../components/ScrubRevealText';
import { CustomVisual } from '../components/CustomVisual';
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  scrollByDelta,
  scrollToTarget,
} from '../animations/smoothScroll';
import { useDemoDb } from '../hooks/useDemoDb';

const DWELL = 0.04;
const GLIDE_SPAN = 1 - DWELL * 2;

function PillarIllustration({ kind }: { kind: DemoPillar['visual'] }) {
  if (kind === 'student') {
    return (
      <svg viewBox="0 0 360 190" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <pattern id="pillar-grid-1" width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" stroke="var(--color-ink)" strokeOpacity="0.05" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="360" height="190" fill="var(--color-canvas)" />
        <rect width="360" height="190" fill="url(#pillar-grid-1)" />

        <circle cx="180" cy="96" r="74" stroke="var(--color-accent)" strokeOpacity="0.22" strokeDasharray="3 5" />

        <g transform="translate(74, 34)">
          <rect
            x="16"
            y="0"
            width="180"
            height="108"
            rx="10"
            fill="var(--color-surface)"
            stroke="var(--color-ink)"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />
          <circle cx="30" cy="13" r="2.5" fill="var(--color-ink)" fillOpacity="0.25" />
          <circle cx="39" cy="13" r="2.5" fill="var(--color-ink)" fillOpacity="0.25" />
          <circle cx="48" cy="13" r="2.5" fill="var(--color-accent)" />
          <line x1="16" y1="24" x2="196" y2="24" stroke="var(--color-ink)" strokeOpacity="0.09" />

          <rect x="30" y="36" width="88" height="24" rx="6" fill="var(--color-canvas)" />
          <rect x="37" y="43" width="44" height="4" rx="2" fill="var(--color-ink)" fillOpacity="0.7" />
          <rect x="37" y="51" width="66" height="3.5" rx="1.75" fill="var(--color-accent)" />

          <rect x="30" y="68" width="88" height="24" rx="6" fill="var(--color-canvas)" />
          <rect x="37" y="75" width="52" height="4" rx="2" fill="var(--color-ink)" fillOpacity="0.5" />
          <rect x="37" y="83" width="48" height="3.5" rx="1.75" fill="#5FAF8C" />

          <rect
            x="128"
            y="36"
            width="54"
            height="56"
            rx="8"
            fill="var(--color-accent)"
            fillOpacity="0.14"
            stroke="var(--color-accent-deep)"
            strokeOpacity="0.45"
          />
          <circle cx="155" cy="57" r="11" fill="var(--color-accent-deep)" />
          <path
            d="M150.5 57.2 L153.8 60.5 L160 54.2"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="139" y="76" width="32" height="4" rx="2" fill="var(--color-accent-deep)" fillOpacity="0.75" />

          <path
            d="M2 110 H210 C210 116 205 120 198 120 H14 C7 120 2 116 2 110 Z"
            fill="var(--color-canvas-2)"
            stroke="var(--color-ink)"
            strokeOpacity="0.2"
            strokeWidth="1.4"
          />
        </g>

        <g transform="translate(38, 60)">
          <rect width="38" height="26" rx="8" fill="var(--color-surface)" stroke="var(--color-ink)" strokeOpacity="0.14" />
          <path d="M12 13 H26 M19 8 V18" stroke="var(--color-accent-deep)" strokeWidth="1.8" strokeLinecap="round" />
        </g>
        <g transform="translate(284, 94)">
          <rect width="40" height="26" rx="8" fill="var(--color-surface)" stroke="var(--color-ink)" strokeOpacity="0.14" />
          <circle cx="14" cy="13" r="3.5" fill="#5FAF8C" />
          <rect x="21" y="11" width="11" height="4" rx="2" fill="var(--color-ink)" fillOpacity="0.45" />
        </g>
      </svg>
    );
  }

  if (kind === 'infra') {
    return (
      <svg viewBox="0 0 360 190" className="h-full w-full" fill="none" aria-hidden="true">
        <rect width="360" height="190" fill="#080616" />
        <g stroke="#FFF3E3" strokeOpacity="0.06">
          <path d="M0 38 H360 M0 76 H360 M0 114 H360 M0 152 H360" />
          <path d="M60 0 V190 M120 0 V190 M180 0 V190 M240 0 V190 M300 0 V190" />
        </g>

        <path d="M66 95 H134 M226 95 H294" stroke="#F5C46B" strokeWidth="1.6" strokeDasharray="4 4" />

        <g transform="translate(34, 44)">
          <rect width="64" height="102" rx="10" fill="#121028" stroke="#0F42C0" strokeOpacity="0.65" strokeWidth="1.3" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(10, ${13 + row * 21})`}>
              <rect width="44" height="13" rx="3.5" fill={row === 0 ? '#0F42C0' : '#0B091D'} />
              <circle cx="36" cy="6.5" r="2.2" fill={row < 2 ? '#5FAF8C' : '#F5C46B'} />
              <rect x="6" y="5" width="18" height="3" rx="1.5" fill="#FFF3E3" fillOpacity="0.4" />
            </g>
          ))}
        </g>

        <g transform="translate(134, 34)">
          <rect width="92" height="122" rx="14" fill="#141130" stroke="#F5C46B" strokeOpacity="0.65" strokeWidth="1.5" />
          <circle cx="46" cy="48" r="25" fill="#080616" stroke="#0F42C0" strokeWidth="1.6" />
          <path
            d="M27 48 H36 L41 36 L47 60 L53 43 L57 48 H65"
            stroke="#5FAF8C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="18" y="86" width="56" height="8" rx="4" fill="#080616" />
          <rect x="18" y="86" width="44" height="8" rx="4" fill="#F5C46B" />
          <circle cx="24" cy="105" r="2.5" fill="#5FAF8C" />
          <rect x="31" y="103" width="38" height="4" rx="2" fill="#FFF3E3" fillOpacity="0.42" />
        </g>

        <g transform="translate(262, 44)">
          <rect width="64" height="102" rx="10" fill="#121028" stroke="#0F42C0" strokeOpacity="0.65" strokeWidth="1.3" />
          <rect x="11" y="14" width="42" height="28" rx="5" fill="#0B091D" stroke="#FFF3E3" strokeOpacity="0.14" />
          <path d="M19 31 L27 23 L34 28 L44 19" stroke="#F5C46B" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="11" y="52" width="19" height="18" rx="4" fill="#0B091D" />
          <circle cx="20.5" cy="61" r="3" fill="#5FAF8C" />
          <rect x="34" y="52" width="19" height="18" rx="4" fill="#0B091D" />
          <circle cx="43.5" cy="61" r="3" fill="#F5C46B" />
          <rect x="11" y="78" width="42" height="11" rx="3.5" fill="#0F42C0" fillOpacity="0.72" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 190" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <pattern id="pillar-grid-3" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M 18 0 L 0 0 0 18" stroke="var(--color-ink)" strokeOpacity="0.05" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="360" height="190" fill="var(--color-canvas)" />
      <rect width="360" height="190" fill="url(#pillar-grid-3)" />

      <path
        d="M92 126 C126 126 132 95 168 95 C204 95 212 62 252 62"
        stroke="var(--color-accent-deep)"
        strokeWidth="2"
        strokeDasharray="4 4"
      />

      <g transform="translate(38, 96)">
        <rect
          width="84"
          height="58"
          rx="12"
          fill="var(--color-surface)"
          stroke="var(--color-ink)"
          strokeOpacity="0.16"
          strokeWidth="1.4"
        />
        <circle cx="24" cy="24" r="9" fill="var(--color-accent)" fillOpacity="0.22" />
        <circle cx="24" cy="24" r="4" fill="var(--color-accent-deep)" />
        <rect x="40" y="18" width="30" height="4.5" rx="2.25" fill="var(--color-ink)" fillOpacity="0.7" />
        <rect x="40" y="26" width="22" height="3.5" rx="1.75" fill="var(--color-ink)" fillOpacity="0.3" />
        <rect x="15" y="42" width="54" height="4" rx="2" fill="var(--color-canvas-2)" />
        <rect x="15" y="42" width="34" height="4" rx="2" fill="var(--color-accent)" />
      </g>

      <g transform="translate(138, 64)">
        <rect
          width="84"
          height="62"
          rx="12"
          fill="var(--color-surface)"
          stroke="var(--color-accent-deep)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />
        <rect x="14" y="14" width="24" height="20" rx="5" fill="var(--color-ink)" />
        <rect x="20" y="20" width="12" height="8" rx="2" fill="var(--color-accent)" />
        <rect x="45" y="17" width="25" height="4.5" rx="2.25" fill="var(--color-ink)" fillOpacity="0.75" />
        <rect x="45" y="25" width="19" height="3.5" rx="1.75" fill="var(--color-accent-deep)" />
        <rect x="14" y="44" width="56" height="5" rx="2.5" fill="var(--color-canvas-2)" />
        <rect x="14" y="44" width="44" height="5" rx="2.5" fill="var(--color-accent-deep)" />
      </g>

      <g transform="translate(238, 34)">
        <rect
          width="84"
          height="74"
          rx="12"
          fill="var(--color-surface)"
          stroke="var(--color-ink)"
          strokeOpacity="0.18"
          strokeWidth="1.4"
        />
        <rect x="18" y="38" width="10" height="18" rx="3" fill="var(--color-canvas-2)" />
        <rect x="33" y="28" width="10" height="28" rx="3" fill="var(--color-accent)" fillOpacity="0.65" />
        <rect x="48" y="18" width="10" height="38" rx="3" fill="var(--color-accent-deep)" />
        <circle cx="65" cy="21" r="7" fill="#5FAF8C" />
        <path
          d="M62 21.2 L64.2 23.4 L68.2 19.2"
          stroke="#FFFFFF"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="14" y1="61" x2="70" y2="61" stroke="var(--color-ink)" strokeOpacity="0.12" />
      </g>

      <g transform="translate(154, 146)">
        <rect width="168" height="16" rx="8" fill="var(--color-surface)" stroke="var(--color-ink)" strokeOpacity="0.1" />
        <circle cx="14" cy="8" r="3" fill="#5FAF8C" />
        <rect x="24" y="6" width="54" height="4" rx="2" fill="var(--color-ink)" fillOpacity="0.28" />
        <rect x="88" y="6" width="64" height="4" rx="2" fill="var(--color-accent)" fillOpacity="0.55" />
      </g>
    </svg>
  );
}

export function TentangSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const bgWordRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  const dragState = useRef({ active: false, dragging: false, lastX: 0, pointerId: -1 });
  const wasDraggingRef = useRef(false);
  const activeIdxRef = useRef(0);

  const { db } = useDemoDb();
  const { about, pillars } = db;
  const [activeIndex, setActiveIndex] = useState(0);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, pillars.length - 1));

  const getDistance = useCallback(() => {
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!pin || !track) return 0;
    return Math.max(0, track.scrollWidth - pin.clientWidth);
  }, []);

  const scrollToCard = useCallback(
    (index: number) => {
      const st = stRef.current;
      if (!st || pillars.length <= 1) return;
      const clamped = Math.max(0, Math.min(pillars.length - 1, index));
      const maxIdx = Math.max(1, pillars.length - 1);
      const cardRatio = clamped / maxIdx;
      const targetProgress =
        clamped === 0 ? 0.01 : clamped === pillars.length - 1 ? 0.99 : DWELL + cardRatio * GLIDE_SPAN;
      const targetY = st.start + targetProgress * (st.end - st.start);
      scrollToTarget(targetY, 0.9);
    },
    [pillars.length],
  );

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track) return;

    const reduce = prefersReducedMotion();
    const count = Math.max(1, pillars.length);

    const ctx = gsap.context(() => {
      const diagrams = track.querySelectorAll<HTMLElement>('[data-pillar-diagram]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${Math.max(getDistance() * 1.25, window.innerHeight * (count === 1 ? 0.75 : 1.55))}`,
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
            const idx = count <= 1 ? 0 : Math.min(count - 1, Math.max(0, Math.round(glide * (count - 1))));
            if (idx !== activeIdxRef.current) {
              activeIdxRef.current = idx;
              setActiveIndex(idx);
            }
          },
        },
      });

      stRef.current = tl.scrollTrigger ?? null;

      tl.set({}, {}, 0);
      tl.fromTo(
        track,
        { x: 0 },
        { x: () => -getDistance(), duration: GLIDE_SPAN, ease: 'none' },
        DWELL,
      );
      tl.set({}, {}, 1);

      if (diagrams.length > 0 && !reduce && count > 1) {
        tl.fromTo(
          diagrams,
          { xPercent: 4 },
          { xPercent: -4, duration: GLIDE_SPAN, ease: 'none' },
          DWELL,
        );
      }

      if (bgWordRef.current) {
        tl.fromTo(
          bgWordRef.current,
          { xPercent: -10 },
          { xPercent: 10, duration: 1, ease: 'none' },
          0,
        );
      }
    }, section);

    let lastWidth = track.scrollWidth;
    const ro = new ResizeObserver(() => {
      if (Math.abs(track.scrollWidth - lastWidth) > 2) {
        lastWidth = track.scrollWidth;
        ScrollTrigger.refresh();
      }
    });
    ro.observe(track);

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
  }, [getDistance, pillars.length]);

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

  const totalFormatted = String(pillars.length).padStart(2, '0');
  const currentFormatted = String(safeActiveIndex + 1).padStart(2, '0');

  return (
    <section ref={sectionRef} id="tentang" className="relative z-20">
      {/* Editorial Intro */}
      <div className="mx-auto max-w-[1400px] px-5 pt-24 pb-12 md:px-10 md:pt-36 md:pb-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              01 &middot; Peran &amp; Nilai Utama
            </p>
            <KineticHeadline
              className="display mt-5 text-[clamp(2.3rem,5.6vw,5rem)] text-ink"
              lines={[
                about.tentangLine1 || 'Garda terdepan',
                <span className="text-ink-muted">{about.tentangLine2 || 'operasional teknis kampus.'}</span>,
              ]}
            />
            <ScrubRevealText
              className="mt-8 max-w-[38rem] text-[clamp(1.15rem,1.9vw,1.6rem)] leading-[1.35] font-medium tracking-tight text-ink"
              text={about.uptDefinition}
              highlight={about.uptHighlights}
            />
          </div>
        </div>
      </div>

      {/* Horizontal Scroll-to-Right Pinned Pillar Cards */}
      <div
        ref={pinRef}
        className="relative flex h-[100svh] min-h-[580px] w-full flex-col justify-between overflow-hidden pt-[4.5rem] pb-4 md:pt-20 md:pb-6"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none overflow-hidden"
        >
          <div
            ref={bgWordRef}
            className="whitespace-nowrap text-[clamp(6rem,17vw,15rem)] leading-none font-extrabold tracking-[-0.06em] text-ink/[0.045]"
          >
            PERAN UTAMA &middot; GARDA TERDEPAN &middot; UPT LABORATORIUM
          </div>
        </div>

        {/* Controls Header */}
        <div className="mx-auto flex w-full max-w-[1400px] shrink-0 flex-wrap items-end justify-between gap-3 px-5 md:px-10">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              01 &middot; Pilar Operasional
            </p>
            <h3 className="display mt-2 text-[clamp(1.65rem,3.4vw,3rem)] text-ink">
              Tiga fokus utama <span className="text-ink-muted">UPT Laboratorium.</span>
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {pillars.length > 1 && <span className="eyebrow hidden lg:inline">Gulir / geser ke kanan</span>}

            {pillars.length > 1 && (
              <div
                className="glass-pill hidden max-w-[18rem] items-center gap-1 overflow-x-auto rounded-full p-1 [scrollbar-width:none] sm:flex"
                role="tablist"
                aria-label="Pilih pilar utama"
              >
                {pillars.map((item, idx) => {
                  const isActive = idx === safeActiveIndex;
                  const numLabel = item.index || String(idx + 1).padStart(2, '0');
                  return (
                    <button
                      key={item.id || numLabel}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Pilar ${numLabel}: ${item.title}`}
                      onClick={() => scrollToCard(idx)}
                      className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold tracking-[0.12em] transition-all duration-300 ${
                        isActive ? 'bg-ink text-paper shadow-sm' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {numLabel}
                    </button>
                  );
                })}
              </div>
            )}

            {pillars.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollToCard(safeActiveIndex - 1)}
                  disabled={safeActiveIndex <= 0}
                  aria-label="Pilar sebelumnya"
                  className="glass-pill btn-press grid h-9 w-9 place-items-center rounded-full text-ink transition-opacity disabled:pointer-events-none disabled:opacity-35 md:h-10 md:w-10"
                >
                  <ArrowLeftIcon size={15} weight="bold" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCard(safeActiveIndex + 1)}
                  disabled={safeActiveIndex >= pillars.length - 1}
                  aria-label="Pilar berikutnya"
                  className="glass-pill btn-press grid h-9 w-9 place-items-center rounded-full text-ink transition-opacity disabled:pointer-events-none disabled:opacity-35 md:h-10 md:w-10"
                >
                  <ArrowRightIcon size={15} weight="bold" />
                </button>
              </div>
            )}

            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-ink-muted">
              <span className="text-ink">{currentFormatted}</span> / {totalFormatted}
            </span>
          </div>
        </div>

        {/* Horizontal Track */}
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
            {pillars.map((p, idx) => {
              const dark = p.tone === 'dark';
              const isActive = idx === safeActiveIndex;
              const displayIndex = p.index || String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={p.id || displayIndex}
                  data-pillar
                  data-active={isActive}
                  onClick={() => {
                    if (wasDraggingRef.current) return;
                    if (!isActive) scrollToCard(idx);
                  }}
                  className={`service-card group relative flex w-[84vw] max-w-[460px] shrink-0 flex-col rounded-[26px] border p-5 backdrop-blur-sm sm:w-[64vw] md:w-[440px] lg:w-[480px] lg:p-6 ${
                    dark
                      ? 'border-panel-dark-border bg-panel-dark/95 text-panel-dark-ink shadow-[0_30px_60px_-30px_rgba(8,6,22,0.65)]'
                      : 'card-light bg-surface/95 text-ink'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`truncate font-mono text-[11px] tracking-[0.16em] uppercase ${
                        dark ? 'text-panel-dark-muted' : 'text-ink-muted'
                      }`}
                    >
                      {displayIndex} / {p.title}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full border transition-colors duration-500 ${
                        dark
                          ? 'border-panel-dark-ink/40 group-hover:border-[#F5C46B] group-hover:bg-[#F5C46B]'
                          : 'border-ink/25 group-hover:border-accent group-hover:bg-accent'
                      }`}
                    />
                  </div>

                  {/* Editorial SVG / Custom SVG / Image container */}
                  <div
                    className={`mt-4 h-[clamp(124px,20svh,188px)] w-full overflow-hidden rounded-2xl border ${
                      dark ? 'border-white/10 bg-panel-dark' : 'border-line bg-canvas'
                    }`}
                  >
                    <div data-pillar-diagram className="h-full w-full scale-[1.06] will-change-transform">
                      <CustomVisual
                        mode={p.visualMode}
                        customSvg={p.customSvg}
                        imageUrl={p.imageUrl}
                        alt={p.lead}
                        fallback={<PillarIllustration kind={p.visual} />}
                      />
                    </div>
                  </div>

                  <h3 className="mt-4 text-[clamp(1.2rem,1.9vw,1.6rem)] leading-[1.18] font-semibold tracking-tight break-words">
                    {p.lead}
                  </h3>

                  {p.points.length > 0 && (
                    <ul
                      className={`mt-auto grid gap-2 border-t pt-4 ${
                        dark ? 'border-white/10' : 'border-line'
                      }`}
                    >
                      {p.points.map((pt, ptIdx) => (
                        <li key={`${ptIdx}-${pt}`} className="flex items-start gap-2.5 text-[13px] font-medium md:text-[13.5px]">
                          <span
                            className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                              dark ? 'bg-[#F5C46B]/18 text-[#F5C46B]' : 'bg-ink/[0.07] text-ink'
                            }`}
                          >
                            <CheckIcon size={11} weight="bold" />
                          </span>
                          <span className="break-words">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Rail */}
        <div className="mx-auto flex w-full max-w-[1400px] shrink-0 items-center justify-between gap-4 px-5 md:px-10">
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10">
            <div
              ref={progressBarRef}
              className="absolute inset-y-0 left-0 w-full origin-left bg-accent-deep will-change-transform"
              style={{ transform: 'scaleX(0.04)' }}
            />
          </div>
          <span className="eyebrow hidden sm:inline">Gulir untuk melanjutkan</span>
        </div>
      </div>
    </section>
  );
}
