import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
export function ImageReveal({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  // A máscara abre a composição uma vez; a preferência reduzida remove o recorte por CSS.
  return (
    <motion.div
      className="image-reveal"
      initial={{ clipPath: 'inset(12% 0% 12% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
