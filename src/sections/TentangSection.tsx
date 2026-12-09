import { useEffect, useRef } from 'react';
import { CheckIcon } from '@phosphor-icons/react';
import { pillars, type Pillar } from '../data/labData';
import { KineticHeadline } from '../components/KineticHeadline';
import { ScrubRevealText } from '../components/ScrubRevealText';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';

function PillarIllustration({ kind }: { kind: Pillar['visual'] }) {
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

        {/* Subtle ambient ring */}
        <circle cx="180" cy="96" r="74" stroke="var(--color-accent)" strokeOpacity="0.22" strokeDasharray="3 5" />

        {/* Laptop frame */}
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
          {/* Top window bar */}
          <circle cx="30" cy="13" r="2.5" fill="var(--color-ink)" fillOpacity="0.25" />
          <circle cx="39" cy="13" r="2.5" fill="var(--color-ink)" fillOpacity="0.25" />
          <circle cx="48" cy="13" r="2.5" fill="var(--color-accent)" />
          <line x1="16" y1="24" x2="196" y2="24" stroke="var(--color-ink)" strokeOpacity="0.09" />

          {/* Software installation / diagnostic modules */}
          <rect x="30" y="36" width="88" height="24" rx="6" fill="var(--color-canvas)" />
          <rect x="37" y="43" width="44" height="4" rx="2" fill="var(--color-ink)" fillOpacity="0.7" />
          <rect x="37" y="51" width="66" height="3.5" rx="1.75" fill="var(--color-accent)" />

          <rect x="30" y="68" width="88" height="24" rx="6" fill="var(--color-canvas)" />
          <rect x="37" y="75" width="52" height="4" rx="2" fill="var(--color-ink)" fillOpacity="0.5" />
          <rect x="37" y="83" width="48" height="3.5" rx="1.75" fill="#5FAF8C" />

          {/* Verified assist card on right */}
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

          {/* Laptop base */}
          <path
            d="M2 110 H210 C210 116 205 120 198 120 H14 C7 120 2 116 2 110 Z"
            fill="var(--color-canvas-2)"
            stroke="var(--color-ink)"
            strokeOpacity="0.2"
            strokeWidth="1.4"
          />
        </g>

        {/* Floating assist node badges */}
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
        <rect width="360" height="190" fill="#171922" />
        <g stroke="#FFFFFF" strokeOpacity="0.06">
          <path d="M0 38 H360 M0 76 H360 M0 114 H360 M0 152 H360" />
          <path d="M60 0 V190 M120 0 V190 M180 0 V190 M240 0 V190 M300 0 V190" />
        </g>

        {/* Network backbone lines */}
        <path
          d="M66 95 H134 M226 95 H294"
          stroke="#A8A6D6"
          strokeWidth="1.6"
          strokeDasharray="4 4"
        />

        {/* Left Lab Rack */}
        <g transform="translate(34, 44)">
          <rect width="64" height="102" rx="10" fill="#202330" stroke="#A8A6D6" strokeOpacity="0.35" strokeWidth="1.3" />
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(10, ${13 + row * 21})`}>
              <rect width="44" height="13" rx="3.5" fill={row === 0 ? '#5B598A' : '#14161F'} />
              <circle cx="36" cy="6.5" r="2.2" fill={row < 2 ? '#5FAF8C' : '#A8A6D6'} />
              <rect x="6" y="5" width="18" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.35" />
            </g>
          ))}
        </g>

        {/* Central Network & Power Hub */}
        <g transform="translate(134, 34)">
          <rect width="92" height="122" rx="14" fill="#232736" stroke="#A8A6D6" strokeOpacity="0.6" strokeWidth="1.5" />
          <circle cx="46" cy="48" r="25" fill="#171922" stroke="#7E7CA8" strokeWidth="1.5" />
          {/* Pulse / electrical + network wave */}
          <path
            d="M27 48 H36 L41 36 L47 60 L53 43 L57 48 H65"
            stroke="#5FAF8C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="18" y="86" width="56" height="8" rx="4" fill="#171922" />
          <rect x="18" y="86" width="44" height="8" rx="4" fill="#A8A6D6" />
          <circle cx="24" cy="105" r="2.5" fill="#5FAF8C" />
          <rect x="31" y="103" width="38" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.38" />
        </g>

        {/* Right Workstation / Node Cluster */}
        <g transform="translate(262, 44)">
          <rect width="64" height="102" rx="10" fill="#202330" stroke="#A8A6D6" strokeOpacity="0.35" strokeWidth="1.3" />
          <rect x="11" y="14" width="42" height="28" rx="5" fill="#14161F" stroke="#FFFFFF" strokeOpacity="0.14" />
          <path d="M19 31 L27 23 L34 28 L44 19" stroke="#A8A6D6" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="11" y="52" width="19" height="18" rx="4" fill="#14161F" />
          <circle cx="20.5" cy="61" r="3" fill="#5FAF8C" />
          <rect x="34" y="52" width="19" height="18" rx="4" fill="#14161F" />
          <circle cx="43.5" cy="61" r="3" fill="#A8A6D6" />
          <rect x="11" y="78" width="42" height="11" rx="3.5" fill="#5B598A" fillOpacity="0.55" />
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

      {/* Connecting growth paths */}
      <path
        d="M92 126 C126 126 132 95 168 95 C204 95 212 62 252 62"
        stroke="var(--color-accent-deep)"
        strokeWidth="2"
        strokeDasharray="4 4"
      />

      {/* Module 1: PKL Onboarding */}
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

      {/* Module 2: Hardware & Software Training */}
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

      {/* Module 3: Competency Mastery (Hardskill + Softskill) */}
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
        {/* Rising skill bars */}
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

      {/* Bottom baseline markers */}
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
                className={`group relative flex flex-col rounded-[28px] border p-6 transition-[transform,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-2 md:p-7 ${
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

                {/* Editorial SVG Illustration */}
                <div
                  className={`mt-5 aspect-[360/190] w-full overflow-hidden rounded-2xl border ${
                    dark ? 'border-white/10 bg-[#171922]' : 'border-line bg-canvas'
                  }`}
                >
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                    <PillarIllustration kind={p.visual} />
                  </div>
                </div>

                <h3 className="mt-6 text-[clamp(1.35rem,2.05vw,1.8rem)] leading-[1.14] font-semibold tracking-tight">
                  {p.lead}
                </h3>

                <ul className={`mt-6 grid gap-2.5 border-t pt-5 ${dark ? 'border-white/10' : 'border-line'}`}>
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
