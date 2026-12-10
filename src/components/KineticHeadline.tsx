import { useEffect, useRef, type ReactNode } from 'react';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';

interface KineticHeadlineProps {
  lines: ReactNode[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  /** "load" plays immediately, "scroll" plays when the headline enters the viewport */
  play?: 'load' | 'scroll';
  delay?: number;
  id?: string;
}

/** Masked line reveal: each line slides up from yPercent 125 inside an overflow-hidden mask. */
export function KineticHeadline({ lines, as: Tag = 'h2', className = '', play = 'scroll', delay = 0, id }: KineticHeadlineProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('.line-inner'),
        { yPercent: 125 },
        {
          yPercent: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
          delay,
          scrollTrigger: play === 'scroll' ? { trigger: el, start: 'top 85%', once: true } : undefined,
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, play]);

  return (
    <Tag ref={ref} id={id} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span className="line-inner">{line}</span>
        </span>
      ))}
    </Tag>
  );
}
