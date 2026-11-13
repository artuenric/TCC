# Diretrizes e Padrões para Imagens do TCC

Este documento estabelece os padrões técnicos, visuais e arquiteturais para a criação de imagens, figuras e diagramas em todo o projeto do TCC.

---

## 1. Stack Tecnológica de Criação: HTML, CSS e Tailwind

Todas as figuras do projeto devem ser modeladas inicialmente utilizando HTML5 e classes utilitárias do Tailwind CSS, combinadas com elementos SVG inline para curvas, trajetos ópticos e elos de entrelaçamento:
- **Estruturação:** Elementos semânticos e tags estruturadas em HTML para montagem ágil de leiautes flexíveis via Flexbox e Grid.
- **Estilização com Tailwind:** Utilização do Tailwind CSS para padronização de classes, espaçamentos, tipografia e componentes das figuras. As cores específicas serão definidas conforme o avanço de cada imagem, mantendo-se a flexibilidade neste momento.
- **Exportação Vetorial:** Conversão automatizada do arquivo HTML para arquivo vetorial em formato PDF ou SVG por meio de navegador headless, assegurando curvas matemáticas perfeitas e integração direta ao compilador LaTeX.

---

## 2. Componentes Reutilizáveis com Tailwind

Para garantir consistência e agilidade na construção das figuras, utilizam-se componentes padronizados via Tailwind:
- **Nós Terminais e Intermediários:** Caixas com cantos suaves (`rounded-md`), alinhamento flexível centralizado e tipografia limpa.
- **Elementos Gráficos em SVG:** Traçados geométricos para representar enlaces físicos, pares de entrelaçamento e ícones funcionais.
- **Fundo Limpo:** Uso de fundo branco para integração suave às páginas do documento em LaTeX.

---

## 3. Foco Estritamente Visual

As imagens devem priorizar a representação visual, funcional e estrutural dos conceitos. Toda a contextualização detalhada, motivação e explicação dos fenômenos descritos pertencem ao corpo do texto acadêmico e não ao interior da figura.

---

## 4. Ausência de Títulos Internos

Nenhuma imagem deve conter títulos gerais no topo ou cabeçalhos redundantes no interior da arte gráfica. A identificação, numeração e descrição da figura são realizadas unicamente no documento LaTeX por meio dos comandos `\caption{...}` e `\label{...}`.

---

## 5. Eliminação de Quadros e Molduras Excessivas

É vedado o uso de múltiplos quadros encaixados, molduras espessas ou cartões aninhados delimitando painéis. O layout deve respirar com fundo limpo e branco, utilizando espaçamento e alinhamento geométrico natural para separar seções ou etapas.

---

## 6. Minimalismo Textual

O texto inserido na figura deve ser estritamente o mínimo necessário para identificar nós, componentes e fluxos essenciais:
- Identificadores de nós: nomes diretos como Alice, Bob, R1, R2.
- Rótulos de componentes: designações curtas e diretas.
- Proibição de parágrafos explicativos ou notas conceituais dentro do diagrama.

---

## 7. Orientação e Proporção

A orientação da imagem, seja ela vertical ou horizontal, deve ser escolhida em função da clareza do fluxo dos dados e da diagramação no documento em LaTeX, adequando-se à largura padrão da página.

---

## 8. Estrutura de Pastas e Fluxo de Trabalho

Todas as imagens e seus respectivos arquivos fonte devem ser armazenados exclusivamente no diretório `LaTeX/Estendida/imgs/`:
- **Fontes em HTML:** Cada figura é modelada em seu arquivo fonte estruturado em HTML5 e Tailwind CSS em `LaTeX/Estendida/imgs/<nome_da_figura>.html`.
- **Arquivos Finais:** Os arquivos prontos gerados a partir da renderização vetorial em formatos PDF ou SVG permanecem armazenados na mesma pasta `LaTeX/Estendida/imgs/<nome_da_figura>.pdf`.
- **Fluxo de Aprovação:** Inicialmente desenvolve-se apenas o arquivo HTML e sua estilização visual. A compilação vetorial para o formato final e a inserção no arquivo principal em LaTeX só devem ser executadas após a validação e autorização do usuário.

---

## 9. Padrão Tipográfico Exclusivo: Arial e Times New Roman

Para assegurar legibilidade, sobriedade técnica e compatibilidade com a diagramação do documento acadêmico, todas as imagens devem empregar exclusivamente as fontes Arial e Times New Roman:
- **Arial:** Utilizada para títulos de blocos, identificadores de nós, rótulos de camadas, cabeçalhos de fluxo e chamadas de métodos.
- **Times New Roman:** Utilizada para legendas descritivas internas, especificações funcionais e detalhamentos técnicos das camadas.
- **Restrição Estrita:** É vedado o uso de fontes web externas, fontes decorativas ou qualquer outra família tipográfica fora de Arial e Times New Roman.
