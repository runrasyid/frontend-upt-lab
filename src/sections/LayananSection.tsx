import { useEffect, useRef } from 'react';
import { ArrowUpRightIcon, CpuIcon, CubeIcon, ShieldCheckIcon, WaveformIcon } from '@phosphor-icons/react';
import { facilities, type Facility } from '../data/labData';
import { KineticHeadline } from '../components/KineticHeadline';
import { gsap, prefersReducedMotion, scrollToTarget } from '../animations/smoothScroll';

function FacilityDiagram({ kind }: { kind: Facility['visual'] }) {
  if (kind === 'compute') {
    return (
      <svg viewBox="0 0 320 180" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <pattern id="grid-hpc" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" stroke="var(--color-ink)" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="320" height="180" rx="14" fill="var(--color-canvas)" />
        <rect width="320" height="180" rx="14" fill="url(#grid-hpc)" />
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
      <svg viewBox="0 0 320 180" className="h-full w-full" fill="none" aria-hidden="true">
        <rect width="320" height="180" rx="14" fill="var(--color-canvas)" />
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
      <svg viewBox="0 0 320 180" className="h-full w-full" fill="none" aria-hidden="true">
        <rect width="320" height="180" rx="14" fill="#111214" />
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
    <svg viewBox="0 0 320 180" className="h-full w-full" fill="none" aria-hidden="true">
      <rect width="320" height="180" rx="14" fill="var(--color-canvas)" />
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
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const track = trackRef.current;
    if (!section || !pin || !track || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const getDistance = () => Math.max(0, track.scrollWidth - pin.clientWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${Math.max(getDistance(), window.innerHeight * 1.6)}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
            }
            if (counterRef.current) {
              const idx = Math.min(facilities.length, Math.max(1, Math.round(self.progress * (facilities.length - 1)) + 1));
              counterRef.current.textContent = `0${idx} / 0${facilities.length}`;
            }
          },
        },
      });

      tl.to(track, { x: () => -getDistance(), ease: 'none' }, 0);

      if (bgWordRef.current) {
        tl.fromTo(bgWordRef.current, { xPercent: -14 }, { xPercent: 14, ease: 'none' }, 0);
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="layanan" className="relative z-20">
      <div
        ref={pinRef}
        className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-20 pb-8 md:pt-24 md:pb-8"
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

        {/* Header */}
        <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-4 px-5 md:px-10">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              02 &middot; Ruang &amp; Layanan Utama
            </p>
            <KineticHeadline
              className="display mt-3 text-[clamp(2rem,4.6vw,3.9rem)] text-ink"
              lines={['Layanan teknis menyeluruh', <span className="text-ink-muted">untuk aktivitas akademik.</span>]}
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="eyebrow hidden sm:inline">Gulir untuk menelusuri</span>
            <span
              ref={counterRef}
              className="glass-pill rounded-full px-4 py-1.5 font-mono text-[12px] font-semibold tracking-[0.14em] text-ink"
            >
              01 / 0{facilities.length}
            </span>
          </div>
        </div>

        {/* Horizontal track */}
        <div className="my-auto py-4 md:py-5">
          <div
            ref={trackRef}
            className="flex w-max items-stretch gap-5 px-5 will-change-transform md:gap-7 md:px-10 lg:px-[max(2.5rem,calc((100vw-1400px)/2+2.5rem))]"
          >
            {facilities.map((lab) => (
              <article
                key={lab.index}
                className="card-light group flex w-[84vw] max-w-[520px] shrink-0 flex-col justify-between rounded-[26px] bg-surface/95 p-5 backdrop-blur-sm transition-[border-color,box-shadow] duration-500 hover:border-ink/25 hover:shadow-lift sm:w-[70vw] md:w-[480px] md:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[28px] leading-none font-semibold tracking-tight text-ink md:text-[34px]">
                      {lab.index}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-canvas px-3 py-1 font-mono text-[10.5px] font-medium tracking-[0.12em] text-ink-muted uppercase">
                        {lab.capacity}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[10.5px] font-medium tracking-[0.12em] text-ink uppercase">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${lab.status === 'Aktif' ? 'bg-[#5FAF8C]' : 'bg-accent-deep'}`}
                        />
                        {lab.status}
                      </span>
                    </div>
                  </div>

                  {/* Technical SVG visual */}
                  <div className="mt-4 aspect-[16/8.2] w-full overflow-hidden rounded-2xl border border-line">
                    <FacilityDiagram kind={lab.visual} />
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <h3 className="text-[clamp(1.25rem,2vw,1.55rem)] leading-[1.15] font-semibold tracking-tight text-ink">
                      {lab.title}
                    </h3>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-canvas text-ink">
                      <FacilityIcon kind={lab.visual} />
                    </span>
                  </div>

                  <p className="mt-2.5 text-[14px] leading-relaxed text-ink-muted">{lab.description}</p>
                </div>

                <div className="mt-5 border-t border-line pt-4">
                  <dl className="grid grid-cols-3 gap-2">
                    {lab.specs.map((spec) => (
                      <div key={spec.label} className="rounded-xl bg-canvas/75 px-3 py-2">
                        <dt className="font-mono text-[9.5px] tracking-[0.14em] text-ink-muted uppercase">{spec.label}</dt>
                        <dd className="mt-1 text-[12px] leading-snug font-semibold text-ink">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">{lab.short}</span>
                    <button
                      type="button"
                      onClick={() => scrollToTarget('#daftar')}
                      className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:text-accent-deep"
                    >
                      Ajukan / Daftar <ArrowUpRightIcon size={13} weight="bold" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Bottom horizontal progress bar */}
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-10">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">Daftar Layanan</span>
            <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-ink/10">
              <div
                ref={progressBarRef}
                className="absolute inset-y-0 left-0 w-full origin-left bg-accent-deep will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">04 Bidang</span>
          </div>
        </div>
      </div>
    </section>
  );
}
