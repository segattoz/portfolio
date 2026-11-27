import { Link, useParams } from 'react-router-dom';
import { Check, Layers, Lightbulb } from 'lucide-react';
import { ProjectArtwork } from '@/features/projects/ProjectArtwork';
import { ImageReveal } from '@/components/animations/ImageReveal';
import { ConceptFlow } from '@/components/ui/ConceptFlow';
import { projectPresentation } from '@/data/projectPresentation';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { useMetadata } from '@/hooks/useMetadata';
import NotFoundPage from './NotFoundPage';
import { assetPath } from '@/utils/assetPath';
export default function ProjectDetailsPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  useMetadata(
    project ? `${project.name} | Matheus Segatto` : 'Projeto não encontrado | Matheus Segatto',
    project?.summary || 'O projeto solicitado não foi encontrado.',
    `/projetos/${slug}`,
    !project,
  );
  if (!project) return <NotFoundPage />;
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <div
      className="container case-page"
      style={
        { '--project-accent': projectPresentation[project.slug].accent } as React.CSSProperties
      }
    >
      <Link className="text-link" to="/#projetos">
        Voltar aos projetos
      </Link>
      <div className="case-intro">
        <span className="eyebrow">{project.category}</span>
        <h1>{project.name}</h1>
        <p>{project.summary}</p>
        <div className="tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
      <div className="case-visual">
        <ImageReveal>
          <ProjectArtwork project={project} />
        </ImageReveal>
      </div>
      <p className="case-image-label">
        {project.images.length
          ? 'INTERFACE DEMONSTRATIVA FORNECIDA PARA APRESENTAÇÃO DO PROJETO.'
          : 'COMPOSIÇÃO EDITORIAL CONCEITUAL. NÃO REPRESENTA UMA CAPTURA DO SISTEMA.'}
      </p>
      <div className="case-layout">
        <aside>
          <span className="tiny-label">NESTE ESTUDO</span>
          <a href="#contexto">Contexto de negócio</a>
          <a href="#desafio">Desafio técnico</a>
          <a href="#contribuicoes">Minha participação</a>
          <a href="#fluxo">Fluxo conceitual</a>
          <a href="#resultados">Resultados e aprendizados</a>
        </aside>
        <div className="case-content">
          <section id="contexto">
            <span className="eyebrow">O PONTO DE PARTIDA</span>
            <h2>Contexto de negócio</h2>
            <p>{project.context}</p>
          </section>
          <section id="desafio" className="surface challenge">
            <Layers />
            <h2>O desafio técnico</h2>
            <p>{project.challenge}</p>
          </section>
          <section id="contribuicoes">
            <h2>Minha participação</h2>
            <p>
              Atuação no desenvolvimento e na evolução da solução, com contribuições nas seguintes
              funcionalidades e regras de negócio:
            </p>
            <ul className="contributions">
              {project.contributions.map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section id="fluxo">
            <h2>Como as etapas se conectam</h2>
            <ConceptFlow slug={project.slug} />
          </section>
          {project.images.map((img) => (
            <figure key={img.src}>
              <img src={assetPath(img.src)} alt={img.alt} loading="lazy" />
              <figcaption>{img.alt}</figcaption>
            </figure>
          ))}
          <section id="resultados">
            <h2>Resultados qualitativos</h2>
            <p>{project.result}</p>
            <div className="learning">
              <Lightbulb />
              <div>
                <h3>Aprendizados técnicos</h3>
                <p>{project.learning}</p>
              </div>
            </div>
            <p className="project-note">
              Esta apresentação descreve minha contribuição técnica. Os projetos e suas marcas
              pertencem às respectivas organizações. Não são divulgados código proprietário,
              credenciais ou métricas internas.
            </p>
          </section>
        </div>
      </div>
      <div className="next-project">
        <div>
          <span className="eyebrow">CONTINUE EXPLORANDO</span>
          <h2>
            Outro contexto.
            <br />
            Novas conexões.
          </h2>
          <Link className="button button-secondary" to="/#contato">
            Conversar sobre um projeto
          </Link>
        </div>
        <ProjectCard project={next} />
      </div>
    </div>
  );
}
