export const flowNodes = [
  { id: 'webhook', name: 'Webhook', description: 'Recebe um evento local com nome e e-mail.' },
  {
    id: 'validate',
    name: 'Validação',
    description: 'Verifica os campos obrigatórios antes de continuar.',
  },
  {
    id: 'transform',
    name: 'Processamento',
    description: 'Normaliza os dados e adiciona a origem da execução.',
  },
  {
    id: 'store',
    name: 'Armazenamento',
    description: 'Produz um registro em memória. Nada é enviado ou persistido.',
  },
];
export const demoEndpoints = [
  {
    method: 'GET',
    path: '/api/projects',
    description: 'Lista os projetos cadastrados no portfólio.',
  },
  {
    method: 'GET',
    path: '/api/health',
    description: 'Verifica o estado do ambiente demonstrativo.',
  },
  {
    method: 'POST',
    path: '/api/automations/validate',
    description: 'Valida o nome e os nós de um workflow.',
  },
  {
    method: 'GET',
    path: '/api/unknown',
    description: 'Demonstra uma resposta de recurso não encontrado.',
  },
];
export const databaseTables = [
  {
    name: 'projects',
    description: 'Projetos apresentados no portfólio.',
    columns: [
      { name: 'id', type: 'text', key: 'PK' },
      { name: 'name', type: 'text', key: '' },
      { name: 'category', type: 'text', key: '' },
    ],
  },
  {
    name: 'contributions',
    description: 'Contribuições associadas a um projeto.',
    columns: [
      { name: 'id', type: 'integer', key: 'PK' },
      { name: 'project_id', type: 'text', key: 'FK' },
      { name: 'description', type: 'text', key: '' },
    ],
  },
  {
    name: 'technologies',
    description: 'Tecnologias utilizadas nas soluções.',
    columns: [
      { name: 'id', type: 'text', key: 'PK' },
      { name: 'name', type: 'text', key: '' },
    ],
  },
  {
    name: 'project_technologies',
    description: 'Tabela de junção para a relação muitos para muitos.',
    columns: [
      { name: 'project_id', type: 'text', key: 'PK · FK' },
      { name: 'technology_id', type: 'text', key: 'PK · FK' },
    ],
  },
];
export const databaseRelations = [
  {
    from: 'projects',
    to: 'contributions',
    label: '1 : N',
    via: 'contributions.project_id → projects.id',
  },
  {
    from: 'projects',
    to: 'project_technologies',
    label: '1 : N',
    via: 'project_technologies.project_id → projects.id',
  },
  {
    from: 'technologies',
    to: 'project_technologies',
    label: '1 : N',
    via: 'project_technologies.technology_id → technologies.id',
  },
];
