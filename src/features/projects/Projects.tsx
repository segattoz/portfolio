import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useReducedMotion, AnimatePresence } from 'motion/react';
import { projects } from '@/data/projects';
import { projectPresentation } from '@/data/projectPresentation';
import { TextReveal } from '@/components/animations/TextReveal';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { ProjectArtwork } from './ProjectArtwork';
import type { Project } from '@/types';
function ProjectShowcase({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [0, reduced ? 0 : 25, reduced ? 0 : -40]);
  const presentation = projectPresentation[project.slug];
  return (
    <article
      ref={ref}
      className={`project-showcase showcase-${project.slug}`}
      style={{ '--project-accent': presentation.accent } as React.CSSProperties}
    >
      <div className="showcase-top">
        <span className="eyebrow">{presentation.label}</span>
        <span className="showcase-participation">CONTRIBUIÇÃO EM DESENVOLVIMENTO</span>
      </div>
      <div className="showcase-composition">
        <div className="showcase-copy">
          <h3>{project.name}</h3>
          <p className="showcase-statement">{presentation.statement}</p>
          <p>{project.summary}</p>
          <ul>
            {presentation.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="tags">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <Link className="showcase-link" to={`/projetos/${project.slug}`}>
            Explorar estudo de caso <span>+</span>
          </Link>
        </div>
        <motion.div className="showcase-visual" style={{ y }}>
          <Link to={`/projetos/${project.slug}`} aria-label={`Explorar ${project.name}`}>
            <ImageReveal>
              <ProjectArtwork project={project} />
            </ImageReveal>
          </Link>
        </motion.div>
      </div>
    </article>
  );
}
export function Projects() {
  const [filter, setFilter] = useState('Todos');
  const filters = ['Todos', ...new Set(projects.map((project) => project.filter))];
  const visible = projects.filter((project) => filter === 'Todos' || project.filter === filter);
  return (
    <section id="projetos" className="section projects-section">
      <div className="container">
        <div className="projects-heading">
          <span className="eyebrow">TRABALHOS SELECIONADOS / PARTICIPAÇÃO TÉCNICA</span>
          <h2>
            <TextReveal text="Sistemas reais." />
            <TextReveal text="Contextos diferentes." className="muted-line" />
          </h2>
          <p>
            Do mercado imobiliário às operações em campo.
            <br />
            Desenvolvimento que acompanha a realidade de cada negócio.
          </p>
        </div>
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {filters.map((value) => (
            <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {value}
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          {visible.length} projetos exibidos
        </p>
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
          >
            {visible.map((project) => (
              <ProjectShowcase key={project.slug} project={project} />
            ))}
          </motion.div>
        </AnimatePresence>
        <p className="project-note">
          Participação técnica em projetos empresariais. Marcas e sistemas pertencem às respectivas
          organizações.
        </p>
      </div>
    </section>
  );
}
