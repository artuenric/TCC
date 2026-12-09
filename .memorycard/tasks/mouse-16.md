---
id: mouse-16
title: Revisao 1 - Pseudocodigo Algoritmo 1 / NEPR (p. 19)
status: done
position: 40
created_at: 2026-12-06T18:11:27.162-03:00
updated_at: 2026-12-08T22:36:56.234-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisao 1 - Pseudocodigo Algoritmo 1 / NEPR (p. 19)

## Description

[Página 19]
Inconsistências no pseudocódigo
O Algoritmo 1 precisa ser revisado.
Por exemplo, nas linhas 13 a 18, se entendi bem, o sucesso do heralding está associado essencialmente ao
atendimento do limiar de fidelidade. Entretanto, a descrição da ferramenta também contempla probabilidades de
geração de entrelaçamento.
É necessário deixar explícita a relação entre o sucesso probabilístico da operação e a verificação da fidelidade.
Além disso, sugiro esclarecer o tratamento dos pares EPR parcialmente reservados quando uma requisição falha
antes de completar os três pares solicitados.
São aspectos importantes para o gerenciamento de recursos da rede.

## Todo

- [x] Revisar Algoritmo 1 (linhas 13 a 18) para explicitar a relacao entre o sucesso probabilistico da geracao de entrelacamento (heralding) e a verificacao do limiar de fidelidade
- [x] Esclarecer no Algoritmo 1 e no texto o tratamento dos pares EPR parcialmente reservados quando uma requisicao falha antes de completar os tres pares solicitados

## Comments

### 2026-12-08 22:24

Algoritmo 1 e texto das Secoes 3.1 e 4 revisados para refletir fielmente o codigo real do QuantumNet: distincao entre heralding em modo high_fidelity e modos probabilisticos on_demand/on_replay, teste probabilistico explicito no entanglement swapping (P_swap = F1 * F2), retentativas da camada de transporte (entanglement_max_attempts) e politica de retencao sem rollback para pares EPR parcialmente reservados (sujeitos a reuso ou expiracao por TTL). Compilado em pdflatex sem erros ou avisos de float.
