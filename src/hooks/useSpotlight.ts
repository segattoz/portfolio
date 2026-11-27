import { useRef, type PointerEvent } from 'react';
export function useSpotlight<T extends HTMLElement>() {
  const elementRef = useRef<T>(null);
  const frameRef = useRef(0);
  function onPointerMove(event: PointerEvent<T>) {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;
    // Uma atualização por frame evita renderizações React durante o movimento do cursor.
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(() => {
      element.style.setProperty('--spot-x', `${x}px`);
      element.style.setProperty('--spot-y', `${y}px`);
    });
  }
  function onPointerLeave() {
    cancelAnimationFrame(frameRef.current);
  }
  return { ref: elementRef, onPointerMove, onPointerLeave };
}
