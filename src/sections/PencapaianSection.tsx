import { useEffect, useRef } from 'react';
import type { DemoMetric } from '../data/demo.js';
import { KineticHeadline } from '../components/KineticHeadline';
import { CustomVisual } from '../components/CustomVisual';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';
import { useDemoDb } from '../hooks/useDemoDb';

function formatMetric(value: number, decimals: number, suffix: string) {
  const safeVal = Number.isFinite(value) ? value : 0;
  const formatted =
    decimals > 0
      ? safeVal.toFixed(decimals)
      : Math.round(safeVal).toLocaleString('id-ID');
  return `${formatted}${suffix}`;
}

function MetricVisual({ kind }: { kind: DemoMetric['visual'] }) {
  if (kind === 'computers') {
    return (
      <svg viewBox="0 0 260 92" className="h-full w-full" fill="none" aria-hidden="true">
        {[0, 1].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const x = 14 + col * 59;
            const y = 10 + row * 36;
            const active = (row === 0 && col < 3) || (row === 1 && col === 1);
            return (
              <g key={`${row}-${col}`} transform={`translate(${x}, ${y})`}>
                <rect
                  width="50"
                  height="26"
                  rx="6"
                  fill={active ? 'var(--color-accent)' : 'var(--color-canvas)'}
                  fillOpacity={active ? 0.16 : 1}
                  stroke={active ? 'var(--color-accent-deep)' : 'var(--color-ink)'}
                  strokeOpacity={active ? 0.55 : 0.14}
                  strokeWidth="1.3"
                />
                <rect
                  x="7"
                  y="7"
                  width="24"
                  height="4"
                  rx="2"
                  fill={active ? 'var(--color-accent-deep)' : 'var(--color-ink)'}
                  fillOpacity={active ? 0.85 : 0.25}
                />
                <rect x="7" y="14" width="16" height="3" rx="1.5" fill="var(--color-ink)" fillOpacity="0.18" />
                <circle cx="41" cy="13" r="2.6" fill={active ? '#5FAF8C' : 'var(--color-ink-muted)'} opacity={active ? 1 : 0.4} />
              </g>
            );
          }),
        )}
        <path d="M24 84 H236" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="1.3" strokeDasharray="3 4" />
      </svg>
    );
  }

  if (kind === 'rooms') {
    return (
      <svg viewBox="0 0 260 92" className="h-full w-full" fill="none" aria-hidden="true">
        <path d="M28 46 H232" stroke="var(--color-accent-deep)" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
        {[0, 1, 2].map((col) => {
          const x = 18 + col * 78;
          return (
            <g key={col}>
              <rect
                x={x}
                y="8"
                width="68"
                height="28"
                rx="7"
                fill="var(--color-canvas)"
                stroke={col < 2 ? 'var(--color-accent-deep)' : 'var(--color-ink)'}
                strokeOpacity={col < 2 ? 0.55 : 0.16}
                strokeWidth="1.3"
              />
              <circle cx={x + 13} cy="22" r="3" fill="var(--color-accent-deep)" />
              <rect x={x + 22} y="19" width="32" height="5" rx="2.5" fill="var(--color-ink)" fillOpacity="0.22" />
              <line x1={x + 34} y1="36" x2={x + 34} y2="56" stroke="var(--color-accent)" strokeOpacity="0.45" strokeWidth="1.3" />

              <rect
                x={x}
                y="56"
                width="68"
                height="28"
                rx="7"
                fill={col === 2 ? 'var(--color-accent)' : 'var(--color-canvas)'}
                fillOpacity={col === 2 ? 0.16 : 1}
                stroke={col === 2 ? 'var(--color-accent-deep)' : 'var(--color-ink)'}
                strokeOpacity={col === 2 ? 0.55 : 0.16}
                strokeWidth="1.3"
              />
              <circle cx={x + 13} cy="70" r="3" fill={col === 2 ? '#5FAF8C' : 'var(--color-accent)'} />
              <rect x={x + 22} y="67" width="28" height="5" rx="2.5" fill="var(--color-ink)" fillOpacity="0.22" />
            </g>
          );
        })}
      </svg>
    );
  }

  if (kind === 'people') {
    return (
      <svg viewBox="0 0 260 92" className="h-full w-full" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="metric-growth-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.34" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M14 22 H246 M14 48 H246 M14 74 H246" stroke="var(--color-ink)" strokeOpacity="0.07" strokeWidth="1" />
        <path
          d="M18 72 C58 68 78 54 114 49 C150 44 176 26 236 16 L236 78 L18 78 Z"
          fill="url(#metric-growth-fill)"
        />
        <path
          d="M18 72 C58 68 78 54 114 49 C150 44 176 26 236 16"
          stroke="var(--color-accent-deep)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {[
          [18, 72],
          [76, 58],
          [134, 45],
          [188, 28],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="3.5"
            fill="var(--color-surface)"
            stroke="var(--color-accent-deep)"
            strokeWidth="1.8"
          />
        ))}
        <circle cx="236" cy="16" r="7" fill="#5FAF8C" fillOpacity="0.24" />
        <circle cx="236" cy="16" r="3.8" fill="#5FAF8C" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 92" className="h-full w-full" fill="none" aria-hidden="true">
      <g transform="translate(48, 46)">
        <circle r="31" stroke="var(--color-ink)" strokeOpacity="0.1" strokeWidth="5" />
        <circle
          r="31"
          stroke="var(--color-accent-deep)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="190 196"
          transform="rotate(-90)"
        />
        <circle r="5" fill="#5FAF8C" />
      </g>

      <rect
        x="98"
        y="16"
        width="146"
        height="60"
        rx="12"
        fill="var(--color-canvas)"
        stroke="var(--color-ink)"
        strokeOpacity="0.12"
      />
      <path
        d="M112 48 H134 L142 33 L151 61 L160 39 L168 48 H194 L201 36 L208 53 L215 48 H230"
        stroke="var(--color-accent-deep)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="228" cy="30" r="3" fill="#5FAF8C" />
    </svg>
  );
}

