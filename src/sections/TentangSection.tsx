import { useEffect, useRef } from 'react';
import { CheckIcon } from '@phosphor-icons/react';
import { pillars } from '../data/labData';
import { KineticHeadline } from '../components/KineticHeadline';
import { ScrubRevealText } from '../components/ScrubRevealText';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';

export function TentangSection() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-pillar]', {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '[data-pillar-grid]', start: 'top 85%', once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="tentang" className="relative z-20 px-5 pt-24 pb-24 md:px-10 md:pt-36 md:pb-36">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              01 &middot; Peran &amp; Nilai Utama
            </p>
            <KineticHeadline
              className="display mt-5 text-[clamp(2.3rem,5.6vw,5rem)] text-ink"
              lines={['Garda terdepan', <span className="text-ink-muted">operasional teknis kampus.</span>]}
            />
            <ScrubRevealText
              className="mt-8 max-w-[38rem] text-[clamp(1.15rem,1.9vw,1.6rem)] leading-[1.35] font-medium tracking-tight text-ink"
              text="Menjalankan peran strategis dalam pengelolaan laboratorium komputer dan bahasa, penanganan kendala teknis secara langsung, asistensi perkuliahan, hingga pembinaan kompetensi bagi peserta magang dan anggota internal."
              highlight={['pengelolaan', 'laboratorium', 'komputer', 'kendala', 'teknis', 'pembinaan', 'kompetensi']}
            />
          </div>
        </div>

        <div data-pillar-grid className="mt-16 grid grid-cols-1 gap-4 md:mt-24 md:grid-cols-3 md:gap-5">
          {pillars.map((p) => {
            const dark = p.tone === 'dark';
            return (
              <article
                key={p.index}
                data-pillar
                className={`group relative flex min-h-[340px] flex-col rounded-[28px] border p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-2 md:min-h-[420px] md:p-8 ${
                  dark
                    ? 'border-panel-dark-border bg-panel-dark text-panel-dark-ink shadow-[0_30px_60px_-30px_rgba(17,18,20,0.6)] hover:border-accent/70'
                    : 'card-light text-ink hover:border-ink hover:shadow-lift'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[11px] tracking-[0.16em] uppercase ${
                      dark ? 'text-panel-dark-muted' : 'text-ink-muted'
                    }`}
                  >
                    {p.index} / {p.title}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full border transition-colors duration-500 ${
                      dark
                        ? 'border-panel-dark-ink/40 group-hover:border-accent group-hover:bg-accent'
                        : 'border-ink/25 group-hover:border-ink group-hover:bg-ink'
                    }`}
                  />
                </div>

                <h3 className="mt-auto pt-16 text-[clamp(1.5rem,2.3vw,2.05rem)] leading-[1.08] font-semibold tracking-tight">
                  {p.lead}
                </h3>
                <p className={`mt-4 text-[14.5px] leading-relaxed ${dark ? 'text-panel-dark-muted' : 'text-ink-muted'}`}>
                  {p.body}
                </p>

                <ul className={`mt-6 grid gap-2 border-t pt-5 ${dark ? 'border-white/10' : 'border-line'}`}>
                  {p.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2.5 text-[13.5px] font-medium">
                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          dark ? 'bg-white/10 text-panel-dark-ink' : 'bg-ink/[0.06] text-ink'
                        }`}
                      >
                        <CheckIcon size={11} weight="bold" />
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
