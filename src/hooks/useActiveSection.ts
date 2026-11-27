import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
export function useActiveSection() {
  const { pathname } = useLocation();
  const [active, setActive] = useState('inicio');
  useEffect(() => {
    // Uma faixa próxima ao topo identifica a seção atual sem ouvir cada pixel de scroll.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-15% 0px -60% 0px' },
    );
    const observed = new Set<Element>();
    const observeSections = () =>
      document.querySelectorAll('main section[id]').forEach((section) => {
        if (!observed.has(section)) {
          observer.observe(section);
          observed.add(section);
        }
      });
    observeSections();
    // Rotas lazy podem inserir seções depois do efeito inicial do header.
    const additions = new MutationObserver((records) => {
      if (
        records.some((record) =>
          [...record.addedNodes].some(
            (node) =>
              node instanceof Element &&
              (node.matches('section[id]') || node.querySelector('section[id]')),
          ),
        )
      )
        observeSections();
    });
    const main = document.querySelector('main');
    if (main) additions.observe(main, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      additions.disconnect();
    };
  }, [pathname]);
  return active;
}
