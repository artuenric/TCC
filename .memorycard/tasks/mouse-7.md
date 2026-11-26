---
id: mouse-7
title: Revisao de Coerencia 2 - Inconsistencias Conceituais e de Escopo
status: todo
position: 13
created_at: 2026-11-26T09:25:00.988-03:00
updated_at: 2026-11-26T09:25:25.780-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisao de Coerencia 2 - Inconsistencias Conceituais e de Escopo

## Description

Auditoria e correcao das inconsistencias conceituais, normativas e de escopo identificadas em LaTeX/Estendida/main.tex. PROTOCOLO DE EXECUCAO: Cada todo desta task deve ser analisado por um subagente dedicado (mesmo modelo e effort atual, herdado). Cada subagente deve auditar o problema consultando as fontes do repositorio (arquivos LaTeX, bibliografia, documentos de referencia e repositorio/codigo do simulador QuantumNet se necessario, mantendo isolamento total de Registro/) para averiguar se o problema realmente existe e aplicar a correcao factual apenas se confirmado.

## Todo

- [ ] [Subagente] Auditar e ajustar afirmacao absoluta na Introducao (linha 91) sobre nenhum simulador ter camadas independentes vs. QuNetSim (linhas 128 e 153)
- [ ] [Subagente] Auditar e corrigir classificacao de RFCs informativas da IRTF (9340 e 9583) e Internet-Drafts como documentos normativos (linhas 93-95, 111-113, 247)
- [ ] [Subagente] Auditar suporte a Docker no simulador e alinhar Tabela 2 (linhas 171-175) com a Secao 3
- [ ] [Subagente] Auditar escopo real da GUI Streamlit e alinhar visualizar artefatos da simulacao no Resumo/Abstract (linhas 55 e 59) com a Secao 3.2 (linhas 274-285)
- [ ] [Subagente] Auditar atributos da classe Qubit no simulador e corrigir possivel omissao de fidelidade e TTL no Modulo Quantico (linha 236 vs. 202 e 319)
- [ ] [Subagente] Auditar comportamento da Camada de Enlace no NEPR (descarte e retentativa vs. purificacao) entre Secao 3.1 (linha 204) e Secao 4 (linha 338)
- [ ] [Subagente] Auditar consumo e preservacao de estoque de qubits em tentativas abortadas na Prova de Conceito (linha 340 vs. Algoritmo 1 linhas 318-320)

## Comments
