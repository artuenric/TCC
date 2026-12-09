---
id: mouse-21
title: Revisao 1 - Ajustes Finais Secao 4 (Tabela de Parametros e Algoritmo 1)
status: in-progress
position: 0
created_at: 2026-12-09T11:22:56.323-03:00
updated_at: 2026-12-09T13:13:33.681-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisao 1 - Ajustes Finais Secao 4 (Tabela de Parametros e Algoritmo 1)

## Description

Analisar e ajustar os pontos residuais identificados na auditoria das sugestoes 9 (Tabela de Parametros, item 11) e 11 (Pseudocodigo Algoritmo 1, item 12) da primeira revisao do Abelem, mantendo o restante do texto como esta. Considerar que o experimento NEPR da Secao 4 ja foi reexecutado em #mouse-20 com Alice=2, Bob=9, P=3, K=10, per_timeslot=0.98 (TTL=114) e seed=42, e que a diferenca observada em QuantumNet/examples/demo_nepr.ipynb refere-se ao repositorio QuantumNet ainda nao atualizado na main.

## Todo

- [x] Item 11 (S09) - Completar tab:parametros_nepr (L309-333): incluir cenario/carga (Grade 3x4, Alice=2, Bob=9, P=3, high_fidelity=True), TTL resultante em ciclos (22 vs 114), regra P_swap = F1*F2 e marcar campos herdados inativos no NEPR
- [x] Item 11 (S09) - Avaliar inclusao de tabela enxuta de sobrescritas na Secao 5 (Casos de Uso) com channel_noise_type, TTL efetivo, formula de ataque P_swap_efetiva = max(F1*F2 - delta, 0) e ausencia de retentativas de transporte no Caso 1
- [ ] Item 11 (S09) - Verificar status do demo_nepr.ipynb (reexecucao de #mouse-20 ainda fora da main do QuantumNet) e divergencia default_config.yaml vs config.py, decidindo se atualiza o repo ou explicita nota no texto
- [x] Item 12 (S11) - Algoritmo 1 (L345-347): declarar e inicializar constantes maxTentativasPar=5, maxTentativasEnlace=10 e F_limiar=0,8 no cabecalho
- [ ] Item 12 (S11) - Algoritmo 1 (L374-379 e L404): reescrever bloco de swapping como laco por repetidor intermediario (definindo e1, e2, P_swap=F(e1)*F(e2), sorteio r independente e consumo por passo) e ajustar L404 para pares locais ou virtuais intermediarios remanescentes
- [x] Item 12 (S11) - Algoritmo 1 (L392): substituir fatiamento estatico canal(Alice, Bob)[0:P] por consumo/remocao FIFO de ate P pares (alinhado a eprs.pop(0) e L404)

## Comments

### 2026-12-09 12:05

Item 11 (Tabela de Parametros) encerrado no LaTeX (commit facfd85): cenario NEPR fechado na L307 e Tabela 3 atualizada com TTL em ciclos e P_swap. Secao 5 mantida sem tabela extra nem alteracoes adicionais. Itens 3-6 (demo_nepr.ipynb e Algoritmo 1) pendentes para proxima rodada.
