/**
 * Mutable, render-free animation state for the persistent 3D stage.
 * GSAP ScrollTrigger tweens these numbers directly; R3F reads them in useFrame.
 * Nothing in here ever triggers a React re-render.
 */
export interface StageKeyframe {
  posX: number;
  posY: number;
  posZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scale: number;
  stageOpacity: number;
  /** 0..1 visibility of the glass orbit rings */
  ring: number;
  /** 0..1 strength of hero pointer parallax and floating */
  parallax: number;
}

export interface StageState extends StageKeyframe {
  pointerX: number;
  pointerY: number;
}

export type StageKey = 'hero' | 'pillars' | 'labs' | 'process' | 'metrics' | 'hidden';

/* Desktop choreography (camera at z=4, fov 30). Laptop at scale 1 is ~1 unit wide. */
export const desktopKeyframes: Record<StageKey, StageKeyframe> = {
  hero: { posX: 0.72, posY: -0.02, posZ: 0, rotX: 0.27, rotY: -0.46, rotZ: 0.02, scale: 1.24, stageOpacity: 1, ring: 0.55, parallax: 1 },
  pillars: { posX: 1.05, posY: 0.42, posZ: -0.9, rotX: 0.22, rotY: 0.44, rotZ: -0.03, scale: 0.95, stageOpacity: 1, ring: 0, parallax: 0.25 },
  labs: { posX: 1.85, posY: 0.18, posZ: -1.6, rotX: 0.12, rotY: 1.35, rotZ: 0, scale: 0.8, stageOpacity: 0.16, ring: 0, parallax: 0 },
  process: { posX: 0, posY: -0.12, posZ: 0, rotX: 0.26, rotY: -0.62, rotZ: 0, scale: 1.12, stageOpacity: 1, ring: 1, parallax: 0.15 },
  metrics: { posX: 0, posY: 0.02, posZ: -1.4, rotX: 0.34, rotY: 0.2, rotZ: 0, scale: 0.92, stageOpacity: 0.55, ring: 0.35, parallax: 0 },
  hidden: { posX: 0, posY: 0.18, posZ: -2.6, rotX: 0.4, rotY: 0.55, rotZ: 0, scale: 0.75, stageOpacity: 0, ring: 0, parallax: 0 },
};

/* Mobile choreography: narrower frustum, laptop sits under the hero copy. */
export const mobileKeyframes: Record<StageKey, StageKeyframe> = {
  hero: { posX: 0, posY: -0.62, posZ: 0, rotX: 0.28, rotY: -0.34, rotZ: 0, scale: 0.72, stageOpacity: 1, ring: 0.45, parallax: 0.6 },
  pillars: { posX: 0.32, posY: 0.62, posZ: -1.2, rotX: 0.22, rotY: 0.44, rotZ: 0, scale: 0.62, stageOpacity: 0.35, ring: 0, parallax: 0 },
  labs: { posX: 0.6, posY: 0.5, posZ: -1.8, rotX: 0.12, rotY: 1.3, rotZ: 0, scale: 0.5, stageOpacity: 0.08, ring: 0, parallax: 0 },
  process: { posX: 0, posY: -0.04, posZ: 0, rotX: 0.26, rotY: -0.45, rotZ: 0, scale: 0.46, stageOpacity: 1, ring: 0.85, parallax: 0 },
  metrics: { posX: 0, posY: 0.1, posZ: -1.5, rotX: 0.34, rotY: 0.2, rotZ: 0, scale: 0.6, stageOpacity: 0.3, ring: 0.3, parallax: 0 },
  hidden: { posX: 0, posY: 0.2, posZ: -2.6, rotX: 0.4, rotY: 0.55, rotZ: 0, scale: 0.5, stageOpacity: 0, ring: 0, parallax: 0 },
};

export const stageStateRef: { current: StageState } = {
  current: { ...desktopKeyframes.hero, pointerX: 0, pointerY: 0 },
};

/** Lets non-React code (GSAP ticker) pause / resume the R3F render loop. */
export const stageControl: {
  setActive: (active: boolean) => void;
} = {
  setActive: () => {},
};

export function applyKeyframe(target: StageState, frame: StageKeyframe) {
  Object.assign(target, frame);
}
