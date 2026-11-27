import { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useReducedMotion } from 'motion/react';
import { site } from '@/config/site';
import { profile } from '@/data/profile';
import { useActiveSection } from '@/hooks/useActiveSection';
import { DeveloperTools } from './DeveloperTools';
import { assetPath } from '@/utils/assetPath';
export function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const active = useActiveSection();
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  return (
    <>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>
      <header
        className="header"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && open) {
            setOpen(false);
            menuButton.current?.focus();
          }
        }}
      >
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Matheus Segatto, início">
            ms<span>.</span>
          </Link>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {site.navigation
              .filter(([id]) => id !== 'inicio')
              .map(([id, label]) => (
                <Link
                  key={id}
                  to={'/#' + id}
                  aria-current={pathname === '/' && active === id ? 'location' : undefined}
                >
                  {label}
                </Link>
              ))}
          </nav>
          <div className="header-tools">
            <DeveloperTools />
            {profile.resumeUrl && (
              <a className="resume" href={assetPath(profile.resumeUrl)} download>
                <Download size={14} />
                <span>Currículo</span>
              </a>
            )}
            <button
              className="menu-toggle"
              ref={menuButton}
              onClick={() => setOpen(!open)}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
        <AnimatePresence>
          {open && (
            <motion.nav
              className="mobile-nav"
              id="mobile-menu"
              aria-label="Navegação mobile"
              initial={{ height: reduced ? 'auto' : 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: reduced ? 'auto' : 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {site.navigation.map(([id, label]) => (
                <Link key={id} to={'/#' + id} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
