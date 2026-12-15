# Roteiro da Apresentação do TCC

Documento de planejamento do roteiro da defesa do Trabalho de Conclusão de Curso sobre o simulador **QuantumNet**, baseado no texto estendido (`LaTeX/Estendida/main.tex`) e na apresentação do Salão de Ferramentas (`Apresentacao/apresentacao-salao.pdf`).

---

## Estrutura Geral por Seções

### 1. Contexto
Situar o ouvinte na emergência da computação e da comunicação quântica, mostrando o caminho das redes quânticas rumo à futura Internet Quântica e suas principais aplicações: Distribuição Quântica de Chaves (QKD), computação quântica distribuída e sensoriamento de alta precisão.

### 2. Motivação
Apresentar os dois pilares que motivam o trabalho: o custo elevado e o acesso restrito ao hardware real, que tornam inviável testar protocolos e casos de uso em produção e exigem simuladores quânticos dedicados; e a padronização em camadas proposta pelo Quantum Internet Research Group (QIRG) nas RFCs 9340 e 9583.

### 3. Fundamentos
Nivelar os conceitos técnicos mínimos para que a banca acompanhe o restante da defesa: diferença entre bit clássico e qubit (incluindo teorema da não clonagem, decoerência e ruído), entrelaçamento e pares Einstein-Podolsky-Rosen (EPR) com natureza probabilística das operações, e o contraste animado entre repetição clássica e comunicação quântica por purificação e *entanglement swapping*. A apresentação detalhada da pilha em cinco camadas fica reservada para a seção da proposta do simulador.

### 4. Justificativa
Apresentar o estado da arte em simuladores de redes quânticas, incluindo NetSquid, SeQUeNCe, QuISP e QuNetSim, e evidenciar a lacuna que fundamenta o TCC. As ferramentas existentes priorizam física microscópica com alto custo computacional, ou simplificam a dimensão temporal, ou apresentam restrições de acesso e dependências estruturais. Nenhuma combina execução orientada a eventos discretos com uma arquitetura explícita em cinco camadas alinhada ao QIRG e integrada a uma interface gráfica para experimentação acessível.

### 5. Proposta: QuantumNet
Apresentar o simulador desenvolvido como resposta a essa lacuna. Explicar a arquitetura desacoplada formada pelas cinco camadas da pilha e pelos cinco módulos transversais de Configuração, Execução, Topologia, Controle e Quântico, as decisões técnicas principais, como eventos discretos em Python, modelagem escalar de fidelidade, configuração declarativa em YAML e JSON e empacotamento em Docker, além do fluxo prático de uso pela interface gráfica em Streamlit para modelagem de topologias e parametrização de cenários.

### 6. Resultados
Demonstrar que a proposta funciona na prática e entrega contribuição científica além de uma ferramenta isolada, cobrindo três frentes:
- **Prova de conceito e validação fundamental:** experimento do protocolo NEPR em topologia em grade 3x4, comprovando coerência entre consumo e regeneração de qubits, decoerência temporal e entrega de pares EPR fim a fim.
- **Casos de uso publicados:** aplicação do simulador em duas pesquisas distintas, cobrindo ataque *Black Hole* na camada de rede e agendamento híbrido de purificação na camada de enlace.
- **Conclusão, limitações e trabalhos futuros:** síntese das contribuições, delimitação do escopo da fidelidade escalar e próximos passos em escalabilidade, ruídos dependentes de distância, integração com Qiskit e Cirq e novos cenários da RFC 9583.

---

## Detalhamento Slide por Slide

### Seção 1: Contexto (funciona como a introdução)
- **Slide 3: Contexto (1 slide)**
  - **Fala:** Introduzir brevemente o que é e como emerge a computação quântica, fazendo a ponte para as redes quânticas e a caminhada em direção à Internet Quântica. Citar as três aplicações principais: QKD, computação quântica distribuída e sensoriamento de alta precisão.
  - **Visual:** Avaliar na etapa visual o diagrama mais adequado para acompanhar a fala, sem incluir QIRG neste slide.

### Seção 2: Motivação
- **Parte 1: Custo, acesso restrito ao hardware e necessidade de simuladores quânticos**
  - Testar protocolos, aplicações e casos de uso em hardware e redes quânticas reais é caro, difícil e de acesso restrito.
  - Simuladores de redes clássicas não atendem às particularidades quânticas, tornando indispensável o uso de simuladores de redes quânticas.
- **Parte 2: Padronização do QIRG (slide textual, sem diagrama visual)**
  - Apresentar rapidamente o papel da IRTF/IETF e do QIRG na padronização da futura Internet Quântica por meio das RFCs 9340 e 9583, destacando a necessidade de separação de planos e organização arquitetural para evolução de protocolos, sem detalhar as cinco camadas ainda.

