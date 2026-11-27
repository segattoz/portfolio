export interface Technology {
  id: string;
  name: string;
  group: string;
  description: string;
  connections: string[];
  x: number;
  y: number;
}
export const technologies: Technology[] = [
  {
    id: 'react',
    name: 'React',
    group: 'Frontend',
    description: 'Interfaces componíveis e estados que acompanham a interação do usuário.',
    connections: ['typescript', 'api', 'javascript'],
    x: 12,
    y: 23,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    group: 'Frontend',
    description: 'Contratos explícitos de dados e verificação de tipos para evoluir aplicações.',
    connections: ['react', 'node', 'javascript'],
    x: 29,
    y: 13,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    group: 'Frontend',
    description: 'A linguagem que conecta comportamento, interface e processamento na web.',
    connections: ['react', 'typescript', 'node'],
    x: 10,
    y: 61,
  },
  {
    id: 'api',
    name: 'APIs REST',
    group: 'Backend',
    description: 'Contratos HTTP que permitem trocar informações entre aplicações.',
    connections: ['react', 'node', 'supabase', 'n8n'],
    x: 33,
    y: 43,
  },
  {
    id: 'node',
    name: 'Node.js',
    group: 'Backend',
    description: 'Execução de JavaScript no servidor para serviços e integrações.',
    connections: ['typescript', 'api', 'postgres', 'docker'],
    x: 52,
    y: 20,
  },
  {
    id: 'supabase',
    name: 'Supabase',
    group: 'Banco de dados',
    description: 'Dados, autenticação, Storage e funções para aplicações conectadas.',
    connections: ['api', 'postgres', 'n8n'],
    x: 54,
    y: 61,
  },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    group: 'Banco de dados',
    description: 'Persistência relacional, consultas SQL e integridade de informações.',
    connections: ['supabase', 'node', 'n8n'],
    x: 78,
    y: 23,
  },
  {
    id: 'n8n',
    name: 'n8n',
    group: 'Automação',
    description: 'Orquestração de workflows, webhooks e integrações entre sistemas.',
    connections: ['api', 'supabase', 'postgres', 'ai'],
    x: 77,
    y: 59,
  },
  {
    id: 'ai',
    name: 'Inteligência artificial',
    group: 'Inteligência artificial',
    description: 'LLMs, engenharia de prompts e agentes aplicados a tarefas operacionais.',
    connections: ['n8n', 'api'],
    x: 83,
    y: 85,
  },
  {
    id: 'docker',
    name: 'Docker',
    group: 'Infraestrutura',
    description: 'Ambientes reproduzíveis para executar aplicações e serviços.',
    connections: ['node', 'git'],
    x: 34,
    y: 83,
  },
  {
    id: 'git',
    name: 'Git',
    group: 'Ferramentas de desenvolvimento',
    description: 'Versionamento que registra decisões e organiza a evolução do código.',
    connections: ['typescript', 'docker', 'react'],
    x: 58,
    y: 91,
  },
];
export const ecosystemGroups = [...new Set(technologies.map((item) => item.group))];
