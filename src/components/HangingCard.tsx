import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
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

/** Physical ID badge: pointer tilt + holographic shimmer on hover, 3D flip on click / tap. */
export function HangingCard({ member }: HangingCardProps) {
  const [flipped, setFlipped] = useState(false);
  const flipRef = useRef<HTMLDivElement>(null);
  const flippedRef = useRef(false);
  flippedRef.current = flipped;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = flipRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const dir = flippedRef.current ? -1 : 1;
    el.classList.add('is-tracking');
    el.style.setProperty('--mx', `${(flippedRef.current ? 1 - px : px) * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - py) * 14}deg`);
    el.style.setProperty('--ry', `${(px - 0.5) * 18 * dir}deg`);
    el.style.setProperty('--angle', `${(px - 0.5) * 70}deg`);
  };

  const onLeave = () => {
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
        <div className="card-face card-light flex flex-col p-3.5 sm:p-4">
          <div className="flex items-center justify-between px-1 pb-3 font-mono text-[9.5px] tracking-[0.16em] text-ink-muted uppercase">
            <span>UPT LAB &middot; PENGELOLA</span>
            <span className="text-ink">#{member.id}</span>
          </div>
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl" style={{ background: member.palette.bg }}>
            <AvatarIllustration member={member} className="absolute inset-0 h-full w-full" />
          </div>
          <div className="px-1 pt-4">
            <p className="text-[clamp(1.05rem,1.45vw,1.3rem)] leading-tight font-bold tracking-tight text-ink">{member.name}</p>
            <p className="mt-1 text-[13px] text-ink-muted">{member.role}</p>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line px-1 pt-3">
            <span className="font-mono text-[9.5px] tracking-[0.16em] text-ink uppercase">Lihat Profil</span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-paper">
              <ArrowUpRightIcon size={13} weight="bold" />
            </span>
          </div>
          <span className="holo-shimmer" />
          <span className="holo-glint" />
        </div>

        {/* Back */}
        <div className="card-face card-back holo-back flex flex-col border border-white/70 p-4 text-ink shadow-[0_30px_60px_-28px_rgba(54,58,72,0.45)] dark:border-white/15 dark:shadow-[0_30px_60px_-28px_rgba(0,0,0,0.75)]">
          <div className="flex items-center justify-between font-mono text-[9.5px] tracking-[0.16em] text-ink-muted uppercase">
            <span>Profil &middot; #{member.id}</span>
            <ArrowsClockwiseIcon size={14} weight="bold" className="text-ink" aria-hidden />
          </div>

          <div className="mt-3 flex items-center gap-3">
            <span
              className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white/80 dark:ring-white/25"
              style={{ background: member.palette.bg }}
            >
              <AvatarIllustration member={member} className="h-full w-full" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[15px] leading-tight font-bold tracking-tight">{member.name}</span>
              <span className="block truncate text-[11.5px] text-ink-muted">{member.role}</span>
            </span>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink-muted">
            <MapPinIcon size={12} weight="bold" aria-hidden /> {member.location}
          </p>
          <p className="mt-2 text-[12px] leading-snug text-ink/80">{member.bio}</p>

          <p className="mt-3 font-mono text-[9px] tracking-[0.16em] text-ink-muted uppercase">Fokus Tugas</p>
          <ul className="mt-1 space-y-0.5 text-[12px] font-medium">
            {member.research.map((r) => (
              <li key={r} className="flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-accent-deep" />
                {r}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-end justify-between gap-3 pt-3">
            <div className="min-w-0">
              <p className="font-mono text-[9px] tracking-[0.16em] text-ink-muted uppercase">Kontak</p>
              <a
                href={`mailto:${member.email}`}
                onClick={(e) => e.stopPropagation()}
                className="mt-1 flex items-center gap-1 text-[10.5px] font-semibold break-all underline-offset-2 hover:underline"
              >
                <EnvelopeSimpleIcon size={12} weight="bold" className="shrink-0" aria-hidden />
                {member.email}
              </a>
            </div>
            <div className="flex shrink-0 flex-col items-center">
              <QrCode value={`mailto:${member.email}`} className="h-[68px] w-[68px] rounded-md shadow-sm" />
              <span className="mt-1 font-mono text-[8px] tracking-[0.2em] text-ink">PINDAI QR</span>
            </div>
          </div>
          <span className="holo-glint" />
        </div>
      </div>
    </div>
  );
}
