interface BrandLogoProps {
  variant?: 'navbar' | 'footer' | 'compact';
  brandText?: string;
  className?: string;
}

export function BrandLogo({ variant = 'navbar', brandText, className = '' }: BrandLogoProps) {
  const label = (brandText || 'UPT LAB').trim();

  if (variant === 'footer') {
    return (
      <span className={`inline-flex items-center gap-3.5 ${className}`}>
        <img
          src="/logo-upt-mark.png"
          alt="Logo UPT Laboratorium Institut Widya Pratama"
          width={64}
          height={34}
          className="h-10 w-auto shrink-0 object-contain md:h-11"
        />
        <span className="flex flex-col leading-none">
          <span className="text-[17px] tracking-tight md:text-[18px]">
            <span className="font-extrabold text-accent">UPT</span>{' '}
            <span className="font-semibold text-ink">LABORATORIUM</span>
          </span>
          <span className="mt-1 font-mono text-[10px] font-semibold tracking-[0.16em] text-ink-muted uppercase">
            Institut Widya Pratama
          </span>
        </span>
      </span>
    );
  }

  if (variant === 'compact') {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <img
          src="/logo-upt-mark.png"
          alt=""
          aria-hidden="true"
          width={40}
          height={22}
          className="h-6 w-auto shrink-0 object-contain"
        />
        <span className="text-[15px] font-extrabold tracking-tight text-ink">
          {label}
          <span className="text-accent">.</span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <img
        src="/logo-upt-mark.png"
        alt="Logo UPT Laboratorium"
        width={48}
        height={26}
        className="h-6 w-auto shrink-0 object-contain sm:h-7 md:h-8"
      />
      <span className="flex flex-col leading-none">
        <span className="truncate text-[14px] font-extrabold tracking-tight text-ink md:text-[15px]">
          {label}
          <span className="text-accent">.</span>
        </span>
        <span className="mt-0.5 hidden font-mono text-[9px] font-medium tracking-[0.14em] text-ink-muted uppercase sm:block">
          Institut Widya Pratama
        </span>
      </span>
    </span>
  );
}
