---
id: mouse-14
title: Revisao 1 - Complexidade da Telemetria O(1) (p. 9)
status: done
position: 37
created_at: 2026-12-06T18:11:26.343-03:00
updated_at: 2026-12-08T20:03:10.214-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisao 1 - Complexidade da Telemetria O(1) (p. 9)

## Description

[Página 9]
Complexidade computacional da telemetria
O texto destaca repetidamente que o coletor de métricas possui consumo de memória (O(1)).
Entretanto, na descrição do Módulo de Execução, afirma-se que cada evento emitido é anexado ao histórico
cronológico.
Se esse histórico for mantido integralmente em memória, o consumo total associado ao armazenamento dos eventos
cresce com a quantidade de eventos processados.
É possível que o coletor, isoladamente, apresente consumo constante de memória em relação ao número de registro
mas isso não significa que o simulador como um todo apresente essa propriedade.
Sugiro verificar a implementação e delimitar a afirmação.

## Todo

- [x] Verificar na implementacao como o coletor de metricas e o historico cronologico de eventos do Modulo de Execucao consomem memoria
- [x] Delimitar no texto a afirmacao de consumo de memoria O(1) ao coletor isoladamente (esclarecendo que o historico cronologico mantido em memoria cresce com a quantidade de eventos)

## Comments

### 2026-12-08 20:03

Verificados clock.py e metrics.py (MetricsCollector nao depende de clock._history). Por decisao do autor, removidas todas as mencoes a O(1) e ao historico cronologico em memoria em LaTeX/Estendida/main.tex e nos diagramas telemetria_metrics.html e fluxo_experimental.html, com regeneracao dos respectivos PDFs.
