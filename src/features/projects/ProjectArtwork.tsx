import type { Project } from '@/types';
import { assetPath } from '@/utils/assetPath';
export function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`project-artwork artwork-${project.slug}`}>
      {project.slug === 'i9-radar' && (
        <div className="radar-map" aria-hidden="true">
          <span className="radar-ring ring-one" />
          <span className="radar-ring ring-two" />
          <span className="radar-ring ring-three" />
          <span className="geo-point geo-a" />
          <span className="geo-point geo-b" />
          <span className="geo-point geo-c" />
          <span className="map-coordinates">
            18°55′ S / 48°16′ W<br />
            ÁREA CONCEITUAL
          </span>
        </div>
      )}
      {project.images[0] ? (
        <div className="interface-window">
          <div className="window-chrome">
            <span />
            <span />
            <span />
            <small>{project.name} / interface demonstrativa</small>
          </div>
          <img
            src={assetPath(project.images[0].src)}
            alt={project.images[0].alt}
            width={1600}
            height={760}
            loading="lazy"
          />
        </div>
      ) : (
        <div className="award-composition">
          <div className="award-mark">
            A<span>\</span>
          </div>
          <span>ABRAREC</span>
          <h3>
            O valor
            <br />
            de <em>ouvir.</em>
          </h3>
          <div className="award-process">
            <span>Inscrição</span>
            <i />
            <span>Avaliação</span>
            <i />
            <span>Reconhecimento</span>
          </div>
          <small>Composição conceitual · não representa a interface do sistema</small>
        </div>
      )}
      {project.slug === 'pepin-crm' && (
        <div className="showcase-float">
          <span className="eyebrow">FLUXO COMERCIAL</span>
          <strong>Imóveis · Portais · Leads</strong>
          <div className="mini-flow">
            <i />
            <b />
            <i />
            <b />
            <i />
          </div>
          <small>Representação conceitual</small>
        </div>
      )}
      {project.slug === 'bio-aroeira-savencia' && (
        <span className="field-lines" aria-hidden="true" />
      )}
    </div>
  );
}
