# Resposta à Primeira Revisão do Artigo de TCC

Professor, seguem de forma concisa os ajustes realizados em `LaTeX/Estendida/main.tex` em resposta aos apontamentos da primeira revisão.

## 1. Resumo e Abstract
- Incluídas as frases finais apresentando a avaliação experimental por meio da prova de conceito de reserva de pares entrelaçados fim a fim e dos dois casos de uso, destacando a viabilidade da arquitetura proposta.
- Removida a afirmação de que a arquitetura promove interoperabilidade, mantendo o foco em modularidade e consonância com as diretrizes arquiteturais emergentes.

## 2. Introdução (Seção 1)
- **Redução de extensão e redundância:** a seção foi enxugada em cerca de 18,5% em volume de palavras, passando de 1.407 para 1.147 palavras e de 14 para 12 parágrafos, transferindo a análise detalhada dos simuladores exclusivamente para a Seção 2.
- **Objetivo explícito:** adicionado parágrafo dedicando a apresentação formal do objetivo do trabalho, conforme a redação sugerida.
- **Moderação de afirmações categóricas:** substituída a generalização sobre todos os simuladores existentes pelo recorte restrito aos quatro simuladores analisados no estudo.
- **Contribuições explícitas:** incluído parágrafo ao final da seção detalhando as cinco frentes de contribuição do trabalho, abrangendo arquitetura, motor de simulação, interface gráfica, configuração e telemetria, e avaliação experimental.

## 3. Referência às RFCs e ao QIRG (Seções 1, 2, 3 e 6)
- Revisada a redação em todo o documento, incluindo a Tabela 1, para evitar a impressão de que existe uma pilha de cinco camadas padronizada pelo IETF. As ocorrências passaram a indicar que a arquitetura é inspirada nos princípios arquiteturais, nos requisitos e na separação em planos discutidos nos documentos informativos do QIRG.

## 4. Complexidade da Telemetria (Seções 2 e 3)
- Verificada a implementação do relógio de eventos e do coletor de métricas e delimitada a afirmação no texto, na Tabela 2 e na legenda da Figura 5. Removida a atribuição de consumo constante de memória $O(1)$ ao simulador como um todo, esclarecendo que o `MetricsCollector` apenas sanitiza tipos primitivos e grava continuamente em disco sem reter referências a objetos complexos no próprio coletor.

## 5. Parâmetros Experimentais e Regime de Execução (Seções 4 e 5)
- **Tabela de parâmetros na prova de conceito:** incluída a Tabela 3 na Seção 4 com todos os parâmetros relevantes, abrangendo fidelidades iniciais, fatores de decoerência, TTL resultante em ciclos, probabilidades de sucesso, limites de tentativas, custos temporais, recursos de rede, semente aleatória e regime de execução, comparando os valores padrão de `SimulationConfig` aos valores utilizados no protocolo NEPR.
- **Esclarecimento do regime de execução:** explicitado que os resultados da prova de conceito correspondem a uma rodada única determinística com semente 42 composta por 10 requisições sequenciais encadeadas.
- **Reforço nos Casos de Uso:** nas Seções 5.1 e 5.2 foi acrescentado um trecho explícito indicando que cada cenário herda os parâmetros padrão da Tabela 3, especificando apenas os parâmetros sobrescritos, as sementes aleatórias e o regime de execução adotado, sendo um lote agregado de 200 execuções independentes no caso de ataques a repetidores e execuções únicas determinísticas por cenário no caso de purificação.

## 6. Reestruturação do Algoritmo 1 (Seção 4)
- Ao corrigir as inconsistências apontadas no pseudocódigo, o algoritmo inicialmente cresceu demais e passou a incorporar excesso de detalhes operacionais de baixo nível e variáveis auxiliares de controle, ultrapassando 50 linhas e comprometendo a leitura.
- Diante disso, o Algoritmo 1 foi reestruturado para uma versão mais enxuta, legível e com maior nível de abstração, totalizando 38 linhas, preservando todos os ajustes solicitados na revisão:
  - Separação clara entre o *heralding* em modo de alta fidelidade na camada de enlace e o componente probabilístico de sucesso $P_{\mathrm{swap}} = F(e_1) \cdot F(e_2)$ aplicado repetidor a repetidor na camada de rede.
  - Declaração explícita das constantes de entrada, dos limites de tentativas e do consumo em ordem FIFO na camada de aplicação.
  - Explicitação da política sem *rollback* em caso de falha de tentativa ou de requisição, deixando os pares locais ou virtuais remanescentes sujeitos à decoerência e expiração por TTL.

## 7. Reexecução da Prova de Conceito e Atualização dos Gráficos (Figura 10)
- Os gráficos da Figura 10 estão diferentes da versão anterior porque o experimento do protocolo NEPR foi reexecutado e totalmente sincronizado com os parâmetros descritos no texto e na Tabela 3.
- Durante essa verificação, identificou-se um erro na execução anterior que mantinha a geração de qubits ativa sem encerrar adequadamente o ciclo de vida e a drenagem de expiração por TTL. Com a correção, a Figura 10a passou a retratar o comportamento físico esperado, exibindo o acúmulo de qubits na janela ativa de tráfego seguido das quedas escalonadas naturais por expiração de TTL a partir do ciclo 114 até o esvaziamento da rede no ciclo 194.
- A Figura 10b foi reformulada para um gráfico de barras exibindo os 3 pares EPR previstos no protocolo e a linha de referência do limiar de fidelidade de 0,80, facilitando a leitura visual e corrigindo a divergência anterior em que o gráfico exibia 4 pares.

## 8. Conclusão e Trabalhos Futuros (Seção 6)
- Reorganizada explicitamente em três blocos: contribuições efetivamente realizadas, principais resultados da avaliação experimental, e limitações acompanhadas de trabalhos futuros.
- Moderadas as afirmações conclusivas, substituindo a declaração de que o desacoplamento simplifica a extensão da ferramenta pela constatação de que os casos de uso indicam a viabilidade da extensão localizada de componentes da arquitetura.
