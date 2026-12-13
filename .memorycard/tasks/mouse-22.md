---
id: mouse-22
title: Revisão 2 - Ajustes Finais do Artigo (Orientador)
status: done
position: 45
created_at: 2026-12-12T19:39:22.783-03:00
updated_at: 2026-12-13T20:21:02.158-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisão 2 - Ajustes Finais do Artigo (Orientador)

## Description

Oi, Arthur,
Fiz a última revisão do artigo e considero que a nova versão evoluiu bastante. Considerando a proximidade da defesa, peço apenas atenção aos seguintes pontos:
1. Explicite que as expressões utilizadas para calcular a fidelidade resultante e a probabilidade de sucesso do swapping constituem simplificações do modelo adotado pelo QuantumNet. Faça uma ressalva semelhante em relação ao modelo de decoerência.
Sugiro acrescentar um parágrafo na Seção 3.1, na descrição da camada de rede:
Na implementação atual do QuantumNet, tanto a fidelidade resultante quanto a probabilidade de sucesso da operação de entanglement swapping são representadas por uma aproximação baseada no produto das fidelidades dos pares envolvidos. Essa simplificação constitui uma escolha de modelagem voltada à experimentação em nível de protocolos e não pretende reproduzir integralmente o comportamento físico de diferentes implementações de repetidores quânticos.

2. Verifique se todos os 30 pares EPR entregues na prova de conceito atenderam ao limiar de fidelidade de 0,8. As médias apresentadas não garantem isso. Esclareça também se esse limiar é um requisito local ou fim a fim.

3. Ajuste o algoritmo NEPR para deixar clara a utilização dos pares EPR previamente existentes nos canais e o reaproveitamento dos pares remanescentes de tentativas anteriores. Não precisa aumentar muito o algoritmo, basta representar essas operações de forma abstrata.

4. Gostaria que você me explicasse melhor qual foi o bug identificado, se ele tem algum impacto nos demais casos de uso ou nos trabalhos anteriores e se você executou novamente todos os notebooks após a correção.

5. Evite afirmar que a coleta de métricas não degrada o desempenho computacional, pois isso não foi avaliado. Revise também as afirmações mais categóricas sobre a indetectabilidade dos ataques e a adequação do modelo de fidelidade, restringindo-as aos cenários avaliados.

6. Inclua a identificação do commit do QuantumNet utilizado para gerar os resultados do artigo.

No mais, considero que o artigo está bom. Providencie esses últimos ajustes e concentre seus esforços na preparação da apresentação para a defesa.

Parabéns pela evolução do trabalho!

## Todo

- [x] 1. Explicite que as expressões utilizadas para calcular a fidelidade resultante e a probabilidade de sucesso do swapping constituem simplificações do modelo adotado pelo QuantumNet. Faça uma ressalva semelhante em relação ao modelo de decoerência. Sugiro acrescentar um parágrafo na Seção 3.1, na descrição da camada de rede: Na implementação atual do QuantumNet, tanto a fidelidade resultante quanto a probabilidade de sucesso da operação de entanglement swapping são representadas por uma aproximação baseada no produto das fidelidades dos pares envolvidos. Essa simplificação constitui uma escolha de modelagem voltada à experimentação em nível de protocolos e não pretende reproduzir integralmente o comportamento físico de diferentes implementações de repetidores quânticos.
- [x] 2. Verifique se todos os 30 pares EPR entregues na prova de conceito atenderam ao limiar de fidelidade de 0,8. As médias apresentadas não garantem isso. Esclareça também se esse limiar é um requisito local ou fim a fim.
- [x] 3. Ajuste o algoritmo NEPR para deixar clara a utilização dos pares EPR previamente existentes nos canais e o reaproveitamento dos pares remanescentes de tentativas anteriores. Não precisa aumentar muito o algoritmo, basta representar essas operações de forma abstrata.
- [x] 4. Gostaria que você me explicasse melhor qual foi o bug identificado, se ele tem algum impacto nos demais casos de uso ou nos trabalhos anteriores e se você executou novamente todos os notebooks após a correção.
- [x] 5. Evite afirmar que a coleta de métricas não degrada o desempenho computacional, pois isso não foi avaliado. Revise também as afirmações mais categóricas sobre a indetectabilidade dos ataques e a adequação do modelo de fidelidade, restringindo-as aos cenários avaliados.
- [x] 6. Inclua a identificação do commit do QuantumNet utilizado para gerar os resultados do artigo.

