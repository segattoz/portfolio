export interface ProjectPresentation {
  label: string;
  accent: string;
  statement: string;
  focus: string[];
  flow: { name: string; description: string }[];
}
export const projectPresentation: Record<string, ProjectPresentation> = {
  'pepin-crm': {
    label: 'OPERAÇÕES IMOBILIÁRIAS',
    accent: '#c9b5f5',
    statement: 'A operação inteira.\nUma visão conectada.',
    focus: ['Gestão de imóveis', 'Integrações com portais', 'Distribuição de leads'],
    flow: [
      { name: 'Captação', description: 'Organização de imóveis e informações de proprietários.' },
      { name: 'CRM', description: 'Centralização dos registros e regras de negócio imobiliárias.' },
      { name: 'Publicação', description: 'Regras de disponibilização e integração com portais.' },
      { name: 'Leads', description: 'Distribuição automatizada para a operação comercial.' },
    ],
  },
  'i9-radar': {
    label: 'INTELIGÊNCIA COMERCIAL',
    accent: '#9ac9a9',
    statement: 'Do território\nà oportunidade.',
    focus: ['Mapas e geolocalização', 'Consultas por CNAE', 'Busca por raio'],
    flow: [
      { name: 'Critérios', description: 'Município, segmento CNAE e critérios geográficos.' },
      { name: 'Consulta', description: 'Pesquisa e tratamento das informações empresariais.' },
      { name: 'Resultados', description: 'Paginação, deduplicação e apresentação de empresas.' },
      { name: 'Mapa', description: 'Visualização geográfica conectada à consulta.' },
    ],
  },
  abrarec: {
    label: 'PRÊMIO OUVIDORIA BRASIL',
    accent: '#d4bd8a',
    statement: 'Cada etapa importa.\nCada avaliação também.',
    focus: ['Formulários dinâmicos', 'Distribuição de avaliações', 'Classificação e ranking'],
    flow: [
      { name: 'Inscrição', description: 'Formulários dinâmicos, cases e gerenciamento de anexos.' },
      {
        name: 'Triagem',
        description: 'Validação das inscrições conforme as regras do regulamento.',
      },
      {
        name: 'Avaliação',
        description: 'Distribuição manual e automatizada das avaliações para jurados.',
      },
      { name: 'Classificação', description: 'Critérios de ranking, premiação e notificações.' },
    ],
  },
  'bio-aroeira-savencia': {
    label: 'TECNOLOGIA EM CAMPO',
    accent: '#a8b9c4',
    statement: 'O campo, os dados\ne as pessoas.',
    focus: ['Visitas técnicas', 'Indicadores de qualidade', 'Contextos de operação offline'],
    flow: [
      { name: 'Operação', description: 'Interfaces e acesso para diferentes perfis operacionais.' },
      {
        name: 'Visitas',
        description: 'Fluxos de visitas técnicas e contextos de conectividade limitada.',
      },
      { name: 'Registros', description: 'Organização dos registros e informações de qualidade.' },
      { name: 'Gestão', description: 'Acompanhamento de informações e integrações corporativas.' },
    ],
  },
};
