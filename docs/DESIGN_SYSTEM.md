# Sistema visual 2.0

## Direção

Editorial tecnológico em preto, grafite e prata. A expressividade vem da escala tipográfica, da assimetria e da relação entre conteúdo e estrutura espacial. O azul é um acento do núcleo e das interações, não o fundo de todos os componentes.

## Tokens

`src/styles/variables.css` concentra fundo, superfícies, texto, cor de acento, linhas e famílias tipográficas. A interface utiliza Inter para leitura, Space Grotesk para títulos e JetBrains Mono para dados técnicos e metadados. As fontes são hospedadas localmente via Fontsource.

Os arquivos de estilo seguem a responsabilidade visual:

- `globals.css`: reset, semântica visual comum, botões e utilitários mínimos.
- `layout.css`: header, navegação e footer.
- `hero.css`: composição inicial, fallback e controle da cena.
- `editorial.css`: sobre, stack e trajetória.
- `projects.css`: showcases, artes, estudos e fluxos.
- `playground.css`: bancada, estados de execução, API e esquema relacional.
- `overlays.css`: introdução, busca e terminal.
- `contact.css`: encerramento e formulário.
- `animations.css`: keyframes e redução global de movimento.

## Composições

O hero cruza nome e objeto 3D no mesmo espaço. Sobre usa um monograma abstrato para preservar a identidade sem inventar uma fotografia. A stack é um mapa de relações, com inspector lateral. Os projetos alternam direção e recebem uma paleta própria: violeta discreto no CRM, verde no radar, tons de papel e metal na premiação e cinza azulado nas operações rurais.

A bancada técnica utiliza linhas, áreas abertas e hierarquia de dados; seus módulos representam ferramentas, não cards decorativos. O contato encerra com tipografia ampla e um formulário de linhas simples.

## Responsividade

O container cresce até 1440 px. O layout reduz margens, escala títulos e altera a direção das composições antes de encolher excessivamente os textos. No celular, a stack vira uma seleção compacta com relações textuais, a cena usa CSS, o fluxo passa a duas colunas e os inspectores ficam abaixo.

Os breakpoints são locais a cada responsabilidade, principalmente 1100, 1000, 800, 767 e 600 px. As verificações finais contemplam as larguras pedidas: 390, 768, 1440 e 1920 px.

## Acessibilidade

Não use apenas cor para estado: automação também mostra símbolos e rótulos. Botões selecionados informam `aria-pressed`; abas usam o padrão tablist com setas, Home e End. Links e controles têm foco visível. Diálogos usam a camada modal nativa. Conteúdos do projeto são HTML semântico e permanecem no resultado pré-renderizado.

Novas cores precisam ser verificadas em contraste com o fundo. Metadados podem ser menores que o corpo de leitura, mas os rótulos necessários à interação devem continuar legíveis em celular. Evite reintroduzir ícones encaixotados, cartões repetidos e gradientes indiscriminados.
