import { useState } from 'react';
import { databaseTables, databaseRelations } from '@/data/playground';
import { projects } from '@/data/projects';
export function DatabaseVisualizer() {
  const [selected, setSelected] = useState('projects');
  const table = databaseTables.find((item) => item.name === selected)!;
  const related = databaseRelations.filter(
    (relation) => relation.from === selected || relation.to === selected,
  );
  const rows =
    selected === 'projects'
      ? projects.map((project) => ({
          id: project.slug,
          name: project.name,
          category: project.category,
        }))
      : selected === 'contributions'
        ? projects.flatMap((project) =>
            project.contributions.slice(0, 2).map((description, index) => ({
              id: projects.indexOf(project) * 10 + index,
              project_id: project.slug,
              description,
            })),
          )
        : selected === 'technologies'
          ? [...new Set(projects.flatMap((project) => project.technologies))].map((name) => ({
              id: name.toLowerCase().replaceAll(' ', '-'),
              name,
            }))
          : projects.flatMap((project) =>
              project.technologies.map((name) => ({
                project_id: project.slug,
                technology_id: name.toLowerCase().replaceAll(' ', '-'),
              })),
            );
  return (
    <div>
      <div className="demo-description">
        <h3>Dados que se relacionam.</h3>
        <p>
          Selecione uma tabela para inspecionar colunas, chaves e registros. Modelo didático baseado
          no conteúdo público do portfólio.
        </p>
      </div>
      <div className="database-layout">
        <div className="database-map">
          <svg viewBox="0 0 500 330" preserveAspectRatio="none" aria-hidden="true">
            <path d="M125 80 L375 80 M125 80 L375 250 M125 250 L375 250" className="db-lines" />
          </svg>
          {databaseTables.map((item) => (
            <button
              key={item.name}
              className={`database-table ${item.name === selected ? 'selected' : ''}`}
              onClick={() => setSelected(item.name)}
              aria-pressed={item.name === selected}
            >
              <strong>{item.name}</strong>
              {item.columns.map((column) => (
                <span key={column.name}>
                  <b>{column.key || '·'}</b>
                  {column.name}
                  <small>{column.type}</small>
                </span>
              ))}
            </button>
          ))}
        </div>
        <div className="database-inspector">
          <span className="eyebrow">TABELA SELECIONADA</span>
          <h4>{table.name}</h4>
          <p>{table.description}</p>
          <div className="database-relations">
            <span className="eyebrow">RELACIONAMENTOS</span>
            {related.map((relation) => (
              <button
                key={relation.via}
                onClick={() =>
                  setSelected(relation.from === selected ? relation.to : relation.from)
                }
              >
                <strong>{relation.label}</strong>
                <span>{relation.via}</span>
              </button>
            ))}
          </div>
          <p className="key-legend">PK: chave primária · FK: chave estrangeira</p>
        </div>
      </div>
      <details className="database-records" open>
        <summary>
          Registros de exemplo · {table.name} ({rows.length})
        </summary>
        <pre>{JSON.stringify(rows.slice(0, 5), null, 2)}</pre>
        <p>
          Exibindo até cinco registros, derivados dos dados públicos do portfólio. Nenhuma conexão
          com banco real.
        </p>
      </details>
    </div>
  );
}
