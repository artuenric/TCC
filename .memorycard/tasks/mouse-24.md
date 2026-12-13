---
id: mouse-24
title: Separação de rotas físicas/virtuais e ciclo de vida de canais virtuais na
  NetworkLayer
status: done
position: 44
created_at: 2026-12-13T16:30:08.930-03:00
updated_at: 2026-12-13T17:17:53.564-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Separação de rotas físicas/virtuais e ciclo de vida de canais virtuais na NetworkLayer

## Description

Contexto: No fluxo atual do QuantumNet (identificado na análise da task #mouse-22), NetworkLayer._do_one_swap() adiciona a aresta virtual (ex.: 2-9) diretamente em self._context.graph sem distinção de enlace físico. Após o 1º swapping (tick 18), request_entanglement() e entanglement_swapping() passam a enxergar (2, 9) via nx.shortest_path como rota de 1 salto, fazendo com que os pares seguintes executem heralding direto sem repetidores nem novo swapping.

Requisitos e Motivações:
1. Marcar canais virtuais com tag (ex.: virtual=True): Todo canal criado pelo entanglement swapping deve ser marcado explicitamente como virtual no grafo. Motivação: distinguir enlaces físicos de canais virtuais no mesmo grafo sem duplicar a topologia em um segundo grafo O(N^2).
2. Limpeza/consumo dos pares EPR no canal virtual: Ao final do processo consumidor (ex.: medição na aplicação em _nepr_measure(), purificação ou swapping), os pares EPR consumidos devem ser removidos da lista de pares disponíveis no canal virtual (deixando o canal vazio ou limpando seus EPRs disponíveis). Motivação: garantir que pares já consumidos saiam do estado disponível e não induzam uso indevido após o encerramento da operação.
3. Separar as funções de cálculo de rota na NetworkLayer:
   - Função de rota física (ignora canais virtuais): calcula a rota considerando apenas links físicos. Usada por request_entanglement() e entanglement_swapping() para garantir que o heralding salto a salto e o swapping ocorram sobre a rota física real, mesmo enquanto outros pares virtuais aguardam em memória.
   - Função de rota com links virtuais: calcula a rota considerando canais virtuais com pares disponíveis (ex.: usando (2,9) direto ou compondo 1->2->9 quando aplicável). Motivação: preservar o reaproveitamento arquitetural de pares virtuais existentes para purificação, teleporte ou extensão de rotas maiores, sem quebrar a criação física de novos pares.

## Todo

- [x] Marcar canais criados pelo entanglement_swapping com tag explícita (ex.: virtual=True) no grafo
- [x] Garantir limpeza/remoção dos pares EPR disponíveis no canal virtual ao final do processo consumidor (aplicação/purificação/swapping)
- [x] Separar funções de cálculo de rota na NetworkLayer: uma considerando apenas links físicos (para request_entanglement e entanglement_swapping) e outra considerando também links virtuais disponíveis

## Comments