## Comments

### 2026-12-12 19:39

Parágrafo sugerido pelo orientador para a Seção 3.1 (Ponto 1): Na implementação atual do QuantumNet, tanto a fidelidade resultante quanto a probabilidade de sucesso da operação de entanglement swapping são representadas por uma aproximação baseada no produto das fidelidades dos pares envolvidos. Essa simplificação constitui uma escolha de modelagem voltada à experimentação em nível de protocolos e não pretende reproduzir integralmente o comportamento físico de diferentes implementações de repetidores quânticos.

### 2026-12-12 20:09

Revisao 2 - Itens 4 e 5 concluidos: (Item 4) Esclarecido o bug de pos-processamento na secao 11.2 de QuantumNet/examples/demo_nepr.ipynb (faltava descontar 2 qubits por evento de heralding echp_success/echp_low_fidelity na reconstrucao da populacao ativa), ja corrigido no commit d84bbcb e validado com divergencia zero contra a memoria real em run_nepr_tcc.py, sem impacto nos demais casos de uso ou trabalhos anteriores; apenas demo_nepr.ipynb e run_nepr_tcc.py precisaram ser reexecutados. (Item 5) Removidas de LaTeX/Estendida/main.tex as afirmacoes categoricas sobre nao degradacao de desempenho/retencao de objetos (L247 e L251) e restringidas aos cenarios avaliados as afirmacoes sobre indetectabilidade de ataques (L425) e adequacao do modelo de fidelidade (L483). Criada a task #mouse-23 para avaliar a remocao de self.history no coletor de metricas.

### 2026-12-13 19:34

Revisao 2 - Item 2 concluido: explicitado em LaTeX/Estendida/main.tex (Tabela 1, L336, L389 e L397) que o limiar de 0,8 e um requisito estritamente local por salto fisico no heralding (sem garantia fim a fim apos swapping e espera em memoria), que os parametros de purificacao permanecem inativos no NEPR e que nem todos os pares entregues atendem a 0,80 (n=10, 6, 4; medias 0,671, 0,676 e 0,868).

### 2026-12-13 19:42

Revisao 2 - Item 3 concluido: ajustado o Algoritmo 1 (L347, L354-356, L370) e a descricao em L392 de LaTeX/Estendida/main.tex para explicitar os 10 EPRs iniciais por canal fisico, a reutilizacao de pares EPR ativos previos ou remanescentes em cada salto antes do heralding e a inclusao de remanescentes sob TTL na selecao do swapping.

### 2026-12-13 19:54

Revisao 2 - Item 1 concluido: inserido na Secao 3.1 (Camada de Rede, L214) o paragrafo sugerido pelo orientador explicitando que a fidelidade resultante e a probabilidade de sucesso do entanglement swapping sao aproximacoes baseadas no produto das fidelidades, e adicionada ressalva analoga no Modulo Quantico (L244) sobre o carater simplificado do modelo exponencial de decoerencia.

### 2026-12-13 20:21

Revisao 2 - Item 6 concluido: incluido o commit eebd14b (com link direto) na nota de rodape da Secao 3 de LaTeX/Estendida/main.tex, apos validacao empirica de que 019c69d nao altera os casos de uso 5.1 e 5.2 (6/6 testes unitarios e notebooks demo_attack.ipynb e demo_purification.ipynb executados com resultados identicos) e push de demo_nepr.ipynb + figuras da Secao 4.
