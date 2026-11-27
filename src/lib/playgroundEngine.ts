import type { Project } from '@/types';
export type DemoPayload = Record<string, unknown>;
export interface ApiResult {
  status: number;
  label: string;
  body: unknown;
}
export function executeFlowStep(index: number, input: DemoPayload): DemoPayload {
  if (index === 0) return { ...input, event: 'contact.created' };
  if (index === 1) {
    if (
      typeof input.name !== 'string' ||
      !input.name.trim() ||
      typeof input.email !== 'string' ||
      !/^\S+@\S+\.\S+$/.test(input.email)
    )
      throw new Error('Validação interrompida: informe nome e e-mail válidos.');
    return { ...input, validated: true };
  }
  if (index === 2)
    return {
      ...input,
      name: String(input.name).trim(),
      email: String(input.email).toLowerCase(),
      source: 'portfolio-playground',
    };
  if (index === 3)
    return { id: 'demo-record-001', ...input, persistence: 'memória local (demonstração)' };
  throw new Error('Etapa desconhecida.');
}
export function executeDemoApi(
  method: string,
  path: string,
  body: string,
  projects: Project[],
): ApiResult {
  if (path === '/api/health')
    return method === 'GET'
      ? {
          status: 200,
          label: 'OK',
          body: { status: 'ok', mode: 'local-demo', externalRequests: false },
        }
      : {
          status: 405,
          label: 'Method Not Allowed',
          body: { error: 'Utilize GET neste endpoint.' },
        };
  if (path === '/api/projects')
    return method === 'GET'
      ? {
          status: 200,
          label: 'OK',
          body: {
            data: projects.map(({ slug, name, technologies }) => ({
              id: slug,
              name,
              technologies,
            })),
            count: projects.length,
          },
        }
      : {
          status: 405,
          label: 'Method Not Allowed',
          body: { error: 'Utilize GET neste endpoint.' },
        };
  if (path === '/api/automations/validate') {
    if (method !== 'POST')
      return {
        status: 405,
        label: 'Method Not Allowed',
        body: { error: 'Utilize POST neste endpoint.' },
      };
    let payload: unknown;
    try {
      payload = JSON.parse(body);
    } catch {
      return { status: 400, label: 'Bad Request', body: { error: 'JSON inválido.' } };
    }
    if (typeof payload !== 'object' || payload === null || Array.isArray(payload))
      return {
        status: 422,
        label: 'Unprocessable Content',
        body: { error: 'O body deve ser um objeto.' },
      };
    const object = payload as Record<string, unknown>;
    if (
      typeof object.name !== 'string' ||
      !object.name.trim() ||
      !Array.isArray(object.nodes) ||
      object.nodes.length < 2 ||
      !object.nodes.every((node) => typeof node === 'string' && node.trim().length > 0)
    )
      return {
        status: 422,
        label: 'Unprocessable Content',
        body: { error: 'Informe name e um array nodes com pelo menos duas strings.' },
      };
    return {
      status: 200,
      label: 'OK',
      body: {
        valid: true,
        name: object.name.trim(),
        nodeCount: object.nodes.length,
        mode: 'validation-only',
      },
    };
  }
  return {
    status: 404,
    label: 'Not Found',
    body: { error: 'Endpoint demonstrativo não encontrado.' },
  };
}
// O cancelamento impede atualizações depois de trocar a aba ou sair da página.
export function waitForDemo(signal: AbortSignal, milliseconds = 450): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Cancelado', 'AbortError'));
      return;
    }
    const abort = () => {
      clearTimeout(timer);
      reject(new DOMException('Cancelado', 'AbortError'));
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', abort);
      resolve();
    }, milliseconds);
    signal.addEventListener('abort', abort, { once: true });
  });
}