export function PencapaianSection() {
  const { db } = useDemoDb();
  const { description, metrics } = db.achievements;

  const sectionRef = useRef<HTMLElement>(null);
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion() || hasAnimatedRef.current) {
      metrics.forEach((m, i) => {
        const node = valueRefs.current[i];
        if (node) node.textContent = formatMetric(m.value, m.decimals, m.suffix);
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-metric-card]', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '[data-metric-grid]',
          start: 'top 82%',
          once: true,
          onEnter: () => {
            hasAnimatedRef.current = true;
          },
        },
      });

      metrics.forEach((m, i) => {
        const node = valueRefs.current[i];
        if (!node) return;
        const counter = { current: 0 };
        node.textContent = formatMetric(0, m.decimals, m.suffix);
        gsap.to(counter, {
          current: m.value,
          duration: 1.8,
          ease: 'power2.out',
          delay: i * 0.08,
          scrollTrigger: { trigger: '[data-metric-grid]', start: 'top 82%', once: true },
          onUpdate: () => {
            node.textContent = formatMetric(counter.current, m.decimals, m.suffix);
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [metrics]);

  const gridColsClass =
    metrics.length === 1
      ? 'max-w-[420px]'
      : metrics.length === 2
        ? 'sm:grid-cols-2 max-w-[860px]'
        : metrics.length === 3
          ? 'sm:grid-cols-2 lg:grid-cols-3'
          : 'sm:grid-cols-2 lg:grid-cols-4';

  return (
    <section ref={sectionRef} id="pencapaian" className="relative z-20 px-5 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              04 &middot; Pencapaian &amp; Kontribusi
            </p>
            <KineticHeadline
              className="display mt-4 text-[clamp(2.2rem,5.2vw,4.6rem)] text-ink"
              lines={[
                'Kontribusi nyata dalam',
                'menjaga kualitas',
                <>
                  sarana <span className="text-accent">akademik.</span>
                </>,
              ]}
            />
          </div>
          <p className="text-[14.5px] leading-relaxed text-ink-muted md:col-span-4 md:pb-2 md:text-right">
            {description}
          </p>
        </div>

        <div data-metric-grid className={`mt-14 grid grid-cols-1 gap-4 md:mt-20 lg:gap-5 ${gridColsClass}`}>
          {metrics.map((m, i) => (
            <article
              key={m.id || `${i}-${m.label}`}
              data-metric-card
              className="card-light group flex flex-col justify-between rounded-[26px] bg-surface/90 p-6 backdrop-blur-md transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-lift md:p-7"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] tracking-[0.16em] text-ink-muted uppercase">
                <span className="shrink-0">{String(i + 1).padStart(2, '0')}</span>
                <span className="truncate text-right">{m.note}</span>
              </div>

              {/* Technical SVG / Custom SVG / Image graphic */}
              <div className="my-5 h-[88px] w-full overflow-hidden rounded-2xl border border-line bg-surface/70 p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <CustomVisual
                  mode={m.visualMode}
                  customSvg={m.customSvg}
                  imageUrl={m.imageUrl}
                  alt={m.label}
                  fallback={<MetricVisual kind={m.visual} />}
                />
              </div>

              <div>
                <span
                  ref={(el) => {
                    valueRefs.current[i] = el;
                  }}
                  className="display block text-[clamp(2.6rem,4.4vw,3.9rem)] text-ink tabular-nums"
                >
                  {formatMetric(m.value, m.decimals, m.suffix)}
                </span>
                <p className="mt-2.5 text-[15px] font-semibold tracking-tight break-words text-ink">{m.label}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
