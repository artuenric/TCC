# Diretrizes da Apresentação do TCC (`Apresentacao/`)

Este documento define as regras visuais e estruturais para a criação e evolução dos slides em HTML/CSS da defesa do TCC.

---

## 1. Identidade Visual, Paleta e Tipografia

- **Formato:** `16:9` (`1280px × 720px`), com escala automática para tela cheia no navegador e suporte à exportação estática em PDF via `@media print`.
- **Tipografia:** **Poppins** como fonte principal para títulos, subtítulos e corpo de texto. `JetBrains Mono` deve ser usada apenas para parâmetros técnicos, comandos e valores tabulares.
- **Padrão Tipográfico (palco `1280px × 720px`):**
  - Capa: marca `114px` (`900`), título `42px` (`600`), logo UFPA `156px`, logo QuantumNet `108px`
  - Título de slide (`h1.slide-title`): `60px`, peso `800`
  - Subtítulo de slide: `26px`, peso `500`
  - Títulos de blocos, cards e camadas: `21px` a `24px`, peso `700`–`800`
  - Corpo de texto, bullet points, parágrafos e descrições: `18px` a `22px`, peso `400`–`500`
  - Conteúdos menores dentro de esquemas, diagramas e rótulos internos: até `19px` (ajustado ao espaço do elemento)
  - Números de destaque em métricas: `25px`, peso `800`
- **Paleta de cores:** Seguir a paleta extraída de `apresentacao-salao.pdf`:
  - Azul cobalto principal: `#1649C4`
  - Azul pervinca de destaque: `#4B72C4`
  - Azul marinho das ondas: `#0F2647`
  - Azul céu das ondas: `#7A9CE0`
  - Fundo claro padrão: `#F2F4F8` e branco `#FFFFFF`
  - Cores das 5 camadas e dos 5 módulos conforme definido em `styles.css`.
- **Proibido texto cinza ou cores acinzentadas:** Todo texto normal (parágrafos, descrições, subtítulos, rótulos) deve ser preto puro (`#000000`) em fundos claros ou branco puro (`#FFFFFF`) em fundos escuros. A hierarquia visual entre títulos, subtítulos e texto normal deve ser feita por tamanho e peso tipográfico, nunca por desbotamento/cinza. Cores de destaque devem permanecer saturadas.

---

## 2. Restrições de Elementos Visuais e Navegação

- **Proibido usar card ou badge com bolinha colorida dentro:** Não utilizar pílulas, selos ou cartões decorativos contendo um ponto colorido lateral (como o padrão `[ • Texto ]`). Para identificação institucional, usar logotipos reais (como `logo-ufpa.png`) ou texto direto bem alinhado.
- **Proibido usar sombra atrás dos cards:** Não aplicar `box-shadow` em cards, painéis, tabelas ou blocos de conteúdo, salvo quando solicitado explicitamente.
- **Contenção de texto em cards e blocos SVG:** Todo texto dentro de cards HTML ou caixas em SVG deve caber integralmente dentro dos limites do contêiner com folga lateral, sem vazar pelas bordas. Em caixas SVG estreitas, ajustar o tamanho da fonte, ampliar o bloco ou quebrar o texto em múltiplas linhas.
- **Evitar cards como padrão de layout:** Não utilizar cards para estruturar conteúdo, a menos que o usuário peça explicitamente. O padrão dos slides deve priorizar texto direto em bullet points à esquerda acompanhado de uma representação gráfica limpa à direita (como um ícone, ilustração minimalista ou diagrama), ou uma representação visual ocupando toda a área do slide quando apropriado.
- **Numeração discreta no canto superior direito:** Exibir apenas o número simples da página (sem card, pílula ou rótulo de seção).
- **Barra inferior por páginas e auto-ocultação em tela cheia:** A barra inferior exibe quadradinhos numerados (`1`, `2`, `3`, ...) com rolagem horizontal automática para decks extensos. No modo tela cheia, a barra permanece oculta e só aparece quando o mouse se aproxima da borda inferior.
- **Priorizar conteúdo visual:** Sempre que possível, representar conceitos por meio de diagramas vetoriais (SVG), gráficos comparativos, fluxos e capturas reais do simulador, evitando slides puramente textuais.
- **Reaproveitamento de imagens da versão estendida:** Quando o usuário solicitar a inclusão ou criação de uma imagem ou diagrama que já exista na versão estendida do TCC, consultar e reaproveitar os arquivos HTML e capturas disponíveis em `LaTeX/Estendida/imgs/` (como `arquitetura_quantumnet.html`, `fluxo_camadas.html`, `ataque_blackhole.html`, `agendamento_purificacao.html`, `telemetria_metrics.html`, entre outros), adaptando-os ao padrão visual dos slides.

---

## 3. Arquitetura Modular e Animações Progressivas

- **Modularização por seção:** A casca da apresentação (`index.html`, `styles.css` e `script.js`) concentra apenas o palco `16:9`, os controles de navegação, a tela cheia e o suporte à exportação em PDF. O conteúdo de cada seção deve ficar em arquivos separados dentro de `Apresentacao/slides/` (ex.: `00-capa-agenda.js`, `01-contexto.js`, `02-motivacao.js`, etc.), registrados via `window.DECK_SECTIONS` para funcionar tanto em servidor local quanto diretamente via `file://`.
- **Revelação progressiva por etapas (`data-step`):** Para revelar elementos de um mesmo slide gradualmente ao avançar com a seta (como cada aplicação ou etapa de um diagrama), usar o atributo `data-step="1"`, `data-step="2"`, etc. O motor em `script.js` avança os passos antes de trocar de slide e mantém tudo visível na exportação `@media print`.
- **Reinício obrigatório das animações por etapa e slide:** Animações CSS em slides inativos ou em elementos ocultos de `data-step`, `data-step-only` e `data-step-range` devem ser suspensas (`animation: none !important`) enquanto não estiverem visíveis. Assim, toda animação sempre começa do início (`0%`) ao entrar na etapa ou ao alternar entre etapas.

---

## 4. Estilo de Texto

- Respeitar as diretrizes do repositório: não usar travessões (`—` ou `--`) nem parênteses como aposto explicativo.
- **Subtítulos nos slides:** Só adicionar subtítulo (`p.slide-subtitle`) em um slide quando o usuário solicitar explicitamente. Nem todo slide precisa de subtítulo.
