import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
export function MagneticLink({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 250, damping: 22 }),
    springY = useSpring(y, { stiffness: 250, damping: 22 });
  const reduced = useReducedMotion();
  return (
    <motion.a
      href={href}
      className={`button ${primary ? 'button-primary' : 'button-secondary'}`}
      style={{ x: springX, y: springY }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType === 'touch') return;
        const box = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - box.left - box.width / 2) * 0.13);
        y.set((event.clientY - box.top - box.height / 2) * 0.13);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.a>
  );
}
