# Matheus Segatto · Portfólio 2.0

Portfólio de desenvolvimento Full Stack, inteligência artificial e automação, com direção editorial em preto e prata, núcleo procedural WebGL, showcases individuais e experimentos técnicos funcionais.

Os dados profissionais, os contatos, o serviço de formulário e as rotas da versão inicial foram preservados. Experiência e formação vazias ficam ocultas. Diagramas e simulações são identificados como conceituais; não representam a arquitetura interna dos projetos empresariais.

## Executar

Requer Node.js 24+ e npm. Node 26 foi usado no desenvolvimento e permite executar TypeScript nos testes sem um transpiler adicional.

```bash
npm ci
npm run dev
```

Acesse a URL impressa pelo Vite.

```bash
npm test              # 7 testes de lógica, contratos, cancelamento e integridade dos dados
npm run lint          # ESLint e regras de hooks
npx tsc --noEmit       # verificação de tipos
npm run build         # tipos, bundle e HTML pré-renderizado de cada URL
npm run preview       # verificar a build de produção
npm run format        # aplicar Prettier
npm run format:check  # conferir a formatação
```

## O que explorar

- **Hero:** núcleo angular tridimensional, partículas conectadas, resposta ao cursor, luz pulsante e orientação vinculada ao scroll. Movimento pode ser pausado. No celular há uma composição CSS leve.
- **Sobre:** apresentação editorial e monograma abstrato, substituível por uma fotografia real.
- **Stack:** selecione tecnologias e explore suas finalidades e conexões. A lista completa de competências continua disponível.
- **Projetos:** quatro showcases com identidades próprias, interface ampla e estudos de caso individuais.
- **Developer Playground:** Automation Flow, API Explorer e Database Visualizer. A execução é local, explicitamente demonstrativa.
- **Busca:** botão no header ou Ctrl+K/Cmd+K. Pesquise projetos, tecnologias e seções; navegue com setas e Enter.
- **Terminal:** botão no header ou Ctrl+crase/Cmd+crase. Comandos `help`, `whoami`, `skills`, `projects`, `experience`, `contact` e `clear`; histórico com ↑/↓ e autocomplete com Tab. Não executa comandos do sistema.
- **Contato:** links profissionais e formulário real com validação, carregamento e tratamento de erro.

## Documentação para estudo

| Guia                                      | Conteúdo                                                                 |
| ----------------------------------------- | ------------------------------------------------------------------------ |
| [ARCHITECTURE.md](docs/ARCHITECTURE.md)   | Responsabilidades, estado, rotas, code splitting e pré-renderização      |
| [ANIMATIONS.md](docs/ANIMATIONS.md)       | Máscaras, parallax, springs, introdução e redução de movimento           |
| [THREE_D.md](docs/THREE_D.md)             | Geometria, partículas, câmera, mouse, scroll e orçamento de renderização |
| [DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) | Identidade, tokens, tipografia, estilos e responsividade                 |
| [CUSTOMIZATION.md](docs/CUSTOMIZATION.md) | Conteúdos, novos projetos, experiências, demos, terminal e contato       |

## Stack e estrutura

React 19, TypeScript, Vite, Tailwind CSS 4, CSS por responsabilidade, Motion, Three.js, React Three Fiber, React Router, Lucide, ESLint e Prettier. Fontes locais: Inter, Space Grotesk e JetBrains Mono.

```text
src/
  components/
    animations/    Máscaras e links magnéticos
    effects/       Introdução
    layout/        Header, footer, busca e coordenação dos diálogos
    three/         Renderer, geometria, loop e fallback
    ui/            Elementos compartilhados e fluxos conceituais
  features/
    hero/ about/ skills/ projects/
    playground/ terminal/ experience/ education/ contact/
  data/            Conteúdo e modelos tipados
  hooks/           Visibilidade, media queries, seções, modais e metadados
  lib/             Motor puro das simulações
  pages/ routes/   Composição e navegação
  services/        Serviço de contato
  styles/          Estilos separados por responsabilidade
scripts/           Pré-renderização
tests/             Testes com runner nativo do Node
docs/              Guias educacionais
public/            Imagens demonstrativas e favicon
```

O alias `@/` aponta para `src/`. Não há banco de dados, backend, analytics ou execução remota no Playground.

## Personalizar

| Informação                                     | Arquivo                                  |
| ---------------------------------------------- | ---------------------------------------- |
| Nome, apresentação, foto, currículo e contatos | `src/data/profile.ts`                    |
| GitHub e LinkedIn                              | `src/data/socialLinks.ts`                |
| Contribuições e estudos de caso                | `src/data/projects.ts`                   |
| Chamadas, cores e fluxos dos showcases         | `src/data/projectPresentation.ts`        |
| Competências completas                         | `src/data/skills.ts`                     |
| Nós e conexões da stack                        | `src/data/ecosystem.ts`                  |
| Vínculos profissionais e formação              | `src/data/experience.ts`, `education.ts` |
| Nós, endpoints e esquema das demos             | `src/data/playground.ts`                 |
| Cores e fontes                                 | `src/styles/variables.css`               |

Para um novo projeto, cadastre o slug nos dados factuais e na apresentação. As rotas, busca, filtros, terminal e sitemap acompanham o conteúdo. Imagens autorizadas devem ir em `public/images/`, preferencialmente WebP. Não utilize informações internas ou métricas não confirmadas.

Para currículo, coloque o PDF em `public/documents/` e preencha `resumeUrl`. Fotografia, vínculos, períodos e certificações não foram inventados. A timeline e a formação só aparecem quando os respectivos arrays receberem dados. Veja os contratos em `src/types/index.ts`.

