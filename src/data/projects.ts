import type { Project } from '@/types';
export const projects: Project[] = [
  {
    slug: 'pepin-crm',
    name: 'Pepin CRM',
    category: 'SaaS · CRM imobiliário',
    filter: 'Sistemas & SaaS',
    color: '#a78bfa',
    summary: 'Toda a operação imobiliária, conectada em um só lugar.',
    context:
      'Plataforma de gestão imobiliária para centralizar operações comerciais, imóveis, relacionamento com proprietários, distribuição de leads e integração com portais.',
    challenge:
      'Garantir a consistência entre CRM, banco de dados e sistemas externos, respeitando diferentes fluxos comerciais e operacionais.',
    contributions: [
      'Desenvolvimento e evolução de funcionalidades do CRM',
      'Estruturação de regras de negócio imobiliárias',
      'Importação e tratamento de grandes volumes de dados',
      'Modelagem e manutenção do banco de dados',
      'Regras de publicação e integração com portais imobiliários',
      'Distribuição automatizada de leads e gerenciamento de permissões',
      'Correção de inconsistências e melhorias de experiência do usuário',
    ],
    technologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'SQL', 'APIs REST'],
    result:
      'Contribuições voltadas à centralização da operação e à consistência dos dados entre as ferramentas utilizadas pelas equipes.',
    learning:
      'Integrações exigem validação de dados e regras claras para manter coerência entre diferentes fluxos de publicação.',
    images: [
      {
        src: '/images/pepin.webp',
        alt: 'Tela demonstrativa do CRM imobiliário com detalhes de um imóvel e dados de usuário demo.',
      },
    ],
  },
  {
    slug: 'i9-radar',
    name: 'I9 Radar',
    category: 'Inteligência comercial · Geolocalização',
    filter: 'Dados & IA',
    color: '#34d399',
    summary: 'Dados e geolocalização a serviço de novas oportunidades.',
    context:
      'Plataforma de prospecção empresarial que localiza empresas a partir de critérios geográficos, segmentos econômicos e informações comerciais.',
    challenge:
      'Transformar consultas empresariais complexas em uma experiência simples, visual e intuitiva.',
    contributions: [
      'Evolução da experiência de consulta empresarial',
      'Implementação e melhoria de mapas interativos',
      'Pesquisas por município, raio geográfico e classificação CNAE',
      'Tratamento e deduplicação de informações empresariais',
      'Paginação e melhorias de responsividade',
      'Integração da interface conversacional com os resultados de pesquisa',
    ],
    technologies: ['React', 'TypeScript', 'Leaflet', 'Supabase', 'APIs de dados', 'Geolocalização'],
    result:
      'Evolução da consulta e da apresentação de informações, aproximando critérios de prospecção e visualização dos resultados.',
    learning:
      'A organização dos dados e o desenho da interação são essenciais para tornar consultas complexas compreensíveis.',
    images: [
      {
        src: '/images/radar.webp',
        alt: 'Página de apresentação do I9 Radar, plataforma de inteligência comercial.',
      },
      {
        src: '/images/radar-flow.webp',
        alt: 'Fluxo do I9 Radar: encontrar, conectar, negociar e acompanhar oportunidades.',
      },
    ],
  },
  {
    slug: 'abrarec',
    name: 'ABRAREC',
    category: 'Prêmio Ouvidoria Brasil · Gestão de avaliações',
    filter: 'Automação',
    color: '#f4bc75',
    summary: 'Do regulamento a uma jornada de avaliação estruturada.',
    context:
      'Sistema de gestão das inscrições, submissão de cases, triagem, distribuição de avaliações, atuação de jurados e classificação dos participantes de uma premiação.',
    challenge:
      'Transformar um regulamento de premiação em regras de negócio consistentes, rastreáveis e automatizadas.',
    contributions: [
      'Fluxos de inscrição e submissão de cases',
      'Evolução de formulários dinâmicos e regras de triagem',
      'Distribuição automatizada e manual de avaliações',
      'Critérios de classificação, ranking e premiação',
      'Gerenciamento de anexos e notificações automatizadas',
      'Controle de permissões, testes funcionais e correção de inconsistências',
    ],
    technologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Storage', 'n8n'],
    result:
      'Contribuições para organizar etapas de avaliação, permissões e notificações em uma jornada orientada pelo regulamento.',
    learning:
      'Regras de avaliação precisam ser explícitas, verificáveis e consistentes em todas as etapas do processo.',
    images: [],
  },
  {
    slug: 'bio-aroeira-savencia',
    name: 'Bio Aroeira & Savencia',
    category: 'Sistemas corporativos · Agronegócio',
    filter: 'Sistemas & SaaS',
    color: '#6da4ff',
    summary: 'Tecnologia conectando operações, produtores e qualidade.',
    context:
      'Soluções para digitalizar processos operacionais e o relacionamento entre empresas, produtores e equipes técnicas.',
    challenge:
      'Atender diferentes perfis e ambientes operacionais, considerando limitações de conectividade e necessidades específicas de negócio.',
    contributions: [
      'Evolução de interfaces para diferentes perfis de usuários',
      'Desenvolvimento de funcionalidades operacionais e responsividade',
      'Adequação de fluxos de visitas técnicas',
      'Gerenciamento de registros e informações de qualidade',
      'Tratamento de necessidades de operação offline',
      'Validação de acesso, testes funcionais e correção de inconsistências',
    ],
    technologies: ['React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Integrações corporativas'],
    result:
      'Melhorias direcionadas à organização das informações e à usabilidade dos fluxos operacionais para diferentes perfis.',
    learning:
      'Conectividade e contexto de uso precisam orientar tanto a interface quanto as regras de acesso e persistência.',
    images: [
      {
        src: '/images/savencia.webp',
        alt: 'Dashboard demonstrativo Savencia Conecta com indicadores de produção e qualidade.',
      },
    ],
  },
];
