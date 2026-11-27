import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
export function Intro() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let shown = false;
    try {
      shown = sessionStorage.getItem('ms-intro-seen') === 'true';
    } catch {
      /* A navegação funciona mesmo quando o armazenamento é bloqueado. */
    }
    if (shown) return;
    const frame = requestAnimationFrame(() => {
      setVisible(true);
      try {
        sessionStorage.setItem('ms-intro-seen', 'true');
      } catch {
        /* Sem dependência de armazenamento. */
      }
    });
    const timer = setTimeout(() => setVisible(false), 1050);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
    };
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            ms<span>.</span>
          </motion.span>
          <button onClick={() => setVisible(false)}>Pular introdução</button>
          <small>MATHEUS SEGATTO / PORTFÓLIO 2.0</small>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
