import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { technologies, ecosystemGroups } from '@/data/ecosystem';
import { skills } from '@/data/skills';
export function Skills() {
  const [selected, setSelected] = useState('api');
  const [group, setGroup] = useState('Todos');
  const current = technologies.find((tech) => tech.id === selected)!;
  const related = new Set([selected, ...current.connections]);
  const visible = technologies.filter((tech) => group === 'Todos' || tech.group === group);
  return (
    <section id="tecnologias" className="section ecosystem-section">
      <div className="container">
        <div className="ecosystem-heading">
          <div>
            <span className="eyebrow">STACK / UM ECOSSISTEMA, NÃO UMA LISTA</span>
            <h2>
              O que acontece
              <br />
              <span>entre as camadas.</span>
            </h2>
          </div>
          <p>
            Selecione uma tecnologia.
            <br />
            Explore o que ela conecta.
          </p>
        </div>
        <div className="ecosystem-filters" role="group" aria-label="Categorias de tecnologias">
          {['Todos', ...ecosystemGroups].map((name) => (
            <button
              key={name}
              aria-pressed={group === name}
              onClick={() => {
                setGroup(name);
                if (name !== 'Todos' && current.group !== name)
                  setSelected(technologies.find((tech) => tech.group === name)!.id);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <div className="ecosystem-layout">
          <div className="ecosystem-map" aria-label="Mapa interativo de tecnologias">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {technologies.flatMap((tech) =>
                tech.connections.map((id) => {
                  const target = technologies.find((node) => node.id === id)!;
                  const active = selected === tech.id || selected === id;
                  return (
                    <line
                      key={tech.id + id}
                      x1={tech.x}
                      y1={tech.y}
                      x2={target.x}
                      y2={target.y}
                      className={active ? 'connection active' : 'connection'}
                    />
                  );
                }),
              )}
            </svg>
            <span className="map-grid" />
            {visible.map((tech) => (
              <button
                style={{ left: tech.x + '%', top: tech.y + '%' }}
                key={tech.id}
                className={`tech-node ${selected === tech.id ? 'selected' : ''} ${related.has(tech.id) ? 'related' : ''}`}
                aria-pressed={selected === tech.id}
                onClick={() => setSelected(tech.id)}
              >
                <i />
                <span>{tech.name}</span>
              </button>
            ))}
          </div>
          <div className="technology-detail" aria-live="polite">
            <span className="eyebrow">CONEXÃO SELECIONADA</span>
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0.3, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                <span className="technology-group">{current.group}</span>
                <h3>{current.name}</h3>
                <p>{current.description}</p>
                <span className="eyebrow">CONECTA COM</span>
                <div className="connected-tech">
                  {current.connections.map((id) => (
                    <button
                      key={id}
                      onClick={() => {
                        setSelected(id);
                        setGroup('Todos');
                      }}
                    >
                      {technologies.find((tech) => tech.id === id)!.name}
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <details className="all-skills">
          <summary>Explorar todas as competências</summary>
          <div>
            {skills.map((category) => (
              <section key={category.name}>
                <h3>{category.name}</h3>
                <p>{category.items.join(' · ')}</p>
              </section>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
