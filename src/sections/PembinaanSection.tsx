import { useEffect, useRef } from 'react';
import { processSteps } from '../data/labData';
import { KineticHeadline } from '../components/KineticHeadline';
import { PROCESS_PIN_VH } from '../animations/useScrollChoreography';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';

export function PembinaanSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const totalSteps = processSteps.length;
    const CLOSE_THRESHOLD = 0.87;

    const getStepForProgress = (progress: number) => {
      if (progress >= CLOSE_THRESHOLD) return totalSteps;
      const normalized = progress / CLOSE_THRESHOLD;
      return Math.min(totalSteps - 1, Math.max(0, Math.floor(normalized * totalSteps)));
    };

    const applyStep = (activeIndex: number) => {
      stepRefs.current.forEach((node, i) => {
        if (!node) return;
        node.classList.toggle('is-active', i === activeIndex);
        node.classList.toggle('is-done', i < activeIndex);
      });
      if (labelRef.current) {
        if (activeIndex >= totalSteps) {
          labelRef.current.textContent = `SELESAI · 0${totalSteps} / 0${totalSteps}`;
        } else {
          labelRef.current.textContent = `TAHAP 0${activeIndex + 1} / 0${totalSteps}`;
        }
      }
    };

    applyStep(0);

    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      let lastIndex = 0;
      gsap.to(
        {},
        {
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${window.innerHeight * PROCESS_PIN_VH}`,
            pin: true,
            scrub: reduce ? 0.3 : 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (barRef.current) {
                barRef.current.style.transform = `scaleX(${self.progress.toFixed(4)})`;
              }
              const nextIndex = getStepForProgress(self.progress);
              if (nextIndex !== lastIndex) {
                lastIndex = nextIndex;
                applyStep(nextIndex);
              }
            },
            onLeave: () => {
              if (lastIndex !== totalSteps) {
                lastIndex = totalSteps;
                applyStep(totalSteps);
              }
            },
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="pembinaan" className="relative z-20 flex min-h-[100svh] items-center px-5 py-20 md:px-10 md:py-24">
      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-6">
        {/* Left: Editorial title & progress */}
        <div className="md:col-span-4">
          <p className="eyebrow flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            03 &middot; Fokus Operasional
          </p>
          <KineticHeadline
            className="display mt-4 text-[clamp(2.2rem,4.8vw,4.2rem)] text-ink"
            lines={[
              'Ruang Lingkup',
              <>
                &amp; Pembinaan<span className="text-accent">.</span>
              </>,
            ]}
          />
          <p className="mt-4 max-w-[22rem] text-[14.5px] leading-relaxed text-ink-muted md:mt-5 md:text-[15.5px]">
            Memadukan praktik teknis lapangan dengan pengembangan kapasitas diri untuk menghasilkan layanan laboratorium yang
            profesional dan berintegritas.
          </p>

          <div className="mt-6 max-w-[16rem] md:mt-8">
            <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.16em] text-ink-muted uppercase">
              <span ref={labelRef}>TAHAP 01 / 03</span>
              <span>TERPADU</span>
            </div>
            <div className="relative mt-2.5 h-[3px] w-full overflow-hidden rounded-full bg-ink/10">
              <div
                ref={barRef}
                className="absolute inset-y-0 left-0 w-full origin-left bg-accent-deep will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>

        {/* Center: Persistent 3D Laptop viewport window with subtle HUD ring */}
        <div className="relative flex h-[170px] items-center justify-center md:col-span-4 md:h-[440px]" aria-hidden="true">
          <div className="pointer-events-none aspect-square w-[160px] rounded-full border border-ink/[0.08] md:w-[320px]" />
          <div className="pointer-events-none absolute aspect-square w-[125px] rounded-full border border-dashed border-accent/30 md:w-[250px]" />
        </div>

        {/* Right: 3 sequentially activated step cards */}
        <div className="grid gap-3 md:col-span-4 md:gap-4">
          {processSteps.map((step, i) => (
            <article
              key={step.index}
              ref={(el) => {
                stepRefs.current[i] = el;
              }}
              className="step-card card-light rounded-[24px] p-5 md:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="step-check h-2.5 w-2.5 rounded-full border border-current transition-colors" />
                  <span className="step-index font-mono text-[11px] font-semibold tracking-[0.16em] text-ink-muted">
                    {step.index}
                  </span>
                </div>
                <span className="step-meta font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
                  {step.meta}
                </span>
              </div>

              <h3 className="mt-3 text-[18px] leading-snug font-semibold tracking-tight md:text-[20px]">{step.title}</h3>

              <div className="step-body">
                <div>
                  <p className="pt-2.5 text-[13.5px] leading-relaxed opacity-75 md:text-[14px]">{step.body}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
