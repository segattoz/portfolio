import { useState, useRef, useEffect } from 'react';
import { demoEndpoints } from '@/data/playground';
import { projects } from '@/data/projects';
import { executeDemoApi, waitForDemo, type ApiResult } from '@/lib/playgroundEngine';
export function ApiExplorer() {
  const [method, setMethod] = useState('GET'),
    [path, setPath] = useState('/api/projects'),
    [body, setBody] = useState(
      '{\n  "name": "Contato de demonstração",\n  "nodes": ["webhook", "validate", "store"]\n}',
    ),
    [result, setResult] = useState<ApiResult | null>(null),
    [running, setRunning] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  useEffect(() => () => abortRef.current?.abort(), []);
  async function execute() {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    setRunning(true);
    setResult(null);
    try {
      await waitForDemo(controller.signal, 400);
      setResult(executeDemoApi(method, path, body, projects));
    } catch {
      if (!controller.signal.aborted)
        setResult({
          status: 500,
          label: 'Demo error',
          body: { error: 'Não foi possível executar a demonstração.' },
        });
    } finally {
      if (!controller.signal.aborted) setRunning(false);
    }
  }
  return (
    <div>
      <div className="demo-description">
        <h3>Um contrato. Uma resposta.</h3>
        <p>
          Explore métodos HTTP, validação e códigos de status. Todas as respostas são produzidas
          localmente, sem requisições de rede.
        </p>
      </div>
      <div className="api-toolbar">
        <label>
          <span className="sr-only">Método HTTP</span>
          <select
            aria-label="Método HTTP"
            value={method}
            onChange={(event) => setMethod(event.target.value)}
            disabled={running}
          >
            <option>GET</option>
            <option>POST</option>
          </select>
        </label>
        <label className="endpoint-control">
          <span className="sr-only">Endpoint</span>
          <select
            aria-label="Endpoint"
            value={path}
            onChange={(event) => {
              setPath(event.target.value);
              setMethod(
                demoEndpoints.find((endpoint) => endpoint.path === event.target.value)!.method,
              );
            }}
            disabled={running}
          >
            {demoEndpoints.map((endpoint) => (
              <option key={endpoint.path}>{endpoint.path}</option>
            ))}
          </select>
        </label>
        <button className="button button-primary" onClick={execute} disabled={running}>
          {running ? 'Executando…' : 'Executar request'}
        </button>
      </div>
      <p className="endpoint-description">
        {demoEndpoints.find((endpoint) => endpoint.path === path)!.description}
      </p>
      <div className="api-panels">
        <label>
          Request body
          <textarea
            spellCheck={false}
            aria-label="Request body"
            value={method === 'GET' ? '' : body}
            onChange={(event) => setBody(event.target.value)}
            disabled={method === 'GET' || running}
            placeholder="GET não utiliza body nesta demonstração."
            rows={10}
          />
        </label>
        <div className="response-panel">
          <div>
            <span>Response JSON</span>
            <span
              role="status"
              className={result && result.status >= 400 ? 'response-code error' : 'response-code'}
            >
              {running
                ? 'Aguardando'
                : result
                  ? `${result.status} ${result.label}`
                  : 'Não executado'}
            </span>
          </div>
          <pre aria-label="Response JSON">
            {result
              ? JSON.stringify(result.body, null, 2)
              : 'Execute um request para inspecionar a resposta.'}
          </pre>
        </div>
      </div>
    </div>
  );
}