## Contato e n8n

Copie `.env.example` para `.env` se precisar configurar:

```dotenv
VITE_SITE_URL=https://seu-dominio
VITE_CONTACT_WEBHOOK_URL=
```

Sem webhook, o formulário prepara um `mailto:` com nome, e-mail, assunto e mensagem. O visitante precisa concluir o envio no aplicativo de e-mail; o feedback não afirma entrega. WhatsApp e redes continuam disponíveis como contatos diretos.

Para integrar n8n, use um Webhook POST de produção que receba `{ name, email, subject, message }`. Faça validação, antispam, limitação de requisições e CORS no servidor. Retorne 2xx apenas quando aceitar a mensagem. O frontend trata erros e timeout de 15 segundos.

Variáveis `VITE_` são públicas. Nunca coloque tokens ou segredos nelas. Configurar backend exige proteção no backend; validação do navegador não a substitui. Refaça a build depois de alterar variáveis.

## Rotas e SEO

- `/`
- `/projetos/pepin-crm`
- `/projetos/i9-radar`
- `/projetos/abrarec`
- `/projetos/bio-aroeira-savencia`
- Rotas desconhecidas exibem a página 404.

A build aguarda os componentes lazy no servidor e grava o HTML completo de cada página em `dist/`. O navegador hidrata os mesmos componentes. Títulos, descrições, canonical, Open Graph, JSON-LD, sitemap e robots são preservados.

A imagem Open Graph é um SVG editorial. Algumas redes precisam de PNG/JPEG; gere uma versão raster para campanhas nessas redes. A URL do Sites no arquivo de configuração é uma origem prevista, não comprovação de publicação.

## Publicação

### GitHub Pages

O workflow `.github/workflows/deploy-pages.yml` verifica o código, executa os testes, gera o HTML e publica `dist/` a cada push em `main`. Em Settings → Pages, a origem precisa estar configurada como **GitHub Actions**. O workflow lê automaticamente o endereço e a subpasta de publicação com `configure-pages`; não exige tokens gravados no código.

As rotas usam o `BASE_URL` do Vite, incluindo na renderização de build. `assetPath` aplica o mesmo prefixo às imagens e ao currículo. Assim o site funciona tanto em `usuario.github.io/` quanto em `usuario.github.io/repositorio/`.

Para testar uma subpasta no PowerShell:

```powershell
$env:VITE_BASE_PATH='/portfolio/'
$env:VITE_SITE_URL='https://segattoz.github.io/portfolio'
npm run build
npm run preview
```

Nesse teste, abra o caminho `/portfolio/` da URL de preview. Remova as variáveis de ambiente após o teste para voltar à raiz. O arquivo `public/.nojekyll` mantém o artefato como conteúdo estático. A pasta `.openai/` é uma configuração local do Sites e está excluída do envio ao GitHub.

### Outras hospedagens estáticas

```bash
npm ci
npm test
npm run lint
npm run build
```

Publique `dist/` em hospedagem estática, preservando `/projetos/<slug>/index.html` e servindo `404.html` com status 404. Não reescreva todas as URLs para o HTML da home, pois os estudos têm HTML próprio. Atualize `VITE_SITE_URL` antes de mudar o domínio.

O middleware de `npm run preview` reproduz esse comportamento localmente. `.openai/hosting.json` preserva o projeto Sites criado anteriormente. Nenhum envio remoto deve ser presumido a partir da existência desse arquivo.

## Verificação e limites

O trabalho inclui testes de navegação, filtros, stack, fluxos, erros HTTP demonstrativos, seleção de tabelas, busca, terminal e validação do formulário. Faça a revisão de produção com `npm run preview`, inclusive acessos diretos às rotas e console de hidratação.

As larguras de aceitação são 390, 768, 1440 e 1920 px. Confira também Tab, Escape, setas das abas e preferências de movimento reduzido. O loop WebGL pausa fora da viewport e com a página oculta. Não há pontuações Lighthouse presumidas.

A API e a persistência do Playground são simulações locais; o serviço de contato é funcional, mas a entrega de e-mail depende do aplicativo do visitante, e o webhook precisa ser configurado e validado separadamente.

### Verificação executada em 27/11/2026

- TypeScript, ESLint, Prettier, build de produção e os sete testes automatizados passaram.
- Foram capturadas e inspecionadas telas de desktop, tablet e celular. As larguras de 390, 768, 1440 e 1920 px não apresentaram overflow horizontal nos layouts verificados.
- Os quatro estudos abriram diretamente com conteúdo pré-renderizado e fluxos de quatro etapas; a rota inexistente exibiu 404 com `noindex`.
- A checagem HTTP do preview confirmou 200 para a home e o estudo I9 Radar, e 404 para um endereço inexistente.
- Foram verificados seleção da stack, filtros, automação com sucesso e erro, respostas HTTP simuladas, seleção de tabelas, busca local, histórico e comandos desconhecidos do terminal, troca de modais por atalho e validação do contato.
- A cena WebGL renderizou, aceitou ativação e pausa; o celular exibiu o fallback sem Canvas. O ambiente de teste estava com movimento reduzido ativo. A introdução é omitida nesse modo; o caminho com animação completa da introdução não foi reproduzido nesse ambiente.
- Não foram observados erros de runtime ou hidratação na rodada final de produção. O aviso informativo de `THREE.Clock` está descrito em `docs/THREE_D.md`.
- Não foi medida uma pontuação Lighthouse, não foi feita entrega real de e-mail e não foi exercitado um webhook n8n externo.
