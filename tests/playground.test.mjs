import test from 'node:test';
import assert from 'node:assert/strict';
import { executeFlowStep, executeDemoApi, waitForDemo } from '../src/lib/playgroundEngine.ts';
import { projects } from '../src/data/projects.ts';
import { technologies } from '../src/data/ecosystem.ts';
import { databaseTables, databaseRelations } from '../src/data/playground.ts';

test('o fluxo preserva a entrada e transforma os dados antes do registro', () => {
  const input = { name: '  Demo  ', email: 'DEMO@EXAMPLE.COM' };
  let result = input;
  for (let step = 0; step < 4; step++) result = executeFlowStep(step, result);
  assert.equal(result.name, 'Demo');
  assert.equal(result.email, 'demo@example.com');
  assert.equal(result.validated, true);
  assert.equal(result.persistence, 'memória local (demonstração)');
  assert.deepEqual(input, { name: '  Demo  ', email: 'DEMO@EXAMPLE.COM' });
});
test('dados inválidos interrompem a etapa de validação', () => {
  assert.throws(() => executeFlowStep(1, { name: 'Demo', email: 'invalido' }), /Validação/);
});
test('GET retorna somente projetos públicos e rejeita POST no mesmo contrato', () => {
  const response = executeDemoApi('GET', '/api/projects', '', projects);
  assert.equal(response.status, 200);
  assert.equal(response.body.data.length, projects.length);
  assert.deepEqual(Object.keys(response.body.data[0]), ['id', 'name', 'technologies']);
  assert.equal(executeDemoApi('POST', '/api/projects', '{}', projects).status, 405);
});
test('API diferencia JSON malformado, esquema inválido e dados válidos', () => {
  const call = (body) => executeDemoApi('POST', '/api/automations/validate', body, projects);
  assert.equal(call('{').status, 400);
  assert.equal(call('null').status, 422);
  assert.equal(call('{"name":"x","nodes":[1,2]}').status, 422);
  assert.equal(call('{"name":" ","nodes":["a","b"]}').status, 422);
  assert.equal(call('{"name":"Fluxo","nodes":["a","b"]}').status, 200);
  assert.equal(executeDemoApi('GET', '/api/unknown', '', projects).status, 404);
});
test('uma espera abortada rejeita para não atualizar componentes desmontados', async () => {
  const controller = new AbortController();
  const promise = waitForDemo(controller.signal, 1000);
  controller.abort();
  await assert.rejects(promise, { name: 'AbortError' });
});
test('todas as conexões do ecossistema apontam para tecnologias existentes', () => {
  const ids = new Set(technologies.map((item) => item.id));
  assert.equal(ids.size, technologies.length);
  for (const item of technologies)
    for (const connection of item.connections) assert.ok(ids.has(connection));
});
test('relacionamentos do esquema referenciam tabelas conhecidas', () => {
  const names = new Set(databaseTables.map((table) => table.name));
  for (const relation of databaseRelations) {
    assert.ok(names.has(relation.from));
    assert.ok(names.has(relation.to));
  }
});
