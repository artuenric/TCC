---
id: mouse-15
title: Revisao 1 - Tabela de Parametros e Execucoes (p. 16)
status: done
position: 39
created_at: 2026-12-06T18:11:26.760-03:00
updated_at: 2026-12-08T22:04:53.122-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisao 1 - Tabela de Parametros e Execucoes (p. 16)

## Description

[Página 16]
Sugiro incluir uma tabela contendo os valores de todos os parâmetros relevantes, especialmente fidelidades iniciais,
taxas de decoerência, TTL, probabilidades de sucesso, limites de tentativas, custos temporais das operações e
sementes aleatórias.

Também é importante apresentar quantas execuções foram realizadas e esclarecer se os resultados correspondem a
uma única execução ou a valores agregados.

## Todo

- [x] Incluir tabela com todos os parametros relevantes: fidelidades iniciais, taxas de decoerencia, TTL, probabilidades de sucesso, limites de tentativas, custos temporais das operacoes e sementes aleatorias
- [x] Apresentar quantas execucoes foram realizadas e esclarecer se os resultados correspondem a uma unica execucao ou a valores agregados

## Comments

### 2026-12-08 21:15

Incluida Tabela de parametros (tab:parametros_nepr) e paragrafo explicativo na Secao 4 com valores padrao de SimulationConfig e valores adotados no NEPR (fidelidades, decoerencia/TTL dinamico, probabilidades, limites de tentativas, custos temporais, recursos e controle experimental). Esclarecida tambem a quantidade de execucoes e natureza dos resultados (execucao unica vs. agregada) na Secao 4 e nos dois casos de uso da Secao 5. Compilacao pdflatex validada sem erros.
