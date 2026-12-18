window.DECK_SECTIONS = window.DECK_SECTIONS || [];
window.DECK_SECTIONS.push(`
      <!-- =========================================================
           SLIDE 22: PROVA DE CONCEITO (DIAGRAMA UML NEPR)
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
           SLIDE 23: RESULTADOS DA PROVA DE CONCEITO (GRÁFICOS)
           ========================================================= -->
      <section class="slide slide--white" data-stage="ResultadosPoC">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Resultados: Prova de Conceito</h1>
          </div>
          <span class="page-number">23</span>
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
           SLIDE 24: TRANSIÇÃO PARA OS CASOS DE USO (GEcOM / SBRC 2025)
           ========================================================= -->
      <section class="slide slide--light" data-stage="CasosUsoIntro">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Casos de Uso: Pesquisas Publicadas</h1>
          </div>
          <span class="page-number">24</span>
        </header>

        <div class="slide-body">
          <div class="casos-intro-grid">
            <ul class="clean-list casos-intro-list">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span><strong>Validação científica externa:</strong> o simulador foi utilizado em dois estudos publicados no SBRC 2025.</span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span><strong>Caso 1: Ataque Black Hole</strong> (Smith et al., SBRC 2025) avalia repetidores maliciosos na Camada de Rede e no Módulo de Controle.</span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span><strong>Caso 2: Agendamento de Purificação</strong> (Tavares et al., SBRC 2025) investiga contingência com pool de reserva na Camada de Enlace e no Módulo Quântico.</span>
              </li>
              <li data-step="4">
                <span class="list-dot" aria-hidden="true"></span>
                <span><strong>Cenários simplificados:</strong> os casos a seguir são simplificações dos estudos publicados. Os parâmetros experimentais foram definidos de forma a isolar o fenômeno investigado e reduzir a interferência de fatores adicionais.</span>
              </li>
            </ul>

            <div class="casos-intro-visual">
              <svg class="casos-intro-svg" viewBox="0 0 540 420" fill="none" role="img" aria-label="Relação entre os dois artigos publicados no SBRC 2025 e as demonstrações simplificadas no QuantumNet">
                <defs>
                  <marker id="casoIntroArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                    <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#1649C4" />
                  </marker>
                </defs>

                <!-- Bloco superior: Artigos Publicados -->
                <g data-step="1">
                  <rect x="20" y="16" width="500" height="74" rx="10" fill="#0F2647" />
                  <text x="270" y="45" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Estudos Publicados · SBRC 2025</text>
                  <text x="270" y="70" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="500">Dois artigos revisados por pares avaliados com o QuantumNet</text>
                </g>

                <!-- Setas para os dois casos -->
                <line x1="150" y1="90" x2="150" y2="128" stroke="#1649C4" stroke-width="2.6" marker-end="url(#casoIntroArrow)" data-step="2" />
                <line x1="390" y1="90" x2="390" y2="128" stroke="#1649C4" stroke-width="2.6" marker-end="url(#casoIntroArrow)" data-step="3" />

                <!-- Caso 1 -->
                <g data-step="2">
                  <rect x="20" y="134" width="236" height="164" rx="10" fill="#FFFFFF" stroke="#C9181E" stroke-width="2.4" />
                  <rect x="20" y="134" width="236" height="36" rx="10" fill="#C9181E" />
                  <text x="138" y="158" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Caso 1 · Black Hole</text>
                  <text x="138" y="196" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Camada de Rede</text>
                  <text x="138" y="218" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">+ Módulo de Controle</text>
                  <line x1="42" y1="236" x2="234" y2="236" stroke="#CBD5E1" stroke-width="1.4" />
                  <text x="138" y="258" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">demo_attack.ipynb</text>
                  <text x="138" y="280" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Topologia linear · 4 nós</text>
                </g>

                <!-- Caso 2 -->
                <g data-step="3">
                  <rect x="284" y="134" width="236" height="164" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.4" />
                  <rect x="284" y="134" width="236" height="36" rx="10" fill="#1649C4" />
                  <text x="402" y="158" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Caso 2 · Purificação</text>
                  <text x="402" y="196" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Camada de Enlace</text>
                  <text x="402" y="218" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">+ Módulo Quântico</text>
                  <line x1="306" y1="236" x2="498" y2="236" stroke="#CBD5E1" stroke-width="1.4" />
                  <text x="402" y="258" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">demo_purification.ipynb</text>
                  <text x="402" y="280" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Canal (0,1) · Werner e Bit-flip</text>
                </g>

                <!-- Rodapé de síntese -->
                <g data-step="4">
                  <rect x="20" y="324" width="500" height="72" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2" />
                  <text x="270" y="354" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Cenários Simplificados e Reprodutíveis</text>
                  <text x="270" y="378" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="600">Isolam os fenômenos centrais sem perder a fidelidade aos artigos</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 25: CASO DE USO 1 — ATAQUE BLACK HOLE (NÓS 3D EM LINHA)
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
            <!-- Esquerda: Topologia em linha usando o componente 3D de Nó Quântico e Canal Físico -->
            <div class="uc-diagram-col" data-step="1">
              <svg class="uc-svg" viewBox="0 0 560 470" fill="none" role="img" aria-label="Comparação em linha entre rede íntegra e ataque Black Hole no repetidor R2 usando nós quânticos e canais físicos">
                <!-- Cenário A: Rede Íntegra -->
                <rect x="8" y="8" width="544" height="214" rx="10" fill="#F2F4F8" stroke="#119949" stroke-width="2" />
                <text x="24" y="34" fill="#0A361A" font-family="Poppins, sans-serif" font-size="16" font-weight="800">A · Rede Íntegra (operação nominal)</text>

                <!-- Canais físicos tubulares em linha (A) -->
                <line x1="72" y1="112" x2="488" y2="112" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                <line x1="72" y1="112" x2="488" y2="112" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                <!-- Pares EPR nos saltos -->
                <line x1="72" y1="112" x2="488" y2="112" stroke="#1649C4" stroke-width="2.8" stroke-dasharray="6 5" stroke-linecap="round" />
                <!-- Arco de enlace virtual fim a fim Alice <-> Bob -->
                <path d="M 72,146 C 172,188 388,188 488,146" fill="none" stroke="#119949" stroke-width="3.2" stroke-dasharray="7 5" stroke-linecap="round" />

                <!-- 4 Nós 3D em linha: Alice (x=28), R1 (x=166), R2 (x=306), Bob (x=444) -->
                <g transform="translate(28, 84)">
                  <text x="44" y="-14" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Alice</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="44" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="44" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <g transform="translate(166, 84)">
                  <text x="44" y="-14" text-anchor="middle" fill="#0A361A" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R1</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#119949" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#119949" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#119949" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#119949" stroke="#0A361A" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#119949" stroke="#0A361A" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#119949" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <g transform="translate(306, 84)">
                  <text x="44" y="-14" text-anchor="middle" fill="#0A361A" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R2</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#119949" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#119949" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#119949" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#119949" stroke="#0A361A" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#119949" stroke="#0A361A" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#119949" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <g transform="translate(444, 84)">
                  <text x="44" y="-14" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Bob</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="44" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="44" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <text x="280" y="204" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Swapping completo em R1 e R2 → 100% de entrega</text>

                <!-- Cenário B: Repetidor Malicioso R2 -->
                <rect x="8" y="236" width="544" height="226" rx="10" fill="#FFFFFF" stroke="#C9181E" stroke-width="2.2" />
                <text x="24" y="262" fill="#C9181E" font-family="Poppins, sans-serif" font-size="16" font-weight="800">B · Repetidor R2 Malicioso (Black Hole)</text>

                <!-- Canais físicos tubulares em linha (B) -->
                <line x1="72" y1="336" x2="350" y2="336" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                <line x1="72" y1="336" x2="350" y2="336" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                <line x1="72" y1="336" x2="350" y2="336" stroke="#119949" stroke-width="2.8" stroke-dasharray="6 5" stroke-linecap="round" />

                <line x1="350" y1="336" x2="488" y2="336" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                <line x1="350" y1="336" x2="488" y2="336" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                <line x1="350" y1="336" x2="488" y2="336" stroke="#C9181E" stroke-width="3" stroke-dasharray="6 5" stroke-linecap="round" />

                <!-- 4 Nós 3D em linha (B) -->
                <g transform="translate(28, 308)">
                  <text x="44" y="-14" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Alice</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="44" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="44" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <g transform="translate(166, 308)">
                  <text x="44" y="-14" text-anchor="middle" fill="#0A361A" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R1</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#119949" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#119949" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#119949" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#119949" stroke="#0A361A" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#119949" stroke="#0A361A" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#119949" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <!-- R2 Malicioso (vermelho) -->
                <g transform="translate(306, 308)">
                  <text x="44" y="-14" text-anchor="middle" fill="#C9181E" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R2 (Malicioso)</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#FECACA" stroke="#C9181E" stroke-width="2.2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#C9181E" stroke="#991B1B" stroke-width="2.2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#C9181E" stroke-width="2.4" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#FCA5A5" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#C9181E" />
                  <circle cx="17" cy="7" r="1.8" fill="#000000" />
                  <circle cx="28" cy="30" r="10.5" fill="#FEF2F2" stroke="#C9181E" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#FEF2F2" stroke="#C9181E" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#C9181E" stroke="#000000" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#C9181E" stroke="#000000" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#FEF2F2" stroke="#C9181E" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#991B1B" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#991B1B" />
                </g>

                <g transform="translate(444, 308)">
                  <text x="44" y="-14" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Bob</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="44" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="44" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <rect x="242" y="378" width="216" height="28" rx="6" fill="#C9181E" />
                <text x="350" y="397" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="700">Penalização δ sobre P_swap</text>

                <text x="280" y="440" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">Interrupção silenciosa e descarte dos pares alocados</text>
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
           SLIDE 26: CASO DE USO 2 — PURIFICAÇÃO ESTÁTICA (SEM RESERVA)
           ========================================================= -->
      <section class="slide slide--light" data-stage="CasoPurificacaoEstatica">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Caso de Uso 2: Purificação Estática</h1>
          </div>
          <span class="page-number">26</span>
        </header>

        <div class="slide-body">
          <div class="purif-layout">
            <svg class="purif-svg" viewBox="0 0 1140 470" fill="none" role="img" aria-label="Fluxo horizontal em etapas da purificação estática no canal de Werner sem pool de reserva">
              <defs>
                <marker id="purifStaticArrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#1649C4" />
                </marker>
                <marker id="purifStaticArrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#119949" />
                </marker>
                <marker id="purifStaticArrowRed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#C9181E" />
                </marker>
              </defs>

              <!-- Faixa de contexto experimental -->
              <rect x="20" y="6" width="1100" height="36" rx="8" fill="#FFFFFF" stroke="#1649C4" stroke-width="1.8" />
              <text x="570" y="29" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="15" font-weight="700">
                Abordagem Estática sem reserva  ·  Canal de Werner · retenção 0,90/ciclo  ·  4 pares iniciais · 2 rodadas  ·  seed = 5
              </text>

              <!-- PASSO 1: 4 pares iniciais em 2 ramos paralelos -->
              <g data-step="1">
                <circle cx="54" cy="84" r="14" fill="#1649C4" />
                <text x="54" y="89" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">1</text>
                <text x="78" y="90" fill="#000000" font-family="Poppins, sans-serif" font-size="18" font-weight="800">4 pares iniciais</text>

                <!-- Ramo 1 (2 pares superiores) -->
                <text x="135" y="124" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Ramo 1 (2 pares)</text>
                <line x1="74" y1="146" x2="196" y2="146" stroke="#1649C4" stroke-width="3" stroke-dasharray="6 4" />
                <circle cx="74" cy="146" r="5.5" fill="#1649C4" />
                <circle cx="196" cy="146" r="5.5" fill="#1649C4" />
                <line x1="74" y1="168" x2="196" y2="168" stroke="#1649C4" stroke-width="3" stroke-dasharray="6 4" />
                <circle cx="74" cy="168" r="5.5" fill="#1649C4" />
                <circle cx="196" cy="168" r="5.5" fill="#1649C4" />

                <!-- Ramo 2 (2 pares inferiores) -->
                <text x="135" y="244" text-anchor="middle" fill="#4B72C4" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Ramo 2 (2 pares)</text>
                <line x1="74" y1="266" x2="196" y2="266" stroke="#4B72C4" stroke-width="3" stroke-dasharray="6 4" />
                <circle cx="74" cy="266" r="5.5" fill="#4B72C4" />
                <circle cx="196" cy="266" r="5.5" fill="#4B72C4" />
                <line x1="74" y1="288" x2="196" y2="288" stroke="#4B72C4" stroke-width="3" stroke-dasharray="6 4" />
                <circle cx="74" cy="288" r="5.5" fill="#4B72C4" />
                <circle cx="196" cy="288" r="5.5" fill="#4B72C4" />
              </g>

              <!-- PASSO 2: Rodada 1 (1 ramo sobrevive, 1 ramo falha) -->
              <g data-step="2">
                <!-- Setas do Passo 1 para o Passo 2 -->
                <line x1="214" y1="157" x2="314" y2="157" stroke="#1649C4" stroke-width="2.6" marker-end="url(#purifStaticArrowBlue)" />
                <line x1="214" y1="277" x2="314" y2="277" stroke="#1649C4" stroke-width="2.6" marker-end="url(#purifStaticArrowBlue)" />

                <circle cx="348" cy="84" r="14" fill="#1649C4" />
                <text x="348" y="89" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">2</text>
                <text x="372" y="90" fill="#000000" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Rodada 1 (paralela)</text>

                <!-- Ramo 1: Sucesso -> 1 par sobrevivente -->
                <g transform="translate(352, 157)">
                  <circle cx="0" cy="0" r="17" fill="#119949" />
                  <path d="M -6,0.5 L -1.5,5 L 6.5,-4.5" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <line x1="376" y1="157" x2="438" y2="157" stroke="#119949" stroke-width="2.6" marker-end="url(#purifStaticArrowGreen)" />

                <line x1="456" y1="157" x2="564" y2="157" stroke="#119949" stroke-width="4" />
                <circle cx="456" cy="157" r="6.5" fill="#119949" />
                <circle cx="564" cy="157" r="6.5" fill="#119949" />
                <text x="510" y="136" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">1 par sobrevivente</text>
                <text x="510" y="184" text-anchor="middle" fill="#119949" font-family="JetBrains Mono, monospace" font-size="15" font-weight="800">F = 0,926396</text>

                <!-- Ramo 2: Falha estocástica -->
                <g transform="translate(352, 277)">
                  <circle cx="0" cy="0" r="17" fill="#C9181E" />
                  <line x1="-6" y1="-6" x2="6" y2="6" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" />
                  <line x1="6" y1="-6" x2="-6" y2="6" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" />
                </g>
                <text x="480" y="272" text-anchor="middle" fill="#C9181E" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Falha estocástica</text>
                <text x="480" y="294" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="600">Pares destruídos</text>
              </g>

              <!-- PASSO 3: Rodada 2 abortada -->
              <g data-step="3">
                <!-- Setas convergentes -->
                <path d="M 580,157 L 704,205" fill="none" stroke="#1649C4" stroke-width="2.6" marker-end="url(#purifStaticArrowBlue)" />
                <path d="M 580,277 L 704,227" fill="none" stroke="#C9181E" stroke-width="2.4" stroke-dasharray="6 4" marker-end="url(#purifStaticArrowRed)" />
                <text x="635" y="278" text-anchor="middle" fill="#C9181E" font-family="Poppins, sans-serif" font-size="14" font-weight="800">Sem 2º par</text>

                <circle cx="732" cy="84" r="14" fill="#C9181E" />
                <text x="732" y="89" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">3</text>
                <text x="756" y="90" fill="#000000" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Rodada 2 (junção)</text>

                <g transform="translate(740, 216)">
                  <circle cx="0" cy="0" r="19" fill="#C9181E" />
                  <line x1="-6.5" y1="-6.5" x2="6.5" y2="6.5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
                  <line x1="6.5" y1="-6.5" x2="-6.5" y2="6.5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" />
                </g>

                <line x1="768" y1="216" x2="824" y2="216" stroke="#C9181E" stroke-width="2.6" stroke-dasharray="5 4" marker-end="url(#purifStaticArrowRed)" />

                <rect x="836" y="156" width="268" height="120" rx="12" fill="#C9181E" />
                <text x="970" y="198" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="20" font-weight="800">Processo abortado</text>
                <text x="970" y="226" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="15" font-weight="600">Enlace não entregue</text>
                <text x="970" y="252" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13.5" font-weight="500">Exige 2 pares para elevar F</text>

                <!-- Síntese inferior -->
                <rect x="20" y="382" width="1100" height="66" rx="10" fill="#FFFFFF" stroke="#C9181E" stroke-width="2" />
                <text x="570" y="421" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="16" font-weight="600">
                  Sem reserva, a falha em um ramo da Rodada 1 impede a Rodada 2 e desperdiça o par sobrevivente.
                </text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 27: CASO DE USO 2 — AGENDADOR HÍBRIDO (POOL DE RESERVA)
           ========================================================= -->
      <section class="slide slide--white" data-stage="CasoPurificacaoHibrida">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Caso de Uso 2: Agendador Híbrido</h1>
          </div>
          <span class="page-number">27</span>
        </header>

        <div class="slide-body">
          <div class="purif-layout">
            <svg class="purif-svg" viewBox="0 0 1140 470" fill="none" role="img" aria-label="Fluxo horizontal em etapas do agendador híbrido com pool de reserva no canal de Werner">
              <defs>
                <marker id="purifHybridArrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#1649C4" />
                </marker>
                <marker id="purifHybridArrowGreen" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                  <path d="M 0 1.2 L 9 5 L 0 8.8 z" fill="#119949" />
                </marker>
              </defs>

              <!-- Faixa de contexto experimental -->
              <rect x="20" y="6" width="1100" height="36" rx="8" fill="#ECFDF5" stroke="#119949" stroke-width="1.8" />
              <text x="570" y="29" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="15" font-weight="700">
                Agendador Híbrido com Pool de Reserva  ·  Canal de Werner · retenção 0,90/ciclo  ·  4 ativos + 6 reserva  ·  seed = 5
              </text>

              <!-- PASSO 1: 4 pares iniciais + Pool de Reserva -->
              <g data-step="1">
                <circle cx="44" cy="80" r="14" fill="#1649C4" />
                <text x="44" y="85" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">1</text>
                <text x="68" y="86" fill="#000000" font-family="Poppins, sans-serif" font-size="17" font-weight="800">4 pares iniciais</text>

                <!-- Ramo 1 (2 pares superiores) -->
                <text x="115" y="118" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">Ramo 1</text>
                <line x1="60" y1="136" x2="170" y2="136" stroke="#1649C4" stroke-width="3" stroke-dasharray="6 4" />
                <circle cx="60" cy="136" r="5" fill="#1649C4" />
                <circle cx="170" cy="136" r="5" fill="#1649C4" />
                <line x1="60" y1="156" x2="170" y2="156" stroke="#1649C4" stroke-width="3" stroke-dasharray="6 4" />
                <circle cx="60" cy="156" r="5" fill="#1649C4" />
                <circle cx="170" cy="156" r="5" fill="#1649C4" />

                <!-- Ramo 2 (2 pares inferiores) -->
                <text x="115" y="218" text-anchor="middle" fill="#4B72C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">Ramo 2</text>
                <line x1="60" y1="236" x2="170" y2="236" stroke="#4B72C4" stroke-width="3" stroke-dasharray="6 4" />
                <circle cx="60" cy="236" r="5" fill="#4B72C4" />
                <circle cx="170" cy="236" r="5" fill="#4B72C4" />
                <line x1="60" y1="256" x2="170" y2="256" stroke="#4B72C4" stroke-width="3" stroke-dasharray="6 4" />
                <circle cx="60" cy="256" r="5" fill="#4B72C4" />
                <circle cx="170" cy="256" r="5" fill="#4B72C4" />

                <!-- Pool de Reserva (6 pares em memória) -->
                <rect x="270" y="348" width="600" height="104" rx="12" fill="#F2F4F8" stroke="#1649C4" stroke-width="2" />
                <text x="570" y="376" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">
                  Pool de Reserva · 6 pares EPR pré-alocados
                </text>
                <!-- 6 pares visuais (4 usados em azul + 2 livres em contorno) -->
                <g transform="translate(320, 416)">
                  <line x1="0" y1="0" x2="54" y2="0" stroke="#1649C4" stroke-width="2.6" stroke-dasharray="4 3" />
                  <circle cx="0" cy="0" r="5.5" fill="#1649C4" />
                  <circle cx="54" cy="0" r="5.5" fill="#1649C4" />
                </g>
                <g transform="translate(402, 416)">
                  <line x1="0" y1="0" x2="54" y2="0" stroke="#1649C4" stroke-width="2.6" stroke-dasharray="4 3" />
                  <circle cx="0" cy="0" r="5.5" fill="#1649C4" />
                  <circle cx="54" cy="0" r="5.5" fill="#1649C4" />
                </g>
                <g transform="translate(502, 416)">
                  <line x1="0" y1="0" x2="54" y2="0" stroke="#1649C4" stroke-width="2.6" stroke-dasharray="4 3" />
                  <circle cx="0" cy="0" r="5.5" fill="#1649C4" />
                  <circle cx="54" cy="0" r="5.5" fill="#1649C4" />
                </g>
                <g transform="translate(584, 416)">
                  <line x1="0" y1="0" x2="54" y2="0" stroke="#1649C4" stroke-width="2.6" stroke-dasharray="4 3" />
                  <circle cx="0" cy="0" r="5.5" fill="#1649C4" />
                  <circle cx="54" cy="0" r="5.5" fill="#1649C4" />
                </g>
                <g transform="translate(684, 416)">
                  <line x1="0" y1="0" x2="54" y2="0" stroke="#0F2647" stroke-width="2" stroke-dasharray="4 3" />
                  <circle cx="0" cy="0" r="5.5" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                  <circle cx="54" cy="0" r="5.5" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                </g>
                <g transform="translate(766, 416)">
                  <line x1="0" y1="0" x2="54" y2="0" stroke="#0F2647" stroke-width="2" stroke-dasharray="4 3" />
                  <circle cx="0" cy="0" r="5.5" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                  <circle cx="54" cy="0" r="5.5" fill="#FFFFFF" stroke="#0F2647" stroke-width="2" />
                </g>
              </g>

              <!-- PASSO 2: Rodada 1 + recuperação com +2 pares -->
              <g data-step="2">
                <line x1="186" y1="146" x2="262" y2="146" stroke="#1649C4" stroke-width="2.6" marker-end="url(#purifHybridArrowBlue)" />
                <line x1="186" y1="246" x2="262" y2="246" stroke="#1649C4" stroke-width="2.6" marker-end="url(#purifHybridArrowBlue)" />

                <circle cx="288" cy="80" r="14" fill="#1649C4" />
                <text x="288" y="85" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">2</text>
                <text x="312" y="86" fill="#000000" font-family="Poppins, sans-serif" font-size="17" font-weight="800">Rodada 1</text>

                <!-- Ramo 1: Sucesso -> 1 par sobrevivente -->
                <g transform="translate(292, 146)">
                  <circle cx="0" cy="0" r="16" fill="#119949" />
                  <path d="M -5.5,0.5 L -1.5,4.5 L 6,-4" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <line x1="314" y1="146" x2="430" y2="146" stroke="#119949" stroke-width="2.6" marker-end="url(#purifHybridArrowGreen)" />
                <line x1="446" y1="146" x2="536" y2="146" stroke="#119949" stroke-width="3.8" />
                <circle cx="446" cy="146" r="6" fill="#119949" />
                <circle cx="536" cy="146" r="6" fill="#119949" />
                <text x="491" y="128" text-anchor="middle" fill="#119949" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">F = 0,926396</text>

                <!-- Ramo 2: Falha -> +2 pares -> Sucesso -> 2º par sobrevivente -->
                <g transform="translate(292, 246)">
                  <circle cx="0" cy="0" r="16" fill="#C9181E" />
                  <line x1="-5.5" y1="-5.5" x2="5.5" y2="5.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="5.5" y1="-5.5" x2="-5.5" y2="5.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
                </g>
                <line x1="314" y1="246" x2="366" y2="246" stroke="#1649C4" stroke-width="2.4" marker-end="url(#purifHybridArrowBlue)" />
                <g transform="translate(390, 246)">
                  <circle cx="0" cy="0" r="16" fill="#119949" />
                  <path d="M -5.5,0.5 L -1.5,4.5 L 6,-4" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
                </g>
                <line x1="412" y1="246" x2="430" y2="246" stroke="#119949" stroke-width="2.6" marker-end="url(#purifHybridArrowGreen)" />
                <line x1="446" y1="246" x2="536" y2="246" stroke="#119949" stroke-width="3.8" />
                <circle cx="446" cy="246" r="6" fill="#119949" />
                <circle cx="536" cy="246" r="6" fill="#119949" />
                <text x="491" y="274" text-anchor="middle" fill="#119949" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">F = 0,926396</text>

                <!-- Seta do Pool -> Rodada 1 (+2 pares) -->
                <path d="M 390,348 L 390,268" fill="none" stroke="#1649C4" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#purifHybridArrowBlue)" />
                <text x="338" y="314" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15" font-weight="800">+2 pares</text>
              </g>

              <!-- PASSO 3: Rodada 2 (junção falha -> +2 pares -> sucesso) -->
              <g data-step="3">
                <path d="M 550,146 L 640,188" fill="none" stroke="#119949" stroke-width="2.6" marker-end="url(#purifHybridArrowGreen)" />
                <path d="M 550,246 L 640,204" fill="none" stroke="#119949" stroke-width="2.6" marker-end="url(#purifHybridArrowGreen)" />

                <circle cx="654" cy="80" r="14" fill="#1649C4" />
                <text x="654" y="85" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">3</text>
                <text x="678" y="86" fill="#000000" font-family="Poppins, sans-serif" font-size="17" font-weight="800">Rodada 2 (junção)</text>

                <g transform="translate(668, 196)">
                  <circle cx="0" cy="0" r="16" fill="#C9181E" />
                  <line x1="-5.5" y1="-5.5" x2="5.5" y2="5.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="5.5" y1="-5.5" x2="-5.5" y2="5.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
                </g>
                <line x1="690" y1="196" x2="748" y2="196" stroke="#1649C4" stroke-width="2.6" marker-end="url(#purifHybridArrowBlue)" />
                <g transform="translate(774, 196)">
                  <circle cx="0" cy="0" r="17" fill="#119949" />
                  <path d="M -6,0.5 L -1.5,5 L 6.5,-4.5" fill="none" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
                </g>

                <!-- Seta do Pool -> Rodada 2 (+2 pares, restam 2) -->
                <path d="M 590,348 C 630,308 774,308 774,220" fill="none" stroke="#1649C4" stroke-width="2.8" stroke-dasharray="6 4" marker-end="url(#purifHybridArrowBlue)" />
                <text x="774" y="314" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15" font-weight="800">+2 pares (restam 2)</text>
              </g>

              <!-- PASSO 4: Entrega do enlace purificado -->
              <g data-step="4">
                <line x1="798" y1="196" x2="878" y2="196" stroke="#119949" stroke-width="3" marker-end="url(#purifHybridArrowGreen)" />

                <circle cx="910" cy="80" r="14" fill="#119949" />
                <text x="910" y="85" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">4</text>
                <text x="934" y="86" fill="#000000" font-family="Poppins, sans-serif" font-size="17" font-weight="800">Entrega final</text>

                <rect x="892" y="136" width="222" height="120" rx="12" fill="#119949" />
                <line x1="948" y1="168" x2="1058" y2="168" stroke="#FFFFFF" stroke-width="4" />
                <circle cx="948" cy="168" r="7" fill="#FFFFFF" />
                <circle cx="1058" cy="168" r="7" fill="#FFFFFF" />
                <text x="1003" y="205" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Enlace purificado</text>
                <text x="1003" y="234" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="16" font-weight="800">F = 0,926396</text>
              </g>
            </svg>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 28: CONCLUSÕES (CONTRIBUIÇÕES E RESULTADOS)
           ========================================================= -->
      <section class="slide slide--white" data-stage="Conclusao">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Conclusões</h1>
          </div>
          <span class="page-number">28</span>
        </header>

        <div class="slide-body">
          <div class="conclusao-grid">
            <div class="conclusao-col" data-step="1">
              <h2 class="conclusao-heading">Contribuições Realizadas</h2>
              <ul class="clean-list conclusao-list">
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Arquitetura em cinco camadas:</strong> níveis funcionais desacoplados e cinco módulos transversais inspirados nos princípios e planos do QIRG.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Motor determinístico em Python:</strong> eventos discretos com fidelidade escalar e cálculo analítico de decoerência sob demanda.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Usabilidade e reprodutibilidade:</strong> interface em Streamlit, configuração em YAML e JSON, telemetria em CSV e contêineres Docker.</span>
                </li>
              </ul>
            </div>

            <div class="conclusao-col conclusao-col--future" data-step="2">
              <h2 class="conclusao-heading">Principais Resultados</h2>
              <ul class="clean-list conclusao-list">
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Prova de conceito NEPR:</strong> valida o ciclo de vida das memórias quânticas, a decoerência temporal e o roteamento multissalto em grade.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Viabilidade de extensão:</strong> casos de uso publicados no SBRC 2025 indicam a extensão localizada de componentes em diferentes níveis da pilha.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Adequação analítica:</strong> a fidelidade escalar atendeu aos cenários avaliados sem incorrer no custo de matrizes de densidade completas.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 29: LIMITAÇÕES E TRABALHOS FUTUROS
           ========================================================= -->
      <section class="slide slide--light" data-stage="TrabalhosFuturos">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Limitações e Trabalhos Futuros</h1>
          </div>
          <span class="page-number">29</span>
        </header>

        <div class="slide-body">
          <div class="conclusao-grid">
            <div class="conclusao-col" data-step="1">
              <h2 class="conclusao-heading">Limitações Atuais</h2>
              <ul class="clean-list conclusao-list">
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Escopo físico delimitado:</strong> a fidelidade escalar não substitui simuladores voltados à física microscópica de dispositivos, pulsos ópticos ou portas em picossegundos.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Escala e concorrência:</strong> o desempenho do motor de eventos em redes com centenas de nós sob tráfego intenso ainda demanda avaliação sistemática.</span>
                </li>
              </ul>
            </div>

            <div class="conclusao-col conclusao-col--future" data-step="2">
              <h2 class="conclusao-heading">Trabalhos Futuros</h2>
              <ul class="clean-list conclusao-list">
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Escalabilidade:</strong> caracterizar custo por evento e memória em topologias extensas sob alta concorrência de requisições.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Física e computação quântica:</strong> ruídos dependentes de distância em fibra óptica e integração híbrida com Qiskit e Cirq.</span>
                </li>
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span><strong>Segurança e aplicações:</strong> mitigação de repetidores maliciosos, roteamento adaptativo e cenários da RFC 9583.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <!-- =========================================================
           SLIDE 30: OBRIGADO
           ========================================================= -->
      <section class="slide slide--white" data-stage="Obrigado">
        <svg class="cover-wave" viewBox="0 0 520 720" fill="none" aria-hidden="true">
          <path d="M415 0C365 110 385 180 330 250C265 335 305 425 220 480C150 525 145 620 95 720H520V0H415Z" fill="#7A9CE0" fill-opacity="0.72" />
          <path d="M520 120C445 190 465 295 395 365C335 425 365 510 295 570C240 615 235 675 215 720H520V120Z" fill="#1649C4" />
          <path d="M520 350C465 405 465 475 410 530C365 575 345 645 315 720H520V350Z" fill="#0F2647" />
        </svg>

        <span class="page-number" style="position: absolute; top: 38px; right: 56px; z-index: 3; color: #FFFFFF;">30</span>

        <div class="thanks-stage">
          <div class="thanks-hero">
            <svg class="thanks-atom" viewBox="0 0 160 160" fill="none" aria-hidden="true">
              <g class="thanks-orbit-1">
                <ellipse cx="80" cy="80" rx="64" ry="25" stroke="#1649C4" stroke-width="3.6" />
                <circle cx="144" cy="80" r="6.5" fill="#1649C4" />
              </g>
              <g class="thanks-orbit-2">
                <ellipse cx="80" cy="80" rx="64" ry="25" stroke="#4B72C4" stroke-width="3.6" transform="rotate(60 80 80)" />
                <circle cx="48" cy="135.4" r="6.5" fill="#4B72C4" />
              </g>
              <g class="thanks-orbit-3">
                <ellipse cx="80" cy="80" rx="64" ry="25" stroke="#0F2647" stroke-width="3.6" transform="rotate(120 80 80)" />
                <circle cx="48" cy="24.6" r="6.5" fill="#119949" />
              </g>
              <circle cx="80" cy="80" r="11" fill="#1649C4" />
              <circle cx="80" cy="80" r="4.5" fill="#FFFFFF" />
            </svg>

            <div>
              <h1 class="thanks-title">Obrigado!</h1>
            </div>
          </div>
        </div>
      </section>
`);
