# Linguagem de movimento

O scroll é nativo. Não há interceptação da roda do mouse nem reposicionamento artificial contínuo da página.

## Famílias de movimento

| Elemento                  | Técnica                                             | Intenção                                                   |
| ------------------------- | --------------------------------------------------- | ---------------------------------------------------------- |
| Primeira visita           | Monograma e máscara de saída                        | Introdução breve sem progresso fictício                    |
| Nome e títulos editoriais | Máscaras por palavras                               | Hierarquia e ritmo de leitura                              |
| Hero                      | `useScroll` + `useTransform`                        | Integração entre texto, profundidade e avanço da página    |
| Núcleo 3D                 | `useFrame`                                          | Rotação, perspectiva, pulsação de luz e resposta ao cursor |
| Sobre                     | Parallax moderado                                   | Contraste entre a arte e o texto editorial                 |
| Showcases                 | Parallax e perspectiva CSS                          | Revelação e profundidade das interfaces                    |
| Stack                     | Seleção e transição curta                           | Tornar uma conexão compreensível                           |
| Playground                | Estados de execução                                 | Explicar o processamento real da simulação                 |
| Navegação                 | Progresso com `scaleX`, menu e transição de posição | Orientar a leitura e a mudança de contexto                 |
| CTAs                      | Springs magnéticos moderados                        | Feedback ao cursor, sem mover o alvo excessivamente        |

## Componentes e hooks

`TextReveal` quebra palavras em máscaras e anima a posição vertical com uma curva de saída suave. O texto acessível é fornecido no elemento externo; fragmentos visuais ficam com `aria-hidden`. Os valores iniciais são determinísticos para a hidratação. Com JavaScript desabilitado, uma regra `noscript` remove as transformações.

`ImageReveal` abre uma máscara de recorte ao revelar as composições de interfaces. Cada composição anima uma vez. O recorte é removido em movimento reduzido e com JavaScript desabilitado.

`MagneticLink` mantém os deslocamentos em `MotionValue`. O evento calcula o centro do botão e aplica somente 13% da distância do cursor. Springs suavizam o deslocamento e retornam a zero ao sair. Touch e redução de movimento desativam o efeito.

`useSpotlight` agenda atualizações com `requestAnimationFrame` e escreve variáveis CSS. Ele é usado no card complementar de próximo projeto, não em todas as superfícies.

Os parallax usam refs locais e intervalos de progresso da seção. Os deslocamentos máximos são deliberadamente pequenos. Para personalizar, altere os intervalos de `useTransform` em `Hero`, `About` e `Projects`.

## Introdução

`Intro.tsx` dura aproximadamente 1 segundo antes de iniciar a máscara de saída. É ignorável pelo botão “Pular introdução”, não recebe eventos de ponteiro fora desse botão e não bloqueia a interação com o conteúdo. O registro `ms-intro-seen` em `sessionStorage` evita repetição durante a mesma sessão. Preferência de movimento reduzido omite a introdução. O acesso ao storage é protegido contra falhas.

## Acessibilidade e custo

`MotionConfig` respeita o sistema. O CSS também remove animações/transições e restaura texto e composições em movimento reduzido. A cena continua visível em um quadro estático, com controle explícito para ativar ou pausar o movimento.

As máscaras e imagens não atrasam o carregamento dos textos. Os efeitos principais usam `transform` e `opacity`. O menu mobile anima a própria área de expansão; essa exceção pequena é restrita a uma interação pontual. O loop 3D é suspenso fora da viewport ou com a página oculta.
