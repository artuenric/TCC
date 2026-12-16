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
                  Atua sobre os pares EPR de longa distância fornecidos pela camada de rede para prover comunicação <strong>fim a fim</strong>.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Implementa o protocolo de <strong>teletransporte quântico</strong>, consumindo entrelaçamento distribuído e comunicação clássica auxiliar.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Coordena requisições sequenciais de múltiplos pares EPR com <strong>controle de retentativas</strong> para atender à aplicação.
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
                  Formula as requisições de alto nível da simulação, especificando <strong>quantidade de pares</strong> ou qubits e critérios mínimos de fidelidade.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Orquestra protocolos de usuário como distribuição quântica de chaves <strong>E91</strong> e <strong>reserva de entrelaçamento</strong> na rede.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Encapsula disparo de requisições e medição final dos estados sem acoplamento direto aos mecanismos físicos subjacentes.
                </span>
              </li>
            </ul>

            <div class="prop-visual" data-step="1">
              <svg class="prop-svg" viewBox="0 0 520 360" fill="none" role="img" aria-label="Camada de Aplicação com sessão fim a fim entre Alice e Bob para QKD E91 e reserva de pares EPR">
                <rect x="16" y="16" width="488" height="328" rx="14" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                <text x="36" y="48" fill="#1649C4" font-family="Poppins, sans-serif" font-size="17" font-weight="800">Camada de Aplicação · Sessão do Usuário</text>

                <!-- Topologia subjacente tracejada -->
                <line x1="96" y1="184" x2="260" y2="96" stroke="#7A9CE0" stroke-width="1.6" stroke-dasharray="4 4" />
                <line x1="260" y1="96" x2="424" y2="184" stroke="#7A9CE0" stroke-width="1.6" stroke-dasharray="4 4" />
                <line x1="96" y1="184" x2="260" y2="272" stroke="#7A9CE0" stroke-width="1.6" stroke-dasharray="4 4" />
                <line x1="260" y1="272" x2="424" y2="184" stroke="#7A9CE0" stroke-width="1.6" stroke-dasharray="4 4" />

                <!-- Sessão de aplicação Alice <-> Bob -->
                <line x1="126" y1="184" x2="394" y2="184" stroke="#1649C4" stroke-width="4.5" />
                <rect x="162" y="152" width="196" height="62" rx="10" fill="#F2F4F8" stroke="#1649C4" stroke-width="2.2" />
                <text x="260" y="178" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="14" font-weight="800">QKD E91 · Reserva EPR</text>
                <text x="260" y="200" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">N pares · F_min</text>

                <!-- Nós -->
                <circle cx="96" cy="184" r="28" fill="#1649C4" />
                <text x="96" y="189" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Alice</text>

                <circle cx="260" cy="96" r="22" fill="#FFFFFF" stroke="#7A9CE0" stroke-width="2" />
                <text x="260" y="101" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="13" font-weight="700">R1</text>

                <circle cx="260" cy="272" r="22" fill="#FFFFFF" stroke="#7A9CE0" stroke-width="2" />
                <text x="260" y="277" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="13" font-weight="700">R2</text>

                <circle cx="424" cy="184" r="28" fill="#1649C4" />
                <text x="424" y="189" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="15" font-weight="800">Bob</text>

                <rect x="36" y="306" width="448" height="26" rx="6" fill="#1649C4" />
                <text x="260" y="324" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">Disparo de requisições e medição final sem acoplamento físico</text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 19: MÓDULOS ESTRUTURAIS — CONFIGURAÇÃO, EXECUÇÃO E TOPOLOGIA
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
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Configuração:</strong> lê definições em YAML, interface gráfica ou código, valida probabilidades no intervalo <code>[0, 1]</code> e instancia a hierarquia tipada <code>SimulationConfig</code> em sete grupos.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Execução:</strong> o relógio <code>Clock</code> agenda eventos em fila de prioridade <em>min-heap</em> com desempate FIFO, avança por saltos discretos e despacha eventos síncronos via <code>emit</code>.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Topologia:</strong> a classe <code>Network</code> constrói o grafo <code>G = (V, E)</code> em NetworkX a partir de topologias paramétricas ou JSON, instanciando nós <code>Host</code> e ruído de canal <em>bit-flip</em>, Werner ou híbrido.
                </span>
              </li>
            </ul>

            <div class="prop-visual">
              <svg class="prop-svg" viewBox="0 0 520 400" fill="none" role="img" aria-label="Fluxo entre os módulos de Configuração, Execução e Topologia">
                <!-- M1 Configuração -->
                <g data-step="1">
                  <rect x="20" y="18" width="480" height="106" rx="10" fill="#FFFFFF" stroke="#F47A1F" stroke-width="2.6" />
                  <rect x="20" y="18" width="14" height="106" rx="4" fill="#F47A1F" />
                  <text x="50" y="48" fill="#F47A1F" font-family="Poppins, sans-serif" font-size="17" font-weight="800">M1 · Configuração</text>
                  <text x="50" y="76" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">YAML / GUI  →  Validador [0, 1]  →  SimulationConfig</text>
                  <text x="50" y="102" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="500">decoherence · fidelity · probability · protocol · defaults · costs · topology</text>
                </g>

                <!-- M2 Execução -->
                <g data-step="2">
                  <rect x="20" y="146" width="480" height="106" rx="10" fill="#FFFFFF" stroke="#C9181E" stroke-width="2.6" />
                  <rect x="20" y="146" width="14" height="106" rx="4" fill="#C9181E" />
                  <text x="50" y="176" fill="#C9181E" font-family="Poppins, sans-serif" font-size="17" font-weight="800">M2 · Execução</text>
                  <text x="50" y="204" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">schedule(Δt)  →  min-heap FIFO  →  step() / run()</text>
                  <text x="50" y="230" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="500">Avanço por saltos entre ciclos ativos e emissão síncrona emit</text>
                </g>

                <!-- M3 Topologia -->
                <g data-step="3">
                  <rect x="20" y="274" width="480" height="106" rx="10" fill="#FFFFFF" stroke="#782C9B" stroke-width="2.6" />
                  <rect x="20" y="274" width="14" height="106" rx="4" fill="#782C9B" />
                  <text x="50" y="304" fill="#782C9B" font-family="Poppins, sans-serif" font-size="17" font-weight="800">M3 · Topologia</text>
                  <text x="50" y="332" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">Linha · Anel · Grade · Estrela · JSON  →  NetworkX G=(V,E)</text>
                  <text x="50" y="358" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="500">Nós Host com memória quântica e canais bit-flip, Werner ou híbrido</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 20: MÓDULOS — CONTROLE E QUÂNTICO
           ========================================================= -->
      <section class="slide slide--light" data-stage="Modulos2">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Controle e Modelagem Quântica</h1>
          </div>
          <span class="page-number">20</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Módulo de Controle:</strong> <code>Controller</code> calcula rotas de menor salto, preenche tabelas nos nós e valida caminhos via <code>check_route</code>.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  A classe <code>NetworkContext</code> injeta referências ao relógio, grafo, nós e configuração global, mantendo as cinco camadas sincronizadas sem acoplamento direto a <code>Network</code>.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Módulo Quântico:</strong> <code>Qubit</code> e <code>Epr</code> usam representação escalar que evita matrizes <code>2^N</code>, avaliando a decoerência sob demanda por <code>F(t) = F_base · γ^Δt</code> com descarte automático por TTL.
                </span>
              </li>
            </ul>

            <div class="prop-visual">
              <svg class="prop-svg" viewBox="0 0 520 400" fill="none" role="img" aria-label="Módulo de Controle com roteamento e NetworkContext e Módulo Quântico com curva de decoerência e TTL">
                <!-- M4 Controle -->
                <g data-step="1">
                  <rect x="20" y="18" width="480" height="122" rx="10" fill="#FFFFFF" stroke="#119949" stroke-width="2.6" />
                  <rect x="20" y="18" width="14" height="122" rx="4" fill="#119949" />
                  <text x="50" y="48" fill="#119949" font-family="Poppins, sans-serif" font-size="17" font-weight="800">M4 · Controle</text>
                  <text x="50" y="76" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">Controller → Tabelas de rota + check_route</text>
                  <text x="50" y="104" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700" data-step="2">NetworkContext → Clock · Network · Hosts · Config</text>
                </g>

                <!-- M5 Quântico: Curva de decoerência + TTL -->
                <g data-step="3">
                  <rect x="20" y="160" width="480" height="222" rx="10" fill="#FFFFFF" stroke="#144DC8" stroke-width="2.6" />
                  <rect x="20" y="160" width="14" height="222" rx="4" fill="#144DC8" />
                  <text x="50" y="190" fill="#144DC8" font-family="Poppins, sans-serif" font-size="17" font-weight="800">M5 · Quântico</text>
                  <text x="230" y="190" fill="#000000" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">F(t) = F_base · γ^Δt</text>

                  <!-- Eixos do gráfico -->
                  <line x1="74" y1="338" x2="464" y2="338" stroke="#0F2647" stroke-width="2" />
                  <line x1="74" y1="214" x2="74" y2="338" stroke="#0F2647" stroke-width="2" />
                  <text x="58" y="226" text-anchor="end" fill="#000000" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700">1.0</text>
                  <text x="454" y="358" text-anchor="end" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="600">Ciclos (t)</text>

                  <!-- Limiar de fidelidade / TTL -->
                  <line x1="74" y1="298" x2="464" y2="298" stroke="#C9181E" stroke-width="1.8" stroke-dasharray="6 4" />
                  <text x="462" y="290" text-anchor="end" fill="#C9181E" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">Limiar mínimo</text>

                  <!-- Curva exponencial -->
                  <path d="M74 224 Q190 244 334 298 T454 328" stroke="#144DC8" stroke-width="3.5" fill="none" />
                  <circle cx="334" cy="298" r="6" fill="#C9181E" />
                  <line x1="334" y1="298" x2="334" y2="338" stroke="#C9181E" stroke-width="2" stroke-dasharray="4 3" />
                  <text x="334" y="358" text-anchor="middle" fill="#C9181E" font-family="JetBrains Mono, monospace" font-size="12.5" font-weight="700">TTL → descarte</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 21: INTERFACE GRÁFICA EM STREAMLIT
           ========================================================= -->
      <section class="slide slide--white" data-stage="InterfaceGrafica">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Interface Gráfica</h1>
          </div>
          <span class="page-number">21</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout prop-layout--wide-visual">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Painel de Parâmetros:</strong> interface web em Streamlit com barra lateral, ajuda contextual por campo e persistência validada em arquivo YAML.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Editor de Topologia:</strong> lousa interativa para adicionar ou remover nós e enlaces, formulário por nó selecionado e prévia em tempo real do JSON gerado.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Vínculo desacoplado:</strong> a configuração global YAML referencia o nome do arquivo JSON da topologia para uso direto nos scripts de simulação.
                </span>
              </li>
            </ul>

            <div class="prop-visual">
              <div class="prop-screenshots">
                <figure class="prop-shot-fig" data-step="1">
                  <img src="assets/gui_parametros.png" alt="Tela de configuração de parâmetros da interface web em Streamlit do QuantumNet" />
                  <figcaption class="prop-shot-caption">Seção Parameters: configuração global persistida em YAML</figcaption>
                </figure>
                <figure class="prop-shot-fig" data-step="2">
                  <img src="assets/gui_topologia.png" alt="Tela de edição visual de topologias da interface web em Streamlit do QuantumNet" />
                  <figcaption class="prop-shot-caption">Seção Topology: edição visual de nós, enlaces e prévia JSON</figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 22: COLETOR DE MÉTRICAS E FLUXO EXPERIMENTAL
           ========================================================= -->
      <section class="slide slide--light" data-stage="Metricas">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Coletor de Métricas</h1>
          </div>
          <span class="page-number">22</span>
        </header>

        <div class="slide-body">
          <div class="prop-layout">
            <ul class="clean-list prop-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Escuta síncrona:</strong> o coletor <code>MetricsCollector</code> inscreve-se no relógio via <code>listen_all</code> e captura eventos emitidos por qualquer camada no ciclo exato.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Sanitização escalar:</strong> extrai apenas tipos primitivos e descarta referências a objetos complexos antes de gravar em disco.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Fluxo contínuo em CSV e Docker:</strong> registra ciclo, evento, origem, destino, valor e carga JSON, fechando a esteira reprodutível com contêineres em Python 3.10.
                </span>
              </li>
            </ul>

            <div class="prop-visual">
              <svg class="prop-svg" viewBox="0 0 520 400" fill="none" role="img" aria-label="Pipeline do MetricsCollector em três etapas e esteira experimental completa">
                <!-- Subsistema MetricsCollector -->
                <text x="20" y="24" fill="#0F2647" font-family="Poppins, sans-serif" font-size="16" font-weight="800">Pipeline do MetricsCollector</text>

                <g data-step="1">
                  <rect x="20" y="38" width="480" height="72" rx="10" fill="#FFFFFF" stroke="#C9181E" stroke-width="2.4" />
                  <text x="40" y="68" fill="#C9181E" font-family="Poppins, sans-serif" font-size="16" font-weight="800">1. Escuta Síncrona no Clock</text>
                  <text x="40" y="94" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13.5" font-weight="700">camadas.emit()  →  Clock.listen_all()</text>
                </g>

                <g data-step="2">
                  <rect x="20" y="128" width="480" height="72" rx="10" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.4" />
                  <text x="40" y="158" fill="#1649C4" font-family="Poppins, sans-serif" font-size="16" font-weight="800">2. Sanitização Escalar</text>
                  <text x="40" y="184" fill="#000000" font-family="Poppins, sans-serif" font-size="14" font-weight="500">Filtra tipos primitivos e descarta referências complexas</text>
                </g>

                <g data-step="3">
                  <rect x="20" y="218" width="480" height="76" rx="10" fill="#1649C4" />
                  <text x="40" y="248" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="16" font-weight="800">3. Gravação Contínua em Disco</text>
                  <text x="40" y="274" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">CSV: ciclo · evento · origem · destino · valor · JSON</text>
                </g>

                <!-- Esteira de 4 etapas -->
                <g data-step="3">
                  <text x="20" y="324" fill="#0F2647" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Esteira Experimental Reprodutível</text>
                  <rect x="20" y="338" width="108" height="44" rx="8" fill="#F47A1F" />
                  <text x="74" y="365" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">1. YAML</text>

                  <rect x="144" y="338" width="108" height="44" rx="8" fill="#782C9B" />
                  <text x="198" y="365" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">2. JSON</text>

                  <rect x="268" y="338" width="108" height="44" rx="8" fill="#C9181E" />
                  <text x="322" y="365" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">3. Clock</text>

                  <rect x="392" y="338" width="108" height="44" rx="8" fill="#119949" />
                  <text x="446" y="365" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="14" font-weight="700">4. CSV</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>
`);
