import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { profile } from '@/data/profile';
import { MagneticLink } from '@/components/animations/MagneticLink';
import { TextReveal } from '@/components/animations/TextReveal';
import { NetworkVisual } from './NetworkVisual';
export function Hero() {
  const [firstName, ...surname] = profile.name.toUpperCase().split(' ');
  const section = useRef<HTMLElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] });
  const reduced = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 100]);
  return (
    <section
      id="inicio"
      className="hero"
      ref={section}
      onPointerMove={(event) => {
        const box = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: ((event.clientX - box.left) / box.width) * 2 - 1,
          y: ((event.clientY - box.top) / box.height) * 2 - 1,
        };
      }}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
    >
      <div className="container hero-topline">
        <span>MATHEUS SEGATTO / DESENVOLVEDOR</span>
        <span>ENGENHARIA + CRIATIVIDADE</span>
      </div>
      <NetworkVisual pointer={pointer} progress={scrollYProgress} />
      <motion.div className="container hero-main" style={{ y }}>
        <div className="hero-kicker">
          <span className="hairline" /> CÓDIGO QUE CONECTA.
        </div>
        <h1>
          <TextReveal text={firstName} />
          <TextReveal text={surname.join(' ')} delay={0.12} className="hero-lastname" />
        </h1>
        <div className="hero-profession">
          <p>{profile.role}</p>
          <p>
            {profile.focus}
            <span className="accent-dot">.</span>
          </p>
        </div>
        <div className="hero-description">
          <p>{profile.introduction}</p>
          <div className="hero-actions">
            <MagneticLink href="#projetos" primary>
              Explorar projetos
            </MagneticLink>
            <MagneticLink href="#contato">Vamos conversar</MagneticLink>
          </div>
        </div>
      </motion.div>
      <div className="container hero-bottom">
        <span>
          SCROLL PARA EXPLORAR <span className="scroll-tick" />
        </span>
        <span>DESENVOLVIMENTO FULL STACK · IA · AUTOMAÇÃO</span>
        <span className="hero-edition">PORTFÓLIO / 2.0</span>
      </div>
    </section>
  );
}
