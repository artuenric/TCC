---
id: mouse-20
title: Revisao 1 - Realinhar Experimento NEPR e Graficos da Secao 4
status: done
position: 41
created_at: 2026-12-09T09:16:15.714-03:00
updated_at: 2026-12-09T10:20:45.655-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisao 1 - Realinhar Experimento NEPR e Graficos da Secao 4

## Description

Contexto e ideia:
Substituir os graficos atuais da prova de conceito NEPR na Secao 4 (LaTeX/Estendida/qbitxtempo.png e fxordem.png) executando um novo experimento com os parametros do texto (Alice=2, Bob=9, P=3, K=10 e semente fixa), ja que o artigo publicado no Salao de Ferramentas nao contem esse experimento (ele veio do SBCCQ).

Motivos:
1. Ha contradicao tripla na Secao 4 (relacionada a #mouse-15 e #mouse-19): a Tabela 3 declara per_timeslot=0,98 (TTL=114) e seed=42; o texto e o Algoritmo 1 declaram Alice=2, Bob=9 e P=3 pares; porem a Figura 8 embutida no PDF mostra 4 pares no eixo X, per_timeslot=0,90 (TTL=22), 1 falha e 9 sucessos, enquanto demo_nepr.ipynb executa Alice=10, Bob=1, P=5 e 10/10 sucessos.
2. Ha contradicao textual na linha 338 de main.tex ('sem calculo de medias') frente a legenda 'Media (n=9 req.)' exibida em fxordem.png.
3. Rodar com os parametros do texto preserva intactos a Figura 7 (topologia_grade.pdf com Alice=2 e Bob=9), o Algoritmo 1 e a narrativa didatica de degradacao crescente do 1o ao 3o par (diferente do demo_nepr.ipynb atual, em que o 2o par supera o 5o).

Rumo a tomar:
1. Executar o protocolo NEPR no QuantumNet com topologia grade 3x4, Alice=2, Bob=9, P=3, K=10 e semente fixa, comparando per_timeslot=0,98 e per_timeslot=0,90 para escolher o cenario que melhor evidencie a degradacao progressiva do 1o ao 3o par e o ciclo de vida dos qubits.
2. Regenerar os graficos LaTeX/Estendida/qbitxtempo.png e LaTeX/Estendida/fxordem.png a partir dessa execucao deterministica.
3. Alinhar Tabela 3 (tab:parametros_nepr) e texto da Secao 4 aos valores exatos da execucao escolhida, ajustando tambem a linha 338 para explicar corretamente as requisicoes individuais e a curva media das requisicoes concluidas dentro da execucao unica.
4. Avaliar o alinhamento do notebook QuantumNet/examples/demo_nepr.ipynb (ou nota clara sobre parametrizacao) para manter reprodutibilidade coerente.
5. Recompilar LaTeX/Estendida/main.tex e validar visualmente o PDF.

Condicao de certo:
Nao existir mais nenhuma contradicao entre o texto (incluindo Tabela 3 e Algoritmo 1) e as imagens da Secao 4 (topologia_grade.pdf, qbitxtempo.png e fxordem.png), garantindo 100% de coerencia em nos origem/destino, quantidade de pares P, taxa de decoerencia/TTL, semente aleatoria, regime de execucao e legendas dos graficos.

## Todo

- [x] Rodar experimento NEPR com Alice=2, Bob=9, P=3, K=10 e semente fixa, comparando per_timeslot=0,98 e 0,90 para escolher o cenario mais didatico
- [x] Regenerar LaTeX/Estendida/qbitxtempo.png e LaTeX/Estendida/fxordem.png a partir da execucao escolhida
- [x] Sincronizar Tabela 3 (tab:parametros_nepr) e texto da Secao 4 (incluindo ajuste da L338 sobre requisicoes individuais e curva media na execucao unica)
- [x] Avaliar e alinhar QuantumNet/examples/demo_nepr.ipynb (se aplicavel) para manter reprodutibilidade
- [x] Recompilar LaTeX/Estendida/main.tex e validar ausencia total de contradicoes entre texto, tabela, algoritmo e imagens

## Comments

### 2026-12-09 10:20

Experimento NEPR reexecutado no QuantumNet real com Alice=2, Bob=9, P=3, K=10, per_timeslot=0.98 (TTL=114) e seed=42 (10/10 sucessos, medias 0,817, 0,842 e 0,906). Regenerados qbitxtempo.png (com contagem real de memoria descontando qubits consumidos no heralding) e fxordem.png (barras limpas da media acima do limiar 0,80), com sincronizacao total da Tabela 3, Algoritmo 1 e texto da Secao 4 em LaTeX/Estendida/main.tex.
