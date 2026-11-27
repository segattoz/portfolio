# Arquitetura do portfólio 2.0

A aplicação preserva dados e serviços da primeira versão, mas substitui sua apresentação. Não há backend nem banco de dados. As demonstrações do Playground são executadas em memória.

## Caminho de uma página

1. `main.tsx` hidrata o HTML gerado no build. Em desenvolvimento, cria a árvore do zero.
2. `App.tsx` aplica a preferência de movimento, o layout e o posicionamento nas rotas/âncoras.
3. `AppRoutes.tsx` carrega a página inicial ou o estudo de caso com `React.lazy`.
4. Cada feature lê dados tipados e compõe componentes especializados.
5. `entry-server.tsx` usa `renderToPipeableStream` durante o build. `onAllReady` aguarda os módulos lazy para que o HTML contenha todos os textos.
6. `scripts/prerender.mjs` grava início, quatro estudos, 404, sitemap e robots. Não existe servidor React em produção.

O preview do Vite tem um middleware específico que entrega o `index.html` da URL e responde 404 para caminhos desconhecidos. Isso evita testar um estudo sobre o HTML da home.

## Responsabilidades

| Local                                 | Responsabilidade                                                                       |
| ------------------------------------- | -------------------------------------------------------------------------------------- |
| `data/`                               | Perfil, contatos, competências, projetos, apresentações, ecossistema e dados das demos |
| `features/hero/`                      | Composição editorial e coordenação do visual tridimensional                            |
| `components/three/`                   | Canvas, geometria, loop da cena e fallback                                             |
| `features/about/`, `features/skills/` | Apresentação e mapa explorável de tecnologias                                          |
| `features/projects/`                  | Showcases, composições de interfaces e próximo projeto                                 |
| `features/playground/`                | Estados e interfaces dos três experimentos                                             |
| `lib/playgroundEngine.ts`             | Transformações e contratos da simulação, sem dependência de React                      |
| `features/terminal/`                  | Interpretador restrito, histórico e saída do terminal                                  |
| `components/layout/`                  | Navegação, busca local e diálogos                                                      |
| `services/contact.ts`                 | Única integração externa opcional, preservada da versão inicial                        |
| `styles/`                             | Estilos separados por responsabilidade                                                 |

## Decisões de estado

- A seleção de tecnologia e os filtros ficam na respectiva seção.
- O Playground monta uma experiência de cada vez. Trocar de aba cancela a operação em andamento e reinicia a demonstração anterior.
- `AbortController` cancela as esperas locais; as rotinas não atualizam componentes desmontados.
- Cada etapa da automação captura sua entrada antes de gerar a saída. Os objetos anteriores não são mutados.
- O terminal interpreta somente uma lista de comandos. Não usa `eval`, subprocessos ou shell.
- O diálogo nativo oferece bloqueio de foco no modal, Escape e retorno de foco. A busca implementa seleção por setas e Enter; o terminal preserva o rascunho ao percorrer o histórico.

## Carregamento

Páginas, Playground, terminal, busca e Canvas têm módulos separados. O visual WebGL só é importado em telas de pelo menos 768 px. O build separa núcleo Three, renderer e reconciliador React Three Fiber em chunks próprios, carregados pela cena. Nada disso é necessário para ler os projetos no celular.

Não foram adicionados GSAP, Drei ou uma biblioteca de estado: Motion e os recursos nativos atendem a composição atual.

## Verificação

`npm test` usa o runner nativo do Node e testa transformações, contratos HTTP simulados, cancelamento e referências dos dados. As interações visuais precisam também ser testadas no navegador. Use Node 24+ para executar os arquivos TypeScript diretamente nos testes.

Ao adicionar um projeto, preencha tanto `projects.ts` quanto `projectPresentation.ts`. Isso mantém separadas as contribuições factuais e a direção de apresentação. Consulte [CUSTOMIZATION.md](CUSTOMIZATION.md).
