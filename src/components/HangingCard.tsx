import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import qrcode from 'qrcode-generator';
import { ArrowUpRightIcon, ArrowsClockwiseIcon, EnvelopeSimpleIcon, MapPinIcon } from '@phosphor-icons/react';
import type { TeamMember } from '../data/labData';
import { AvatarIllustration } from './AvatarIllustration';

function QrCode({ value, className = '' }: { value: string; className?: string }) {
  const { path, size } = useMemo(() => {
    const qr = qrcode(0, 'M');
    qr.addData(value);
    qr.make();
    const count = qr.getModuleCount();
    let d = '';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qr.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
      }
    }
    return { path: d, size: count };
  }, [value]);

  return (
    <svg
      viewBox={`-2 -2 ${size + 4} ${size + 4}`}
      className={className}
      shapeRendering="crispEdges"
      role="img"
      aria-label={`Kode QR untuk ${value}`}
    >
      <rect x="-2" y="-2" width={size + 4} height={size + 4} fill="#ffffff" rx="1.5" />
      <path d={path} fill="#111214" />
    </svg>
  );
}

interface HangingCardProps {
  member: TeamMember;
}

/** Physical ID badge: lightweight rAF-throttled pointer tilt + holographic shimmer on hover, 3D flip on click / tap. */
export function HangingCard({ member }: HangingCardProps) {
  const [flipped, setFlipped] = useState(false);
  const flipRef = useRef<HTMLDivElement>(null);
  const flippedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const pointerPos = useRef({ clientX: 0, clientY: 0 });
  flippedRef.current = flipped;

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    pointerPos.current.clientX = e.clientX;
    pointerPos.current.clientY = e.clientY;
    if (rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const el = flipRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = Math.min(1, Math.max(0, (pointerPos.current.clientX - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (pointerPos.current.clientY - rect.top) / rect.height));
      const dir = flippedRef.current ? -1 : 1;
      el.classList.add('is-tracking');
      el.style.setProperty('--mx', `${((flippedRef.current ? 1 - px : px) * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      el.style.setProperty('--rx', `${((0.5 - py) * 12).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${((px - 0.5) * 15 * dir).toFixed(2)}deg`);
      el.style.setProperty('--angle', `${((px - 0.5) * 60).toFixed(1)}deg`);
    });
  };

  const onLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const el = flipRef.current;
    if (!el) return;
    el.classList.remove('is-tracking');
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  const toggle = () => setFlipped((v) => !v);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    }
  };

  return (
    <div className="card-tilt w-full">
      <div
        ref={flipRef}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={`${member.name}, ${member.role}. ${flipped ? 'Menampilkan detail profil' : 'Balik kartu untuk melihat profil'}`}
        onClick={toggle}
        onKeyDown={onKey}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={`card-flip select-none ${flipped ? 'is-flipped' : ''}`}
      >
        {/* Front */}
        <div className="card-face card-light flex flex-col p-3 xl:p-3.5">
          <div className="flex items-center justify-between px-1 pb-2.5 font-mono text-[9px] tracking-[0.14em] text-ink-muted uppercase xl:pb-3 xl:text-[9.5px]">
            <span className="truncate pr-1">UPT LAB &middot; {member.category}</span>
            <span className="shrink-0 text-ink">#{member.id}</span>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl" style={{ background: member.palette.bg }}>
            <AvatarIllustration member={member} className="absolute inset-0 h-full w-full" />
          </div>
          <div className="px-1 pt-3 xl:pt-3.5">
            <p className="truncate text-[clamp(0.95rem,1.2vw,1.2rem)] leading-tight font-bold tracking-tight text-ink">
              {member.name}
            </p>
            <p className="mt-1 truncate text-[12px] text-ink-muted xl:text-[12.5px]">{member.role}</p>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line px-1 pt-2.5 xl:mt-3.5 xl:pt-3">
            <span className="font-mono text-[9px] tracking-[0.15em] text-ink uppercase xl:text-[9.5px]">Lihat Profil</span>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-paper xl:h-7 xl:w-7">
              <ArrowUpRightIcon size={12} weight="bold" />
            </span>
          </div>
          <span className="holo-shimmer" />
          <span className="holo-glint" />
        </div>

        {/* Back */}
        <div className="card-face card-back holo-back flex flex-col border border-white/70 p-3 text-ink shadow-[0_30px_60px_-28px_rgba(54,58,72,0.45)] xl:p-3.5 dark:border-white/15 dark:shadow-[0_30px_60px_-28px_rgba(0,0,0,0.75)]">
          <div className="flex items-center justify-between font-mono text-[9px] tracking-[0.15em] text-ink-muted uppercase">
            <span>Profil &middot; #{member.id}</span>
            <ArrowsClockwiseIcon size={13} weight="bold" className="text-ink" aria-hidden />
          </div>

          <div className="mt-2.5 flex items-center gap-2.5">
            <span
              className="h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-white/80 xl:h-10 xl:w-10 dark:ring-white/25"
              style={{ background: member.palette.bg }}
            >
              <AvatarIllustration member={member} className="h-full w-full" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13.5px] leading-tight font-bold tracking-tight xl:text-[14.5px]">
                {member.name}
              </span>
              <span className="block truncate text-[11px] text-ink-muted">{member.role}</span>
            </span>
          </div>

          <p className="mt-2 flex items-center gap-1 truncate text-[10.5px] text-ink-muted">
            <MapPinIcon size={11} weight="bold" className="shrink-0" aria-hidden />
            <span className="truncate">{member.location}</span>
          </p>
          <p className="mt-1.5 line-clamp-3 text-[11px] leading-snug text-ink/80 xl:line-clamp-4 xl:text-[11.5px]">
            {member.bio}
          </p>

          <p className="mt-2 font-mono text-[8.5px] tracking-[0.16em] text-ink-muted uppercase xl:mt-2.5">Fokus Tugas</p>
          <ul className="mt-1 space-y-0.5 text-[11px] font-medium">
            {member.research.map((r) => (
              <li key={r} className="flex items-center gap-1.5 truncate">
                <span className="h-1 w-1 shrink-0 rounded-full bg-accent-deep" />
                <span className="truncate">{r}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-end justify-between gap-2 pt-2">
            <div className="min-w-0">
              <p className="font-mono text-[8.5px] tracking-[0.16em] text-ink-muted uppercase">Kontak</p>
              <a
                href={`mailto:${member.email}`}
                onClick={(e) => e.stopPropagation()}
                className="mt-0.5 flex items-center gap-1 text-[10px] font-semibold break-all underline-offset-2 hover:underline"
              >
                <EnvelopeSimpleIcon size={11} weight="bold" className="shrink-0" aria-hidden />
                <span className="truncate">{member.email}</span>
              </a>
            </div>
            <div className="flex shrink-0 flex-col items-center">
              <QrCode value={`mailto:${member.email}`} className="h-[52px] w-[52px] rounded-md shadow-sm xl:h-[62px] xl:w-[62px]" />
              <span className="mt-1 font-mono text-[7.5px] tracking-[0.18em] text-ink">PINDAI QR</span>
            </div>
          </div>
          <span className="holo-glint" />
        </div>
      </div>
    </div>
  );
}
