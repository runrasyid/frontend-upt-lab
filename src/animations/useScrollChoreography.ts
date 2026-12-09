import { useEffect, type RefObject } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from './smoothScroll';
import {
  desktopKeyframes,
  mobileKeyframes,
  stageStateRef,
  applyKeyframe,
  type StageKeyframe,
} from '../three/stageState';

/** Viewport heights the Pembinaan section stays pinned for (shared with PembinaanSection). */
export const PROCESS_PIN_VH = 2.75;

interface Segment {
  proxy: StageKeyframe;
  tween: gsap.core.Tween;
}

/**
 * Persistent 3D stage choreography.
 * Each scroll segment owns a GSAP-scrubbed proxy keyframe; a ticker copies the
 * currently active segment into the mutable stage state (no React renders, and
 * deterministic even when the user jumps across many sections at once).
 */
export function useScrollChoreography(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {

      mm.add(
        {
          isDesktop: '(min-width: 768px)',
          isMobile: '(max-width: 767px)',
        },
        (mmCtx) => {
          const { isDesktop } = mmCtx.conditions as { isDesktop: boolean; isMobile: boolean };
          const reduce = prefersReducedMotion();
          const K = isDesktop ? desktopKeyframes : mobileKeyframes;
          const scrub = reduce ? true : 1;
          const s = stageStateRef.current;

          const processA: StageKeyframe = { ...K.process };
          const processB: StageKeyframe = { ...K.process, rotY: 0.02, rotX: 0.3, posY: K.process.posY + 0.02 };
          const processC: StageKeyframe = { ...K.process, rotY: 0.66, rotX: 0.26 };

          applyKeyframe(s, K.hero);

          const segments: Segment[] = [];
          const segment = (
            from: StageKeyframe,
            to: StageKeyframe,
            trigger: string,
            start: string | (() => string),
            end: string | (() => string),
          ) => {
            const proxy: StageKeyframe = { ...from };
            const tween = gsap.fromTo(proxy, { ...from }, {
              ...to,
              ease: 'power1.inOut',
              immediateRender: false,
              scrollTrigger: { trigger, start, end, scrub, invalidateOnRefresh: false },
            });
            segments.push({ proxy, tween });
          };

          const vh = () => window.innerHeight;

          segment(K.hero, K.pillars, '#tentang', 'top bottom', 'top 20%');
          segment(K.pillars, K.labs, '#layanan', 'top 90%', 'top top');
          segment(K.labs, processA, '#pembinaan', 'top bottom', 'top top');
          segment(processA, processB, '#pembinaan', 'top top', () => `+=${vh() * PROCESS_PIN_VH * 0.42}`);
          segment(
            processB,
            processC,
            '#pembinaan',
            () => `top top-=${vh() * PROCESS_PIN_VH * 0.5}`,
            () => `+=${vh() * PROCESS_PIN_VH * 0.42}`,
          );
          segment(processC, K.metrics, '#pencapaian', 'top bottom', 'top 15%');
          segment(K.metrics, K.hidden, '#pengelola', 'top bottom', 'top 45%');

          const compose = () => {
            let active = segments[0];
            for (let i = segments.length - 1; i >= 0; i--) {
              if (segments[i].tween.progress() > 0) {
                active = segments[i];
                break;
              }
            }
            applyKeyframe(s, active.proxy);
          };
          gsap.ticker.add(compose);
          compose();

          return () => {
            gsap.ticker.remove(compose);
          };
        },
      );
    }, container);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);

    return () => {
      window.removeEventListener('load', refresh);
      mm.revert();
      ctx.revert();
    };
  }, [containerRef]);
}
