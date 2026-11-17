# Diretrizes e Padrões para Imagens do TCC

Este documento estabelece os padrões técnicos, visuais e arquiteturais para a criação de imagens, figuras e diagramas em todo o projeto do TCC.

---

## 1. Stack Tecnológica de Criação: HTML, CSS e Tailwind

Todas as figuras do projeto devem ser modeladas inicialmente utilizando HTML5 e classes utilitárias do Tailwind CSS, combinadas com elementos SVG inline para traçados geométricos, curvas e diagramações técnicas:
* **Estruturação:** Elementos semânticos e tags estruturadas em HTML para montagem ágil de leiautes flexíveis via Flexbox e Grid.
* **Estilização com Tailwind e SVG:** Padronização de classes, espaçamentos, tipografia e componentes das figuras.
* **Exportação Vetorial:** Conversão automatizada do arquivo HTML para arquivo vetorial em formato PDF por meio de navegador headless, assegurando curvas matemáticas perfeitas e integração direta ao compilador LaTeX.

---

## 2. Paleta Estritamente Monocromática (Preto e Branco Minimalista)

Todas as imagens devem seguir um padrão estético minimalista, sóbrio e estritamente monocromático:
* **Eliminação Total de Cores:** É vedado o uso de cores decorativas ou funcionais, tais como tons de azul, roxo, verde, amarelo ou vermelho.
* **Tonalidades Permitidas:** Utilização exclusiva de preto (`#000000`, `#111827`), escala neutra de cinza (`#374151`, `#4b5563`, `#9ca3af`, `#d1d5db`, `#f3f4f6`) e fundo branco puro (`#ffffff`).
* **Fundo Limpo:** O fundo deve ser sempre transparente ou branco, integrando-se sem emendas às páginas do documento em LaTeX.

---

## 3. Textos Livres (Sem Containers ou Molduras)

O texto inserido no diagrama deve respirar livremente sobre o fundo branco, sem poluição visual de contornos:
* **Proibição de Caixas em Textos:** É expressamente proibido envolver títulos de fluxo, subtítulos de etapas, rótulos de enlaces ou anotações explicativas em caixas, molduras, retângulos de fundo ou badges/pílulas delimitadoras.
* **Uso Restrito de Molduras:** Retângulos e caixas delimitadoras ficam reservados exclusivamente para a carcaça física dos equipamentos ou nós da rede (switches, repetidores, computadores, transmissores).
* **Rótulos Diretos:** Textos identificadores de enlaces e canais (como *Canal físico* e *Par EPR*) devem ser posicionados como texto puro diretamente próximo ao respectivo traçado, sem cartões ou molduras ao redor.

---

## 4. Nós e Dispositivos com Texto Mínimo (Sem Subtítulos Internos)

As caixas destinadas aos nós da rede devem manter foco estritamente funcional e sintético:
* **Apenas Identificação Primária:** O interior dos dispositivos deve conter unicamente o nome essencial do nó ou equipamento (ex.: *Transmissor A*, *Amplificador Óptico*, *Receptor B*, *Alice*, *Repetidor R1*, *Bob*).
* **Eliminação de Subtítulos de Preenchimento:** Fica proibida a inserção de subtítulos secundários, adendos conceituais ou explicações operacionais no interior dos blocos (como *"Laser transmissor"*, *"Fotodetector digital"* ou *"Purificação e Bell State Measurement"*).
* **Local Adequado para Explicações:** Toda a explicação teórica e conceitual sobre a função do nó cabe unicamente ao corpo do texto acadêmico em LaTeX, articulada a partir da indexação das etapas.

---

## 5. Componentes Gráficos Lúdicos com Selo do Átomo em Dispositivos Quânticos

Em vez de blocos genéricos e desprovidos de identidade, os nós devem incorporar elementos gráficos representativos:
* **Identidade Visual dos Equipamentos:** Uso de detalhes gráficos sutis que remetam ao hardware técnico real, tais como painéis frontais de chassi em rack, orelhas de fixação com parafusos, ranhuras de ventilação, portas ópticas e LEDs de status.
* **Selo do Átomo Sobreposto:** Ao representar nós e dispositivos de redes quânticas (Alice, Bob, repetidores quânticos), o símbolo atômico (núcleo e órbitas eletrônicas) deve ser aplicado **sobreposto diretamente na carcaça do dispositivo, como se fosse um adesivo ou selo técnico circular integrado ao chassi**. O átomo nunca deve ser desenhado flutuando isolado ou desconectado fora da estrutura do equipamento.

---

## 6. Indexação Padronizada de Painéis e Etapas para Amarração Textual

Para permitir uma discussão precisa e articulada no corpo do texto do TCC, as figuras compostas por comparações ou múltiplos passos operacionais devem ser formalmente indexadas:
* **Identificação de Painéis e Fluxos:** Letras maiúsculas entre parênteses para designar fluxos ou cenários distintos, como `(A) Comunicação clássica` e `(B) Comunicação quântica`.
* **Identificadores Sequenciais de Passos:** Círculos pretos com texto branco ou marcadores alfanuméricos discretos para cada ponto-chave do diagrama (ex.: `A.1`, `A.2`, `A.3` no fluxo clássico; `B.1`, `B.2`, `B.3`, `B.4` nas fases quânticas).
* **Integração com o Texto Acadêmico:** O parágrafo de discussão no LaTeX deve descompactar a figura acompanhando exatamente essa numeração, detalhando no texto o comportamento físico de cada passo marcado.

---

## 7. Hierarquia Tipográfica Ampliada

Para assegurar legibilidade imediata tanto em telas quanto em versões impressas do documento:
* **Escala Visual Maior:** Todos os textos da figura devem utilizar tamanhos ampliados (tipicamente entre 13px e 16,5px no SVG/HTML), evitando fontes diminutas que se tornem ilegíveis com a redução de escala da figura na diagramação da página.
* **Famílias Tipográficas Exclusivas:** Uso estrito de Arial para títulos, identificadores e rótulos funcionais, e Times New Roman caso haja notas complementares.
* **Proibição de Tipografias Externas:** É vedada a importação de fontes decorativas ou externas fora das famílias Arial e Times New Roman.

---

## 8. Ausência de Títulos Gerais Internos

Nenhuma imagem deve conter cabeçalhos globais redundantes no topo do diagrama (como *"Figura 1: Arquitetura"*). A identificação formal, o número da figura e a sua descrição completa pertencem exclusivamente aos comandos `\caption{...}` e `\label{...}` no documento LaTeX.

---

## 9. Estrutura de Pastas e Fluxo de Trabalho

Todas as imagens e seus respectivos arquivos fonte devem ser armazenados exclusivamente no diretório `LaTeX/Estendida/imgs/`:
* **Fontes em HTML:** Modelados em `LaTeX/Estendida/imgs/<nome_da_figura>.html`.
* **Arquivos Vetoriais Finais:** Convertidos para `LaTeX/Estendida/imgs/<nome_da_figura>.pdf` via navegador headless.
* **Fluxo de Aprovação:** Inicialmente desenvolve-se o arquivo HTML e sua estilização visual. A compilação vetorial para o formato final e a inserção no arquivo principal em LaTeX só devem ser executadas após a validação e autorização do usuário.
