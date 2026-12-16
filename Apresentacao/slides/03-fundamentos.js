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
                  <rect x="24" y="84" width="126" height="90" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <circle cx="38" cy="95" r="2.6" fill="#119949" />
                  <circle cx="47" cy="95" r="2.6" fill="#1649C4" />
                  <rect x="112" y="92" width="12" height="5.5" rx="1.5" fill="#0F2647" />
                  <rect x="128" y="92" width="12" height="5.5" rx="1.5" fill="#7A9CE0" />
                  <rect x="148" y="119" width="6" height="14" rx="2" fill="#0F2647" />
                  <!-- Espaço de memória -->
                  <circle cx="87" cy="118" r="20" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2" stroke-dasharray="4 3" />
                  <!-- Interface de rede na base -->
                  <rect x="34" y="148" width="106" height="17" rx="3.5" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.6" />
                  <rect x="40" y="152" width="9" height="9" rx="1.5" fill="#0F2647" />
                  <rect x="53" y="152" width="9" height="9" rx="1.5" fill="#0F2647" />
                  <rect x="66" y="152" width="9" height="9" rx="1.5" fill="#0F2647" />
                  <rect x="79" y="152" width="9" height="9" rx="1.5" fill="#0F2647" />
                  <circle cx="118" cy="156.5" r="2.8" fill="#119949" />
                  <circle cx="129" cy="156.5" r="2.8" fill="#1649C4" />

                  <!-- Dispositivo de Rede Quântico: Bob -->
                  <text x="413" y="72" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Bob</text>
                  <rect x="350" y="84" width="126" height="90" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <circle cx="462" cy="95" r="2.6" fill="#119949" />
                  <circle cx="453" cy="95" r="2.6" fill="#1649C4" />
                  <rect x="360" y="92" width="12" height="5.5" rx="1.5" fill="#7A9CE0" />
                  <rect x="376" y="92" width="12" height="5.5" rx="1.5" fill="#0F2647" />
                  <rect x="346" y="119" width="6" height="14" rx="2" fill="#0F2647" />
                  <!-- Espaço de memória -->
                  <circle cx="413" cy="118" r="20" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2" stroke-dasharray="4 3" />
                  <!-- Interface de rede na base -->
                  <rect x="360" y="148" width="106" height="17" rx="3.5" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.6" />
                  <rect x="366" y="152" width="9" height="9" rx="1.5" fill="#0F2647" />
                  <rect x="379" y="152" width="9" height="9" rx="1.5" fill="#0F2647" />
                  <rect x="392" y="152" width="9" height="9" rx="1.5" fill="#0F2647" />
                  <rect x="405" y="152" width="9" height="9" rx="1.5" fill="#0F2647" />
                  <circle cx="444" cy="156.5" r="2.8" fill="#119949" />
                  <circle cx="455" cy="156.5" r="2.8" fill="#1649C4" />

                  <!-- Fonte EPR central (achatada estilo rack) -->
                  <text x="250" y="90" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Fonte EPR</text>
                  <rect x="206" y="102" width="88" height="48" rx="9" fill="#0F2647" />
                  <circle cx="218" cy="113" r="2.3" fill="#119949" />
                  <circle cx="225" cy="113" r="2.3" fill="#7A9CE0" />
                  <polygon points="250,111 266,126 250,141 234,126" fill="none" stroke="#7A9CE0" stroke-width="2" />
                  <circle cx="250" cy="126" r="4" fill="#FFFFFF" />

                  <!-- Bolinhas (par EPR) viajando da Fonte para Alice e Bob -->
                  <g transform="translate(250, 118)">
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
           SLIDE 9: FUNDAMENTOS (REDES QUÂNTICAS / TROCA DE ENTRELAÇAMENTO)
           ========================================================= -->
      <section class="slide slide--light" data-stage="Redes Quânticas">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Redes Quânticas</h1>
          </div>
          <span class="page-number">9</span>
        </header>

        <div class="slide-body">
          <div class="cvq-stage">
            <svg class="cvq-svg" viewBox="0 0 960 540" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação progressiva entre amplificação clássica e troca de entrelaçamento em redes quânticas">
              <defs>
                <!-- Dispositivo de rede clássico -->
                <g id="cvq-classic-node">
                  <rect x="0" y="0" width="130" height="66" rx="9" fill="#FFFFFF" stroke="#000000" stroke-width="2.4" />
                  <circle cx="14" cy="11" r="2.5" fill="#119949" />
                  <circle cx="23" cy="11" r="2.5" fill="#000000" />
                  <rect x="94" y="8.5" width="12" height="5" rx="1.5" fill="#000000" />
                  <rect x="110" y="8.5" width="12" height="5" rx="1.5" fill="#94A3B8" />
                  <rect x="10" y="42" width="110" height="16" rx="3" fill="#F2F4F8" stroke="#000000" stroke-width="1.6" />
                  <rect x="16" y="46" width="9" height="8" rx="1.5" fill="#000000" />
                  <rect x="29" y="46" width="9" height="8" rx="1.5" fill="#000000" />
                  <rect x="42" y="46" width="9" height="8" rx="1.5" fill="#000000" />
                  <rect x="55" y="46" width="9" height="8" rx="1.5" fill="#000000" />
                  <circle cx="98" cy="50" r="2.6" fill="#119949" />
                  <circle cx="109" cy="50" r="2.6" fill="#000000" />
                </g>

                <!-- Dispositivo de rede quântico (1 memória) -->
                <g id="cvq-quantum-node">
                  <rect x="0" y="0" width="130" height="78" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.5" />
                  <circle cx="14" cy="11" r="2.5" fill="#119949" />
                  <circle cx="23" cy="11" r="2.5" fill="#1649C4" />
                  <rect x="94" y="8.5" width="12" height="5" rx="1.5" fill="#0F2647" />
                  <rect x="110" y="8.5" width="12" height="5" rx="1.5" fill="#7A9CE0" />
                  <circle cx="65" cy="29" r="17" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="4 3" />
                  <rect x="10" y="54" width="110" height="16" rx="3" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.6" />
                  <rect x="16" y="58" width="9" height="8" rx="1.5" fill="#0F2647" />
                  <rect x="29" y="58" width="9" height="8" rx="1.5" fill="#0F2647" />
                  <rect x="42" y="58" width="9" height="8" rx="1.5" fill="#0F2647" />
                  <rect x="55" y="58" width="9" height="8" rx="1.5" fill="#0F2647" />
                  <circle cx="98" cy="62" r="2.6" fill="#119949" />
                  <circle cx="109" cy="62" r="2.6" fill="#1649C4" />
                </g>
              </defs>

              <!-- =======================================================
                   COMUNICAÇÃO CLÁSSICA
                   ======================================================= -->
              <g data-step="1">
                <text x="40" y="26" fill="#000000" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Comunicação Clássica</text>

                <!-- Alice (Transmissor) -->
                <text x="45" y="54" fill="#000000" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Alice</text>
                <g transform="translate(45, 64)">
                  <use href="#cvq-classic-node" />
                  <rect x="128" y="26" width="6" height="14" rx="2" fill="#000000" />
                </g>

                <!-- Bob (Receptor) -->
                <text x="780" y="54" fill="#000000" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Bob</text>
                <g transform="translate(780, 64)">
                  <use href="#cvq-classic-node" />
                  <rect x="-4" y="26" width="6" height="14" rx="2" fill="#000000" />
                </g>

                <!-- Passo 1: Sinal enfraquecendo e parando no meio -->
                <g data-step-only="1">
                  <line x1="179" y1="95" x2="776" y2="95" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="6 6" />
                  <path d="M 180 95 C 192 73, 204 73, 216 95 C 228 117, 240 117, 252 95 C 264 77, 276 77, 288 95 C 300 111, 312 111, 324 95 C 336 83, 348 83, 360 95 C 372 104, 384 104, 396 95 C 408 89, 420 89, 432 95 C 444 99, 456 99, 468 95"
                        fill="none" stroke="#000000" stroke-width="2.8" stroke-linecap="round" />
                  <line x1="468" y1="84" x2="484" y2="106" stroke="#C9181E" stroke-width="3.2" stroke-linecap="round" />
                  <line x1="484" y1="84" x2="468" y2="106" stroke="#C9181E" stroke-width="3.2" stroke-linecap="round" />
                  <text x="478" y="64" text-anchor="middle" fill="#C9181E" font-family="Poppins, sans-serif" font-size="14.5" font-weight="700">Sinal atenua e não chega a Bob</text>
                </g>
              </g>

              <!-- Passo 2: Amplificador Óptico permite chegar em Bob -->
              <g data-step="2">
                <!-- Onda atenuada até o amplificador -->
                <path d="M 180 95 C 190 77, 200 77, 210 95 C 220 113, 230 113, 240 95 C 250 81, 260 81, 270 95 C 280 108, 290 108, 300 95 C 310 85, 320 85, 330 95 C 340 103, 350 103, 360 95 C 370 89, 380 89, 390 95 C 400 99, 408 99, 415 95"
                      fill="none" stroke="#000000" stroke-width="2" />
                <text x="295" y="70" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Atenuação</text>

                <!-- Amplificador Óptico -->
                <text x="415" y="54" fill="#000000" font-family="Poppins, sans-serif" font-size="15" font-weight="700">Amplificador</text>
                <g transform="translate(415, 64)">
                  <rect x="0" y="0" width="130" height="66" rx="9" fill="#FFFFFF" stroke="#000000" stroke-width="2.4" />
                  <circle cx="14" cy="12" r="2.6" fill="#119949" />
                  <polygon points="48,18 48,48 86,33" fill="#F2F4F8" stroke="#000000" stroke-width="2.2" stroke-linejoin="round" />
                  <rect x="-4" y="26" width="6" height="14" rx="2" fill="#000000" />
                  <rect x="128" y="26" width="6" height="14" rx="2" fill="#000000" />
                </g>

                <!-- Onda amplificada chegando a Bob -->
                <path class="q-link-flow" d="M 549 95 C 559 73, 569 73, 579 95 C 589 117, 599 117, 609 95 C 619 73, 629 73, 639 95 C 649 117, 659 117, 669 95 C 679 73, 689 73, 699 95 C 709 117, 719 117, 729 95 C 739 73, 749 73, 759 95 C 767 112, 773 112, 778 95"
                      fill="none" stroke="#000000" stroke-width="3.4" />
                <text x="662" y="70" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="700">Sinal amplificado</text>
              </g>

              <line x1="40" y1="168" x2="920" y2="168" stroke="#4B72C4" stroke-width="1.5" stroke-dasharray="6 6" />

              <!-- =======================================================
                   COMUNICAÇÃO QUÂNTICA
                   ======================================================= -->
              <g data-step="3">
                <text x="40" y="202" fill="#1649C4" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Comunicação Quântica</text>

                <!-- Canais físicos estáticos -->
                <line x1="179" y1="293" x2="411" y2="293" stroke="#94A3B8" stroke-width="3.5" />
                <line x1="549" y1="293" x2="776" y2="293" stroke="#94A3B8" stroke-width="3.5" />

                <!-- Alice -->
                <text x="45" y="254" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Alice</text>
                <g transform="translate(45, 264)">
                  <use href="#cvq-quantum-node" />
                  <rect x="128" y="34" width="6" height="14" rx="2" fill="#0F2647" />
                </g>

                <!-- Repetidor R1 (2 memórias + interface de rede) -->
                <text x="415" y="254" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Repetidor R1</text>
                <g transform="translate(415, 264)">
                  <rect x="0" y="0" width="130" height="78" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.5" />
                  <circle cx="14" cy="11" r="2.5" fill="#119949" />
                  <circle cx="23" cy="11" r="2.5" fill="#1649C4" />
                  <rect x="94" y="8.5" width="12" height="5" rx="1.5" fill="#0F2647" />
                  <rect x="110" y="8.5" width="12" height="5" rx="1.5" fill="#7A9CE0" />
                  <rect x="-4" y="34" width="6" height="14" rx="2" fill="#0F2647" />
                  <rect x="128" y="34" width="6" height="14" rx="2" fill="#0F2647" />
                  <!-- 2 soquetes de memória em R1 -->
                  <circle cx="37" cy="29" r="16" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="4 3" />
                  <circle cx="93" cy="29" r="16" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="4 3" />
                  <!-- Interface de rede na base -->
                  <rect x="10" y="54" width="110" height="16" rx="3" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.6" />
                  <rect x="16" y="58" width="9" height="8" rx="1.5" fill="#0F2647" />
                  <rect x="29" y="58" width="9" height="8" rx="1.5" fill="#0F2647" />
                  <rect x="42" y="58" width="9" height="8" rx="1.5" fill="#0F2647" />
                  <rect x="55" y="58" width="9" height="8" rx="1.5" fill="#0F2647" />
                  <circle cx="98" cy="62" r="2.6" fill="#119949" />
                  <circle cx="109" cy="62" r="2.6" fill="#1649C4" />
                </g>

                <!-- Bob -->
                <text x="780" y="254" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Bob</text>
                <g transform="translate(780, 264)">
                  <use href="#cvq-quantum-node" />
                  <rect x="-4" y="34" width="6" height="14" rx="2" fill="#0F2647" />
                </g>

                <!-- Qubits (bolinhas) nas memórias de Alice e Bob -->
                <circle cx="110" cy="293" r="11.5" fill="#1649C4" stroke="#0F2647" stroke-width="2" />
                <circle cx="845" cy="293" r="11.5" fill="#1649C4" stroke="#0F2647" stroke-width="2" />

                <!-- Passo 3: Pares EPR locais (bolinhas de R1 ativas em azul + cordinhas) -->
                <g data-step-only="3">
                  <circle cx="452" cy="293" r="11.5" fill="#1649C4" stroke="#0F2647" stroke-width="2" />
                  <circle cx="508" cy="293" r="11.5" fill="#1649C4" stroke="#0F2647" stroke-width="2" />
                  <path class="q-link-flow" d="M 122 286 C 190 220, 372 220, 440 286" fill="none" stroke="#1649C4" stroke-width="3.2" />
                  <path class="q-link-flow" d="M 520 286 C 588 220, 765 220, 833 286" fill="none" stroke="#1649C4" stroke-width="3.2" />
                  <text x="281" y="226" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">Par EPR + Purificação</text>
                  <text x="676" y="226" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">Par EPR + Purificação</text>
                </g>
              </g>

              <!-- Passo 4: Interação em R1 (Swapping) consome os qubits de R1 (cinza) e gera o enlace fim a fim -->
              <g data-step="4">
                <!-- Interação entre as duas bolinhas dentro de R1 (agora consumidas em cinza) -->
                <line x1="464" y1="293" x2="496" y2="293" stroke="#F47A1F" stroke-width="3.6" stroke-linecap="round" />
                <circle class="q-pulse-ring" cx="480" cy="293" r="28" stroke="#F47A1F" stroke-width="2.2" fill="none" />
                <circle cx="452" cy="293" r="11.5" fill="#CBD5E1" stroke="#475569" stroke-width="2" />
                <circle cx="508" cy="293" r="11.5" fill="#CBD5E1" stroke="#475569" stroke-width="2" />
                <text x="480" y="366" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Entanglement Swapping</text>

                <!-- Grande enlace EPR fim a fim entre a bolinha de Alice e a bolinha de Bob -->
                <path class="q-link-flow" d="M 110 307 C 110 472, 845 472, 845 307" fill="none" stroke="#119949" stroke-width="4" />
                <text x="480" y="468" text-anchor="middle" fill="#119949" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Enlace EPR fim a fim estabelecido entre Alice e Bob</text>
              </g>
            </svg>
          </div>
        </div>
      </section>
`);
