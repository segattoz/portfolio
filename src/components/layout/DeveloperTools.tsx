import { useState, useEffect, lazy, Suspense } from 'react';
import { Search, TerminalSquare } from 'lucide-react';
const CommandPalette = lazy(() => import('./CommandPalette'));
const Terminal = lazy(() => import('@/features/terminal/Terminal'));
export function DeveloperTools() {
  const [panel, setPanel] = useState<'search' | 'terminal' | null>(null);
  const [loaded, setLoaded] = useState({ search: false, terminal: false });
  function open(next: 'search' | 'terminal') {
    setLoaded((previous) => ({ ...previous, [next]: true }));
    setPanel(next);
  }
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setLoaded((previous) => ({ ...previous, search: true }));
        setPanel((previous) => (previous === 'search' ? null : 'search'));
      }
      if ((event.ctrlKey || event.metaKey) && event.code === 'Backquote') {
        event.preventDefault();
        setLoaded((previous) => ({ ...previous, terminal: true }));
        setPanel((previous) => (previous === 'terminal' ? null : 'terminal'));
      }
    }
    document.addEventListener('keydown', shortcut);
    return () => document.removeEventListener('keydown', shortcut);
  }, []);
  return (
    <>
      <div className="developer-tools">
        <button
          aria-label="Buscar no portfólio (Ctrl+K ou Cmd+K)"
          aria-keyshortcuts="Control+k Meta+k"
          onClick={() => open('search')}
        >
          <Search size={17} />
          <kbd>⌘ K</kbd>
        </button>
        <button
          aria-label="Abrir terminal"
          aria-keyshortcuts="Control+` Meta+`"
          onClick={() => open('terminal')}
        >
          <TerminalSquare size={18} />
        </button>
      </div>
      <Suspense fallback={null}>
        {loaded.search && (
          <CommandPalette
            open={panel === 'search'}
            onClose={() => setPanel((current) => (current === 'search' ? null : current))}
          />
        )}
        {loaded.terminal && (
          <Terminal
            open={panel === 'terminal'}
            onClose={() => setPanel((current) => (current === 'terminal' ? null : current))}
          />
        )}
      </Suspense>
    </>
  );
}
