---
id: mouse-8
title: Revisao de Coerencia 3 - Terminologia, Siglas e Bibliografia
status: done
position: 31
created_at: 2026-11-26T09:25:01.362-03:00
updated_at: 2026-11-26T10:42:02.372-03:00
author:
  name: Arthur Henrique
  email: 111461334+artuenric@users.noreply.github.com
---

# Revisao de Coerencia 3 - Terminologia, Siglas e Bibliografia

## Description

Padronizacao terminologica, siglas, pequenos ajustes de formatacao e correcoes bibliograficas em LaTeX/Estendida/main.tex e LaTeX/Estendida/sbc-template.bib. PROTOCOLO DE EXECUCAO: Pode ser resolvida diretamente pelo agente principal, sem necessidade de subagentes, respeitando as regras de estilo do AGENTS.md.

## Todo

- [x] Padronizar uso de entrelacamento vs. emaranhamento (linhas 83, 208, 236)
- [x] Expandir e padronizar a sigla ECHP na primeira ocorrencia (linha 204) e alinhar nomenclatura com a linha 338
- [x] Mover definicao por extenso da sigla JSON para a primeira ocorrencia (atualmente na linha 263, usada desde a linha 124)
- [x] Padronizar italico em estrangeirismos como heralding (linhas 149, 247, 263, 317)
- [x] Corrigir pequenas inconsistencias de formatacao: (RNP) na linha 45, (B.3) na linha 83 e examples vs. /examples (linhas 287 e 365)
- [x] Corrigir bibliografia em sbc-template.bib: sobrenome Rozpundefineddek para Rozp\k{e}dek (linha 140) e comentario // para % (linha 251)

## Comments

### 2026-11-26 10:42

Concluidas todas as 6 padronizacoes em LaTeX/Estendida/main.tex e LaTeX/Estendida/sbc-template.bib: (1) substituicao de emaranhamento/emaranhados por entrelacamento/entrelacados nas linhas 83, 208 e 236; (2) expansao formal de ECHP (Entanglement Creation Heralding Protocol) na linha 204 e alinhamento da referencia na linha 351; (3) definicao por extenso de JSON movida para a primeira ocorrencia (linha 124) e simplificacao na linha 263; (4) padronizacao em italico de heralding nas linhas 149, 247, 263, 319 e 353; (5) ajustes de formatacao em (RNP) na linha 45, (B.3) na linha 83 e diretorio examples na linha 378; (6) correcao de Rozp\k{e}dek (linhas 140 e 190) e comentario % (linha 251) em sbc-template.bib. Compilado com pdflatex + bibtex sem erros ou avisos.
