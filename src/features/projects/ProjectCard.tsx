import { Link } from 'react-router-dom';
import { Braces, Trophy } from 'lucide-react';
import type { Project } from '@/types';
import { assetPath } from '@/utils/assetPath';
import { useSpotlight } from '@/hooks/useSpotlight';
export function ProjectCard({ project }: { project: Project }) {
  const spotlight = useSpotlight<HTMLAnchorElement>();
  return (
    <Link
      {...spotlight}
      className="project-card surface"
      to={`/projetos/${project.slug}`}
      style={{ '--project-accent': project.color } as React.CSSProperties}
    >
      <div className={`project-preview preview-${project.slug}`}>
        {project.images[0] ? (
          <img
            src={assetPath(project.images[0].src)}
            alt={project.images[0].alt}
            loading="lazy"
            width="900"
            height="480"
          />
        ) : (
          <div className="award-preview">
            <Trophy size={40} />
            <span>ABRAREC</span>
            <strong>Prêmio Ouvidoria Brasil</strong>
            <div>
              <span>Inscrição</span>
              <i /> <span>Avaliação</span>
              <i />
              <span>Reconhecimento</span>
            </div>
          </div>
        )}
        <span className="project-preview-label">
          <Braces size={13} /> PARTICIPAÇÃO TÉCNICA
        </span>
      </div>
      <div className="project-body">
        <span className="project-category">{project.category}</span>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="project-card-bottom">
          <div className="tags">
            {project.technologies.slice(0, 3).map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <span className="case-link">Ver estudo de caso</span>
        </div>
      </div>
    </Link>
  );
}
