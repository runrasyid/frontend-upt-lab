import { Component, Suspense, useEffect, useRef, type ReactNode } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment, Lightformer, useProgress } from '@react-three/drei';
import gsap from 'gsap';
import { LaptopModel } from './LaptopModel';
import { stageControl, stageStateRef } from './stageState';

/** Bridges non-React code to the R3F loop so the GPU can idle when the stage is hidden. */
function FrameloopBridge() {
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => {
    stageControl.setActive = (active: boolean) => setFrameloop(active ? 'always' : 'never');
    return () => {
      stageControl.setActive = () => {};
    };
  }, [setFrameloop]);
  return null;
}

/** If the remote studio HDR cannot load, fall back to a local lightformer rig. */
class EnvBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {}
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function LocalStudio() {
  return (
    <Environment resolution={256} environmentIntensity={0.85}>
      <color attach="background" args={['#e9ebef']} />
      <Lightformer form="rect" intensity={3} position={[0, 4, 2]} scale={[8, 2, 1]} />
      <Lightformer form="rect" intensity={1.6} position={[-4, 1, 1]} rotation-y={Math.PI / 2} scale={[6, 3, 1]} />
      <Lightformer form="rect" intensity={1.6} position={[4, 1, 1]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
      <Lightformer form="ring" intensity={1.2} position={[0, 1, -4]} scale={3} />
    </Environment>
  );
}

function StageLoader() {
  const { active, progress } = useProgress();
  const done = !active && progress >= 100;
  return (
    <div
      className={`pointer-events-none fixed bottom-6 left-1/2 z-30 -translate-x-1/2 transition-opacity duration-700 ${
        done ? 'opacity-0' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="glass-pill flex items-center gap-3 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-ink-muted">
        <span className="relative h-1 w-16 overflow-hidden rounded-full bg-ink/10">
          <span className="absolute inset-y-0 left-0 bg-accent transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </span>
        MEMUAT VISUAL 3D {Math.round(progress)}%
      </div>
    </div>
  );
}

export function LaptopStage() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const s = stageStateRef.current;
    let shown = s.stageOpacity;
    let active = true;

    const tick = () => {
      shown += (s.stageOpacity - shown) * 0.14;
      if (Math.abs(s.stageOpacity - shown) < 0.002) shown = s.stageOpacity;
      const el = wrapperRef.current;
      if (el) {
        el.style.opacity = shown.toFixed(3);
        el.style.visibility = shown <= 0.01 ? 'hidden' : 'visible';
      }
      const shouldBeActive = shown > 0.01;
      if (shouldBeActive !== active) {
        active = shouldBeActive;
        stageControl.setActive(active);
      }
    };
    gsap.ticker.add(tick);

    const fine = window.matchMedia('(pointer: fine)');
    const onMove = (e: PointerEvent) => {
      if (!fine.matches) return;
      s.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      s.pointerY = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <>
      <div ref={wrapperRef} className="pointer-events-none fixed inset-0 z-10" aria-hidden="true">
        <Canvas
          dpr={[1, 2]}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
          camera={{ position: [0, 0, 4], fov: 30, near: 0.1, far: 50 }}
          style={{ pointerEvents: 'none' }}
        >
          <ambientLight intensity={0.35} />
          <directionalLight position={[2.5, 4, 3.5]} intensity={1.2} color="#ffffff" />
          <EnvBoundary fallback={<LocalStudio />}>
            <Suspense fallback={<LocalStudio />}>
              <Environment preset="studio" environmentIntensity={0.85} />
            </Suspense>
          </EnvBoundary>
          <Suspense fallback={null}>
            <LaptopModel />
          </Suspense>
          <FrameloopBridge />
        </Canvas>
      </div>
      <StageLoader />
    </>
  );
}
