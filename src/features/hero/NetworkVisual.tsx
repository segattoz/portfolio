import { lazy, Suspense, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import type { CoreMotion } from '@/components/three/DigitalCore';
import { CoreFallback } from '@/components/three/CoreFallback';
import { SceneBoundary } from '@/components/three/SceneBoundary';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePageVisibility } from '@/hooks/usePageVisibility';
const CoreCanvas = lazy(() => import('@/components/three/CoreCanvas'));
export function NetworkVisual({
  pointer,
  progress,
}: {
  pointer: CoreMotion['pointer'];
  progress: CoreMotion['progress'];
}) {
  const container = useRef<HTMLDivElement>(null);
  const inView = useInView(container);
  const desktop = useMediaQuery('(min-width: 768px)');
  const reduced = useReducedMotion();
  const visible = usePageVisibility();
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const animate = motionOverride ?? !reduced;
  return (
    <div className="three-stage" ref={container}>
      <div
        className="scene-surface"
        role="img"
        aria-label="Núcleo tridimensional procedural de conexões entre software, dados e automação"
      >
        <SceneBoundary>
          {desktop ? (
            <Suspense fallback={<CoreFallback />}>
              <CoreCanvas
                pointer={pointer}
                progress={progress}
                animate={animate}
                active={inView && visible}
              />
            </Suspense>
          ) : (
            <CoreFallback />
          )}
        </SceneBoundary>
      </div>
      {desktop && (
        <button
          className="scene-motion-control"
          aria-label={animate ? 'Pausar movimento 3D' : 'Ativar movimento 3D'}
          aria-pressed={animate}
          onClick={() => setMotionOverride(!animate)}
        >
          {animate ? 'Pausar movimento' : 'Ativar movimento'}
        </button>
      )}
      <span className="stage-coordinate coordinate-top">SOFTWARE / INTELLIGENCE</span>
      <span className="stage-coordinate coordinate-bottom">
        {desktop ? 'NÚCLEO PROCEDURAL · WEBGL' : 'NÚCLEO GEOMÉTRICO · MODO LEVE'}
      </span>
    </div>
  );
}
