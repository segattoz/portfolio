# Núcleo digital tridimensional

## Composição

A cena é um conjunto de três percursos angulares metálicos ao redor de um octaedro. Os percursos representam conexões entre interface, dados e automação. Partículas periféricas e segmentos curtos formam um campo de informações. A composição possui câmera, materiais, geometria e iluminação em Three.js: não é uma imagem ou uma esfera SVG.

## Separação do código

- `NetworkVisual.tsx`: verifica a largura, coordena visibilidade e importa a cena sob demanda.
- `CoreCanvas.tsx`: configura câmera, luzes, DPR e ciclo de renderização.
- `DigitalCore.tsx`: monta hastes, núcleo e partículas, e atualiza a cena por frame.
- `coreGeometry.ts`: define os vértices e os buffers determinísticos.
- `CoreFallback.tsx`: versão leve em CSS, disponível antes da carga e no celular.
- `SceneBoundary.tsx`: substitui a cena pelo fallback se o renderer falhar.

## Como a geometria funciona

As quatro coordenadas de cada percurso são `Vector3`. Cada haste usa um cilindro: seu comprimento é a distância entre dois pontos, seu centro é a média desses pontos e sua orientação é um quaternion que alinha o eixo vertical com o segmento. Os três grupos giram em ângulos diferentes, criando uma estrutura espacial cruzada.

As 140 partículas usam uma sequência angular determinística, variações de raio e altura. O resultado vai para um `Float32Array`, renderizado em um único objeto `points`. Um segundo buffer contém pares de pontos próximos para `lineSegments`. Não há centenas de componentes React para as partículas e não há aleatoriedade durante a hidratação.

## Mouse e scroll

O `Hero` normaliza a posição do cursor para o intervalo -1 a 1 e a armazena em uma ref. `DigitalCore` lê essa ref dentro de `useFrame`, altera o ângulo do grupo e desloca sutilmente a câmera. `MathUtils.damp` usa o delta de tempo para suavizar a resposta em taxas de atualização diferentes.

O progresso de scroll é um `MotionValue`, lido diretamente no loop. Ele modifica a orientação da estrutura enquanto a página avança. O mesmo loop controla rotação contínua e intensidade periódica da luz. Não há `setState` por frame.

## Orçamento e alternativas

- DPR limitado entre 1 e 1,5.
- Sem sombras em tempo real, HDRs, texturas grandes ou pós-processamento.
- `frameloop="demand"` quando a cena está parada, fora da viewport ou com a página oculta.
- Telas menores que 768 px usam CSS e não importam os módulos de WebGL.
- Redução de movimento começa com um quadro estático; o visitante pode optar pelo movimento no controle da cena.
- `Canvas.fallback` e a error boundary preservam a composição em dispositivos sem WebGL funcional.

Há um aviso informativo de depreciação de `THREE.Clock` nas versões atuais: o relógio é instanciado internamente pelo React Three Fiber. A aplicação não cria esse relógio e não suprime o aviso. Acompanhe a migração da dependência para `Timer` antes de mudar a interface do loop.

## Personalização e referências

Altere os vértices em `coreGeometry.ts`, materiais em `DigitalCore.tsx` e câmera/DPR em `CoreCanvas.tsx`. Aumentar partículas, lados dos cilindros ou DPR aumenta o trabalho da GPU; valide em hardware real.

Referências oficiais consultadas: [Canvas](https://r3f.docs.pmnd.rs/api/canvas) e [performance e renderização sob demanda](https://r3f.docs.pmnd.rs/advanced/scaling-performance). A alternativa CSS deve continuar coerente com a cena ao modificar a geometria.
