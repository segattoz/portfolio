import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Search } from 'lucide-react';
import { projects } from '@/data/projects';
import { technologies } from '@/data/ecosystem';
import { site } from '@/config/site';
import { useDialog } from '@/hooks/useDialog';
export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useDialog(open);
  const navigate = useNavigate();
  const [query, setQuery] = useState(''),
    [selected, setSelected] = useState(0);
  const items = [
    ...site.navigation.map(([id, label]) => ({ name: label, kind: 'Seção', url: '/#' + id })),
    ...projects.map((project) => ({
      name: project.name,
      kind: 'Projeto',
      url: '/projetos/' + project.slug,
    })),
    ...technologies.map((tech) => ({ name: tech.name, kind: tech.group, url: '/#tecnologias' })),
  ];
  const normalize = (text: string) =>
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  const results = items.filter((item) =>
    normalize(item.name + ' ' + item.kind).includes(normalize(query)),
  );
  const active = Math.min(selected, Math.max(0, results.length - 1));
  useEffect(() => {
    if (open)
      document.getElementById('command-result-' + active)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);
  function choose(index: number) {
    const result = results[index];
    if (!result) return;
    navigate(result.url);
    onClose();
    setQuery('');
    setSelected(0);
  }
  return (
    <dialog
      ref={dialog}
      className="tool-dialog command-dialog"
      onCancel={onClose}
      onClose={onClose}
      aria-labelledby="command-title"
    >
      <div className="dialog-topline">
        <span id="command-title">BUSCA LOCAL</span>
        <button aria-label="Fechar busca" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
      <div className="command-input">
        <Search size={20} />
        <input
          aria-label="Buscar projetos, tecnologias e seções"
          autoFocus
          placeholder="O que você quer explorar?"
          role="combobox"
          aria-controls="command-results"
          aria-expanded={true}
          aria-autocomplete="list"
          aria-activedescendant={results[active] ? 'command-result-' + active : undefined}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelected(0);
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              setSelected(Math.min(active + 1, results.length - 1));
            }
            if (event.key === 'ArrowUp') {
              event.preventDefault();
              setSelected(Math.max(active - 1, 0));
            }
            if (event.key === 'Enter') {
              event.preventDefault();
              choose(active);
            }
          }}
        />
      </div>
      <div
        id="command-results"
        className="command-results"
        role="listbox"
        aria-label="Resultados da busca"
      >
        {results.length ? (
          results.map((item, index) => (
            <button
              key={item.name + item.kind}
              id={'command-result-' + index}
              role="option"
              aria-selected={active === index}
              onClick={() => choose(index)}
            >
              <span>{item.name}</span>
              <small>{item.kind}</small>
            </button>
          ))
        ) : (
          <p>Nenhum resultado para “{query}”.</p>
        )}
      </div>
      <div className="dialog-footnote">
        ↑ ↓ Navegar <span>Enter Selecionar · Esc Fechar</span>
      </div>
    </dialog>
  );
}
