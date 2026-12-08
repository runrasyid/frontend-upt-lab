import { useEffect, useRef } from 'react';
import { metrics } from '../data/labData';
import { KineticHeadline } from '../components/KineticHeadline';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';

function formatMetric(value: number, decimals: number, suffix: string) {
  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString('id-ID');
  return `${formatted}${suffix}`;
}

export function PencapaianSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion()) {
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
        scrollTrigger: { trigger: '[data-metric-grid]', start: 'top 82%', once: true },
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
  }, []);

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
            Komitmen berkelanjutan UPT Laboratorium Institut Widya Pratama dalam mendukung kesiapan perangkat, jaringan, dan layanan
            sivitas akademika.
          </p>
        </div>

        <div data-metric-grid className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-5">
          {metrics.map((m, i) => (
            <article
              key={m.label}
              data-metric-card
              className="card-light flex min-h-[210px] flex-col justify-between rounded-[26px] bg-surface/88 p-6 backdrop-blur-md transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-lift md:min-h-[245px] md:p-7"
            >
              <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.16em] text-ink-muted uppercase">
                <span>0{i + 1}</span>
                <span>{m.note}</span>
              </div>

              <div className="mt-8">
                <span
                  ref={(el) => {
                    valueRefs.current[i] = el;
                  }}
                  className="display block text-[clamp(2.8rem,4.6vw,4.1rem)] text-ink tabular-nums"
                >
                  {formatMetric(m.value, m.decimals, m.suffix)}
                </span>
                <p className="mt-3 text-[15px] font-semibold tracking-tight text-ink">{m.label}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
