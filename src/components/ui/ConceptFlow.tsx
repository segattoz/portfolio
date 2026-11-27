import { useState } from 'react';
import { projectPresentation } from '@/data/projectPresentation';
export function ConceptFlow({ slug }: { slug: string }) {
  const nodes = projectPresentation[slug].flow;
  const [selected, setSelected] = useState(0);
  return (
    <div className="concept-flow">
      <div className="flow-caption">
        <span className="eyebrow">FLUXO CONCEITUAL INTERATIVO</span>
        <p>
          Síntese das funcionalidades descritas. Não representa uma arquitetura de infraestrutura
          confirmada.
        </p>
      </div>
      <div className="concept-nodes" role="group" aria-label="Etapas do fluxo">
        {nodes.map((node, index) => (
          <button
            key={node.name}
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <span>{node.name}</span>
            <i />
          </button>
        ))}
      </div>
      <p className="flow-explanation" aria-live="polite">
        {nodes[selected].description}
      </p>
    </div>
  );
}
