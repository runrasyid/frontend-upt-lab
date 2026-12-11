import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckIcon } from '@phosphor-icons/react';
import { KineticHeadline } from '../components/KineticHeadline';
import { PROCESS_PIN_VH } from '../animations/useScrollChoreography';
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToTarget } from '../animations/smoothScroll';
import { useDemoDb } from '../hooks/useDemoDb';

const CLOSE_THRESHOLD = 0.87;

export function PembinaanSection() {
  const { db } = useDemoDb();
  const { headingLine1, headingLine2, description, steps: processSteps } = db.process;

  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const barRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || processSteps.length === 0) return;

    stepRefs.current = stepRefs.current.slice(0, processSteps.length);
    const totalSteps = processSteps.length;
    const totalLabel = String(totalSteps).padStart(2, '0');

    const getStepForProgress = (progress: number) => {
      if (progress >= CLOSE_THRESHOLD) return totalSteps;
      const normalized = progress / CLOSE_THRESHOLD;
      return Math.min(totalSteps - 1, Math.max(0, Math.floor(normalized * totalSteps)));
    };

    const applyStep = (nextIdx: number) => {
      setActiveIndex(nextIdx);
      stepRefs.current.forEach((node, i) => {
        if (!node) return;
        node.classList.toggle('is-active', i === nextIdx);
        node.classList.toggle('is-done', i < nextIdx);
      });
      if (labelRef.current) {
        if (nextIdx >= totalSteps) {
          labelRef.current.textContent = `SELESAI · ${totalLabel} / ${totalLabel}`;
        } else {
          const curLabel = String(nextIdx + 1).padStart(2, '0');
          labelRef.current.textContent = `TAHAP ${curLabel} / ${totalLabel}`;
        }
      }
    };

    applyStep(0);

    const reduce = prefersReducedMotion();

    const ctx = gsap.context(() => {
      let lastIndex = 0;
      const tween = gsap.to(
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
      stRef.current = tween.scrollTrigger ?? null;
    }, section);

    return () => {
      stRef.current = null;
      ctx.revert();
    };
  }, [processSteps.length]);

  const handleSelectStep = useCallback(
    (index: number) => {
      const totalSteps = processSteps.length;
      if (totalSteps === 0) return;

      const st = stRef.current;
      if (st) {
        const targetProgress = ((index + 0.35) / totalSteps) * CLOSE_THRESHOLD;
        const targetY = st.start + (st.end - st.start) * targetProgress;
        scrollToTarget(targetY, 0.7);
      } else {
        setActiveIndex(index);
      }
    },
    [processSteps.length],
  );

  const totalFormatted = String(processSteps.length).padStart(2, '0');
  const mobileStepIndex = Math.min(Math.max(0, activeIndex), Math.max(0, processSteps.length - 1));
  const currentMobileStep = processSteps[mobileStepIndex];

  return (
    <section
      ref={sectionRef}
      id="pembinaan"
      className="relative z-20 flex h-[100svh] flex-col justify-between px-5 pt-[76px] pb-5 md:h-auto md:min-h-[100svh] md:flex-row md:items-center md:px-10 md:py-24"
    >
      <div className="mx-auto flex h-full w-full max-w-[1400px] flex-col justify-between gap-2 md:grid md:h-auto md:grid-cols-12 md:items-center md:gap-6">
        {/* Left / Mobile Top: Editorial title & progress */}
        <div className="shrink-0 md:col-span-4">
          <p className="eyebrow flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            03 &middot; Fokus Operasional
          </p>
          <KineticHeadline
            className="display mt-2.5 text-[clamp(1.65rem,6.6vw,2.2rem)] text-ink md:mt-4 md:text-[clamp(2.2rem,4.8vw,4.2rem)]"
            lines={[
              headingLine1 || 'Ruang Lingkup',
              <>
                {headingLine2 || '& Pembinaan'}
                <span className="text-accent">.</span>
              </>,
            ]}
          />
          <p className="mt-2 max-w-[24rem] text-[13px] leading-snug text-ink-muted md:mt-5 md:max-w-[22rem] md:text-[15.5px] md:leading-relaxed">
            {description}
          </p>

          <div className="mt-3 max-w-[15rem] md:mt-8 md:max-w-[16rem]">
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase md:text-[10.5px]">
              <span ref={labelRef}>TAHAP 01 / {totalFormatted}</span>
              <span>TERPADU</span>
            </div>
            <div className="relative mt-2 h-[3px] w-full overflow-hidden rounded-full bg-ink/10 md:mt-2.5">
              <div
                ref={barRef}
                className="absolute inset-y-0 left-0 w-full origin-left bg-accent-deep will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>

        {/* Center: Persistent 3D Laptop viewport window with subtle HUD ring */}
        <div
          className="relative flex min-h-[150px] flex-1 items-center justify-center md:col-span-4 md:h-[440px] md:flex-none"
          aria-hidden="true"
        >
          <div className="pointer-events-none aspect-square w-[132px] rounded-full border border-ink/[0.08] md:w-[320px]" />
          <div className="pointer-events-none absolute aspect-square w-[102px] rounded-full border border-dashed border-accent/30 md:w-[250px]" />
        </div>

        {/* Mobile Bottom: Interactive Step Switcher (Tab 01 / 02 / 03 + Full Active Card) */}
        {currentMobileStep && (
          <div className="shrink-0 md:hidden">
            <div
              role="tablist"
              aria-label="Pilih tahap ruang lingkup pembinaan"
              className="mb-2.5 flex gap-2"
            >
              {processSteps.map((step, i) => {
                const displayIndex = step.index || String(i + 1).padStart(2, '0');
                const isSelected = i === mobileStepIndex;
                const isDone = i < activeIndex;
                return (
                  <button
                    key={step.id || displayIndex}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="mobile-step-panel"
                    onClick={() => handleSelectStep(i)}
                    className={`btn-press flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full border px-2.5 py-2 font-mono text-[10.5px] font-semibold tracking-[0.12em] uppercase transition-colors ${
                      isSelected
                        ? 'border-transparent bg-accent-blue text-[#FFF3E3] shadow-sm dark:bg-accent-gold dark:text-[#080616]'
                        : 'glass-pill border-line text-ink-muted hover:text-ink'
                    }`}
                  >
                    {isDone && !isSelected ? (
                      <span className="grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-accent-blue text-[#FFF3E3] dark:bg-accent-gold dark:text-[#080616]">
                        <CheckIcon size={9} weight="bold" />
                      </span>
                    ) : (
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isSelected ? 'bg-[#FFF3E3] dark:bg-[#080616]' : 'bg-ink-muted/50'
                        }`}
                      />
                    )}
                    <span>{displayIndex}</span>
                  </button>
                );
              })}
            </div>

            <article
              id="mobile-step-panel"
              role="tabpanel"
              className="rounded-[22px] border border-panel-dark-border bg-panel-dark p-4 text-panel-dark-ink shadow-lift transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#F5C46B]">
                  {currentMobileStep.index || String(mobileStepIndex + 1).padStart(2, '0')}
                </span>
                <span className="truncate font-mono text-[10px] tracking-[0.14em] text-panel-dark-muted uppercase">
                  {currentMobileStep.meta}
                </span>
              </div>

              <h3 className="mt-2 text-[17px] leading-snug font-semibold tracking-tight text-panel-dark-ink">
                {currentMobileStep.title}
              </h3>

              <p className="mt-1.5 text-[13px] leading-relaxed text-panel-dark-muted">
                {currentMobileStep.body}
              </p>
            </article>
          </div>
        )}

        {/* Desktop Right: Sequentially activated vertical step cards */}
        <div className="hidden gap-4 md:col-span-4 md:grid">
          {processSteps.map((step, i) => {
            const displayIndex = step.index || String(i + 1).padStart(2, '0');
            return (
              <article
                key={step.id || displayIndex}
                ref={(el) => {
                  stepRefs.current[i] = el;
                }}
                onClick={() => handleSelectStep(i)}
                className="step-card card-light cursor-pointer rounded-[24px] p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="step-check h-2.5 w-2.5 shrink-0 rounded-full border border-current transition-colors" />
                    <span className="step-index font-mono text-[11px] font-semibold tracking-[0.16em] text-ink-muted">
                      {displayIndex}
                    </span>
                  </div>
                  <span className="step-meta truncate font-mono text-[10.5px] tracking-[0.14em] text-ink-muted uppercase">
                    {step.meta}
                  </span>
                </div>

                <h3 className="mt-3 text-[20px] leading-snug font-semibold tracking-tight break-words">
                  {step.title}
                </h3>

                <div className="step-body">
                  <div>
                    <p className="pt-2.5 text-[14px] leading-relaxed break-words opacity-85">
                      {step.body}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