### Seção 3: Fundamentos
- **Slide A: Bit Clássico vs. Qubit (com demonstração visual)**
  - Explicar a diferença entre bit clássico e qubit, o **Teorema da Não Clonagem** (impossibilidade de copiar/amplificar estados desconhecidos) e o decaimento do estado por **Decoerência e Ruído**.
- **Slide B: Entrelaçamento, Par EPR e Natureza Probabilística (com demonstração visual)**
  - Explicar o que é entrelaçamento, o que é um par EPR e o caráter probabilístico na criação e manipulação de pares EPR e operações quânticas.
- **Slide C: Comparativo animado Clássico vs. Quântico (reaproveitando `LaTeX/Estendida/imgs/classico_vs_quantico.html`)**
  - Mostrar em movimento o enlace clássico (sinal atenua e é amplificado diretamente no repetidor) em contraste com o enlace quântico (distribuição de pares EPR locais, purificação para mitigar ruído e decoerência e *entanglement swapping* para estabelecer o enlace fim a fim).
- **Observação de estrutura:** A explicação das cinco camadas (Física, Enlace, Rede, Transporte e Aplicação) será apresentada dentro da Seção 5 (Proposta: QuantumNet).

### Seção 4: Justificativa
- **Trabalhos Relacionados, Tabela Comparativa e Lacuna (rápido e direto, 1 slide ou 2 no máximo):**
  - Mostrar os simuladores consolidados (NetSquid, SeQUeNCe, QuISP e QuNetSim) com a tabela comparativa do artigo/Salão de Ferramentas, apontando o que cada um atende e onde ficam as lacunas.
  - Retomar as RFCs 9340 e 9583 e os *drafts* recentes do QIRG (arquiteturas multiplano e de rede quântica) para destacar a lacuna principal: falta um simulador alinhado a esses padrões da Internet Quântica com execução a eventos discretos e arquitetura em cinco camadas.
  - Posicionar o QuantumNet como a proposta que preenche essa lacuna (sem detalhar as camadas ainda, deixando-as para a próxima seção).

### Seção 5: Proposta: QuantumNet
- **Bloco 1: Arquitetura Geral**
  - Visão geral do QuantumNet alinhada ao artigo (`LaTeX/Estendida/imgs/arquitetura_quantumnet.html` e `alinhamento_rfcs.html`), apresentando a separação entre a pilha de cinco camadas e os cinco módulos estruturais transversais.
- **Bloco 2: As Cinco Camadas (1 slide por camada)**
  - Passar por cada camada explicando o que é feito em cada nível (Aplicação, Transporte, Rede, Enlace e Física), com apoio visual inspirado no Salão de Ferramentas e em `fluxo_camadas.html`.
- **Bloco 3: Os Cinco Módulos Transversais (1 slide por módulo)**
  - Explicar o que cada módulo faz e onde atua na simulação (Configuração, Execução, Topologia, Controle e Quântico), reaproveitando `modulo_configuracao.html`, `modulo_execucao.html`, `modulo_topologia.html`, `modulo_controle.html`, `modulo_quantico.html` e as capturas `gui_parametros.png` e `gui_topologia.png`.
- **Bloco 4: Fluxo de Experimentação e Coleta de Métricas**
  - Mostrar como as coisas acontecem de ponta a ponta: configuração declarativa (YAML/JSON), interface gráfica em Streamlit, execução orientada a eventos discretos e coleta estruturada de métricas/telemetria (`fluxo_experimental.html` e `telemetria_metrics.html`).

### Seção 6: Resultados
- **Bloco 1: Prova de Conceito e Validação Fundamental**
  - Experimento do protocolo NEPR em topologia em grade 3x4 (`topologia_grade.html`), validando o comportamento esperado de consumo/regeneração de qubits por TTL e a degradação progressiva de fidelidade dos pares EPR.
- **Bloco 2: Casos de Uso**
  - **Caso de Uso 1:** Simulação de ataque *Black Hole* em repetidores quânticos (`ataque_blackhole.html`).
  - **Caso de Uso 2:** Agendamento híbrido de purificação na camada de enlace (`agendamento_purificacao.html` e `saida_notebook_purificacao.html`).
- **Bloco 3: Conclusão, Limitações e Trabalhos Futuros**
  - Síntese das contribuições alcançadas, delimitação do escopo da fidelidade escalar e direções futuras do texto estendido (escalabilidade em grandes topologias, ruídos dependentes de distância, integração com Qiskit/Cirq e novos cenários da RFC 9583).
