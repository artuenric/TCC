window.DECK_SECTIONS = window.DECK_SECTIONS || [];
window.DECK_SECTIONS.push(`
      <!-- =========================================================
           SLIDE 3: CONTEXTO (COMPUTAÇÃO QUÂNTICA E APLICAÇÕES)
           ========================================================= -->
      <section class="slide slide--light" data-stage="Contexto">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Introdução</h1>
          </div>
          <span class="page-number">3</span>
        </header>

        <div class="slide-body">
          <div class="context-apps-stack">
            <div>
              <ul class="clean-list context-bullets">
                <li>
                  <span class="list-dot" aria-hidden="true"></span>
                  <span>A computação quântica resolve problemas além da capacidade dos computadores clássicos.</span>
                </li>
              </ul>
              <h2 class="section-lead" style="margin-top: 18px; margin-bottom: 4px;">Principais Aplicações</h2>
            </div>

            <div class="apps-grid">
              <!-- Aplicação 1: QKD -->
              <div class="app-item" data-step="1">
                <div class="app-diagram">
                  <svg viewBox="0 0 204 134" fill="none" role="img" aria-label="Alice e Bob trocando chaves por canal quântico protegido por cadeado quântico">
                    <line x1="54" y1="82" x2="150" y2="82" stroke="#C2D1F0" stroke-width="4.5" />
                    <line class="q-link-flow" x1="54" y1="82" x2="150" y2="82" stroke="#1649C4" stroke-width="3.5" />

                    <g transform="translate(14, 14)">
                      <circle cx="9" cy="11" r="5.5" stroke="#1649C4" stroke-width="2.4" fill="#FFFFFF" />
                      <path d="M14.5 11H27v4M23 11v3" stroke="#1649C4" stroke-width="2.4" stroke-linecap="round" />
                      <path d="M33 11h12M41 7l4 4-4 4" stroke="#119949" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
                    </g>

                    <g transform="translate(154, 14)">
                      <circle cx="9" cy="11" r="5.5" stroke="#119949" stroke-width="2.4" fill="#FFFFFF" />
                      <path d="M14.5 11H27v4M23 11v3" stroke="#119949" stroke-width="2.4" stroke-linecap="round" />
                    </g>

                    <circle cx="34" cy="82" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                    <circle cx="34" cy="75" r="6" fill="#1649C4" />
                    <path d="M22 94c1.5-6.5 6.5-9.5 12-9.5s10.5 3 12 9.5" fill="#1649C4" />
                    <text x="34" y="121" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">Alice</text>

                    <circle cx="170" cy="82" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                    <circle cx="170" cy="75" r="6" fill="#1649C4" />
                    <path d="M158 94c1.5-6.5 6.5-9.5 12-9.5s10.5 3 12 9.5" fill="#1649C4" />
                    <text x="170" y="121" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12.5" font-weight="700">Bob</text>

                    <path d="M91 68v-7a11 11 0 0 1 22 0v7" stroke="#0F2647" stroke-width="3.2" stroke-linecap="round" fill="none" />
                    <rect x="83" y="67" width="38" height="32" rx="6" fill="#1649C4" stroke="#0F2647" stroke-width="2" />
                    <g transform="translate(102, 83)" stroke="#FFFFFF" stroke-width="1.5" fill="none">
                      <ellipse cx="0" cy="0" rx="11" ry="4.2" />
                      <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(60)" />
                      <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(120)" />
                      <circle cx="0" cy="0" r="1.8" fill="#FFFFFF" stroke="none" />
                    </g>
                  </svg>
                </div>
                <div class="app-info">
                  <h3 class="app-title">Distribuição Quântica de Chaves (QKD)</h3>
                  <p class="app-desc">
                    Troca segura de chaves criptográficas com detecção física de qualquer tentativa de interceptação.
                  </p>
                </div>
              </div>

              <!-- Aplicação 2: Computação Quântica Distribuída -->
              <div class="app-item" data-step="2">
                <div class="app-diagram">
                  <svg viewBox="0 0 204 134" fill="none" role="img" aria-label="Três computadores quânticos interligados cooperando em rede">
                    <line x1="102" y1="34" x2="46" y2="98" stroke="#C2D1F0" stroke-width="4" />
                    <line x1="102" y1="34" x2="158" y2="98" stroke="#C2D1F0" stroke-width="4" />
                    <line x1="46" y1="98" x2="158" y2="98" stroke="#C2D1F0" stroke-width="4" />
                    <line class="q-link-flow" x1="102" y1="34" x2="46" y2="98" stroke="#1649C4" stroke-width="3" />
                    <line class="q-link-flow" x1="102" y1="34" x2="158" y2="98" stroke="#1649C4" stroke-width="3" />
                    <line class="q-link-flow" x1="46" y1="98" x2="158" y2="98" stroke="#1649C4" stroke-width="3" />

                    <rect x="78" y="10" width="48" height="34" rx="5" fill="#1649C4" />
                    <line x1="92" y1="44" x2="112" y2="44" stroke="#0F2647" stroke-width="3" stroke-linecap="round" />
                    <g transform="translate(102, 27)" stroke="#FFFFFF" stroke-width="1.4" fill="none">
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" />
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" transform="rotate(60)" />
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" transform="rotate(120)" />
                      <circle cx="0" cy="0" r="1.6" fill="#FFFFFF" stroke="none" />
                    </g>

                    <rect x="22" y="78" width="48" height="34" rx="5" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                    <line x1="36" y1="117" x2="56" y2="117" stroke="#1649C4" stroke-width="3" stroke-linecap="round" />
                    <g transform="translate(46, 95)" stroke="#1649C4" stroke-width="1.4" fill="none">
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" />
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" transform="rotate(60)" />
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" transform="rotate(120)" />
                      <circle cx="0" cy="0" r="1.6" fill="#1649C4" stroke="none" />
                    </g>

                    <rect x="134" y="78" width="48" height="34" rx="5" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                    <line x1="148" y1="117" x2="168" y2="117" stroke="#1649C4" stroke-width="3" stroke-linecap="round" />
                    <g transform="translate(158, 95)" stroke="#1649C4" stroke-width="1.4" fill="none">
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" />
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" transform="rotate(60)" />
                      <ellipse cx="0" cy="0" rx="10" ry="3.8" transform="rotate(120)" />
                      <circle cx="0" cy="0" r="1.6" fill="#1649C4" stroke="none" />
                    </g>
                  </svg>
                </div>
                <div class="app-info">
                  <h3 class="app-title">Computação Quântica Distribuída</h3>
                  <p class="app-desc">
                    Interconexão de processadores quânticos para somar qubits e executar algoritmos em conjunto.
                  </p>
                </div>
              </div>

              <!-- Aplicação 3: Computação Quântica Cega -->
              <div class="app-item" data-step="3">
                <div class="app-diagram">
                  <svg viewBox="0 0 204 134" fill="none" role="img" aria-label="Cliente enviando computação oculta para servidor quântico remoto">
                    <line x1="56" y1="64" x2="146" y2="64" stroke="#C2D1F0" stroke-width="4.5" />
                    <line class="q-link-flow" x1="56" y1="64" x2="146" y2="64" stroke="#4B72C4" stroke-width="3.5" />

                    <rect x="14" y="42" width="42" height="30" rx="4" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                    <path d="M10 76h50" stroke="#1649C4" stroke-width="3.2" stroke-linecap="round" />
                    <circle cx="35" cy="54" r="4" fill="#1649C4" />
                    <path d="M27 66c1-4 4-6 8-6s7 2 8 6" fill="#1649C4" />
                    <text x="35" y="100" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12" font-weight="700">Cliente</text>

                    <circle cx="102" cy="64" r="21" fill="#4B72C4" stroke="#FFFFFF" stroke-width="2.5" />
                    <path d="M87 64c4-7 9-10 15-10s11 3 15 10c-4 7-9 10-15 10s-11-3-15-10Z" fill="none" stroke="#FFFFFF" stroke-width="2.2" />
                    <circle cx="102" cy="64" r="3.8" fill="#FFFFFF" />
                    <line x1="89" y1="77" x2="115" y2="51" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" />

                    <rect x="148" y="34" width="42" height="54" rx="6" fill="#0F2647" />
                    <rect x="155" y="42" width="28" height="8" rx="2" fill="#4B72C4" />
                    <rect x="155" y="55" width="28" height="8" rx="2" fill="#4B72C4" />
                    <g transform="translate(169, 76)" stroke="#FFFFFF" stroke-width="1.3" fill="none">
                      <ellipse cx="0" cy="0" rx="8" ry="3" />
                      <ellipse cx="0" cy="0" rx="8" ry="3" transform="rotate(60)" />
                      <ellipse cx="0" cy="0" rx="8" ry="3" transform="rotate(120)" />
                    </g>
                    <text x="169" y="106" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="12" font-weight="700">Servidor</text>
                  </svg>
                </div>
                <div class="app-info">
                  <h3 class="app-title">Computação Quântica Cega</h3>
                  <p class="app-desc">
                    Execução remota em servidores quânticos mantendo dados e algoritmos ocultos para o provedor.
                  </p>
                </div>
              </div>

              <!-- Aplicação 4: Sensoriamento de Alta Precisão -->
              <div class="app-item" data-step="4">
                <div class="app-diagram">
                  <svg viewBox="0 0 204 134" fill="none" role="img" aria-label="Relógio atômico e sensor quântico sincronizados por ondas e enlace quântico">
                    <line x1="66" y1="68" x2="138" y2="68" stroke="#C2D1F0" stroke-width="4" />
                    <line class="q-link-flow" x1="66" y1="68" x2="138" y2="68" stroke="#1649C4" stroke-width="3.2" />

                    <circle class="q-pulse-ring" cx="46" cy="68" r="29" stroke="#7A9CE0" stroke-width="2" fill="none" />
                    <circle cx="46" cy="68" r="22" fill="#FFFFFF" stroke="#0F2647" stroke-width="3" />
                    <path d="M46 55v13l9 5" stroke="#1649C4" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
                    <circle cx="46" cy="68" r="2.8" fill="#0F2647" />
                    <text x="46" y="114" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="11.5" font-weight="700">Relógio Atômico</text>

                    <circle class="q-pulse-ring" cx="156" cy="68" r="29" stroke="#7A9CE0" stroke-width="2" fill="none" />
                    <circle cx="156" cy="68" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="3" />
                    <path d="M144 60a16 16 0 0 1 24 0" stroke="#1649C4" stroke-width="2.4" stroke-linecap="round" fill="none" />
                    <path d="M148 66a10 10 0 0 1 16 0" stroke="#1649C4" stroke-width="2.4" stroke-linecap="round" fill="none" />
                    <circle cx="156" cy="75" r="3.5" fill="#0F2647" />
                    <line x1="156" y1="78" x2="156" y2="85" stroke="#0F2647" stroke-width="2.5" stroke-linecap="round" />
                    <text x="156" y="114" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="11.5" font-weight="700">Sensor Quântico</text>
                  </svg>
                </div>
                <div class="app-info">
                  <h3 class="app-title">Sensoriamento de Alta Precisão</h3>
                  <p class="app-desc">
                    Redes de sensores entrelaçados e relógios atômicos sincronizados com sensibilidade superior à clássica.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 4: DA COMPUTAÇÃO À INTERNET QUÂNTICA
           ========================================================= -->
      <section class="slide slide--white" data-stage="Internet Quântica">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Da Computação à Internet Quântica</h1>
          </div>
          <span class="page-number">4</span>
        </header>

        <div class="slide-body">
          <div class="context-stack">
            <ul class="clean-list context-bullets">
              <li>
                <span class="list-dot" aria-hidden="true"></span>
                <span>O avanço conjunto da computação e da comunicação exige redes dedicadas para transportar estados quânticos.</span>
              </li>
              <li>
                <span class="list-dot" aria-hidden="true"></span>
                <span>A futura Internet Quântica surge como uma rede de redes, integrando processadores, sensores e aplicações em escala global.</span>
              </li>
            </ul>

            <div class="evolution-stage-row" aria-label="Evolução dos processadores isolados até a Internet Quântica">
              <div class="evo-stage" data-step="1">
                <svg class="evo-stage-svg" viewBox="0 0 240 135" fill="none" aria-hidden="true">
                  <rect x="82" y="30" width="76" height="76" rx="14" fill="#F2F4F8" stroke="#1649C4" stroke-width="3" />
                  <rect x="102" y="50" width="36" height="36" rx="6" fill="#1649C4" />
                  <text x="120" y="73" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">QPU</text>
                  <line x1="102" y1="20" x2="102" y2="30" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="120" y1="20" x2="120" y2="30" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="138" y1="20" x2="138" y2="30" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="102" y1="106" x2="102" y2="116" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="120" y1="106" x2="120" y2="116" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="138" y1="106" x2="138" y2="116" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="72" y1="54" x2="82" y2="54" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="72" y1="82" x2="82" y2="82" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="158" y1="54" x2="168" y2="54" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                  <line x1="158" y1="82" x2="168" y2="82" stroke="#4B72C4" stroke-width="3" stroke-linecap="round" />
                </svg>
                <div class="evo-stage-title">Processadores Isolados</div>
                <div class="evo-stage-desc">Execução local em unidades quânticas individuais</div>
              </div>

              <div class="evo-connector" data-step="2" aria-hidden="true">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>

              <div class="evo-stage evo-stage--mid" data-step="2">
                <svg class="evo-stage-svg" viewBox="0 0 240 135" fill="none" aria-hidden="true">
                  <line x1="46" y1="88" x2="120" y2="34" stroke="#C2D1F0" stroke-width="4" />
                  <line x1="194" y1="88" x2="120" y2="34" stroke="#C2D1F0" stroke-width="4" />
                  <line x1="46" y1="88" x2="194" y2="88" stroke="#C2D1F0" stroke-width="4" />
                  <line class="q-link-flow" x1="46" y1="88" x2="120" y2="34" stroke="#1649C4" stroke-width="3.5" />
                  <line class="q-link-flow" x1="194" y1="88" x2="120" y2="34" stroke="#1649C4" stroke-width="3.5" />
                  <line class="q-link-flow" x1="46" y1="88" x2="194" y2="88" stroke="#1649C4" stroke-width="3.5" />

                  <circle cx="120" cy="34" r="18" fill="#1649C4" />
                  <text x="120" y="39" text-anchor="middle" fill="#FFFFFF" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">R</text>
                  <circle cx="46" cy="88" r="20" fill="#FFFFFF" stroke="#1649C4" stroke-width="3" />
                  <text x="46" y="92" text-anchor="middle" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">N1</text>
                  <circle cx="194" cy="88" r="20" fill="#FFFFFF" stroke="#1649C4" stroke-width="3" />
                  <text x="194" y="92" text-anchor="middle" fill="#1649C4" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">N2</text>
                </svg>
                <div class="evo-stage-title">Redes Quânticas</div>
                <div class="evo-stage-desc">Interconexão dedicada para transportar estados quânticos</div>
              </div>

              <div class="evo-connector" data-step="3" aria-hidden="true">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>

              <div class="evo-stage evo-stage--target" data-step="3">
                <svg class="evo-stage-svg" viewBox="0 0 240 135" fill="none" aria-hidden="true">
                  <line x1="48" y1="36" x2="120" y2="68" stroke="#7A9CE0" stroke-width="2.5" />
                  <line x1="192" y1="36" x2="120" y2="68" stroke="#7A9CE0" stroke-width="2.5" />
                  <line x1="48" y1="104" x2="120" y2="68" stroke="#7A9CE0" stroke-width="2.5" />
                  <line x1="192" y1="104" x2="120" y2="68" stroke="#7A9CE0" stroke-width="2.5" />
                  <line class="q-link-flow" x1="48" y1="36" x2="192" y2="36" stroke="#4CE4EE" stroke-width="2.5" />
                  <line class="q-link-flow" x1="48" y1="104" x2="192" y2="104" stroke="#4CE4EE" stroke-width="2.5" />
                  <line class="q-link-flow" x1="48" y1="36" x2="48" y2="104" stroke="#4CE4EE" stroke-width="2.5" />
                  <line class="q-link-flow" x1="192" y1="36" x2="192" y2="104" stroke="#4CE4EE" stroke-width="2.5" />

                  <circle class="q-pulse-ring" cx="120" cy="68" r="26" stroke="#4CE4EE" stroke-width="2" fill="none" />
                  <circle cx="120" cy="68" r="18" fill="#1649C4" stroke="#FFFFFF" stroke-width="2.5" />
                  <circle cx="48" cy="36" r="12" fill="#FFFFFF" />
                  <circle cx="192" cy="36" r="12" fill="#FFFFFF" />
                  <circle cx="48" cy="104" r="12" fill="#FFFFFF" />
                  <circle cx="192" cy="104" r="12" fill="#FFFFFF" />
                </svg>
                <div class="evo-stage-title">Internet Quântica</div>
                <div class="evo-stage-desc">Integração ampla de aplicações e nós distribuídos</div>
              </div>
            </div>
          </div>
        </div>
      </section>
`);
