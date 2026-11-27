import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { TextReveal } from '@/components/animations/TextReveal';
import { profile } from '@/data/profile';
import { assetPath } from '@/utils/assetPath';
export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [0, reduced ? 0 : 25, reduced ? 0 : -40]);
  return (
    <section id="sobre" ref={ref} className="section about-section container">
      <div className="editorial-label">
        <span className="eyebrow">SOBRE / QUEM ESTÁ POR TRÁS DO CÓDIGO</span>
        <span className="editorial-cross">+</span>
      </div>
      <h2 className="about-statement">
        <TextReveal text="Entre a lógica" />
        <TextReveal text="e a possibilidade." className="muted-line" />
      </h2>
      <div className="about-composition">
        <motion.div className="about-art" style={{ y }}>
          {profile.photoUrl ? (
            <img
              src={assetPath(profile.photoUrl)}
              alt="Retrato profissional de Matheus Segatto"
              loading="lazy"
            />
          ) : (
            <>
              <span className="art-monogram">MS</span>
              <div className="art-crosshair" />
              <span className="art-caption">
                ENGENHARIA DE SOFTWARE
                <br />
                AUTOMAÇÃO / INTELIGÊNCIA ARTIFICIAL
              </span>
            </>
          )}
        </motion.div>
        <div className="about-copy">
          <span className="eyebrow">PRAZER, MATHEUS.</span>
          <p className="about-lead">
            Desenvolvedor Full Stack.
            <br />
            Olhar de produto.
            <br />
            <span>Curiosidade de quem constrói.</span>
          </p>
          <p>{profile.about[0]}</p>
          <p>{profile.about[2]}</p>
          <p>{profile.about[1]}</p>
          <div className="about-disciplines">
            <span>Software</span>
            <span>Dados</span>
            <span>Inteligência artificial</span>
            <span>Automação</span>
          </div>
          <p className="about-interest">{profile.about[3]}</p>
        </div>
      </div>
    </section>
  );
}
