# Diretrizes do Projeto de TCC — Antigravity Agent Rules

Este documento define regras, restrições e orientações operacionais para agentes que atuam neste repositório.

---

## 1. Diretriz Crítica: Contexto de "Registro" (Isolamento Total)

- **A pasta `Registro/` e seus artefatos não são necessários para o andamento do TCC.**
- Esse material foi fruto de uma tarefa paralela (registro/propriedade intelectual).
- **Regra obrigatória:** O agente **NÃO DEVE** ler, listar, editar ou considerar qualquer arquivo ou contexto de `Registro/` no restante do processo de escrita e desenvolvimento do TCC, a menos que o usuário solicite explicitamente.

---

## 2. Integridade dos Arquivos Originais em `LaTeX/` e Escopo de Edição

- **O SBCCQ (`Ref_SBCCQ26/`) e o SALÃO DE FERRAMENTAS (`Ref_SalaoDeFerramentas/`) são exclusivos para consulta.** Nenhuma pasta ou arquivo de referência dentro de `LaTeX/` deve ser modificado ou editado. Eles funcionam estritamente como referências imutáveis.
- **Local único de trabalho e escrita:** Sempre que o usuário pedir para mexer no texto, continuar escrevendo, refatorar, inserir elementos, notas ou qualquer alteração no texto do TCC, o agente deve atuar **exclusivamente na pasta `LaTeX/Estendida`** (especificamente no arquivo `LaTeX/Estendida/main.tex`).

---

## 3. Fluxo de Trabalho e Compilação LaTeX Local

- A edição e compilação do texto são feitas localmente via **VS Code**.
- Compilador LaTeX padrão do ambiente: MiKTeX / TeX Live (usando `pdflatex` / `latexmk`).
- Extensões recomendadas no VS Code: **LaTeX Workshop** (`James-Yu.latex-workshop`).

---

## 4. Gestão de Tarefas (MemoryCard)

- Todas as tarefas de acompanhamento e etapas do TCC devem ser gerenciadas via CLI do **MemoryCard** (`memorycard`).
- Novas demandas ou fases do trabalho devem ser consultadas ou registradas nas tasks do MemoryCard antes ou durante o desenvolvimento.

---

## 5. Diretrizes de Estilo e Escrita: Proibição de Travessões e Parênteses como Apostos

- **Proibição estrita de travessões (`—` ou `--`):** É vedado o uso de travessões como conectivos ou separadores de orações.
- **Proibição estrita de parênteses como aposto ou adendo (`(tipo assim)`):** Assim como o travessão, é terminantemente proibido usar parênteses no meio da frase como muleta sintática para inserir explicações extras, comentários marginais ou apostos acrescentados.
- **Como estruturar o texto:**
  - Informações essenciais devem ser integradas naturalmente à estrutura da frase por meio de pontuação regular (vírgulas) ou orações coordenadas/subordinadas bem articuladas, ou divididas em períodos curtos e diretos.
  - Informações redundantes ou de mero preenchimento devem ser sumariamente cortadas.
- **Exceções válidas para parênteses:** Parênteses são permitidos exclusivamente em elementos técnicos indispensáveis:
  1. Citações bibliográficas no padrão de chamada do template.
  2. Definição formal de siglas em sua primeira ocorrência (ex.: *Rede Nacional de Ensino e Pesquisa (RNP)*).
  3. Referências diretas a figuras, tabelas e seções (ex.: *(Figura 1)*).
  4. Fórmulas matemáticas, índices ou notação de código técnico.
