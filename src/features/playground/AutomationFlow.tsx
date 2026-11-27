import { useState, useRef, useEffect } from 'react';
import { flowNodes } from '@/data/playground';
import { executeFlowStep, waitForDemo, type DemoPayload } from '@/lib/playgroundEngine';
interface StepRecord {
  input: DemoPayload;
  output?: DemoPayload;
  error?: string;
}
export function AutomationFlow() {
  const [running, setRunning] = useState(false),
    [invalid, setInvalid] = useState(false),
    [active, setActive] = useState(-1),
    [selected, setSelected] = useState(0),
    [records, setRecords] = useState<StepRecord[]>([]),
    [status, setStatus] = useState('Pronto para executar.');
  const abortRef = useRef<AbortController | null>(null);
  useEffect(() => () => abortRef.current?.abort(), []);
  async function run() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setRunning(true);
    setRecords([]);
    let data: DemoPayload = {
      name: 'Projeto exemplo',
      email: invalid ? 'email-invalido' : 'demo@example.com',
    };
    setStatus('Execução local em andamento.');
    try {
      for (let index = 0; index < flowNodes.length; index++) {
        setActive(index);
        setSelected(index);
        await waitForDemo(controller.signal);
        try {
          const input = data;
          const output = executeFlowStep(index, input);
          setRecords((previous) => [...previous, { input, output }]);
          data = output;
        } catch (cause) {
          const error = cause instanceof Error ? cause.message : 'Erro na etapa.';
          setRecords((previous) => [...previous, { input: data, error }]);
          setStatus(error);
          return;
        }
      }
      setStatus('Fluxo concluído. Registro criado apenas em memória.');
    } catch {
      if (!controller.signal.aborted) setStatus('Não foi possível executar.');
    } finally {
      if (!controller.signal.aborted) {
        setRunning(false);
        setActive(-1);
      }
    }
  }
  const record = records[selected];
  return (
    <div className="automation-demo">
      <div className="demo-description">
        <h3>Do evento ao registro.</h3>
        <p>
          Execute o fluxo e inspecione o que entra e sai de cada etapa. Você também pode provocar um
          erro de validação.
        </p>
      </div>
      <div className="automation-toolbar">
        <label>
          <input
            type="checkbox"
            checked={invalid}
            onChange={(event) => setInvalid(event.target.checked)}
            disabled={running}
          />{' '}
          Simular dados inválidos
        </label>
        <button className="button button-primary" onClick={run} disabled={running}>
          {running ? 'Executando…' : 'Executar fluxo'}
        </button>
      </div>
      <div className="automation-nodes" role="group" aria-label="Etapas da automação">
        {flowNodes.map((node, index) => {
          const state = records[index]?.error
            ? 'error'
            : records[index]?.output
              ? 'success'
              : active === index
                ? 'running'
                : 'idle';
          return (
            <button
              key={node.id}
              className={`automation-node ${state}`}
              onClick={() => setSelected(index)}
              aria-pressed={selected === index}
            >
              <span className="node-status">
                {state === 'success'
                  ? '✓'
                  : state === 'error'
                    ? '!'
                    : state === 'running'
                      ? '…'
                      : '○'}
              </span>
              <strong>{node.name}</strong>
              <small>
                {state === 'success'
                  ? 'Concluído'
                  : state === 'error'
                    ? 'Erro'
                    : state === 'running'
                      ? 'Em execução'
                      : 'Aguardando'}
              </small>
            </button>
          );
        })}
      </div>
      <p className="execution-status" role="status">
        {status}
      </p>
      <div className="node-inspector">
        <div>
          <span className="eyebrow">{flowNodes[selected].name} / ENTRADA</span>
          <p>{flowNodes[selected].description}</p>
          <pre>
            {JSON.stringify(
              record?.input || {
                name: 'Projeto exemplo',
                email: invalid ? 'email-invalido' : 'demo@example.com',
              },
              null,
              2,
            )}
          </pre>
        </div>
        <div>
          <span className="eyebrow">SAÍDA</span>
          <pre>
            {record
              ? JSON.stringify(record.output || { error: record.error }, null, 2)
              : 'Execute o fluxo para ver o resultado.'}
          </pre>
        </div>
      </div>
    </div>
  );
}
