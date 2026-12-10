import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/smoothScroll';

interface ScrubRevealTextProps {
  text: string;
  className?: string;
  /** words (lowercased, punctuation stripped) rendered in the accent ink */
  highlight?: string[];
  start?: string;
  end?: string;
}

/** Scroll-scrubbed word fill: each word goes from opacity 0.18 to 1 in sync with the scrollbar. */
export function ScrubRevealText({ text, className = '', highlight = [], start = 'top 85%', end = 'bottom 45%' }: ScrubRevealTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll('[data-word]'),
        { opacity: 0.18 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: el, start, end, scrub: 0.6 },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [text, start, end]);

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => {
        const key = word.toLowerCase().replace(/[^a-z0-9-]/g, '');
        const accent = highlight.includes(key);
        return (
          <span key={i}>
            <span data-word className={accent ? 'text-accent-deep' : undefined}>
              {word}
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </p>
  );
}
