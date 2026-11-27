import { useState, useRef, useEffect, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { useDialog } from '@/hooks/useDialog';
import { executeTerminalCommand, terminalCommandNames } from './terminalCommands';
interface Entry {
  command: string;
  output: string;
}
export default function Terminal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialog = useDialog(open);
  const [input, setInput] = useState(''),
    [entries, setEntries] = useState<Entry[]>([]),
    [history, setHistory] = useState<string[]>([]),
    [historyIndex, setHistoryIndex] = useState(-1);
  const outputRef = useRef<HTMLDivElement>(null);
  const draftRef = useRef('');
  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [entries]);
  function submit(event: FormEvent) {
    event.preventDefault();
    const command = input.trim();
    if (!command) return;
    setHistory((previous) => [...previous, command]);
    setHistoryIndex(-1);
    if (command.toLowerCase() === 'clear') setEntries([]);
    else
      setEntries((previous) => [...previous, { command, output: executeTerminalCommand(command) }]);
    setInput('');
    draftRef.current = '';
  }
  return (
    <dialog
      ref={dialog}
      className="tool-dialog terminal-dialog"
      onCancel={onClose}
      onClose={onClose}
      aria-labelledby="terminal-title"
    >
      <div className="dialog-topline">
        <span id="terminal-title">MS / TERMINAL</span>
        <button aria-label="Fechar terminal" onClick={onClose}>
          <X size={18} />
        </button>
      </div>
      <div className="terminal-output" ref={outputRef} role="log" aria-live="polite">
        <div className="terminal-welcome">
          MATHEUS SEGATTO — PORTFÓLIO 2.0
          <br />
          <span>Dados públicos. Comandos locais. Nenhum acesso ao sistema.</span>
          <br />
          Digite <b>help</b> para começar.
        </div>
        {entries.map((entry, index) => (
          <div className="terminal-entry" key={index}>
            <div>
              <span>visitante@ms ~ $ </span>
              {entry.command}
            </div>
            <pre>{entry.output}</pre>
          </div>
        ))}
      </div>
      <form className="terminal-input" onSubmit={submit}>
        <span aria-hidden="true">~ $</span>
        <label className="sr-only" htmlFor="terminal-command">
          Comando do terminal
        </label>
        <input
          id="terminal-command"
          autoFocus
          value={input}
          onChange={(event) => {
            setInput(event.target.value);
            setHistoryIndex(-1);
          }}
          autoComplete="off"
          spellCheck={false}
          onKeyDown={(event) => {
            // O histórico é navegado sem perder o rascunho que estava sendo digitado.
            if (event.key === 'ArrowUp') {
              event.preventDefault();
              if (!history.length) return;
              if (historyIndex === -1) draftRef.current = input;
              const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
              setHistoryIndex(next);
              setInput(history[next]);
            }
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              if (historyIndex === -1) return;
              const next = historyIndex + 1;
              if (next >= history.length) {
                setHistoryIndex(-1);
                setInput(draftRef.current);
              } else {
                setHistoryIndex(next);
                setInput(history[next]);
              }
            }
            if (event.key === 'Tab') {
              const matches = terminalCommandNames.filter(
                (command) => command.startsWith(input.toLowerCase()) && input.length > 0,
              );
              if (matches.length === 1) {
                event.preventDefault();
                setInput(matches[0]);
              }
            }
          }}
        />
        <button type="submit" aria-label="Executar comando">
          Enter
        </button>
      </form>
      <div className="dialog-footnote">
        ↑ ↓ Histórico <span>Esc Fechar</span>
      </div>
    </dialog>
  );
}
