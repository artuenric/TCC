window.DECK_SECTIONS = window.DECK_SECTIONS || [];
window.DECK_SECTIONS.push(`
      <!-- =========================================================
           SLIDE 22: PROVA DE CONCEITO (OPÇÃO A: DIAGRAMA UML NEPR)
           ========================================================= -->
      <section class="slide slide--light" data-stage="Resultados">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Prova de Conceito: Protocolo NEPR</h1>
          </div>
          <span class="page-number">22</span>
        </header>

        <div class="slide-body">
          <div class="poc-uml-stage">
            <svg class="poc-uml-svg" viewBox="0 0 1160 540" fill="none" role="img" aria-label="Diagrama de sequência UML do protocolo NEPR na prova de conceito em grade 3x4">
              <defs>
                <marker id="umlArrowBlue" viewBox="0 0 10 10" refX="8.2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#1649C4" />
                </marker>
                <marker id="umlArrowNavy" viewBox="0 0 10 10" refX="8.2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#0F2647" />
                </marker>
                <marker id="umlArrowGreen" viewBox="0 0 10 10" refX="8.2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#119949" />
                </marker>
                <marker id="umlArrowRed" viewBox="0 0 10 10" refX="8.2" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#C9181E" />
                </marker>
              </defs>

              <!-- Barra de contexto experimental -->
              <rect x="16" y="4" width="1128" height="32" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="1.8" />
              <text x="580" y="25" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="600">
                Grade 3×4 (12 nós)  ·  120 qubits iniciais (10/nó)  ·  Alice (Nó 2) → Repetidor (Nó 6) → Bob (Nó 10)  ·  seed = 42
              </text>

              <!-- Cabeçalhos das Linhas de Vida UML -->
              <rect x="20" y="44" width="196" height="44" rx="8" fill="#1649C4" />
              <text x="118" y="71" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Aplicação</text>
              <line x1="118" y1="88" x2="118" y2="476" stroke="#1649C4" stroke-width="2" stroke-dasharray="6 5" />

              <rect x="248" y="44" width="196" height="44" rx="8" fill="#4CE4EE" stroke="#083344" stroke-width="1.8" />
              <text x="346" y="71" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Transporte</text>
              <line x1="346" y1="88" x2="346" y2="476" stroke="#083344" stroke-width="2" stroke-dasharray="6 5" />

              <rect x="476" y="44" width="196" height="44" rx="8" fill="#6CE663" stroke="#0A361A" stroke-width="1.8" />
              <text x="574" y="71" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Rede (Nó 6)</text>
              <line x1="574" y1="88" x2="574" y2="476" stroke="#0A361A" stroke-width="2" stroke-dasharray="6 5" />

              <rect x="704" y="44" width="196" height="44" rx="8" fill="#446EC7" />
              <text x="802" y="71" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Enlace e Física</text>
              <line x1="802" y1="88" x2="802" y2="476" stroke="#446EC7" stroke-width="2" stroke-dasharray="6 5" />

              <rect x="932" y="44" width="196" height="44" rx="8" fill="#C9181E" />
              <text x="1030" y="71" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Relógio e TTL</text>
              <line x1="1030" y1="88" x2="1030" y2="476" stroke="#C9181E" stroke-width="2" stroke-dasharray="6 5" />

              <!-- PASSO 1 -->
              <g data-step="1">
                <rect x="16" y="98" width="1128" height="374" rx="8" fill="#FFFFFF" fill-opacity="0.58" stroke="#0F2647" stroke-width="2" />
                <path d="M 16,106 A 8,8 0 0,1 24,98 L 90,98 L 90,114 L 78,124 L 16,124 Z" fill="#0F2647" />
                <text x="50" y="116" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">loop</text>
                <text x="102" y="116" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">[ K = 1 .. 10 requisições sequenciais encadeadas ]</text>

                <rect x="111" y="128" width="14" height="334" rx="3" fill="#1649C4" />
                <rect x="339" y="138" width="14" height="302" rx="3" fill="#083344" />

                <line x1="125" y1="142" x2="335" y2="142" stroke="#1649C4" stroke-width="2.6" marker-end="url(#umlArrowBlue)" />
                <rect x="134" y="122" width="194" height="20" rx="4" fill="#FFFFFF" />
                <text x="231" y="137" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">1. Requisitar P = 3 pares EPR</text>
              </g>

              <!-- PASSO 2 -->
              <g data-step="2">
                <rect x="232" y="158" width="688" height="200" rx="7" fill="#F2F4F8" fill-opacity="0.72" stroke="#1649C4" stroke-width="1.8" />
                <path d="M 232,165 A 7,7 0 0,1 239,158 L 304,158 L 304,172 L 292,182 L 232,182 Z" fill="#1649C4" />
                <text x="266" y="174" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">loop</text>
                <text x="314" y="174" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">[ P = 1 .. 3 pares fim a fim | até 5 tentativas ]</text>

                <rect x="567" y="198" width="14" height="150" rx="3" fill="#119949" />
                <rect x="795" y="238" width="14" height="52" rx="3" fill="#446EC7" />

                <line x1="353" y1="204" x2="563" y2="204" stroke="#0F2647" stroke-width="2.5" marker-end="url(#umlArrowNavy)" />
                <rect x="364" y="184" width="190" height="20" rx="4" fill="#FFFFFF" />
                <text x="459" y="199" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13" font-weight="700">2. Solicitar 1 par (rota 2→6→10)</text>

                <line x1="581" y1="244" x2="791" y2="244" stroke="#119949" stroke-width="2.5" marker-end="url(#umlArrowGreen)" />
                <rect x="588" y="220" width="198" height="22" rx="4" fill="#FFFFFF" />
                <text x="687" y="236" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13" font-weight="700">3. Heralding 2↔6 e 6↔10</text>
                <text x="687" y="259" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12" font-weight="600">Consome qubits · F ≥ 0,8</text>
              </g>

              <!-- PASSO 3 -->
              <g data-step="3">
                <line x1="795" y1="284" x2="585" y2="284" stroke="#1649C4" stroke-width="2.3" stroke-dasharray="6 4" marker-end="url(#umlArrowBlue)" />
                <rect x="608" y="266" width="160" height="17" rx="3" fill="#FFFFFF" />
                <text x="688" y="279" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">4. Pares locais e1 e e2</text>

                <path d="M 581,298 L 622,298 L 622,324 L 585,324" fill="none" stroke="#119949" stroke-width="2.4" marker-end="url(#umlArrowGreen)" />
                <rect x="628" y="294" width="246" height="34" rx="5" fill="#FFFFFF" stroke="#119949" stroke-width="1.6" />
                <text x="751" y="310" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">5. Swapping Nó 6: P = F1 · F2</text>
                <text x="751" y="324" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="11.5" font-weight="600">Sem rollback se falhar (fica sob TTL)</text>

                <line x1="567" y1="344" x2="357" y2="344" stroke="#0F2647" stroke-width="2.3" stroke-dasharray="6 4" marker-end="url(#umlArrowNavy)" />
                <rect x="372" y="326" width="174" height="17" rx="3" fill="#FFFFFF" />
                <text x="459" y="339" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">6. Par virtual 2↔10 criado</text>
              </g>

              <!-- PASSO 4 -->
              <g data-step="4">
                <rect x="1023" y="138" width="14" height="324" rx="3" fill="#C9181E" />

                <line x1="806" y1="382" x2="1019" y2="382" stroke="#C9181E" stroke-width="2.4" marker-start="url(#umlArrowRed)" marker-end="url(#umlArrowRed)" />
                <rect x="814" y="362" width="198" height="19" rx="4" fill="#FFFFFF" />
                <text x="913" y="376" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">7. Retenção 0,98/ciclo</text>

                <rect x="896" y="394" width="236" height="64" rx="7" fill="#FFFFFF" stroke="#C9181E" stroke-width="1.8" />
                <text x="1014" y="413" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">+5 qubits/nó a cada 10 ciclos</text>
                <text x="1014" y="431" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Pico: 658 qubits (ciclo 110)</text>
                <text x="1014" y="449" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Expiração TTL: 114 ciclos</text>
              </g>

              <!-- PASSO 5 -->
              <g data-step="5">
                <line x1="339" y1="422" x2="129" y2="422" stroke="#1649C4" stroke-width="2.5" stroke-dasharray="6 4" marker-end="url(#umlArrowBlue)" />
                <rect x="142" y="402" width="184" height="19" rx="4" fill="#FFFFFF" />
                <text x="234" y="416" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">8. Pares ativos no canal</text>

                <rect x="26" y="432" width="218" height="32" rx="6" fill="#1649C4" />
                <text x="135" y="453" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">9. Medição FIFO e próximo K</text>

                <rect x="16" y="484" width="1128" height="46" rx="8" fill="#0F2647" />
                <text x="580" y="512" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">
                  10/10 reqs concluídas  ·  234 qubits consumidos  ·  Fidelidade média: 1º = 0,671 | 2º = 0,676 | 3º = 0,868  ·  Esvaziamento no ciclo 334
                </text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 23: PROVA DE CONCEITO (OPÇÃO B: GRADE 3x4 + CICLO VISUAL)
           ========================================================= -->
      <section class="slide slide--white" data-stage="ProvaConceitoB">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Prova de Conceito: Protocolo NEPR</h1>
          </div>
          <span class="page-number">23</span>
        </header>

        <div class="slide-body">
          <div class="poc-ab-grid">
            <!-- Esquerda: Topologia em Grade 3x4 animada por etapas -->
            <div class="poc-ab-topo">
              <svg class="poc-ab-svg" viewBox="0 0 560 460" fill="none" role="img" aria-label="Grade 3 por 4 mostrando a rota física entre o nó 2 Alice, o nó 6 repetidor e o nó 10 Bob">
                <defs>
                  <marker id="pocHopArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#1649C4" />
                  </marker>
                </defs>

                <!-- Título do esquema -->
                <text x="280" y="24" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Topologia em Grade 3×4 (12 nós)</text>
                <text x="280" y="46" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="600">10 qubits iniciais/nó · +5 qubits/nó a cada 10 ciclos · seed = 42</text>

                <!-- Arestas físicas da grade (3 linhas x 4 colunas: x=85,215,345,475 | y=105,215,325) -->
                <!-- Horizontais -->
                <line x1="85" y1="105" x2="475" y2="105" stroke="#CBD5E1" stroke-width="2.5" />
                <line x1="85" y1="215" x2="475" y2="215" stroke="#CBD5E1" stroke-width="2.5" />
                <line x1="85" y1="325" x2="475" y2="325" stroke="#CBD5E1" stroke-width="2.5" />
                <!-- Verticais -->
                <line x1="85" y1="105" x2="85" y2="325" stroke="#CBD5E1" stroke-width="2.5" />
                <line x1="215" y1="105" x2="215" y2="325" stroke="#CBD5E1" stroke-width="2.5" />
                <line x1="345" y1="105" x2="345" y2="325" stroke="#CBD5E1" stroke-width="2.5" />
                <line x1="475" y1="105" x2="475" y2="325" stroke="#CBD5E1" stroke-width="2.5" />

                <!-- Passo 2: Enlaces locais ativos (2↔6 e 6↔10 na coluna 3, x=345) -->
                <g data-step="2">
                  <line x1="345" y1="105" x2="345" y2="215" stroke="#119949" stroke-width="6" />
                  <line x1="345" y1="215" x2="345" y2="325" stroke="#119949" stroke-width="6" />
                  <rect x="357" y="148" width="110" height="24" rx="5" fill="#119949" />
                  <text x="412" y="164" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">e1 (F ≥ 0,8)</text>
                  <rect x="357" y="258" width="110" height="24" rx="5" fill="#119949" />
                  <text x="412" y="274" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">e2 (F ≥ 0,8)</text>
                </g>

                <!-- Passo 3: Enlace virtual fim a fim (2 ══ 10) via swapping no Nó 6 -->
                <g data-step="3">
                  <path d="M 322,105 C 248,145 248,285 322,325" fill="none" stroke="#1649C4" stroke-width="4.5" stroke-dasharray="8 5" />
                  <rect x="148" y="198" width="136" height="36" rx="7" fill="#1649C4" />
                  <text x="216" y="214" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">Par EPR 2 ↔ 10</text>
                  <text x="216" y="229" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="11.5" font-weight="600">Swapping P = F1·F2</text>
                </g>

                <!-- Nós neutros da grade -->
                <!-- Linha 0: 0, 1, (2=Alice), 3 -->
                <circle cx="85" cy="105" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="85" y="110" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">0</text>
                <circle cx="215" cy="105" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="215" y="110" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">1</text>
                <circle cx="475" cy="105" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="475" y="110" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">3</text>

                <!-- Linha 1: 4, 5, (6=Repetidor), 7 -->
                <circle cx="85" cy="215" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="85" y="220" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">4</text>
                <circle cx="215" cy="215" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="215" y="220" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">5</text>
                <circle cx="475" cy="215" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="475" y="220" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">7</text>

                <!-- Linha 2: 8, 9, (10=Bob), 11 -->
                <circle cx="85" cy="325" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="85" y="330" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">8</text>
                <circle cx="215" cy="325" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="215" y="330" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">9</text>
                <circle cx="475" cy="325" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                <text x="475" y="330" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">11</text>

                <!-- Nós ativos na rota: 2 (Alice), 6 (Repetidor), 10 (Bob) -->
                <circle cx="345" cy="105" r="26" fill="#1649C4" stroke="#0F2647" stroke-width="2.5" />
                <text x="345" y="103" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">2</text>
                <text x="345" y="119" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="11" font-weight="700">Alice</text>

                <circle cx="345" cy="215" r="26" fill="#6CE663" stroke="#0A361A" stroke-width="2.5" />
                <text x="345" y="213" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">6</text>
                <text x="345" y="229" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="10.5" font-weight="700">Repet.</text>

                <circle cx="345" cy="325" r="26" fill="#1649C4" stroke="#0F2647" stroke-width="2.5" />
                <text x="345" y="323" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">10</text>
                <text x="345" y="339" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="11" font-weight="700">Bob</text>

                <!-- Passo 4: Fila dos 3 pares no canal virtual + Decoerência -->
                <g data-step="4">
                  <rect x="24" y="376" width="512" height="72" rx="8" fill="#F2F4F8" stroke="#C9181E" stroke-width="2" />
                  <text x="280" y="398" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="800">Fila de Espera no Canal Virtual (Alice ↔ Bob)</text>

                  <rect x="44" y="408" width="138" height="28" rx="5" fill="#C9181E" />
                  <text x="113" y="427" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">1º Par · mais antigo</text>

                  <rect x="211" y="408" width="138" height="28" rx="5" fill="#F47A1F" />
                  <text x="280" y="427" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">2º Par · espera</text>

                  <rect x="378" y="408" width="138" height="28" rx="5" fill="#119949" />
                  <text x="447" y="427" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">3º Par · recém criado</text>
                </g>
              </svg>
            </div>

            <!-- Direita: Ciclo passo a passo do experimento -->
            <div class="poc-ab-steps">
              <div class="poc-step-item" data-step="1">
                <div class="poc-step-num">1</div>
                <div class="poc-step-text">
                  <strong>Carga de trabalho em cadeia:</strong> 10 requisições sequenciais por <em>callback</em>, pedindo 3 pares EPR fim a fim entre Alice e Bob.
                </div>
              </div>

              <div class="poc-step-item" data-step="2">
                <div class="poc-step-num poc-step-num--green">2</div>
                <div class="poc-step-text">
                  <strong>Rota mínima e heralding:</strong> a rede fixa a rota física 2 → 6 → 10 e gera pares locais nos dois saltos exigindo fidelidade mínima de 0,8.
                </div>
              </div>

              <div class="poc-step-item" data-step="3">
                <div class="poc-step-num poc-step-num--cobalt">3</div>
                <div class="poc-step-text">
                  <strong>Swapping no repetidor 6:</strong> funde os dois enlaces locais em um par virtual 2 ↔ 10, sem <em>rollback</em> em caso de falha.
                </div>
              </div>

              <div class="poc-step-item" data-step="4">
                <div class="poc-step-num poc-step-num--red">4</div>
                <div class="poc-step-text">
                  <strong>Decoerência e medição em lote:</strong> pares já prontos decaem a 0,98 por ciclo até completar os 3 pares, quando a aplicação mede em ordem FIFO.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 24: RESULTADOS DA PROVA DE CONCEITO (GRÁFICOS)
           ========================================================= -->
      <section class="slide slide--light" data-stage="ResultadosPoC">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Resultados: Prova de Conceito</h1>
          </div>
          <span class="page-number">24</span>
        </header>

        <div class="slide-body">
          <div class="poc-charts-grid">
            <div class="poc-chart-col" data-step="1">
              <div class="poc-chart-frame">
                <img src="assets/qbitxtempo.png" alt="Gráfico da população de qubits ativos na rede ao longo dos ciclos de simulação" />
              </div>
              <ul class="clean-list poc-chart-notes">
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Pico de 658 qubits</strong> no ciclo 110 com regeneração periódica e primeiras expirações TTL no ciclo 114.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>234 qubits consumidos</strong> em 117 tentativas de <em>heralding</em> e esvaziamento total no ciclo 334.</span>
                </li>
              </ul>
            </div>

            <div class="poc-chart-col" data-step="2">
              <div class="poc-chart-frame">
                <img src="assets/fxordem.png" alt="Gráfico da fidelidade média retida dos pares EPR por ordem de criação na requisição" />
              </div>
              <ul class="clean-list poc-chart-notes">
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Fidelidade cresce por ordem:</strong> médias de 0,671 no 1º par, 0,676 no 2º e 0,868 no 3º.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Espera em memória:</strong> pares criados antes acumulam decoerência e podem expirar antes da medição em lote.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 25: CASO DE USO 1 — ATAQUE BLACK HOLE
           ========================================================= -->
      <section class="slide slide--white" data-stage="CasoBlackHole">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Caso de Uso 1: Ataque Black Hole</h1>
          </div>
          <span class="page-number">25</span>
        </header>

        <div class="slide-body">
          <div class="uc-layout">
            <!-- Esquerda: Esquema do ciclo nominal vs ataque -->
            <div class="uc-diagram-col" data-step="1">
              <svg class="uc-svg" viewBox="0 0 540 460" fill="none" role="img" aria-label="Comparação entre rede íntegra e ataque Black Hole no repetidor R2">
                <!-- Cenário A: Rede Íntegra -->
                <rect x="10" y="10" width="520" height="190" rx="10" fill="#F2F4F8" stroke="#119949" stroke-width="2" />
                <text x="28" y="38" fill="#0A361A" font-family="Poppins, sans-serif" font-size="16" font-weight="800">A · Rede Íntegra (operação nominal)</text>

                <line x1="74" y1="104" x2="466" y2="104" stroke="#119949" stroke-width="4" />
                <path d="M 74,104 C 170,154 370,154 466,104" fill="none" stroke="#1649C4" stroke-width="3.5" stroke-dasharray="7 5" />

                <circle cx="74" cy="104" r="24" fill="#1649C4" />
                <text x="74" y="109" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="800">Alice</text>

                <circle cx="204" cy="104" r="24" fill="#6CE663" stroke="#0A361A" stroke-width="2" />
                <text x="204" y="109" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="800">R1</text>

                <circle cx="334" cy="104" r="24" fill="#6CE663" stroke="#0A361A" stroke-width="2" />
                <text x="334" y="109" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="800">R2</text>

                <circle cx="466" cy="104" r="24" fill="#1649C4" />
                <text x="466" y="109" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="800">Bob</text>

                <text x="270" y="178" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Swapping completo em R1 e R2 → 100% de entrega</text>

                <!-- Cenário B: Repetidor Malicioso R2 -->
                <rect x="10" y="220" width="520" height="224" rx="10" fill="#FFFFFF" stroke="#C9181E" stroke-width="2.2" />
                <text x="28" y="248" fill="#C9181E" font-family="Poppins, sans-serif" font-size="16" font-weight="800">B · Repetidor R2 Malicioso (Black Hole)</text>

                <line x1="74" y1="316" x2="334" y2="316" stroke="#119949" stroke-width="4" />
                <line x1="334" y1="316" x2="466" y2="316" stroke="#C9181E" stroke-width="4" stroke-dasharray="6 5" />

                <circle cx="74" cy="316" r="24" fill="#1649C4" />
                <text x="74" y="321" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="800">Alice</text>

                <circle cx="204" cy="316" r="24" fill="#6CE663" stroke="#0A361A" stroke-width="2" />
                <text x="204" y="321" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="800">R1</text>

                <circle cx="334" cy="316" r="26" fill="#C9181E" stroke="#000000" stroke-width="2" />
                <text x="334" y="321" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">R2</text>

                <circle cx="466" cy="316" r="24" fill="#1649C4" />
                <text x="466" y="321" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="800">Bob</text>

                <rect x="236" y="356" width="196" height="28" rx="6" fill="#C9181E" />
                <text x="334" y="375" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">Penalização δ sobre P_swap</text>

                <text x="270" y="422" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">Interrupção silenciosa e descarte dos pares alocados</text>
              </svg>
            </div>

            <!-- Direita: Resultados do notebook demo_attack.ipynb -->
            <div class="uc-results-col">
              <div class="uc-result-block" data-step="2">
                <div class="uc-img-box">
                  <img src="assets/black_hole_comparacao.png" alt="Comparação entre rede íntegra e repetidor R2 malicioso sob intensidade 0,4" />
                </div>
                <p class="uc-caption">
                  <strong>200 execuções (δ = 0,4):</strong> taxa de sucesso cai de <strong>100%</strong> para <strong>59,5%</strong> sem alteração topológica.
                </p>
              </div>

              <div class="uc-result-block" data-step="3">
                <div class="uc-img-box">
                  <img src="assets/black_hole_sensibilidade.png" alt="Curva de sensibilidade da taxa de sucesso conforme a intensidade do ataque varia de 0,0 a 0,9" />
                </div>
                <p class="uc-caption">
                  <strong>Sensibilidade (δ de 0,0 a 0,9):</strong> queda quase linear até <strong>9,0%</strong>, validando injeção de falhas na Camada de Rede.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 26: CASO DE USO 2 — AGENDAMENTO DE PURIFICAÇÃO
           ========================================================= -->
      <section class="slide slide--light" data-stage="CasoPurificacao">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Caso de Uso 2: Purificação na Enlace</h1>
          </div>
          <span class="page-number">26</span>
        </header>

        <div class="slide-body">
          <div class="purif-layout">
            <!-- Fluxo comparativo em canal de Werner -->
            <svg class="purif-svg" viewBox="0 0 1140 310" fill="none" role="img" aria-label="Comparação entre abordagem estática sem reserva e agendador híbrido com pool de reserva em canal de Werner">
              <defs>
                <marker id="purifArrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#1649C4" />
                </marker>
                <marker id="purifArrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#C9181E" />
                </marker>
                <marker id="purifArrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#119949" />
                </marker>
              </defs>

              <!-- Faixa A: Estática sem reserva -->
              <g data-step="1">
                <rect x="10" y="10" width="1120" height="126" rx="10" fill="#FFFFFF" stroke="#C9181E" stroke-width="2" />
                <text x="28" y="36" fill="#C9181E" font-family="Poppins, sans-serif" font-size="16" font-weight="800">A · Abordagem Estática (sem pool de reserva | canal de Werner, seed = 5)</text>

                <rect x="30" y="54" width="210" height="64" rx="8" fill="#F2F4F8" stroke="#0F2647" stroke-width="1.6" />
                <text x="135" y="82" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">4 pares iniciais</text>
                <text x="135" y="102" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">2 rodadas planejadas</text>

                <line x1="240" y1="86" x2="310" y2="86" stroke="#C9181E" stroke-width="2.6" marker-end="url(#purifArrowRed)" />

                <rect x="316" y="54" width="270" height="64" rx="8" fill="#FFFFFF" stroke="#C9181E" stroke-width="2" />
                <text x="451" y="82" text-anchor="middle" fill="#C9181E" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">Rodada 1: falha estocástica</text>
                <text x="451" y="102" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Destrói os pares de um ramo</text>

                <line x1="586" y1="86" x2="656" y2="86" stroke="#C9181E" stroke-width="2.6" marker-end="url(#purifArrowRed)" />

                <rect x="662" y="54" width="446" height="64" rx="8" fill="#C9181E" />
                <text x="885" y="82" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Rodada 2 abortada</text>
                <text x="885" y="102" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="600">Sem segundo par sobrevivente para concluir a purificação</text>
              </g>

              <!-- Faixa B: Agendador Híbrido com pool de reserva -->
              <g data-step="2">
                <rect x="10" y="156" width="1120" height="142" rx="10" fill="#FFFFFF" stroke="#119949" stroke-width="2.2" />
                <text x="28" y="182" fill="#0A361A" font-family="Poppins, sans-serif" font-size="16" font-weight="800">B · Agendador Híbrido (pool de reserva com 6 pares | canal de Werner, seed = 5)</text>

                <rect x="30" y="200" width="190" height="78" rx="8" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.8" />
                <text x="125" y="228" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="800">4 pares ativos</text>
                <text x="125" y="248" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13" font-weight="800">+ 6 em reserva</text>

                <line x1="220" y1="239" x2="274" y2="239" stroke="#1649C4" stroke-width="2.6" marker-end="url(#purifArrowBlue)" />

                <rect x="280" y="200" width="236" height="78" rx="8" fill="#FFFFFF" stroke="#1649C4" stroke-width="1.8" />
                <text x="398" y="228" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="800">Rodada 1: recupera falha</text>
                <text x="398" y="249" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Injeta 2 pares da reserva</text>

                <line x1="516" y1="239" x2="570" y2="239" stroke="#1649C4" stroke-width="2.6" marker-end="url(#purifArrowBlue)" />

                <rect x="576" y="200" width="236" height="78" rx="8" fill="#FFFFFF" stroke="#1649C4" stroke-width="1.8" />
                <text x="694" y="228" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="800">Rodada 2: recupera falha</text>
                <text x="694" y="249" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Injeta mais 2 pares da reserva</text>

                <line x1="812" y1="239" x2="866" y2="239" stroke="#119949" stroke-width="2.6" marker-end="url(#purifArrowGreen)" />

                <rect x="872" y="200" width="236" height="78" rx="8" fill="#119949" />
                <text x="990" y="228" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">Enlace purificado</text>
                <text x="990" y="250" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="700">Fidelidade: 0,926396</text>
              </g>
            </svg>

            <!-- Resumo dos três cenários executados -->
            <div class="purif-summary" data-step="3">
              <div class="purif-metric">
                <span class="purif-metric-label">Bit-flip sem reserva (0,95/ciclo)</span>
                <span class="purif-metric-val">F = 0,996924</span>
              </div>
              <div class="purif-metric purif-metric--fail">
                <span class="purif-metric-label">Werner estático (0,90/ciclo)</span>
                <span class="purif-metric-val">Abortado na rodada 2</span>
              </div>
              <div class="purif-metric purif-metric--ok">
                <span class="purif-metric-label">Werner híbrido (4 de 6 reservas)</span>
                <span class="purif-metric-val">F = 0,926396</span>
              </div>
            </div>
          </div>
        </div>
      </section>
`);
