import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig, motion, useReducedMotion } from 'motion/react';
import { Intro } from '@/components/effects/Intro';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AppRoutes } from '@/routes/AppRoutes';
function RouteScroll() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const scrollToTarget = () => {
        const element = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (!element) return false;
        element.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
            ? 'instant'
            : 'smooth',
        });
        return true;
      };
      if (!scrollToTarget()) {
        const observer = new MutationObserver(() => {
          if (scrollToTarget()) observer.disconnect();
        });
        observer.observe(document.getElementById('main')!, { childList: true, subtree: true });
        return () => observer.disconnect();
      }
    } else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}
export default function App() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <RouteScroll />
      <Intro />
      <Header />
      <main id="main" tabIndex={-1}>
        <motion.div
          key={pathname}
          className="route-frame"
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{ duration: reduced ? 0 : 0.3 }}
        >
          <AppRoutes />
        </motion.div>
      </main>
      <Footer />
    </MotionConfig>
  );
}
