import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { experience } from '@/data/experience';
import { projects } from '@/data/projects';
import { SectionHeading } from '@/components/ui/SectionHeading';
export function Experience() {
  const [selected, setSelected] = useState(0);
  if (!experience.length) return null;
  return (
    <section id="experiencia" className="section container experience-section">
      <SectionHeading eyebrow="TRAJETÓRIA" title="Decisões, entregas e evolução." />
      <div className="editorial-timeline">
        <div>
          {experience.map((item, index) => (
            <button
              key={item.company + item.period}
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
            >
              <span>{item.period}</span>
              <strong>{item.company}</strong>
              <small>{item.role}</small>
            </button>
          ))}
        </div>
        <motion.article
          key={selected}
          initial={{ opacity: 0.4, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3>{experience[selected].role}</h3>
          <ul>
            {experience[selected].responsibilities.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="tags">
            {experience[selected].skills.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          {experience[selected].projects.map((slug) => {
            const project = projects.find((p) => p.slug === slug);
            return project ? (
              <Link className="text-link" key={slug} to={`/projetos/${slug}`}>
                {project.name}
              </Link>
            ) : null;
          })}
        </motion.article>
      </div>
    </section>
  );
}
