---
id: mouse-21
title: Revisao 1 - Ajustes Finais Secao 4 (Tabela de Parametros e Algoritmo 1)
status: in-progress
position: 0
created_at: 2026-12-09T11:22:56.323-03:00
updated_at: 2026-12-09T14:50:27.813-03:00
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
- [x] Item 11 (S09) - Verificar status do demo_nepr.ipynb (reexecucao de #mouse-20 ainda fora da main do QuantumNet) e divergencia default_config.yaml vs config.py, decidindo se atualiza o repo ou explicita nota no texto
- [x] Item 12 (S11) - Algoritmo 1 (L345-347): declarar e inicializar constantes maxTentativasPar=5, maxTentativasEnlace=10 e F_limiar=0,8 no cabecalho
- [ ] Item 12 (S11) - Algoritmo 1 (L374-379 e L404): reescrever bloco de swapping como laco por repetidor intermediario (definindo e1, e2, P_swap=F(e1)*F(e2), sorteio r independente e consumo por passo) e ajustar L404 para pares locais ou virtuais intermediarios remanescentes
- [x] Item 12 (S11) - Algoritmo 1 (L392): substituir fatiamento estatico canal(Alice, Bob)[0:P] por consumo/remocao FIFO de ate P pares (alinhado a eprs.pop(0) e L404)

## Comments

### 2026-12-09 12:05

Item 11 (Tabela de Parametros) encerrado no LaTeX (commit facfd85): cenario NEPR fechado na L307 e Tabela 3 atualizada com TTL em ciclos e P_swap. Secao 5 mantida sem tabela extra nem alteracoes adicionais. Itens 3-6 (demo_nepr.ipynb e Algoritmo 1) pendentes para proxima rodada.

### 2026-12-09 13:17

Detalhamento do Ponto 1 (bloco de swapping do Algoritmo 1, L375-380 e L405 do main.tex): Problemas no trecho atual: (1) F1 e F2 surgem sem definicao previa; (2) o sorteio r ~ U(0,1) esta fora de laco seguido de 'se r <= P_swap em todos os repetidores', parecendo um teste unico atomico sobre a rota; (3) no codigo real (NetworkLayer._do_one_swap), o swapping itera repetidor a repetidor: no Passo 1 (R1), pega os melhores pares e1 em (Alice,R1) e e2 em (R1,R2), calcula P_swap = F(e1)*F(e2) e sorteia r; se passar, cria na hora o par virtual intermediario (Alice,R2) e ja remove e1 e e2; no Passo 2 (R2), repete usando o par virtual (Alice,R2) e o local (R2,Bob) com novo sorteio r independente. Se R1 passar e R2 falhar, os primeiros pares locais ja foram consumidos e sobram o par virtual intermediario e o local restante sob TTL; (4) por isso a frase na L405 deve citar pares locais ou virtuais intermediarios remanescentes. Opcoes em aberto: (A) laco explicito por repetidor fiel ao _do_one_swap; (B) manter enxuto em alto nivel apenas corrigindo F1/F2 e o escopo do laco + ajuste da L405.

### 2026-12-09 13:28

Item 3 conferido: demo_nepr.ipynb ja alinhado localmente no submodulo QuantumNet (commit d84bbcb, batendo 100% com a Secao 4), faltando apenas o git push de QuantumNet para origin/main; Tabela 3 ja delimita referencia a SimulationConfig, mantendo default_config.yaml sem alteracoes.

### 2026-12-09 13:41

Uma alternativa ao crescimento do Algoritmo 1 em LaTeX/Estendida/main.tex (atualmente com 54 linhas numeradas e passando de 60 ao detalhar o swapping) seria simplificar o pseudocodigo para esta versao enxuta (~18 linhas e no maximo 3-4 niveis de indentacao).

Justificativa:
- O tamanho atual decorre de boilerplate de setup/teardown (instanciamento do relogio, grade e regeneracao ja descritos no texto e na Tabela 3) e de 4 flags booleanas imperativas (falhouReq, parCriado, rotaOk, sucesso) usadas apenas para simular fluxo de parada.
- Conforme o livro de metodologia (Wazlawick, Secoes 5.8 e 6.5.3), o texto cientifico deve comunicar as ideias e o funcionamento do metodo sem transformar a secao em listagem operacional detalhada de programa.
- Esta versao simplificada corta mais de 65% das linhas sem perder nenhum requisito da revisao (#mouse-16 e #mouse-21): move as constantes para Entrada, mantem o modo alta fidelidade no heralding, incorpora o laco explicito de swapping repetidor a repetidor (definindo e1, e2, P_swap = F(e1)*F(e2), sorteio r independente e remocao imediata), preserva a politica sem rollback sob TTL e mantem o consumo FIFO na medicao.

Pseudocodigo simplificado proposto:

```text
Entrada: G(3x4), Alice=2, Bob=9, K=10, P=3, F_limiar=0,8, M_par=5, M_enlace=10
Para i <- 1 ate K (encadeadas via callback):
  [Aplicacao/Transporte] Para j <- 1 ate P:
    Repetir ate M_par tentativas:
      [Rede] R = (v_0, ..., v_m) <- rota minima(Alice, Bob)
      Para cada salto (u, v) em R:              // ate M_enlace tentativas
        [Enlace/Fisico] se u e v tem qubits: consumir q_u, q_v; F <- F(q_u)*F(q_v)
        se F >= F_limiar: armazenar EPR em (u, v) e ir para proximo salto
      se algum salto esgotou M_enlace: ir para proxima tentativa de j
      [Rede] Para k <- 1 ate m - 1:            // swapping repetidor a repetidor
        selecionar melhores e1 in (v_0, v_k) e e2 in (v_k, v_{k+1})
        P_swap <- F(e1)*F(e2); sortear r ~ U(0, 1)
        se r <= P_swap: criar EPR virtual em (v_0, v_{k+1}) com F=P_swap; remover e1, e2
        senao: abortar tentativa (pares locais/virtuais remanescentes seguem sob TTL)
      concluir par j (sair do bloco de tentativas)
    se M_par esgotou para j: [Aplicacao] registrar falha sem medicao; proximo i
  [Aplicacao] aguardar medicao em C; consumir ate P EPRs FIFO de canal(Alice, Bob)
  registrar sucesso com [F(epr) | epr in eprs]
```

### 2026-12-09 14:50

Algoritmo 1 reescrito em LaTeX/Estendida/main.tex (L341-385) na versao enxuta corrigida em algpseudocode (de 54 para 38 linhas numeradas, sem flags booleanas), preservando todos os requisitos de #mouse-16 e corrigindo os pontos de #mouse-21: (1) Entrada em linha unica com constantes (F_limiar=0,8, M_par=5, M_enlace=10), relogio C, 10 qubits iniciais/no, regeneracao +5/10 ciclos e parada de regeneracao ao final; (2) separacao mantida entre [Aplicacao] e [Transporte]; (3) laco explicito de retentativas no enlace (M_enlace) com heralding em modo alta fidelidade, teste F >= F_limiar dentro da verificacao de memoria e descarte no else; (4) laco de swapping repetidor a repetidor (k=1..m-1) fiel a NetworkLayer._do_one_swap com e1, e2, P_swap=F(e1)*F(e2), sorteio r independente, criacao imediata de (v_0, v_{k+1}) com F_novo=F(e1)*F(e2) e remocao imediata de e1, e2; (5) politica sem rollback explicita tanto na falha de swapping (pares locais/virtuais sob TTL) quanto na falha da requisicao (pares parciais sem rollback); (6) consumo FIFO atribuido a eprs. Prosa da Secao 4 ajustada em L389 (swapping passo a passo com e1, e2 e pares virtuais intermediarios) e L391 (pares locais ou virtuais intermediarios remanescentes). Compilado em pdflatex sem erros nem Overfull no Algoritmo 1 (encaixado integralmente na p. 19 do main.pdf). Task mantida aberta a pedido do usuario.
