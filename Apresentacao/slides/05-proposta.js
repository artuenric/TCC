window.DECK_SECTIONS = window.DECK_SECTIONS || [];
window.DECK_SECTIONS.push(`
      <!-- =========================================================
           SLIDE 13: PROPOSTA — ARQUITETURA GERAL DO QUANTUMNET
           ========================================================= -->
      <section class="slide slide--white" data-stage="Proposta">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Proposta: QuantumNet</h1>
          </div>
          <span class="page-number">13</span>
        </header>

        <div class="slide-body">
          <div class="prop-overview-stack">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Dois eixos complementares:</strong> uma pilha explícita de cinco camadas funcionais sustentada por cinco módulos estruturais transversais.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Inspiração no QIRG:</strong> separa sinalização clássica de estados quânticos e requisitos de aplicação conforme as <span class="rfc-code">RFCs 9340</span> e <span class="rfc-code">9583</span>.
                </span>
              </li>
            </ul>

            <div class="prop-overview-visual" data-step="1">
              <svg class="prop-overview-svg" viewBox="0 0 880 370" fill="none" role="img" aria-label="Visão geral da arquitetura do QuantumNet: pilha de cinco camadas à esquerda separada por linha pontilhada dos cinco módulos transversais à direita">
                <!-- Coluna esquerda: Pilha de 5 Camadas -->
                <text x="210" y="24" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Pilha de 5 Camadas</text>

                <rect x="20" y="42" width="380" height="54" rx="8" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.4" />
                <text x="38" y="66" fill="#1649C4" font-family="Poppins, sans-serif" font-size="17" font-weight="800">5. Aplicação</text>
                <text x="38" y="86" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="500">E91, reserva e requisitos de usuário</text>

                <rect x="20" y="106" width="380" height="54" rx="8" fill="#4CE4EE" stroke="#083344" stroke-width="1.8" />
                <text x="38" y="130" fill="#083344" font-family="Poppins, sans-serif" font-size="17" font-weight="800">4. Transporte</text>
                <text x="38" y="150" fill="#083344" font-family="Poppins, sans-serif" font-size="13.5" font-weight="600">Teletransporte e requisições fim a fim</text>

                <rect x="20" y="170" width="380" height="54" rx="8" fill="#6CE663" stroke="#0A361A" stroke-width="1.8" />
                <text x="38" y="194" fill="#0A361A" font-family="Poppins, sans-serif" font-size="17" font-weight="800">3. Rede</text>
                <text x="38" y="214" fill="#0A361A" font-family="Poppins, sans-serif" font-size="13.5" font-weight="600">Roteamento e entanglement swapping</text>

                <rect x="20" y="234" width="380" height="54" rx="8" fill="#C2D1F0" stroke="#1649C4" stroke-width="1.8" />
                <text x="38" y="258" fill="#1649C4" font-family="Poppins, sans-serif" font-size="17" font-weight="800">2. Enlace</text>
                <text x="38" y="278" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="600">Heralding ECHP e purificação</text>

                <rect x="20" y="298" width="380" height="54" rx="8" fill="#446EC7" />
                <text x="38" y="322" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="17" font-weight="800">1. Física</text>
                <text x="38" y="342" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13.5" font-weight="500">Qubits, EPRs locais, decoerência e TTL</text>

                <!-- Linha pontilhada central diferenciando camadas de módulos -->
                <line x1="440" y1="16" x2="440" y2="356" stroke="#7A9CE0" stroke-width="2.2" stroke-dasharray="6 6" />

                <!-- Coluna direita: 5 Módulos Transversais -->
                <text x="670" y="24" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Módulos Transversais</text>

                <rect x="480" y="48" width="380" height="48" rx="8" fill="#F47A1F" />
                <text x="498" y="70" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">M1 · Configuração</text>
                <text x="498" y="88" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="500">YAML, validação e SimulationConfig</text>

                <rect x="480" y="109" width="380" height="48" rx="8" fill="#C9181E" />
                <text x="498" y="131" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">M2 · Execução</text>
                <text x="498" y="149" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="500">Clock min-heap FIFO e emissão síncrona emit</text>

                <rect x="480" y="170" width="380" height="48" rx="8" fill="#782C9B" />
                <text x="498" y="192" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">M3 · Topologia</text>
                <text x="498" y="210" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="500">Grafo NetworkX, nós Host e modelos de ruído</text>

                <rect x="480" y="231" width="380" height="48" rx="8" fill="#119949" />
                <text x="498" y="253" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">M4 · Controle</text>
                <text x="498" y="271" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="500">Controller, rotas e NetworkContext</text>

                <rect x="480" y="292" width="380" height="48" rx="8" fill="#144DC8" />
                <text x="498" y="314" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">M5 · Quântico</text>
                <text x="498" y="332" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="500">Qubit, Epr, fidelidade escalar e TTL</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 14: CAMADA 1 — CAMADA FÍSICA
           ========================================================= -->
      <section class="slide slide--light" data-stage="CamadaFisica">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">1. Camada Física</h1>
          </div>
          <span class="page-number">14</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Criação, alocação e regeneração de <strong>qubits</strong> com fidelidade e tempo de vida.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Estabelecimento inicial e armazenamento local de <strong>pares EPR</strong>.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Modelos de erro, <strong>decoerência temporal</strong> e descarte por <strong>TTL</strong>.
                </span>
              </li>
            </ul>

            <div class="prop-visual">
              <svg class="prop-svg" viewBox="0 0 540 312" fill="none" role="img" aria-label="Nó de rede quântico em perspectiva 3D com cinco espaços de memória, alocação de qubits, enlace EPR animado em q5 e decoerência até descarte por TTL">
                <defs>
                  <linearGradient id="physEprFadeGrad" x1="394" y1="166" x2="536" y2="166" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#1649C4" stop-opacity="1" />
                    <stop offset="55%" stop-color="#1649C4" stop-opacity="0.7" />
                    <stop offset="100%" stop-color="#1649C4" stop-opacity="0" />
                  </linearGradient>
                </defs>

                <!-- Rótulo do nó -->
                <text x="242" y="42" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="18" font-weight="800">Nó de Rede Quântico</text>

                <!-- Faces 3D traseiras com cantos arredondados iguais à face frontal -->
                <path d="M 32 88 L 54 68 A 14 14 0 0 1 64 64 L 444 64 A 14 14 0 0 1 454 68 L 432 88 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2.6" stroke-linejoin="round" />
                <path d="M 432 88 L 454 68 A 14 14 0 0 1 458 78 L 458 220 A 14 14 0 0 1 454 230 L 432 250 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2.6" stroke-linejoin="round" />

                <!-- Chassi frontal do hardware com 5 espaços de memória -->
                <rect x="28" y="84" width="408" height="170" rx="14" fill="#FFFFFF" stroke="#1649C4" stroke-width="3" />
                <!-- Linha transversal superior -->
                <line x1="28" y1="118" x2="436" y2="118" stroke="#C2D1F0" stroke-width="2" />
                <!-- Botão superior + LEDs -->
                <rect x="44" y="94" width="22" height="14" rx="4" fill="#0F2647" />
                <circle cx="55" cy="101" r="3.2" fill="#FFFFFF" />
                <circle cx="78" cy="101" r="3.4" fill="#119949" />
                <circle cx="91" cy="101" r="3.4" fill="#1649C4" />
                <!-- Selo quântico no topo direito -->
                <g transform="translate(362, 101)" stroke="#1649C4" stroke-width="1.4" fill="none">
                  <ellipse cx="0" cy="0" rx="10" ry="3.8" />
                  <ellipse cx="0" cy="0" rx="10" ry="3.8" transform="rotate(60)" />
                  <ellipse cx="0" cy="0" rx="10" ry="3.8" transform="rotate(120)" />
                  <circle cx="0" cy="0" r="1.8" fill="#1649C4" stroke="none" />
                </g>
                <rect x="382" y="97.5" width="16" height="7" rx="2" fill="#0F2647" />
                <rect x="403" y="97.5" width="16" height="7" rx="2" fill="#7A9CE0" />
                <!-- Porta de enlace na mesma perspectiva da face lateral 3D -->
                <polygon points="443,146 452,138 452,162 443,170" fill="#0F2647" stroke="#0F2647" stroke-width="1.5" stroke-linejoin="round" />

                <!-- 5 espaços vazios de memória quântica -->
                <circle cx="88" cy="166" r="24" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2.2" stroke-dasharray="4 3" />
                <circle cx="160" cy="166" r="24" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2.2" stroke-dasharray="4 3" />
                <circle cx="232" cy="166" r="24" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2.2" stroke-dasharray="4 3" />
                <circle cx="304" cy="166" r="24" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2.2" stroke-dasharray="4 3" />
                <circle cx="376" cy="166" r="24" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="2.2" stroke-dasharray="4 3" />

                <!-- Interface de rede na base com entradas de cabos -->
                <rect x="46" y="218" width="372" height="22" rx="4.5" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.8" />
                <rect x="56" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="73" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="90" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="107" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="124" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="141" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="158" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="175" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="192" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <rect x="209" y="224" width="11" height="10" rx="2" fill="#0F2647" />
                <circle cx="386" cy="229" r="3.4" fill="#119949" />
                <circle cx="401" cy="229" r="3.4" fill="#1649C4" />

                <!-- Passo 1: 5 qubits alocados nos espaços 1 a 5 -->
                <g data-step-only="1">
                  <g class="phys-qubit-pop phys-qubit-pop--1">
                    <circle cx="88" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                    <text x="88" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q1</text>
                  </g>
                  <g class="phys-qubit-pop phys-qubit-pop--2">
                    <circle cx="160" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                    <text x="160" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q2</text>
                  </g>
                  <g class="phys-qubit-pop phys-qubit-pop--3">
                    <circle cx="232" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                    <text x="232" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q3</text>
                  </g>
                  <g class="phys-qubit-pop phys-qubit-pop--4">
                    <circle cx="304" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                    <text x="304" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q4</text>
                  </g>
                  <g class="phys-qubit-pop phys-qubit-pop--5">
                    <circle cx="376" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                    <text x="376" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q5</text>
                  </g>
                </g>

                <!-- Passo 2: q5 emaranhado com campo de força pulsante e linha EPR animada -->
                <g data-step-only="2">
                  <circle cx="88" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                  <text x="88" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q1</text>
                  <circle cx="160" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                  <text x="160" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q2</text>
                  <circle cx="232" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                  <text x="232" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q3</text>
                  <circle cx="304" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.2" />
                  <text x="304" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q4</text>

                  <!-- Linha pontilhada animada saindo de q5 e perdendo opacidade -->
                  <line class="phys-epr-line-flow" x1="394" y1="166" x2="536" y2="166" stroke="url(#physEprFadeGrad)" stroke-width="3.6" stroke-dasharray="7 6" stroke-linecap="round" />
                  <text x="492" y="148" text-anchor="middle" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="12" font-weight="800">EPR</text>

                  <!-- Campo de força pulsante em volta de q5 -->
                  <circle class="phys-epr-aura" cx="376" cy="166" r="24" stroke="#4B72C4" stroke-width="2.6" fill="none" />
                  <circle class="phys-qubit-epr-blink" cx="376" cy="166" r="18" fill="#1649C4" stroke="#0F2647" stroke-width="2.4" />
                  <text x="376" y="171" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800">q5</text>
                </g>

                <!-- Passo 3: Decoerência (azul -> amarelo -> vermelho -> cinza -> some) sem linha EPR -->
                <g data-step-only="3">
                  <circle class="phys-qubit-decoh" cx="88" cy="166" r="18" stroke-width="2.2" />
                  <circle class="phys-qubit-decoh phys-qubit-decoh--2" cx="160" cy="166" r="18" stroke-width="2.2" />
                  <circle class="phys-qubit-decoh phys-qubit-decoh--3" cx="232" cy="166" r="18" stroke-width="2.2" />
                  <circle class="phys-qubit-decoh phys-qubit-decoh--4" cx="304" cy="166" r="18" stroke-width="2.2" />
                  <circle class="phys-qubit-decoh phys-qubit-decoh--5" cx="376" cy="166" r="18" stroke-width="2.2" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 15: CAMADA 2 — CAMADA DE ENLACE
           ========================================================= -->
      <section class="slide slide--white" data-stage="CamadaEnlace">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">2. Camada de Enlace</h1>
          </div>
          <span class="page-number">15</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Enlaces confiáveis</strong> entre vizinhos consumindo qubits.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Aciona o protocolo <strong>ECHP</strong> (<em>Entanglement Control and Heralding Protocol</em>).
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Oferece serviços de <strong>purificação</strong>.
                </span>
              </li>
            </ul>

            <div class="prop-visual">
              <svg class="prop-svg" viewBox="0 0 540 360" fill="none" role="img" aria-label="Três dispositivos R1, R2 e R3 conectados por canal físico na Camada de Enlace com pareamento ECHP e purificação">
                <!-- Canal físico (linha preta única) presente nos passos 1 e 2; oculto na purificação (passo 3) -->
                <g data-step-range="1-2">
                  <line x1="115" y1="248" x2="255" y2="112" stroke="#000000" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="285" y1="112" x2="425" y2="248" stroke="#000000" stroke-width="2.6" stroke-linecap="round" />
                </g>

                <!-- Passo 1: Rótulos de canal físico -->
                <g data-step-only="1">
                  <text x="166" y="162" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" transform="rotate(-44 166 162)">Canal físico</text>
                  <text x="374" y="162" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" transform="rotate(44 374 162)">Canal físico</text>
                </g>

                <!-- Passo 2: ECHP (pares EPR pontilhados no canal ao mesmo tempo que a piscada dos qubits) -->
                <g data-step-only="2">
                  <line class="echp-line-1 phys-epr-line-flow" x1="115" y1="248" x2="255" y2="112" stroke="#1649C4" stroke-width="4.4" stroke-dasharray="6 5" stroke-linecap="round" />
                  <line class="echp-line-2 phys-epr-line-flow" x1="285" y1="112" x2="425" y2="248" stroke="#1649C4" stroke-width="4.4" stroke-dasharray="6 5" stroke-linecap="round" />
                </g>

                <!-- Passo 3: Purificação (2 pares EPR pontilhados fracos convergem com anel brilhante em 1 par EPR pontilhado forte) -->
                <g data-step-only="3">
                  <!-- Par 1 e 2 fracos no enlace R1-R2 -->
                  <line class="link-purify-weak-top" x1="115" y1="248" x2="255" y2="112" stroke="#4B72C4" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round" />
                  <line class="link-purify-weak-bot" x1="115" y1="248" x2="255" y2="112" stroke="#4B72C4" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round" />
                  <!-- Par forte purificado R1-R2 (pontilhado como par EPR) -->
                  <g class="link-purify-strong">
                    <line x1="115" y1="248" x2="255" y2="112" stroke="#4CE4EE" stroke-width="8" stroke-opacity="0.55" stroke-dasharray="6 5" stroke-linecap="round" />
                    <line x1="115" y1="248" x2="255" y2="112" stroke="#1649C4" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round" />
                  </g>
                  <!-- Anel brilhante no meio de R1-R2 -->
                  <g transform="translate(185, 180)">
                    <circle class="link-purify-ring" cx="0" cy="0" r="18" fill="#FFFFFF" fill-opacity="0.45" stroke="#1649C4" stroke-width="3" />
                  </g>

                  <!-- Par 1 e 2 fracos no enlace R2-R3 -->
                  <line class="link-purify-weak-top" x1="285" y1="112" x2="425" y2="248" stroke="#4B72C4" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round" />
                  <line class="link-purify-weak-bot" x1="285" y1="112" x2="425" y2="248" stroke="#4B72C4" stroke-width="2.4" stroke-dasharray="6 5" stroke-linecap="round" />
                  <!-- Par forte purificado R2-R3 (pontilhado como par EPR) -->
                  <g class="link-purify-strong">
                    <line x1="285" y1="112" x2="425" y2="248" stroke="#4CE4EE" stroke-width="8" stroke-opacity="0.55" stroke-dasharray="6 5" stroke-linecap="round" />
                    <line x1="285" y1="112" x2="425" y2="248" stroke="#1649C4" stroke-width="4" stroke-dasharray="6 5" stroke-linecap="round" />
                  </g>
                  <!-- Anel brilhante no meio de R2-R3 -->
                  <g transform="translate(355, 180)">
                    <circle class="link-purify-ring" cx="0" cy="0" r="18" fill="#FFFFFF" fill-opacity="0.45" stroke="#1649C4" stroke-width="3" />
                  </g>
                </g>

                <!-- Nó 3D 2: R2 (topo centro) -->
                <g transform="translate(188, 36)">
                  <text x="72" y="-21" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15" font-weight="800">R2</text>
                  <path d="M 3 3 L 15 -8 A 8 8 0 0 1 21 -10 L 143 -10 A 8 8 0 0 1 149 -8 L 137 3 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2.2" stroke-linejoin="round" />
                  <path d="M 137 3 L 149 -8 A 8 8 0 0 1 151 -2 L 151 64 A 8 8 0 0 1 149 70 L 137 81 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2.2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="140" height="84" rx="9" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <line x1="0" y1="20" x2="140" y2="20" stroke="#C2D1F0" stroke-width="1.6" />
                  <circle cx="13" cy="10" r="2.4" fill="#119949" />
                  <circle cx="22" cy="10" r="2.4" fill="#1649C4" />
                  <g transform="translate(122, 10)" stroke="#1649C4" stroke-width="1.1" fill="none">
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" />
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" transform="rotate(60)" />
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" transform="rotate(120)" />
                    <circle cx="0" cy="0" r="1.2" fill="#1649C4" stroke="none" />
                  </g>
                  <circle cx="34" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="70" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="106" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="34" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <circle cx="70" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <circle cx="106" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <rect x="12" y="67" width="116" height="10" rx="2.5" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.4" />
                  <rect x="18" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="28" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="38" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="48" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="58" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                </g>

                <!-- Nó 3D 1: R1 (inferior esquerda) -->
                <g transform="translate(22, 242)">
                  <text x="70" y="106" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15" font-weight="800">R1</text>
                  <path d="M 3 3 L 15 -8 A 8 8 0 0 1 21 -10 L 143 -10 A 8 8 0 0 1 149 -8 L 137 3 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2.2" stroke-linejoin="round" />
                  <path d="M 137 3 L 149 -8 A 8 8 0 0 1 151 -2 L 151 64 A 8 8 0 0 1 149 70 L 137 81 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2.2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="140" height="84" rx="9" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <line x1="0" y1="20" x2="140" y2="20" stroke="#C2D1F0" stroke-width="1.6" />
                  <circle cx="13" cy="10" r="2.4" fill="#119949" />
                  <circle cx="22" cy="10" r="2.4" fill="#1649C4" />
                  <g transform="translate(122, 10)" stroke="#1649C4" stroke-width="1.1" fill="none">
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" />
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" transform="rotate(60)" />
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" transform="rotate(120)" />
                    <circle cx="0" cy="0" r="1.2" fill="#1649C4" stroke="none" />
                  </g>
                  <circle cx="34" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="70" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="106" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="34" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <circle cx="70" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <circle cx="106" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <rect x="12" y="67" width="116" height="10" rx="2.5" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.4" />
                  <rect x="18" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="28" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="38" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="48" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="58" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                </g>

                <!-- Nó 3D 3: R3 (inferior direita) -->
                <g transform="translate(364, 242)">
                  <text x="70" y="106" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15" font-weight="800">R3</text>
                  <path d="M 3 3 L 15 -8 A 8 8 0 0 1 21 -10 L 143 -10 A 8 8 0 0 1 149 -8 L 137 3 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2.2" stroke-linejoin="round" />
                  <path d="M 137 3 L 149 -8 A 8 8 0 0 1 151 -2 L 151 64 A 8 8 0 0 1 149 70 L 137 81 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2.2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="140" height="84" rx="9" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <line x1="0" y1="20" x2="140" y2="20" stroke="#C2D1F0" stroke-width="1.6" />
                  <circle cx="13" cy="10" r="2.4" fill="#119949" />
                  <circle cx="22" cy="10" r="2.4" fill="#1649C4" />
                  <g transform="translate(122, 10)" stroke="#1649C4" stroke-width="1.1" fill="none">
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" />
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" transform="rotate(60)" />
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" transform="rotate(120)" />
                    <circle cx="0" cy="0" r="1.2" fill="#1649C4" stroke="none" />
                  </g>
                  <circle cx="34" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="70" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="106" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="34" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <circle cx="70" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <circle cx="106" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <rect x="12" y="67" width="116" height="10" rx="2.5" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.4" />
                  <rect x="18" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="28" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="38" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="48" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="58" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                </g>

                <!-- Passo 2: Piscada em azul e mexidinha simétrica dos qubits conectados (R1-R2 e R2-R3) -->
                <g data-step-only="2">
                  <!-- Qubits conectados do enlace R1 - R2 -->
                  <circle cx="128" cy="287" r="11.2" fill="#F2F4F8" />
                  <circle class="echp-qubit-aura-1" cx="128" cy="287" r="13" stroke="#4CE4EE" stroke-width="2.4" fill="none" />
                  <circle class="echp-qubit-1" cx="128" cy="287" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />

                  <circle cx="222" cy="81" r="11.2" fill="#F2F4F8" />
                  <circle class="echp-qubit-aura-1" cx="222" cy="81" r="13" stroke="#4CE4EE" stroke-width="2.4" fill="none" />
                  <circle class="echp-qubit-1" cx="222" cy="81" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />

                  <!-- Qubits conectados do enlace R2 - R3 -->
                  <circle cx="294" cy="81" r="11.2" fill="#F2F4F8" />
                  <circle class="echp-qubit-aura-2" cx="294" cy="81" r="13" stroke="#4CE4EE" stroke-width="2.4" fill="none" />
                  <circle class="echp-qubit-2" cx="294" cy="81" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />

                  <circle cx="398" cy="287" r="11.2" fill="#F2F4F8" />
                  <circle class="echp-qubit-aura-2" cx="398" cy="287" r="13" stroke="#4CE4EE" stroke-width="2.4" fill="none" />
                  <circle class="echp-qubit-2" cx="398" cy="287" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 16: CAMADA 3 — CAMADA DE REDE
           ========================================================= -->
      <section class="slide slide--light" data-stage="CamadaRede">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">3. Camada de Rede</h1>
          </div>
          <span class="page-number">16</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Coordena a <strong>conectividade</strong> entre nós não adjacentes e calcula a rota.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Orquestra operações de <em>entanglement swapping</em> nos repetidores intermediários.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  A fidelidade resultante e o sucesso da operação usam uma <strong>aproximação simplificada</strong> pelo produto das fidelidades dos pares.
                </span>
              </li>
            </ul>

            <div class="prop-visual">
              <svg class="prop-svg" viewBox="0 0 540 360" fill="none" role="img" aria-label="Camada de Rede com topologia em pentágono de cinco nós, cálculo de rota em barra de progresso, pares EPR locais, entanglement swapping em R1 e enlace fim a fim entre Alice e Bob">
                <!-- Canais físicos abertos (tubos com duas bordas pretas e interior branco) da rede de 5 nós -->
                <g>
                  <!-- Arestas secundárias do grafo (malha / pentágono) -->
                  <line x1="76" y1="175" x2="152" y2="294" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="76" y1="175" x2="152" y2="294" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="152" y1="294" x2="388" y2="294" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="152" y1="294" x2="388" y2="294" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="388" y1="294" x2="464" y2="175" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="388" y1="294" x2="464" y2="175" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="152" y2="294" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="152" y2="294" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="388" y2="294" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="388" y2="294" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />

                  <!-- Rota principal: Alice - R1 - Bob -->
                  <line x1="76" y1="175" x2="270" y2="62" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="76" y1="175" x2="270" y2="62" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="464" y2="175" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="464" y2="175" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                </g>

                <!-- Passo 1: Cálculo da rota (barra de progresso percorrendo Alice -> R1 -> Bob) -->
                <g data-step-only="1">
                  <path class="net-route-progress" d="M 76 175 L 270 62 L 464 175" fill="none" stroke="#1649C4" stroke-width="4.2" stroke-dasharray="449" stroke-dashoffset="449" stroke-linecap="butt" stroke-linejoin="round" />
                  <rect x="150" y="176" width="240" height="26" rx="6" fill="#FFFFFF" fill-opacity="0.92" />
                  <text x="270" y="194" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Cálculo da rota: Alice → R1 → Bob</text>
                </g>

                <!-- Passo 2: Pares EPR locais nos saltos escolhidos -->
                <g data-step-only="2">
                  <line class="phys-epr-line-flow" x1="76" y1="175" x2="270" y2="62" stroke="#1649C4" stroke-width="2.8" stroke-dasharray="6 5" stroke-linecap="round" />
                  <line class="phys-epr-line-flow" x1="270" y1="62" x2="464" y2="175" stroke="#1649C4" stroke-width="2.8" stroke-dasharray="6 5" stroke-linecap="round" />
                  <text x="156" y="106" text-anchor="middle" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" transform="rotate(-30 156 106)">Par EPR</text>
                  <text x="384" y="106" text-anchor="middle" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="800" transform="rotate(30 384 106)">Par EPR</text>
                </g>

                <!-- Nó 3D: Alice (esquerda) -->
                <g transform="translate(32, 147)">
                  <text x="44" y="-16" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Alice</text>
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

                <!-- Nó 3D: R1 (topo centro) -->
                <g transform="translate(226, 34)">
                  <text x="44" y="-16" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R1</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <!-- Nó 3D: Bob (direita) -->
                <g transform="translate(420, 147)">
                  <text x="44" y="-16" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Bob</text>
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

                <!-- Nó 3D: R2 (inferior esquerda) -->
                <g transform="translate(108, 266)">
                  <text x="44" y="74" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R2</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <!-- Nó 3D: R3 (inferior direita) -->
                <g transform="translate(344, 266)">
                  <text x="44" y="74" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R3</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <!-- Passo 2 (sobre R1): Entanglement Swapping -->
                <g data-step-only="2">
                  <line x1="262" y1="64" x2="278" y2="64" stroke="#F47A1F" stroke-width="3" stroke-linecap="round" />
                  <circle class="q-pulse-ring" cx="270" cy="64" r="20" stroke="#F47A1F" stroke-width="2" fill="none" />
                  <rect x="174" y="176" width="192" height="24" rx="6" fill="#FFFFFF" fill-opacity="0.92" />
                  <text x="270" y="193" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Entanglement Swapping</text>
                </g>

                <!-- Passo 3: Qubits de R1 consumidos e enlace EPR fim a fim entre Alice e Bob -->
                <g data-step-only="3">
                  <circle cx="254" cy="64" r="7.5" fill="#CBD5E1" stroke="#475569" stroke-width="1.4" />
                  <circle cx="286" cy="64" r="7.5" fill="#CBD5E1" stroke="#475569" stroke-width="1.4" />
                  <path class="phys-epr-line-flow" d="M 76 186 C 155 246, 385 246, 464 186" fill="none" stroke="#119949" stroke-width="3.6" stroke-dasharray="7 6" stroke-linecap="round" />
                  <rect x="182" y="176" width="176" height="40" rx="6" fill="#FFFFFF" fill-opacity="0.92" />
                  <text x="270" y="193" text-anchor="middle" fill="#119949" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Enlace EPR fim a fim</text>
                  <text x="270" y="211" text-anchor="middle" fill="#0F2647" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">F_fim ≈ F_1 · F_2</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 17: CAMADA 4 — CAMADA DE TRANSPORTE
           ========================================================= -->
      <section class="slide slide--white" data-stage="CamadaTransporte">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">4. Camada de Transporte</h1>
          </div>
          <span class="page-number">17</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Atua sobre pares EPR para prover comunicação <strong>fim a fim</strong>.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Protocolo de <strong>Teletransporte Quântico</strong> com comunicação clássica auxiliar.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Coordena requisições sequenciais de múltiplos EPR com <strong>controle de retentativas</strong>.
                </span>
              </li>
            </ul>

            <div class="prop-visual">
              <svg class="prop-svg" viewBox="0 0 540 360" fill="none" role="img" aria-label="Camada de Transporte sobre a topologia de cinco nós com enlace fim a fim, teletransporte simultâneo em Alice e Bob e múltiplos pares EPR">
                <!-- Canais físicos da topologia em pentágono (igual à Camada de Rede) -->
                <g>
                  <line x1="76" y1="175" x2="152" y2="294" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="76" y1="175" x2="152" y2="294" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="152" y1="294" x2="388" y2="294" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="152" y1="294" x2="388" y2="294" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="388" y1="294" x2="464" y2="175" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="388" y1="294" x2="464" y2="175" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="152" y2="294" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="152" y2="294" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="388" y2="294" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="388" y2="294" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="76" y1="175" x2="270" y2="62" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="76" y1="175" x2="270" y2="62" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="464" y2="175" stroke="#000000" stroke-width="10" stroke-linecap="round" />
                  <line x1="270" y1="62" x2="464" y2="175" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" />
                </g>

                <!-- Nó 3D: Alice (esquerda) -->
                <g transform="translate(32, 147)">
                  <text x="44" y="-16" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Alice</text>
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

                <!-- Nó 3D: R1 (topo centro) -->
                <g transform="translate(226, 34)">
                  <text x="44" y="-16" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R1</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <!-- Nó 3D: Bob (direita) -->
                <g transform="translate(420, 147)">
                  <text x="44" y="-16" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Bob</text>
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

                <!-- Nó 3D: R2 (inferior esquerda) -->
                <g transform="translate(108, 266)">
                  <text x="44" y="74" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R2</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <!-- Nó 3D: R3 (inferior direita) -->
                <g transform="translate(344, 266)">
                  <text x="44" y="74" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">R3</text>
                  <path d="M 2 2 L 10 -6 A 6 6 0 0 1 15 -8 L 91 -8 A 6 6 0 0 1 95 -6 L 86 2 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <path d="M 86 2 L 95 -6 A 6 6 0 0 1 97 -1 L 97 41 A 6 6 0 0 1 95 46 L 86 54 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="88" height="56" rx="7" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                  <line x1="0" y1="14" x2="88" y2="14" stroke="#C2D1F0" stroke-width="1.4" />
                  <circle cx="10" cy="7" r="1.8" fill="#119949" />
                  <circle cx="17" cy="7" r="1.8" fill="#1649C4" />
                  <circle cx="28" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="60" cy="30" r="10.5" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.5" stroke-dasharray="3 2" />
                  <circle cx="28" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <circle cx="60" cy="30" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                  <rect x="10" y="45" width="68" height="7" rx="2" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.2" />
                  <rect x="15" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                  <rect x="23" y="46.8" width="5" height="3.5" rx="0.8" fill="#0F2647" />
                </g>

                <!-- Passo 1: Enlace EPR fim a fim herdado da Camada de Rede -->
                <g data-step-only="1">
                  <path class="phys-epr-line-flow" d="M 76 186 C 155 246, 385 246, 464 186" fill="none" stroke="#119949" stroke-width="3.6" stroke-dasharray="7 6" stroke-linecap="round" />
                  <rect x="182" y="176" width="176" height="24" rx="6" fill="#FFFFFF" fill-opacity="0.92" />
                  <text x="270" y="193" text-anchor="middle" fill="#119949" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Enlace EPR fim a fim</text>
                </g>

                <!-- Passo 2: Teletransporte (azul -> verde simultâneo em Alice e Bob com 1 pulso) -->
                <g data-step-only="2">
                  <path class="phys-epr-line-flow" d="M 76 186 C 155 246, 385 246, 464 186" fill="none" stroke="#1649C4" stroke-width="3.4" stroke-dasharray="7 6" stroke-linecap="round" />
                  <rect x="194" y="176" width="152" height="24" rx="6" fill="#FFFFFF" fill-opacity="0.92" />
                  <text x="270" y="193" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Teletransporte |ψ⟩</text>

                  <circle class="transp-qubit-aura" cx="76" cy="177" r="11" stroke="#119949" stroke-width="2.2" fill="none" />
                  <circle class="transp-qubit-sync" cx="76" cy="177" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />

                  <circle class="transp-qubit-aura" cx="464" cy="177" r="11" stroke="#119949" stroke-width="2.2" fill="none" />
                  <circle class="transp-qubit-sync" cx="464" cy="177" r="7.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.4" />
                </g>

                <!-- Passo 3: Entrega sequencial de vários pares EPR fim a fim -->
                <g data-step-only="3">
                  <path class="transp-pair-1" d="M 76 186 C 155 218, 385 218, 464 186" fill="none" stroke="#119949" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" />
                  <path class="transp-pair-2" d="M 76 186 C 155 242, 385 242, 464 186" fill="none" stroke="#119949" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" />
                  <path class="transp-pair-3" d="M 76 186 C 155 266, 385 266, 464 186" fill="none" stroke="#119949" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round" />
                  <rect x="148" y="168" width="244" height="24" rx="6" fill="#FFFFFF" fill-opacity="0.92" />
                  <text x="270" y="185" text-anchor="middle" fill="#119949" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Múltiplos pares EPR em sequência</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 18: CAMADA 5 — CAMADA DE APLICAÇÃO
           ========================================================= -->
      <section class="slide slide--light" data-stage="CamadaAplicacao">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">5. Camada de Aplicação</h1>
          </div>
          <span class="page-number">18</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Formula requisições de alto nível definindo parâmetros.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Orquestra protocolos de usuário como <strong>QKD</strong> e <strong>reserva de pares</strong>.
                </span>
              </li>
            </ul>

            <div class="prop-visual" data-step="1">
              <svg class="prop-svg" viewBox="0 0 540 360" fill="none" role="img" aria-label="Camada de Aplicação com silhueta de Alice enviando requisições de alto nível ao dispositivo quântico e cartão de parâmetros com QKD, pares EPR, teletransporte para Bob e fidelidade mínima">
                <!-- Linha diagonal conectando o dispositivo ao card de requisições no canto superior direito -->
                <line class="phys-epr-line-flow" x1="266" y1="224" x2="314" y2="176" stroke="#1649C4" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round" />

                <!-- Seta de requisição de Alice até o dispositivo quântico -->
                <line class="phys-epr-line-flow" x1="126" y1="262" x2="170" y2="262" stroke="#1649C4" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round" />
                <polygon points="168,257 177,262 168,267" fill="#1649C4" />

                <!-- Silhueta simples de perfil feminino para Alice (lado esquerdo) -->
                <g transform="translate(36, 198)">
                  <!-- Círculo de perfil limpo -->
                  <circle cx="44" cy="46" r="42" fill="#F2F4F8" stroke="#1649C4" stroke-width="2.4" />
                  <!-- Cabelo feminino (silhueta simples sem rosto) -->
                  <path d="M 27 42 C 25 24, 34 16, 44 16 C 54 16, 63 24, 61 42 L 64 54 C 58 52, 55 48, 54 44 C 50 47, 38 47, 34 44 C 33 48, 30 52, 24 54 Z" fill="#0F2647" />
                  <!-- Cabeça -->
                  <circle cx="44" cy="34" r="11.5" fill="#1649C4" />
                  <!-- Ombros / tronco -->
                  <path d="M 22 76 C 24 59, 33 54, 44 54 C 55 54, 64 59, 66 76 Z" fill="#1649C4" />
                  <text x="44" y="108" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Alice</text>
                </g>

                <!-- Dispositivo Quântico 3D (base centro-esquerda) -->
                <g transform="translate(178, 224)">
                  <path d="M 3 3 L 15 -8 A 8 8 0 0 1 21 -10 L 139 -10 A 8 8 0 0 1 145 -8 L 133 3 Z" fill="#C2D1F0" stroke="#1649C4" stroke-width="2.2" stroke-linejoin="round" />
                  <path d="M 133 3 L 145 -8 A 8 8 0 0 1 147 -2 L 147 64 A 8 8 0 0 1 145 70 L 133 81 Z" fill="#4B72C4" stroke="#1649C4" stroke-width="2.2" stroke-linejoin="round" />
                  <rect x="0" y="0" width="136" height="84" rx="9" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.6" />
                  <line x1="0" y1="20" x2="136" y2="20" stroke="#C2D1F0" stroke-width="1.6" />
                  <circle cx="13" cy="10" r="2.4" fill="#119949" />
                  <circle cx="22" cy="10" r="2.4" fill="#1649C4" />
                  <g transform="translate(118, 10)" stroke="#1649C4" stroke-width="1.1" fill="none">
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" />
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" transform="rotate(60)" />
                    <ellipse cx="0" cy="0" rx="6" ry="2.3" transform="rotate(120)" />
                    <circle cx="0" cy="0" r="1.2" fill="#1649C4" stroke="none" />
                  </g>
                  <circle cx="34" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="68" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="102" cy="45" r="13" fill="#F2F4F8" stroke="#7A9CE0" stroke-width="1.8" stroke-dasharray="3 2" />
                  <circle cx="34" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <circle cx="68" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <circle cx="102" cy="45" r="9.5" fill="#1649C4" stroke="#0F2647" stroke-width="1.6" />
                  <rect x="12" y="67" width="112" height="10" rx="2.5" fill="#F2F4F8" stroke="#1649C4" stroke-width="1.4" />
                  <rect x="18" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="28" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <rect x="38" y="69.5" width="6" height="5" rx="1" fill="#0F2647" />
                  <text x="68" y="106" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="14" font-weight="800">Nó de Aplicação</text>
                </g>

                <!-- Card de aplicações e parâmetros na diagonal (canto superior direito) -->
                <g transform="translate(248, 36)">
                  <rect x="0" y="0" width="272" height="134" rx="12" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.4" />
                  <rect x="0" y="0" width="272" height="34" rx="12" fill="#1649C4" />
                  <rect x="0" y="20" width="272" height="14" fill="#1649C4" />
                  <text x="16" y="22" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13.5" font-weight="800">Requisições da Aplicação</text>

                  <!-- Lista de aplicações e parâmetros -->
                  <text x="16" y="58" fill="#000000" font-family="Poppins, sans-serif" font-size="13" font-weight="700">1. QKD E91 · chave de 128 bits</text>
                  <line x1="16" y1="68" x2="256" y2="68" stroke="#E2E8F0" stroke-width="1.2" />

                  <text x="16" y="88" fill="#000000" font-family="Poppins, sans-serif" font-size="13" font-weight="700">2. Reserva · 10 pares EPR</text>
                  <line x1="16" y1="98" x2="256" y2="98" stroke="#E2E8F0" stroke-width="1.2" />

                  <text x="16" y="118" fill="#000000" font-family="Poppins, sans-serif" font-size="13" font-weight="700">3. Enviar estado |ψ⟩ para Bob</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 19: MÓDULOS ESTRUTURAIS (PILHA + M1 A M5 PROGRESSIVOS)
           ========================================================= -->
      <section class="slide slide--white" data-stage="Modulos1">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Módulos Estruturais</h1>
          </div>
          <span class="page-number">19</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout">
            <div class="mod-accordion">
              <!-- M1 Configuração -->
              <div class="mod-item" data-step="1">
                <div class="mod-header">
                  <span class="mod-badge mod-badge--m1">M1</span>
                  <strong class="mod-title">Configuração</strong>
                  <span class="mod-scope">Todas as 5 camadas</span>
                </div>
                <p class="mod-detail" data-step-only="1">
                  Lê parâmetros em YAML, interface gráfica ou código e valida as configurações da simulação.
                </p>
              </div>

              <!-- M2 Execução -->
              <div class="mod-item" data-step="2">
                <div class="mod-header">
                  <span class="mod-badge mod-badge--m2">M2</span>
                  <strong class="mod-title">Execução</strong>
                  <span class="mod-scope">Todas as 5 camadas</span>
                </div>
                <div class="mod-detail" data-step-only="2">
                  <p class="mod-detail-text">
                    Gerencia o relógio da simulação, agendando eventos e avançando diretamente de evento em evento.
                  </p>
                  <svg class="mod-clock-svg" viewBox="0 0 380 58" fill="none" aria-label="Relógio avançando por saltos entre eventos agendados">
                    <!-- Ícone do relógio -->
                    <circle cx="26" cy="29" r="18" fill="#FFF7ED" stroke="#F47A1F" stroke-width="2.2" />
                    <line x1="26" y1="29" x2="26" y2="19" stroke="#0F2647" stroke-width="2.2" stroke-linecap="round" />
                    <line x1="26" y1="29" x2="34" y2="33" stroke="#F47A1F" stroke-width="2.2" stroke-linecap="round" />
                    <circle cx="26" cy="29" r="2.2" fill="#0F2647" />

                    <!-- Linha do tempo discreta -->
                    <line x1="64" y1="34" x2="356" y2="34" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4 4" />
                    <!-- Saltos curvos entre eventos -->
                    <path d="M 90 26 Q 145 4, 200 26" fill="none" stroke="#F47A1F" stroke-width="2" stroke-dasharray="4 3" />
                    <path d="M 210 26 Q 265 4, 320 26" fill="none" stroke="#F47A1F" stroke-width="2" stroke-dasharray="4 3" />

                    <!-- Eventos t1, t2, t3 -->
                    <circle cx="84" cy="34" r="6" fill="#FFFFFF" stroke="#F47A1F" stroke-width="2.2" />
                    <text x="84" y="52" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">ev₁</text>
                    <circle cx="205" cy="34" r="6" fill="#FFFFFF" stroke="#F47A1F" stroke-width="2.2" />
                    <text x="205" y="52" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">ev₂</text>
                    <circle cx="326" cy="34" r="6" fill="#FFFFFF" stroke="#F47A1F" stroke-width="2.2" />
                    <text x="326" y="52" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">ev₃</text>

                    <!-- Ponto animado saltando de evento em evento -->
                    <circle class="clock-jump-dot" cx="84" cy="34" r="6" fill="#F47A1F" />
                  </svg>
                </div>
              </div>

              <!-- M3 Controle -->
              <div class="mod-item" data-step="3">
                <div class="mod-header">
                  <span class="mod-badge mod-badge--m3">M3</span>
                  <strong class="mod-title">Controle</strong>
                  <span class="mod-scope">Camadas 3 e 4</span>
                </div>
                <p class="mod-detail" data-step-only="3">
                  Calcula as rotas, cria as regras de operação e injeta as configurações nos nós.
                </p>
              </div>

              <!-- M4 Topologia -->
              <div class="mod-item" data-step="4">
                <div class="mod-header">
                  <span class="mod-badge mod-badge--m4">M4</span>
                  <strong class="mod-title">Topologia</strong>
                  <span class="mod-scope">Camadas 1, 2 e 3</span>
                </div>
                <p class="mod-detail" data-step-only="4">
                  Constrói o grafo da rede com nós e canais configuráveis.
                </p>
              </div>

              <!-- M5 Quântico -->
              <div class="mod-item" data-step="5">
                <div class="mod-header">
                  <span class="mod-badge mod-badge--m5">M5</span>
                  <strong class="mod-title">Quântico</strong>
                  <span class="mod-scope">Camadas 1 e 2</span>
                </div>
                <p class="mod-detail" data-step-only="5">
                  Implementa os modelos matemáticos de qubits, pares EPR, decoerência e tempo de vida.
                </p>
              </div>
            </div>

            <div class="prop-visual">
              <svg class="prop-svg" viewBox="0 0 540 380" fill="none" role="img" aria-label="Pilha de 5 camadas do QuantumNet com atuação progressiva dos módulos estruturais M1 a M5">
                <!-- Passo 1: M1 Configuração (trilho igual aos demais para todas as 5 camadas) -->
                <g data-step-only="1">
                  <text x="68" y="42" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">Config. (M1)</text>
                  <path d="M 68 50 L 68 312 L 138 312" fill="none" stroke="#1649C4" stroke-width="2.4" />
                  <line x1="68" y1="72" x2="138" y2="72" stroke="#1649C4" stroke-width="2.4" />
                  <line x1="68" y1="132" x2="138" y2="132" stroke="#1649C4" stroke-width="2.4" />
                  <line x1="68" y1="192" x2="138" y2="192" stroke="#1649C4" stroke-width="2.4" />
                  <line x1="68" y1="252" x2="138" y2="252" stroke="#1649C4" stroke-width="2.4" />
                  <polygon points="136,68 144,72 136,76" fill="#1649C4" />
                  <polygon points="136,128 144,132 136,136" fill="#1649C4" />
                  <polygon points="136,188 144,192 136,196" fill="#1649C4" />
                  <polygon points="136,248 144,252 136,256" fill="#1649C4" />
                  <polygon points="136,308 144,312 136,316" fill="#1649C4" />
                </g>

                <!-- Pilha de 5 camadas (simples e limpa) -->
                <g>
                  <!-- 5. Aplicação -->
                  <rect x="145" y="48" width="250" height="48" rx="8" fill="#FFFFFF" stroke="#0F2647" stroke-width="2.2" />
                  <text x="163" y="77" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">5. Aplicação</text>

                  <!-- 4. Transporte -->
                  <rect x="145" y="108" width="250" height="48" rx="8" fill="#FFFFFF" stroke="#0F2647" stroke-width="2.2" />
                  <text x="163" y="137" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">4. Transporte</text>

                  <!-- 3. Rede -->
                  <rect x="145" y="168" width="250" height="48" rx="8" fill="#FFFFFF" stroke="#0F2647" stroke-width="2.2" />
                  <text x="163" y="197" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">3. Rede</text>

                  <!-- 2. Enlace -->
                  <rect x="145" y="228" width="250" height="48" rx="8" fill="#FFFFFF" stroke="#0F2647" stroke-width="2.2" />
                  <text x="163" y="257" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">2. Enlace</text>

                  <!-- 1. Física -->
                  <rect x="145" y="288" width="250" height="48" rx="8" fill="#FFFFFF" stroke="#0F2647" stroke-width="2.2" />
                  <text x="163" y="317" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">1. Física</text>
                </g>

                <!-- Passo 2: M2 Execução (trilho limpo para todas as 5 camadas) -->
                <g data-step-only="2">
                  <text x="68" y="42" text-anchor="middle" fill="#F47A1F" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">Execução (M2)</text>
                  <path d="M 68 50 L 68 312 L 138 312" fill="none" stroke="#F47A1F" stroke-width="2.4" />
                  <line x1="68" y1="72" x2="138" y2="72" stroke="#F47A1F" stroke-width="2.4" />
                  <line x1="68" y1="132" x2="138" y2="132" stroke="#F47A1F" stroke-width="2.4" />
                  <line x1="68" y1="192" x2="138" y2="192" stroke="#F47A1F" stroke-width="2.4" />
                  <line x1="68" y1="252" x2="138" y2="252" stroke="#F47A1F" stroke-width="2.4" />
                  <polygon points="136,68 144,72 136,76" fill="#F47A1F" />
                  <polygon points="136,128 144,132 136,136" fill="#F47A1F" />
                  <polygon points="136,188 144,192 136,196" fill="#F47A1F" />
                  <polygon points="136,248 144,252 136,256" fill="#F47A1F" />
                  <polygon points="136,308 144,312 136,316" fill="#F47A1F" />
                </g>

                <!-- Passo 3: M3 Controle (Camadas 3 e 4) -->
                <g data-step-only="3">
                  <text x="468" y="106" text-anchor="middle" fill="#782C9B" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">Controle (M3)</text>
                  <path d="M 468 114 L 468 192 L 402 192" fill="none" stroke="#782C9B" stroke-width="2.4" />
                  <line x1="468" y1="132" x2="402" y2="132" stroke="#782C9B" stroke-width="2.4" />
                  <polygon points="404,128 396,132 404,136" fill="#782C9B" />
                  <polygon points="404,188 396,192 404,196" fill="#782C9B" />
                </g>

                <!-- Passo 4: M4 Topologia (Camadas 1, 2 e 3) -->
                <g data-step-only="4">
                  <text x="72" y="168" text-anchor="middle" fill="#119949" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">Topologia (M4)</text>
                  <path d="M 72 176 L 72 312 L 138 312" fill="none" stroke="#119949" stroke-width="2.4" />
                  <line x1="72" y1="192" x2="138" y2="192" stroke="#119949" stroke-width="2.4" />
                  <line x1="72" y1="252" x2="138" y2="252" stroke="#119949" stroke-width="2.4" />
                  <polygon points="136,188 144,192 136,196" fill="#119949" />
                  <polygon points="136,248 144,252 136,256" fill="#119949" />
                  <polygon points="136,308 144,312 136,316" fill="#119949" />
                </g>

                <!-- Passo 5: M5 Quântico (Camadas 1 e 2) -->
                <g data-step-only="5">
                  <text x="468" y="226" text-anchor="middle" fill="#C9181E" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">Quântico (M5)</text>
                  <path d="M 468 234 L 468 312 L 402 312" fill="none" stroke="#C9181E" stroke-width="2.4" />
                  <line x1="468" y1="252" x2="402" y2="252" stroke="#C9181E" stroke-width="2.4" />
                  <polygon points="404,248 396,252 404,256" fill="#C9181E" />
                  <polygon points="404,308 396,312 404,316" fill="#C9181E" />
                </g>

                <!-- Marcadores acumulados dentro das camadas -->
                <g data-step="1">
                  <rect x="292" y="61" width="22" height="22" rx="11" fill="#1649C4" />
                  <text x="303" y="76" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M1</text>
                  <rect x="292" y="121" width="22" height="22" rx="11" fill="#1649C4" />
                  <text x="303" y="136" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M1</text>
                  <rect x="292" y="181" width="22" height="22" rx="11" fill="#1649C4" />
                  <text x="303" y="196" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M1</text>
                  <rect x="292" y="241" width="22" height="22" rx="11" fill="#1649C4" />
                  <text x="303" y="256" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M1</text>
                  <rect x="292" y="301" width="22" height="22" rx="11" fill="#1649C4" />
                  <text x="303" y="316" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M1</text>
                </g>
                <g data-step="2">
                  <rect x="318" y="61" width="22" height="22" rx="11" fill="#F47A1F" />
                  <text x="329" y="76" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M2</text>
                  <rect x="318" y="121" width="22" height="22" rx="11" fill="#F47A1F" />
                  <text x="329" y="136" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M2</text>
                  <rect x="318" y="181" width="22" height="22" rx="11" fill="#F47A1F" />
                  <text x="329" y="196" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M2</text>
                  <rect x="318" y="241" width="22" height="22" rx="11" fill="#F47A1F" />
                  <text x="329" y="256" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M2</text>
                  <rect x="318" y="301" width="22" height="22" rx="11" fill="#F47A1F" />
                  <text x="329" y="316" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M2</text>
                </g>
                <g data-step="3">
                  <rect x="344" y="121" width="22" height="22" rx="11" fill="#782C9B" />
                  <text x="355" y="136" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M3</text>
                  <rect x="344" y="181" width="22" height="22" rx="11" fill="#782C9B" />
                  <text x="355" y="196" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M3</text>
                </g>
                <g data-step="4">
                  <rect x="370" y="181" width="22" height="22" rx="11" fill="#119949" />
                  <text x="381" y="196" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M4</text>
                  <rect x="344" y="241" width="22" height="22" rx="11" fill="#119949" />
                  <text x="355" y="256" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M4</text>
                  <rect x="344" y="301" width="22" height="22" rx="11" fill="#119949" />
                  <text x="355" y="316" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M4</text>
                </g>
                <g data-step="5">
                  <rect x="370" y="241" width="22" height="22" rx="11" fill="#C9181E" />
                  <text x="381" y="256" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M5</text>
                  <rect x="370" y="301" width="22" height="22" rx="11" fill="#C9181E" />
                  <text x="381" y="316" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="800">M5</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 20: INTERFACE GRÁFICA EM STREAMLIT (TELA CHEIA + ZOOM)
           ========================================================= -->
      <section class="slide slide--light" data-stage="InterfaceGrafica">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Interface Gráfica</h1>
          </div>
          <span class="page-number">20</span>
        </header>

        <div class="slide-body">
          <div class="gui-fullscreen-stage">
            <figure class="gui-shot-full" data-step-only="1">
              <div class="gui-shot-frame">
                <img src="assets/gui_parametros.png" alt="Tela de configuração de parâmetros da interface web em Streamlit do QuantumNet" />
              </div>
              <figcaption class="prop-shot-caption">Painel de Parâmetros: configuração global validada e salva em YAML</figcaption>
            </figure>

            <figure class="gui-shot-full" data-step-only="2">
              <div class="gui-shot-frame">
                <img class="gui-shot-zoom" src="assets/gui_parametros.png" alt="Zoom nos controles de parâmetros da interface web em Streamlit do QuantumNet" />
              </div>
              <figcaption class="prop-shot-caption">Edição interativa dos parâmetros de simulação e ajuda contextual</figcaption>
            </figure>

            <figure class="gui-shot-full" data-step-only="3">
              <div class="gui-shot-frame">
                <img src="assets/gui_topologia.png" alt="Tela de edição visual de topologias da interface web em Streamlit do QuantumNet" />
              </div>
              <figcaption class="prop-shot-caption">Editor de Topologia: criação visual de nós, enlaces e prévia JSON</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 21: COLETOR DE MÉTRICAS E FLUXO EXPERIMENTAL
           ========================================================= -->
      <section class="slide slide--white" data-stage="Metricas">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Coletor de Métricas</h1>
          </div>
          <span class="page-number">21</span>
        </header>

        <div class="slide-body">
          <div class="metrics-stage">
            <ul class="clean-list metrics-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Escuta síncrona:</strong> captura eventos das camadas e módulos diretamente pelo relógio via <code>emit</code>.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Sanitização escalar:</strong> retém apenas tipos primitivos e descarta referências complexas.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Saída em planilha (CSV):</strong> grava continuamente ciclo, evento, origem, destino, valor e detalhes.
                </span>
              </li>
            </ul>

            <svg class="metrics-svg" viewBox="0 0 960 280" fill="none" role="img" aria-label="Fluxo do Coletor de Métricas: escuta síncrona, conversão para tipos básicos e saída em planilha CSV">
              <defs>
                <marker id="metricsArrow" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                  <path d="M 0 1.2 L 8.5 5 L 0 8.8 z" fill="#1649C4" />
                </marker>
              </defs>

              <!-- Etapa 1: Escuta síncrona -->
              <g data-step="1">
                <circle cx="28" cy="24" r="13" fill="#1649C4" />
                <text x="28" y="29" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">1</text>
                <text x="50" y="29.5" fill="#000000" font-family="Poppins, sans-serif" font-size="17" font-weight="800">Escuta síncrona</text>

                <rect x="16" y="54" width="214" height="72" rx="9" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.4" />
                <text x="123" y="84" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">Pilha de protocolos</text>
                <text x="123" y="106" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Física à Aplicação</text>

                <rect x="16" y="144" width="214" height="72" rx="9" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.4" />
                <text x="123" y="174" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="14.5" font-weight="800">Módulos estruturais</text>
                <text x="123" y="196" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="12" font-weight="600">Relógio, Topologia e Quântico</text>

                <path d="M 230,90 L 252,90 L 252,180 L 230,180" fill="none" stroke="#1649C4" stroke-width="2.4" />
                <path d="M 252,135 L 282,135" fill="none" stroke="#1649C4" stroke-width="2.6" marker-end="url(#metricsArrow)" />

                <text x="123" y="246" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="600">Captura no ciclo exato</text>
              </g>

              <!-- Etapa 2: Sanitização -->
              <g data-step="2">
                <circle cx="302" cy="24" r="13" fill="#1649C4" />
                <text x="302" y="29" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">2</text>
                <text x="324" y="29.5" fill="#000000" font-family="Poppins, sans-serif" font-size="17" font-weight="800">Sanitização</text>

                <rect x="290" y="54" width="240" height="162" rx="9" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.4" />
                <text x="410" y="86" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Coletor de Métricas</text>
                <line x1="308" y1="100" x2="512" y2="100" stroke="#C2D1F0" stroke-width="1.6" />

                <path d="M 308,131 L 314,137 L 324,124" fill="none" stroke="#119949" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
                <text x="334" y="132" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">Converte para</text>
                <text x="334" y="149" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">tipos básicos</text>

                <path d="M 309,176 L 321,188 M 321,176 L 309,188" fill="none" stroke="#C9181E" stroke-width="2.5" stroke-linecap="round" />
                <text x="334" y="187" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="700">Descarta os objetos</text>

                <path d="M 530,135 L 578,135" fill="none" stroke="#1649C4" stroke-width="2.6" marker-end="url(#metricsArrow)" />
              </g>

              <!-- Etapa 3: Planilha CSV -->
              <g data-step="3">
                <circle cx="598" cy="24" r="13" fill="#119949" />
                <text x="598" y="29" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="14" font-weight="800">3</text>
                <text x="620" y="29.5" fill="#000000" font-family="Poppins, sans-serif" font-size="17" font-weight="800">Planilha CSV</text>

                <!-- Grade de planilha -->
                <rect x="586" y="54" width="354" height="162" rx="9" fill="#FFFFFF" stroke="#119949" stroke-width="2.4" />
                <!-- Barra verde superior da planilha -->
                <path d="M 586,63 A 9,9 0 0,1 595,54 L 931,54 A 9,9 0 0,1 940,63 L 940,88 L 586,88 Z" fill="#119949" />
                <text x="602" y="76" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="800">metricas.csv</text>
                <text x="924" y="76" text-anchor="end" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">Planilha</text>

                <!-- Cabeçalho da tabela -->
                <rect x="586" y="88" width="354" height="30" fill="#F2F4F8" />
                <line x1="586" y1="118" x2="940" y2="118" stroke="#94A3B8" stroke-width="1.4" />
                <!-- Linhas horizontais das células -->
                <line x1="586" y1="150" x2="940" y2="150" stroke="#CBD5E1" stroke-width="1.2" />
                <line x1="586" y1="182" x2="940" y2="182" stroke="#CBD5E1" stroke-width="1.2" />
                <!-- Divisórias verticais das colunas -->
                <line x1="654" y1="88" x2="654" y2="216" stroke="#CBD5E1" stroke-width="1.2" />
                <line x1="782" y1="88" x2="782" y2="216" stroke="#CBD5E1" stroke-width="1.2" />
                <line x1="864" y1="88" x2="864" y2="216" stroke="#CBD5E1" stroke-width="1.2" />

                <!-- Títulos das colunas -->
                <text x="620" y="108" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">ciclo</text>
                <text x="718" y="108" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">evento</text>
                <text x="823" y="108" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">nós</text>
                <text x="902" y="108" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="12.5" font-weight="800">valor</text>

                <!-- Linha 1 -->
                <text x="620" y="139" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">0</text>
                <text x="718" y="139" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">par_epr</text>
                <text x="823" y="139" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">0 → 1</text>
                <text x="902" y="139" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">0.95</text>

                <!-- Linha 2 -->
                <text x="620" y="171" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">1</text>
                <text x="718" y="171" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">swapping</text>
                <text x="823" y="171" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">1 → 2</text>
                <text x="902" y="171" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">0.90</text>

                <!-- Linha 3 -->
                <text x="620" y="203" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">2</text>
                <text x="718" y="203" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">teletransp</text>
                <text x="823" y="203" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">0 → 3</text>
                <text x="902" y="203" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="600">0.88</text>

                <text x="763" y="246" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="600">Gravação contínua para análise</text>
              </g>
            </svg>
          </div>
        </div>
      </section>
`);
