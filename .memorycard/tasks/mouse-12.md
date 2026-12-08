---
id: mouse-12
title: Revisao 1 - Introducao (p. 2, 3 e 5)
status: done
position: 35
created_at: 2026-12-06T18:11:25.528-03:00
updated_at: 2026-12-08T18:40:01.170-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisao 1 - Introducao (p. 2, 3 e 5)

## Description

[Página 2]
Sugiro 4 melhorias na introdução:
a) A introdução ficou um pouco extensa e repetitiva.
Parte da discussão sobre os simuladores existentes e suas limitações arquiteturais é retomada na Seção 2. Sugiro
reduzir essa redundância, deixando a análise detalhada para os trabalhos relacionados.
b) Falta uma apresentação explícita do objetivo do trabalho.
Embora o objetivo possa ser inferido, considero importante que, em um TCC, ele seja apresentado claramente.
Sugestão:
O objetivo deste trabalho é desenvolver e avaliar um simulador de redes quânticas de código aberto, orientado a
eventos discretos e estruturado em uma arquitetura explícita em camadas, que facilite a implementação, a extensão
e a avaliação de protocolos de comunicação quântica, bem como a configuração e a reprodução de experimentos.

[Página 3]
c) Algumas afirmações são excessivamente categóricas.
Por exemplo, na página 3:
nenhum dos simuladores existentes combina a execução orientada a eventos discretos com uma pilha de protocolos
completa [...]
A afirmação extrapola o universo dos quatro simuladores analisados.
Sugiro substituir por:
Entre os simuladores analisados neste trabalho, não foi identificada uma ferramenta que combine a execução
orientada a eventos discretos com uma organização explícita em cinco camadas funcionais, da camada física à de
aplicação.

[Página 5]
c) As contribuições deveriam ser explicitadas.
Sugiro acrescentar, ao final da introdução, um parágrafo identificando as principais contribuições do trabalho,
distinguindo a arquitetura, o motor de simulação, a interface gráfica, os mecanismos de configuração e telemetria e
a avaliação experimental.

## Todo

- [x] (a - p. 2) Reduzir extensao e redundancia da Introducao quanto aos simuladores existentes e limitacoes arquiteturais, deixando a analise detalhada para a Secao 2
- [x] (b - p. 2) Apresentar explicitamente o objetivo do trabalho na Introducao, conforme sugestao do professor
- [x] (c1 - p. 3) Moderar afirmacoes categoricas (ex.: substituir 'nenhum dos simuladores existentes...' por 'Entre os simuladores analisados neste trabalho, nao foi identificada uma ferramenta que combine...')
- [x] (c2 - p. 5) Acrescentar paragrafo ao final da Introducao explicitando as principais contribuicoes (arquitetura, motor de simulacao, interface grafica, configuracao/telemetria e avaliacao experimental)

## Comments

### 2026-12-08 18:40

Aplicadas as 4 melhorias na Introducao de LaTeX/Estendida/main.tex: condensacao dos paragrafos sobre simuladores/QIRG para reduzir redundancia com a Secao 2, apresentacao explicita do objetivo do trabalho, moderacao da afirmacao categorica para o universo dos simuladores analisados e inclusao de paragrafo explicito com as cinco principais contribuicoes.
