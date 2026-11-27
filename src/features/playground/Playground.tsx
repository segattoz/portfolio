import { useState } from 'react';
import { AutomationFlow } from './AutomationFlow';
import { ApiExplorer } from './ApiExplorer';
import { DatabaseVisualizer } from './DatabaseVisualizer';
const tabs = [
  { id: 'automation', name: 'Automation Flow', component: AutomationFlow },
  { id: 'api', name: 'API Explorer', component: ApiExplorer },
  { id: 'database', name: 'Database Visualizer', component: DatabaseVisualizer },
];
export default function Playground() {
  const [selected, setSelected] = useState(0);
  const Demo = tabs[selected].component;
  return (
    <section id="playground" className="section playground-section">
      <div className="container">
        <div className="playground-heading">
          <span className="eyebrow">EXPERIMENTE / CÓDIGO EM MOVIMENTO</span>
          <h2>
            Developer
            <br />
            <span>Playground.</span>
          </h2>
          <p>
            Uma bancada aberta. Três pequenos experimentos.
            <br />
            Interaja, inspecione e veja o que acontece por dentro.
          </p>
        </div>
        <div className="playground-workbench">
          <div className="workbench-top">
            <span className="demo-badge">DEMONSTRAÇÃO LOCAL</span>
            <span>SEM SERVIDOR · SEM DADOS DE CLIENTES</span>
          </div>
          <div
            className="playground-tabs"
            role="tablist"
            aria-label="Experimentos do Developer Playground"
          >
            {tabs.map((tab, index) => (
              <button
                id={`tab-${tab.id}`}
                key={tab.id}
                role="tab"
                aria-selected={selected === index}
                aria-controls="playground-panel"
                tabIndex={selected === index ? 0 : -1}
                onClick={() => setSelected(index)}
                onKeyDown={(event) => {
                  if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) {
                    event.preventDefault();
                    const next =
                      event.key === 'Home'
                        ? 0
                        : event.key === 'End'
                          ? tabs.length - 1
                          : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) %
                            tabs.length;
                    setSelected(next);
                    document.getElementById(`tab-${tabs[next].id}`)?.focus();
                  }
                }}
              >
                {tab.name}
              </button>
            ))}
          </div>
          <div
            id="playground-panel"
            className="playground-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tabs[selected].id}`}
          >
            <Demo key={tabs[selected].id} />
          </div>
        </div>
      </div>
    </section>
  );
}
