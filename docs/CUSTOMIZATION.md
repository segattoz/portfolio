# Personalização e guia de estudo

## Dados pessoais

Edite `src/data/profile.ts` e `socialLinks.ts`. E-mail, GitHub, LinkedIn e WhatsApp fornecidos estão preservados. Para adicionar fotografia real, preencha `photoUrl`; a arte abstrata será substituída. Para disponibilizar currículo, coloque um PDF em `public/documents/` e preencha `resumeUrl`. O link só aparece quando o arquivo estiver configurado.

`experience.ts` e `education.ts` continuam vazios. Suas seções e o item de experiência no menu não aparecem enquanto não houver dados. Ao preencher os arrays conforme os tipos existentes, timeline e formação são renderizadas automaticamente. Não utilize dados de exemplo como experiências reais.

## Adicionar um projeto

1. Crie o objeto factual em `src/data/projects.ts` com um slug único e o contrato `Project`.
2. Adicione o mesmo slug a `src/data/projectPresentation.ts`, definindo acento, chamada editorial, focos e etapas conceituais.
3. Inclua imagens autorizadas em `public/images/`, preferencialmente WebP, com descrições claras.
4. Se necessário, crie uma composição própria em `ProjectArtwork.tsx`. Preserve a distinção entre uma arte editorial e uma captura real.
5. Rode testes, lint e build. A rota, o filtro, a busca, o terminal e o sitemap usam os dados automaticamente.

As apresentações descrevem contribuições, sem atribuição de propriedade integral. Não cadastre métricas, arquitetura interna ou funcionalidades não confirmadas. O fluxo interativo usa os fatos do briefing em uma síntese conceitual; ele não afirma a topologia real do sistema.

## Alterar a stack

`skills.ts` preserva a lista completa de competências. `ecosystem.ts` define a experiência explorável: cada tecnologia tem ID único, grupo, finalidade, conexões e posição percentual. Toda conexão precisa apontar para um ID existente. Há um teste automático para essa integridade.

Ao adicionar uma tecnologia, evite descrever domínio ou experiência que não tenha sido confirmado. O mapa mostra como ferramentas podem se conectar, não uma arquitetura usada em todos os projetos.

## Alterar o Playground

`data/playground.ts` contém nós, endpoints e tabelas. `lib/playgroundEngine.ts` define o comportamento efetivo do fluxo e dos contratos HTTP. Adicionar somente um rótulo à interface não cria um endpoint: implemente o contrato e seus testes.

O Automation Flow valida nome e e-mail, normaliza os dados e produz um registro em memória. API Explorer diferencia 200, 400, 404, 405 e 422. Database Visualizer deriva registros dos dados públicos e representa uma tabela de junção. Nenhuma demo faz `fetch`, envia contatos ou grava um banco.

## Terminal e busca

Adicione comandos exclusivamente no `switch` de `terminalCommands.ts`, mantendo a lista `terminalCommandNames` sincronizada. Nunca conecte o terminal ao shell ou use `eval` para interpretar entrada. O histórico fica somente em memória.

A Command Palette indexa seções, projetos e tecnologias. Ctrl+K/Cmd+K abre a busca; Ctrl+crase/Cmd+crase abre o terminal. Os dois também têm botões convencionais no header.

## Contato

O serviço original foi preservado. Sem webhook, prepara um e-mail e solicita ao visitante concluir o envio no cliente de e-mail. Com `VITE_CONTACT_WEBHOOK_URL`, envia JSON ao endpoint e trata status e timeout. `VITE_` é público: não coloque segredos nesse endpoint.

Para n8n, use um Webhook POST de produção, validação no servidor, limite de requisições, antispam e CORS restrito à origem publicada. Responda 2xx somente quando aceitar a mensagem. O frontend não substitui proteção do backend e não simula entrega.

## Exercícios de evolução

- Adicionar outro contrato HTTP com testes de esquema e erros.
- Acrescentar filtros ao modelo relacional sem executar SQL arbitrário.
- Criar seleção de tecnologia via parâmetro de URL.
- Gerar imagens sociais PNG por estudo.
- Acrescentar uma galeria acessível com zoom.
- Medir Lighthouse na publicação real e definir um orçamento de recursos a partir dos resultados.
