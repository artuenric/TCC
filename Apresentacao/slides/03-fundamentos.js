window.DECK_SECTIONS = window.DECK_SECTIONS || [];
window.DECK_SECTIONS.push(`
      <!-- =========================================================
           SLIDE 7: FUNDAMENTOS (BIT CLÁSSICO VS QUBIT)
           ========================================================= -->
      <section class="slide slide--light" data-stage="Fundamentos">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Bit Clássico vs. Qubit</h1>
          </div>
          <span class="page-number">7</span>
        </header>

        <div class="slide-body">
          <div class="fund-layout">
            <ul class="clean-list fund-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Bit vs. Qubit:</strong> o bit assume <code style="font-family: 'JetBrains Mono', monospace;">0</code> ou <code style="font-family: 'JetBrains Mono', monospace;">1</code> definidos, enquanto o qubit opera em superposição de estados.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Teorema da Não Clonagem:</strong> um estado quântico desconhecido não pode ser copiado ou amplificado diretamente, e a medição destrói a superposição.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Decoerência e Ruído:</strong> interações com o ambiente degradam a informação quântica ao longo do tempo e reduzem sua fidelidade.
                </span>
              </li>
            </ul>

            <div class="fund-visual">
              <!-- Passo 1: Bit clássico (lâmpada apagada/acesa) vs Qubit (Esfera de Bloch) -->
              <div class="fund-step-panel" data-step-only="1">
                <svg class="fund-svg" viewBox="0 0 500 300" fill="none" role="img" aria-label="Comparação entre bit clássico representado por lâmpada apagada ou acesa e qubit na esfera de Bloch">
                  <!-- Lado Clássico -->
                  <text x="120" y="34" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="20" font-weight="800">Bit Clássico</text>

                  <!-- Lâmpada Apagada (0) -->
                  <path d="M 68 88 C 52 88, 42 100, 42 114 C 42 124, 48 131, 53 137 C 56 140, 58 144, 58 148 L 78 148 C 78 144, 80 140, 83 137 C 88 131, 94 124, 94 114 C 94 100, 84 88, 68 88 Z" fill="#FFFFFF" stroke="#000000" stroke-width="2.6" stroke-linejoin="round" />
                  <path d="M 60 124 L 64 110 L 68 118 L 72 110 L 76 124" stroke="#000000" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                  <rect x="58" y="151" width="20" height="6" rx="2" fill="#000000" />
                  <rect x="61" y="159" width="14" height="5" rx="2" fill="#000000" />
                  <text x="68" y="190" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800">0</text>

                  <text x="120" y="132" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">ou</text>

                  <!-- Lâmpada Acesa (1) -->
                  <circle cx="172" cy="114" r="32" fill="#FDE047" fill-opacity="0.38" />
                  <line x1="172" y1="68" x2="172" y2="78" stroke="#F47A1F" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="138" y1="82" x2="145" y2="89" stroke="#F47A1F" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="126" y1="114" x2="135" y2="114" stroke="#F47A1F" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="206" y1="82" x2="199" y2="89" stroke="#F47A1F" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="218" y1="114" x2="209" y2="114" stroke="#F47A1F" stroke-width="2.6" stroke-linecap="round" />

                  <path d="M 172 88 C 156 88, 146 100, 146 114 C 146 124, 152 131, 157 137 C 160 140, 162 144, 162 148 L 182 148 C 182 144, 184 140, 187 137 C 192 131, 198 124, 198 114 C 198 100, 188 88, 172 88 Z" fill="#FDE047" stroke="#000000" stroke-width="2.6" stroke-linejoin="round" />
                  <path d="M 164 124 L 168 110 L 172 118 L 176 110 L 180 124" stroke="#F47A1F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
                  <rect x="162" y="151" width="20" height="6" rx="2" fill="#000000" />
                  <rect x="165" y="159" width="14" height="5" rx="2" fill="#000000" />
                  <text x="172" y="190" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800">1</text>

                  <text x="120" y="236" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="16" font-weight="600">Estado exclusivo</text>
                  <text x="120" y="260" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">0 ou 1</text>

                  <!-- Divisor sutil -->
                  <line x1="246" y1="44" x2="246" y2="268" stroke="#7A9CE0" stroke-width="1.6" stroke-dasharray="5 5" />

                  <!-- Lado Quântico (Esfera de Bloch) -->
                  <text x="374" y="34" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="20" font-weight="800">Qubit</text>

                  <circle cx="374" cy="140" r="54" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <ellipse cx="374" cy="140" rx="54" ry="16" stroke="#4B72C4" stroke-width="1.6" stroke-dasharray="4 3" fill="none" />
                  <line x1="374" y1="86" x2="374" y2="194" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 3" />

                  <circle cx="374" cy="86" r="3" fill="#4B72C4" />
                  <text x="374" y="74" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">|0⟩</text>
                  <circle cx="374" cy="194" r="3" fill="#4B72C4" />
                  <text x="374" y="212" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">|1⟩</text>

                  <!-- Vetor saindo do centro até a superfície -->
                  <circle cx="374" cy="140" r="4" fill="#0F2647" />
                  <line x1="374" y1="140" x2="407" y2="107" stroke="#1649C4" stroke-width="3.2" stroke-linecap="round" />
                  <polygon points="412,102 400,105 409,114" fill="#1649C4" />
                  <text x="424" y="96" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">|ψ⟩</text>

                  <text x="374" y="236" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="16" font-weight="600">Superposição</text>
                  <text x="374" y="260" text-anchor="middle" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">|ψ⟩ = α|0⟩ + β|1⟩</text>
                </svg>
              </div>

              <!-- Passo 2: Teorema da Não Clonagem -->
              <div class="fund-step-panel" data-step-only="2">
                <svg class="fund-svg" viewBox="0 0 500 280" fill="none" role="img" aria-label="Esfera de Bloch ao lado das teclas Ctrl e C com sinal de proibido indicando o Teorema da Não Clonagem">
                  <text x="250" y="34" text-anchor="middle" fill="#C9181E" font-family="Poppins, sans-serif" font-size="20" font-weight="800">Proibição de Cópia Direta</text>

                  <!-- Esfera de Bloch -->
                  <circle cx="128" cy="142" r="50" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <ellipse cx="128" cy="142" rx="50" ry="15" stroke="#4B72C4" stroke-width="1.6" stroke-dasharray="4 3" fill="none" />
                  <line x1="128" y1="92" x2="128" y2="192" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 3" />

                  <circle cx="128" cy="92" r="3" fill="#4B72C4" />
                  <text x="128" y="80" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">|0⟩</text>
                  <circle cx="128" cy="192" r="3" fill="#4B72C4" />
                  <text x="128" y="210" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">|1⟩</text>

                  <circle cx="128" cy="142" r="3.8" fill="#0F2647" />
                  <line x1="128" y1="142" x2="158" y2="112" stroke="#1649C4" stroke-width="3.2" stroke-linecap="round" />
                  <polygon points="163,107 151,110 160,119" fill="#1649C4" />
                  <text x="174" y="102" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="14" font-weight="800">|ψ⟩</text>

                  <!-- Teclas Ctrl + C animadas -->
                  <!-- Base das teclas -->
                  <rect x="246" y="117" width="80" height="54" rx="9" fill="#0F2647" />
                  <rect x="358" y="117" width="58" height="54" rx="9" fill="#0F2647" />

                  <g class="key-press">
                    <rect x="246" y="112" width="80" height="54" rx="9" fill="#FFFFFF" stroke="#000000" stroke-width="2.5" />
                    <text x="286" y="146" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="18" font-weight="800">Ctrl</text>

                    <rect x="358" y="112" width="58" height="54" rx="9" fill="#FFFFFF" stroke="#000000" stroke-width="2.5" />
                    <text x="387" y="147" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="22" font-weight="800">C</text>
                  </g>

                  <text x="342" y="146" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="20" font-weight="800">+</text>

                  <!-- Sinal de proibido sobre Ctrl + C -->
                  <circle cx="331" cy="139" r="46" fill="#C9181E" fill-opacity="0.10" stroke="#C9181E" stroke-width="5.5" />
                  <line x1="299" y1="171" x2="363" y2="107" stroke="#C9181E" stroke-width="5.5" stroke-linecap="round" />

                  <text x="250" y="254" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="16" font-weight="600">Medir o qubit destrói a superposição</text>
                </svg>
              </div>

              <!-- Passo 3: Decoerência e Ruído -->
              <div class="fund-step-panel" data-step-only="3">
                <svg class="fund-svg" viewBox="0 0 500 280" fill="none" role="img" aria-label="Animação sutil de um qubit na esfera de Bloch sofrendo decoerência e ruído ao longo do tempo">
                  <text x="250" y="34" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="20" font-weight="800">Decaimento de Fidelidade</text>

                  <!-- Esfera de Bloch centralizada à esquerda (r = 78, base em y = 232) -->
                  <g transform="translate(168, 154)">
                    <!-- Esfera com transição gradual de cor -->
                    <circle class="decoh-stroke" cx="0" cy="0" r="78" fill="#FFFFFF" stroke="#1649C4" stroke-width="3" />
                    <ellipse class="decoh-stroke" cx="0" cy="0" rx="78" ry="22" stroke="#1649C4" stroke-width="1.8" stroke-dasharray="5 4" fill="none" />
                    <line class="decoh-stroke" x1="0" y1="-78" x2="0" y2="78" stroke="#1649C4" stroke-width="1.6" stroke-dasharray="4 4" />
                    <circle class="decoh-fill" cx="0" cy="-78" r="3.8" fill="#1649C4" />
                    <text x="0" y="-88" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">|0⟩</text>
                    <circle class="decoh-fill" cx="0" cy="78" r="3.8" fill="#1649C4" />
                    <text x="0" y="96" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">|1⟩</text>

                    <!-- Centro e vetor apontando inicialmente para o topo -->
                    <circle cx="0" cy="0" r="4.5" fill="#0F2647" />
                    <g class="decoh-vector">
                      <line class="decoh-stroke" x1="0" y1="0" x2="0" y2="-69" stroke="#1649C4" stroke-width="3.6" stroke-linecap="round" />
                      <polygon class="decoh-fill" points="0,-78 -7,-65 7,-65" fill="#1649C4" />
                    </g>

                    <!-- Xizinhos aparecendo e sumindo ao redor e por dentro da esfera -->
                    <g class="decoh-x-1">
                      <path d="M -88 32 L -78 42 M -78 32 L -88 42" stroke="#C9181E" stroke-width="2.6" stroke-linecap="round" />
                    </g>
                    <g class="decoh-x-2">
                      <path d="M 76 -54 L 86 -44 M 86 -54 L 76 -44" stroke="#C9181E" stroke-width="2.6" stroke-linecap="round" />
                    </g>
                    <g class="decoh-x-3">
                      <path d="M -38 -28 L -28 -18 M -28 -28 L -38 -18" stroke="#C9181E" stroke-width="2.4" stroke-linecap="round" />
                    </g>
                    <g class="decoh-x-4">
                      <path d="M 28 24 L 38 34 M 38 24 L 28 34" stroke="#C9181E" stroke-width="2.4" stroke-linecap="round" />
                    </g>
                    <g class="decoh-x-5">
                      <path d="M 38 -88 L 47 -79 M 47 -88 L 38 -79" stroke="#C9181E" stroke-width="2.4" stroke-linecap="round" />
                    </g>
                  </g>

                  <!-- Reloginho no canto inferior direito do qubit, alinhado pela base (y = 232) -->
                  <g transform="translate(272, 212)">
                    <circle cx="0" cy="0" r="20" fill="#FFFFFF" stroke="#0F2647" stroke-width="2.4" />
                    <line x1="0" y1="-16" x2="0" y2="-13" stroke="#0F2647" stroke-width="2" stroke-linecap="round" />
                    <line x1="16" y1="0" x2="13" y2="0" stroke="#0F2647" stroke-width="2" stroke-linecap="round" />
                    <line x1="0" y1="16" x2="0" y2="13" stroke="#0F2647" stroke-width="2" stroke-linecap="round" />
                    <line x1="-16" y1="0" x2="-13" y2="0" stroke="#0F2647" stroke-width="2" stroke-linecap="round" />
                    <line class="decoh-clock-hand" x1="0" y1="0" x2="0" y2="-12" stroke="#1649C4" stroke-width="2.6" stroke-linecap="round" />
                    <circle cx="0" cy="0" r="2.5" fill="#0F2647" />
                  </g>

                  <!-- Bullet points à direita surgindo conforme o estado muda -->
                  <g class="decoh-label-1">
                    <circle cx="328" cy="100" r="5" fill="#1649C4" />
                    <text x="342" y="105" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="16" font-weight="800">F = 1.0</text>
                    <text x="342" y="125" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="600">Estado íntegro</text>
                  </g>

                  <g class="decoh-label-2">
                    <circle cx="328" cy="156" r="5" fill="#F47A1F" />
                    <text x="342" y="161" fill="#F47A1F" font-family="JetBrains Mono, monospace" font-size="16" font-weight="800">F ↓</text>
                    <text x="342" y="181" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="600">Ruído ambiental</text>
                  </g>

                  <g class="decoh-label-3">
                    <circle cx="328" cy="212" r="5" fill="#C9181E" />
                    <text x="342" y="217" fill="#C9181E" font-family="JetBrains Mono, monospace" font-size="16" font-weight="800">F degradada</text>
                    <text x="342" y="237" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="600">Decoerência</text>
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 8: FUNDAMENTOS (ENTRELAÇAMENTO, PAR EPR E PROBABILIDADE)
           ========================================================= -->
      <section class="slide slide--white" data-stage="Entrelaçamento">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Entrelaçamento e Pares EPR</h1>
          </div>
          <span class="page-number">8</span>
        </header>

        <div class="slide-body">
          <div class="fund-layout">
            <ul class="clean-list fund-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Entrelaçamento Quântico:</strong> qubits correlacionados formam um sistema único, mesmo separados fisicamente.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Par Einstein-Podolsky-Rosen (EPR):</strong> par maximalmente entrelaçado usado como recurso básico para comunicação em rede.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Natureza Probabilística:</strong> geração, purificação e troca de pares EPR ocorrem com probabilidade de sucesso e exigem controle coordenado.
                </span>
              </li>
            </ul>

            <div class="fund-visual">
              <!-- Passo 1: Dois qubits entrelaçados (pulso chicote, correlação e colapso na medição) -->
              <div class="fund-step-panel" data-step-only="1">
                <svg class="fund-svg" viewBox="0 0 500 280" fill="none" role="img" aria-label="Animação de dois qubits recebendo pulso de entrelaçamento, oscilando em correlação e colapsando simultaneamente para |1⟩ ao serem medidos">
                  <!-- Pulso / onda que cresce a partir do centro (250, 140) -->
                  <g transform="translate(250, 140)">
                    <circle class="epr-center-ring" cx="0" cy="0" r="24" stroke="#1649C4" stroke-width="2.6" fill="none" />
                    <g class="epr-wave-wrap">
                      <path class="epr-wave-path" d="M -122 0 Q -102 -18, -82 0 T -41 0 T 0 0 T 41 0 T 82 0 T 122 0" stroke="#1649C4" stroke-width="3.6" stroke-linecap="round" fill="none" />
                    </g>
                  </g>

                  <!-- Qubits sincronizados (movem juntos de forma simétrica) -->
                  <g class="epr-qubits-sync">
                    <!-- Qubit A (esquerda) -->
                    <g transform="translate(128, 140)">
                      <circle class="epr-pulse-ring" cx="0" cy="0" r="60" stroke="#4B72C4" stroke-width="2.4" fill="none" />
                    </g>
                    <circle class="epr-qubit-circle" cx="128" cy="140" r="50" fill="#CBD5E1" stroke="#475569" stroke-width="3" />
                    <text class="epr-qubit-label-init" x="128" y="149" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800">qA</text>
                    <text class="epr-qubit-label-blue" x="128" y="149" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800">qA</text>
                    <text class="epr-qubit-label-collapsed" x="128" y="150" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="28" font-weight="800">|1⟩</text>

                    <!-- Qubit B (direita) -->
                    <g transform="translate(372, 140)">
                      <circle class="epr-pulse-ring" cx="0" cy="0" r="60" stroke="#4B72C4" stroke-width="2.4" fill="none" />
                    </g>
                    <circle class="epr-qubit-circle" cx="372" cy="140" r="50" fill="#CBD5E1" stroke="#475569" stroke-width="3" />
                    <text class="epr-qubit-label-init" x="372" y="149" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800">qB</text>
                    <text class="epr-qubit-label-blue" x="372" y="149" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="24" font-weight="800">qB</text>
                    <text class="epr-qubit-label-collapsed" x="372" y="150" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="28" font-weight="800">|1⟩</text>
                  </g>

                  <!-- Lupa sobre o qubit da esquerda (medição) -->
                  <g transform="translate(160, 106)">
                    <g class="epr-magnifier">
                      <circle cx="0" cy="0" r="24" fill="#FFFFFF" fill-opacity="0.35" stroke="#0F2647" stroke-width="3.8" />
                      <path d="M -11 -11 A 15 15 0 0 1 6 -14" stroke="#1649C4" stroke-width="2.6" stroke-linecap="round" fill="none" />
                      <line x1="17" y1="17" x2="36" y2="36" stroke="#0F2647" stroke-width="5.8" stroke-linecap="round" />
                    </g>
                  </g>
                </svg>
              </div>

              <!-- Passo 2: Par EPR distribuído entre Alice e Bob -->
              <div class="fund-step-panel" data-step-only="2">
                <svg class="fund-svg" viewBox="0 0 500 270" fill="none" role="img" aria-label="Fonte EPR enviando pares de fótons pelo canal quântico para os dispositivos de rede de Alice e Bob">
                  <!-- Canais quânticos estáticos -->
                  <line x1="150" y1="126" x2="206" y2="126" stroke="#94A3B8" stroke-width="3.5" />
                  <line x1="294" y1="126" x2="350" y2="126" stroke="#94A3B8" stroke-width="3.5" />

                  <!-- Dispositivo de Rede Quântico: Alice -->
                  <text x="87" y="72" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Alice</text>
                  <rect x="24" y="84" width="126" height="84" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <!-- Botões, LEDs e porta óptica -->
                  <circle cx="38" cy="96" r="2.8" fill="#119949" />
                  <circle cx="47" cy="96" r="2.8" fill="#1649C4" />
                  <rect x="112" y="93" width="12" height="6" rx="1.5" fill="#0F2647" />
                  <rect x="128" y="93" width="12" height="6" rx="1.5" fill="#7A9CE0" />
                  <rect x="148" y="119" width="6" height="14" rx="2" fill="#0F2647" />
                  <!-- Espaço de memória -->
                  <circle cx="87" cy="128" r="21" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2" stroke-dasharray="4 3" />

                  <!-- Dispositivo de Rede Quântico: Bob -->
                  <text x="413" y="72" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Bob</text>
                  <rect x="350" y="84" width="126" height="84" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <!-- Botões, LEDs e porta óptica -->
                  <circle cx="462" cy="96" r="2.8" fill="#119949" />
                  <circle cx="453" cy="96" r="2.8" fill="#1649C4" />
                  <rect x="360" y="93" width="12" height="6" rx="1.5" fill="#7A9CE0" />
                  <rect x="376" y="93" width="12" height="6" rx="1.5" fill="#0F2647" />
                  <rect x="346" y="119" width="6" height="14" rx="2" fill="#0F2647" />
                  <!-- Espaço de memória -->
                  <circle cx="413" cy="128" r="21" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2" stroke-dasharray="4 3" />

                  <!-- Fonte EPR central (achatada estilo rack) -->
                  <text x="250" y="90" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Fonte EPR</text>
                  <rect x="206" y="102" width="88" height="48" rx="9" fill="#0F2647" />
                  <circle cx="218" cy="113" r="2.3" fill="#119949" />
                  <circle cx="225" cy="113" r="2.3" fill="#7A9CE0" />
                  <polygon points="250,111 266,126 250,141 234,126" fill="none" stroke="#7A9CE0" stroke-width="2" />
                  <circle cx="250" cy="126" r="4" fill="#FFFFFF" />

                  <!-- Bolinhas (par EPR) viajando da Fonte para Alice e Bob -->
                  <g transform="translate(250, 126)">
                    <circle class="epr-dist-left" cx="0" cy="0" r="14" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                    <circle class="epr-dist-right" cx="0" cy="0" r="14" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                  </g>

                  <text x="250" y="226" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="16" font-weight="700">|Φ+⟩ = (|00⟩ + |11⟩) / √2</text>
                </svg>
              </div>

              <!-- Passo 3: Natureza probabilística -->
              <div class="fund-step-panel" data-step-only="3">
                <svg class="fund-svg" viewBox="0 0 500 270" fill="none" role="img" aria-label="Fluxo probabilístico da operação EPR com ramo de sucesso p e ramo de nova tentativa 1 menos p">
                  <!-- Nó de origem sem card -->
                  <text x="96" y="128" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Operação EPR</text>
                  <text x="96" y="150" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">probabilidade p</text>

                  <!-- Ponto de bifurcação -->
                  <line x1="168" y1="135" x2="194" y2="135" stroke="#0F2647" stroke-width="2.8" stroke-linecap="round" />
                  <circle cx="194" cy="135" r="4.5" fill="#0F2647" />

                  <!-- Ramo Sucesso -->
                  <path d="M 194 135 C 234 135, 238 82, 288 82" stroke="#119949" stroke-width="3.2" stroke-linecap="round" fill="none" />
                  <polygon points="296,82 284,76 284,88" fill="#119949" />

                  <circle cx="322" cy="82" r="14" fill="#119949" />
                  <path d="M 315 82 L 320 87 L 330 76" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
                  <text x="346" y="88" fill="#119949" font-family="Poppins, sans-serif" font-size="19" font-weight="800">Sucesso</text>

                  <!-- Ramo Falha / Nova tentativa -->
                  <path d="M 194 135 C 234 135, 238 182, 288 182" stroke="#C9181E" stroke-width="3.2" stroke-linecap="round" fill="none" />
                  <polygon points="296,182 284,176 284,188" fill="#C9181E" />

                  <circle cx="322" cy="182" r="14" fill="#C9181E" />
                  <path d="M 317 177 L 327 187 M 327 177 L 317 187" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" />
                  <text x="346" y="188" fill="#C9181E" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Nova tentativa</text>

                  <!-- Seta curva estática de retorno para Operação EPR -->
                  <path d="M 388 198 C 388 240, 96 240, 96 172" stroke="#C9181E" stroke-width="2.6" stroke-dasharray="6 5" stroke-linecap="round" fill="none" />
                  <polygon points="96,164 90,176 102,176" fill="#C9181E" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 9: FUNDAMENTOS (COMPARATIVO ANIMADO CLÁSSICO VS QUÂNTICO)
           ========================================================= -->
      <section class="slide slide--light" data-stage="Clássico vs Quântico">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Clássico vs. Quântico</h1>
          </div>
          <span class="page-number">9</span>
        </header>

        <div class="slide-body">
          <div class="cvq-stage">
            <svg class="cvq-svg" viewBox="0 0 960 555" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação animada entre amplificação clássica e repetição quântica com purificação e entanglement swapping">
              <defs>
                <g id="cvq-classic-rack">
                  <rect x="0" y="0" width="130" height="50" rx="5" fill="#FFFFFF" stroke="#000000" stroke-width="2" />
                  <rect x="52" y="28" width="13" height="12" rx="1.5" fill="#000000" />
                  <rect x="70" y="28" width="13" height="12" rx="1.5" fill="#000000" />
                  <circle cx="98" cy="34" r="2.5" fill="#000000" />
                  <circle cx="108" cy="34" r="2.5" fill="#000000" />
                </g>

                <g id="cvq-quantum-rack">
                  <rect x="0" y="0" width="130" height="50" rx="5" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <circle cx="65" cy="25" r="18" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.5" />
                  <circle cx="65" cy="25" r="3" fill="#1649C4" />
                  <ellipse cx="65" cy="25" rx="13" ry="4.8" fill="none" stroke="#1649C4" stroke-width="1.2" />
                  <ellipse cx="65" cy="25" rx="13" ry="4.8" fill="none" stroke="#1649C4" stroke-width="1.2" transform="rotate(60 65 25)" />
                  <ellipse cx="65" cy="25" rx="13" ry="4.8" fill="none" stroke="#1649C4" stroke-width="1.2" transform="rotate(-60 65 25)" />
                </g>
              </defs>

              <!-- (A) COMUNICAÇÃO CLÁSSICA -->
              <g data-step="1">
                <text x="40" y="24" fill="#000000" font-family="Poppins, sans-serif" font-size="17" font-weight="800">(A) Comunicação Clássica</text>

                <circle cx="50" cy="48" r="10" fill="#000000" />
                <text x="50" y="52" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">A.1</text>
                <text x="68" y="53" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Transmissor A</text>
                <g transform="translate(45, 62)">
                  <use href="#cvq-classic-rack" />
                </g>

                <!-- Onda atenuando -->
                <path d="M 175 87 C 185 74, 195 74, 205 87 C 215 100, 225 100, 235 87 C 245 76, 255 76, 265 87 C 275 98, 285 98, 295 87 C 305 78, 315 78, 325 87 C 335 96, 345 96, 355 87 C 365 81, 375 81, 385 87 C 395 93, 405 93, 415 87"
                      fill="none" stroke="#000000" stroke-width="1.6" />
                <text x="295" y="66" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Atenuação de sinal</text>

                <circle cx="420" cy="48" r="10" fill="#000000" />
                <text x="420" y="52" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">A.2</text>
                <text x="438" y="53" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Amplificador Óptico</text>
                <g transform="translate(415, 62)">
                  <rect x="0" y="0" width="130" height="50" rx="5" fill="#FFFFFF" stroke="#000000" stroke-width="2" />
                  <polygon points="44,11 44,39 88,25" fill="#F2F4F8" stroke="#000000" stroke-width="2" />
                </g>

                <!-- Onda amplificada animada -->
                <path class="q-link-flow" d="M 545 87 C 555 68, 565 68, 575 87 C 585 106, 595 106, 605 87 C 615 68, 625 68, 635 87 C 645 106, 655 106, 665 87 C 675 68, 685 68, 695 87 C 705 106, 715 106, 725 87 C 735 68, 745 68, 755 87 C 765 106, 775 106, 780 87"
                      fill="none" stroke="#000000" stroke-width="3.6" />
                <text x="662" y="58" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Sinal amplificado</text>

                <circle cx="785" cy="48" r="10" fill="#000000" />
                <text x="785" y="52" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">A.3</text>
                <text x="803" y="53" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Receptor B</text>
                <g transform="translate(780, 62)">
                  <use href="#cvq-classic-rack" />
                </g>
              </g>

              <line x1="40" y1="132" x2="920" y2="132" stroke="#4B72C4" stroke-width="1.4" stroke-dasharray="6 6" />

              <!-- (B) COMUNICAÇÃO QUÂNTICA - ETAPA 1 -->
              <g data-step="2">
                <text x="40" y="156" fill="#1649C4" font-family="Poppins, sans-serif" font-size="17" font-weight="800">(B) Comunicação Quântica</text>
                <text x="40" y="178" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Etapa 1: Distribuição de pares EPR locais e purificação contra ruído</text>

                <circle cx="50" cy="206" r="10" fill="#1649C4" />
                <text x="50" y="210" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">B.1</text>
                <text x="68" y="211" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Alice</text>
                <g transform="translate(45, 222)">
                  <use href="#cvq-quantum-rack" />
                </g>

                <line x1="175" y1="247" x2="415" y2="247" stroke="#0F2647" stroke-width="2.4" />
                <text x="295" y="266" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">Canal físico</text>
                <path class="q-link-flow" d="M 175 230 C 220 196, 370 196, 415 230" fill="none" stroke="#1649C4" stroke-width="3" />
                <text x="295" y="196" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="14" font-weight="800">Par EPR + Purificação</text>

                <circle cx="420" cy="206" r="10" fill="#1649C4" />
                <text x="420" y="210" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">B.2</text>
                <text x="438" y="211" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Repetidor R1</text>
                <g transform="translate(415, 222)">
                  <use href="#cvq-quantum-rack" />
                </g>

                <line x1="545" y1="247" x2="780" y2="247" stroke="#0F2647" stroke-width="2.4" />
                <text x="662" y="266" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">Canal físico</text>
                <path class="q-link-flow" d="M 545 230 C 590 196, 735 196, 780 230" fill="none" stroke="#1649C4" stroke-width="3" />
                <text x="662" y="196" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="14" font-weight="800">Par EPR + Purificação</text>

                <text x="795" y="211" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Bob</text>
                <g transform="translate(780, 222)">
                  <use href="#cvq-quantum-rack" />
                </g>
              </g>

              <!-- (B) COMUNICAÇÃO QUÂNTICA - ETAPA 2 -->
              <g data-step="3">
                <line x1="40" y1="288" x2="920" y2="288" stroke="#7A9CE0" stroke-width="1.2" stroke-dasharray="5 5" />
                <text x="40" y="312" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Etapa 2: Troca de entrelaçamento (swapping) e enlace EPR fim a fim</text>

                <text x="68" y="340" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Alice</text>
                <g transform="translate(45, 352)">
                  <use href="#cvq-quantum-rack" />
                </g>

                <line x1="175" y1="377" x2="415" y2="377" stroke="#0F2647" stroke-width="2.2" />

                <circle cx="420" cy="336" r="10" fill="#1649C4" />
                <text x="420" y="340" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">B.3</text>
                <text x="438" y="341" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Repetidor R1</text>
                <g transform="translate(415, 352)">
                  <use href="#cvq-quantum-rack" />
                </g>
                <text x="480" y="424" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="14" font-weight="800">Entanglement Swapping</text>

                <line x1="545" y1="377" x2="780" y2="377" stroke="#0F2647" stroke-width="2.2" />

                <text x="795" y="340" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Bob</text>
                <g transform="translate(780, 352)">
                  <use href="#cvq-quantum-rack" />
                </g>

                <!-- Enlace EPR fim a fim animado -->
                <path class="q-link-flow" d="M 110 404 C 110 498, 845 498, 845 404" fill="none" stroke="#119949" stroke-width="3.8" />
                <circle cx="290" cy="524" r="10" fill="#119949" />
                <text x="290" y="528" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">B.4</text>
                <text x="308" y="529" fill="#119949" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Enlace EPR fim a fim estabelecido entre Alice e Bob</text>
              </g>
            </svg>
          </div>
        </div>
      </section>
`);
