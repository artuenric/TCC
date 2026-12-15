window.DECK_SECTIONS = window.DECK_SECTIONS || [];
window.DECK_SECTIONS.push(`
      <!-- =========================================================
           SLIDE 5: MOTIVAÇÃO (PARTE 1: HARDWARE VS SIMULADORES)
           ========================================================= -->
      <section class="slide slide--white" data-stage="Motivação">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Motivação</h1>
          </div>
          <span class="page-number">5</span>
        </header>

        <div class="slide-body">
          <div class="motivacao-layout">
            <ul class="clean-list motivacao-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Testar protocolos e aplicações em hardware quântico real envolve <strong>custo elevado</strong> e <strong>acesso restrito</strong>.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Infraestruturas físicas atuais ainda não viabilizam experimentação contínua em larga escala.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Simuladores de redes clássicas não atendem às restrições e fenômenos da mecânica quântica.
                </span>
              </li>
              <li data-step="4">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Simuladores de redes quânticas</strong> tornam-se indispensáveis para validar protocolos e cenários de uso.
                </span>
              </li>
            </ul>

            <div class="motivacao-visual">
              <!-- Passo 1: Computador quântico + ícones finos saindo automaticamente de trás -->
              <div class="motivacao-step-panel" data-step-only="1">
                <div class="motivacao-photo-row">
                  <img
                    class="motivacao-photo"
                    src="assets/computadorquantico.jpg"
                    alt="Computador quântico real"
                  />
                  <div class="motivacao-pop-icons">
                    <!-- Pilha de cédulas -->
                    <div class="motivacao-pop-icon motivacao-pop-icon--first" aria-label="Custo elevado">
                      <svg width="64" height="64" viewBox="0 0 48 48" fill="none" stroke="#C9181E" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="6" y="10" width="32" height="18" rx="3" fill="#FFFFFF" />
                        <rect x="9" y="15" width="32" height="18" rx="3" fill="#FFFFFF" />
                        <rect x="12" y="20" width="32" height="18" rx="3" fill="#FFFFFF" />
                        <circle cx="28" cy="29" r="4.5" />
                        <path d="M17 29h2M37 29h2" />
                      </svg>
                    </div>

                    <!-- Cadeado -->
                    <div class="motivacao-pop-icon motivacao-pop-icon--second" aria-label="Acesso restrito">
                      <svg width="64" height="64" viewBox="0 0 48 48" fill="none" stroke="#0F2647" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M16 21v-5a8 8 0 0 1 16 0v5" />
                        <rect x="11" y="21" width="26" height="20" rx="4" fill="#FFFFFF" />
                        <circle cx="24" cy="30" r="2.3" />
                        <path d="M24 32.3V36" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Passo 2: Bancada óptica QKD -->
              <div class="motivacao-step-panel" data-step-only="2">
                <img
                  class="motivacao-photo motivacao-photo--wide"
                  src="assets/qkdlab.jpg"
                  alt="Bancada óptica de mesa para experimento QKD"
                />
              </div>

              <!-- Passo 3: Janelinha preta de simulador clássico com mãozinha negativa sobreposta -->
              <div class="motivacao-step-panel" data-step-only="3">
                <div class="soft-window soft-window--black" role="img" aria-label="Simulador de redes clássicas incompatível com redes quânticas">
                  <div class="soft-window-bar">
                    <span class="soft-window-title">simulador-rede-classica</span>
                    <div class="soft-window-actions" aria-hidden="true">
                      <span class="soft-win-btn">
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                          <line x1="2" y1="6" x2="10" y2="6" />
                        </svg>
                      </span>
                      <span class="soft-win-btn">
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4">
                          <rect x="2.2" y="2.2" width="7.6" height="7.6" rx="1" />
                        </svg>
                      </span>
                      <span class="soft-win-btn soft-win-btn--close">
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                          <line x1="2.5" y1="2.5" x2="9.5" y2="9.5" />
                          <line x1="9.5" y1="2.5" x2="2.5" y2="9.5" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <div class="soft-window-body">
                    <svg class="motivacao-svg-scene" viewBox="0 0 420 260" fill="none">
                      <!-- Enlaces da topologia em malha em preto -->
                      <g stroke="#000000" stroke-width="2.4" stroke-opacity="0.35">
                        <line x1="135" y1="44" x2="285" y2="44" />
                        <line x1="285" y1="44" x2="356" y2="130" />
                        <line x1="356" y1="130" x2="285" y2="216" />
                        <line x1="285" y1="216" x2="135" y2="216" />
                        <line x1="135" y1="216" x2="64" y2="130" />
                        <line x1="64" y1="130" x2="135" y2="44" />
                        <line x1="135" y1="44" x2="285" y2="216" />
                        <line x1="285" y1="44" x2="135" y2="216" />
                        <line x1="64" y1="130" x2="356" y2="130" />
                        <line x1="135" y1="44" x2="356" y2="130" />
                        <line x1="64" y1="130" x2="285" y2="216" />
                      </g>

                      <!-- 6 nós idênticos em preto sem ícone quântico -->
                      <g fill="#FFFFFF" stroke="#000000" stroke-width="2.2">
                        <circle cx="135" cy="44" r="22" />
                        <circle cx="285" cy="44" r="22" />
                        <circle cx="356" cy="130" r="22" />
                        <circle cx="285" cy="216" r="22" />
                        <circle cx="135" cy="216" r="22" />
                        <circle cx="64" cy="130" r="22" />
                      </g>
                    </svg>

                    <!-- Mãozinha negativa sobreposta no centro da rede -->
                    <div class="soft-window-thumbs-overlay" aria-hidden="true">
                      <div class="soft-window-thumbs-badge">
                        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#C9181E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
                          <path d="M17 14V2" />
                          <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Passo 4: Janelinha azul de simulador quântico com topologia em malha de 6 nós iguais -->
              <div class="motivacao-step-panel" data-step-only="4">
                <div class="soft-window" role="img" aria-label="Janela de simulador exibindo topologia em malha com seis nós quânticos idênticos">
                  <div class="soft-window-bar">
                    <span class="soft-window-title">simulador-rede-quantica</span>
                    <div class="soft-window-actions" aria-hidden="true">
                      <!-- Minimizar -->
                      <span class="soft-win-btn">
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                          <line x1="2" y1="6" x2="10" y2="6" />
                        </svg>
                      </span>
                      <!-- Expandir -->
                      <span class="soft-win-btn">
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4">
                          <rect x="2.2" y="2.2" width="7.6" height="7.6" rx="1" />
                        </svg>
                      </span>
                      <!-- Fechar -->
                      <span class="soft-win-btn soft-win-btn--close">
                        <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                          <line x1="2.5" y1="2.5" x2="9.5" y2="9.5" />
                          <line x1="9.5" y1="2.5" x2="2.5" y2="9.5" />
                        </svg>
                      </span>
                    </div>
                  </div>
                  <div class="soft-window-body">
                    <svg class="motivacao-svg-scene" viewBox="0 0 420 260" fill="none">
                      <!-- Enlaces da topologia em malha (6 nós em hexágono + conexões internas) -->
                      <g stroke="#C2D1F0" stroke-width="3">
                        <!-- Perímetro -->
                        <line x1="135" y1="44" x2="285" y2="44" />
                        <line x1="285" y1="44" x2="356" y2="130" />
                        <line x1="356" y1="130" x2="285" y2="216" />
                        <line x1="285" y1="216" x2="135" y2="216" />
                        <line x1="135" y1="216" x2="64" y2="130" />
                        <line x1="64" y1="130" x2="135" y2="44" />
                        <!-- Diagonais da malha -->
                        <line x1="135" y1="44" x2="285" y2="216" />
                        <line x1="285" y1="44" x2="135" y2="216" />
                        <line x1="64" y1="130" x2="356" y2="130" />
                        <line x1="135" y1="44" x2="356" y2="130" />
                        <line x1="64" y1="130" x2="285" y2="216" />
                      </g>

                      <!-- Fluxo quântico animado na malha -->
                      <g class="q-link-flow" stroke="#1649C4" stroke-width="2.2">
                        <line x1="135" y1="44" x2="285" y2="44" />
                        <line x1="285" y1="44" x2="356" y2="130" />
                        <line x1="356" y1="130" x2="285" y2="216" />
                        <line x1="285" y1="216" x2="135" y2="216" />
                        <line x1="135" y1="216" x2="64" y2="130" />
                        <line x1="64" y1="130" x2="135" y2="44" />
                        <line x1="135" y1="44" x2="285" y2="216" />
                        <line x1="285" y1="44" x2="135" y2="216" />
                        <line x1="64" y1="130" x2="356" y2="130" />
                      </g>

                      <!-- 6 nós idênticos com ícone quântico fino -->
                      <g>
                        <!-- Nó 1 -->
                        <circle cx="135" cy="44" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                        <g transform="translate(135, 44)" stroke="#1649C4" stroke-width="1.35" fill="none">
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(60)" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(120)" />
                          <circle cx="0" cy="0" r="1.8" fill="#1649C4" stroke="none" />
                        </g>

                        <!-- Nó 2 -->
                        <circle cx="285" cy="44" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                        <g transform="translate(285, 44)" stroke="#1649C4" stroke-width="1.35" fill="none">
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(60)" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(120)" />
                          <circle cx="0" cy="0" r="1.8" fill="#1649C4" stroke="none" />
                        </g>

                        <!-- Nó 3 -->
                        <circle cx="356" cy="130" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                        <g transform="translate(356, 130)" stroke="#1649C4" stroke-width="1.35" fill="none">
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(60)" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(120)" />
                          <circle cx="0" cy="0" r="1.8" fill="#1649C4" stroke="none" />
                        </g>

                        <!-- Nó 4 -->
                        <circle cx="285" cy="216" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                        <g transform="translate(285, 216)" stroke="#1649C4" stroke-width="1.35" fill="none">
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(60)" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(120)" />
                          <circle cx="0" cy="0" r="1.8" fill="#1649C4" stroke="none" />
                        </g>

                        <!-- Nó 5 -->
                        <circle cx="135" cy="216" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                        <g transform="translate(135, 216)" stroke="#1649C4" stroke-width="1.35" fill="none">
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(60)" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(120)" />
                          <circle cx="0" cy="0" r="1.8" fill="#1649C4" stroke="none" />
                        </g>

                        <!-- Nó 6 -->
                        <circle cx="64" cy="130" r="22" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.2" />
                        <g transform="translate(64, 130)" stroke="#1649C4" stroke-width="1.35" fill="none">
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(60)" />
                          <ellipse cx="0" cy="0" rx="11" ry="4.2" transform="rotate(120)" />
                          <circle cx="0" cy="0" r="1.8" fill="#1649C4" stroke="none" />
                        </g>
                      </g>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 6: MOTIVAÇÃO (PARTE 2: PADRONIZAÇÃO DO QIRG)
           ========================================================= -->
      <section class="slide slide--light" data-stage="QIRG">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Padronização do QIRG</h1>
          </div>
          <span class="page-number">6</span>
        </header>

        <div class="slide-body">
          <div class="qirg-text-stage">
            <ul class="clean-list qirg-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  A <strong>Internet Research Task Force (IRTF)</strong> e a <strong>Internet Engineering Task Force (IETF)</strong> conduzem a padronização da futura Internet Quântica por meio do <strong>Quantum Internet Research Group (QIRG)</strong>.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  A <span class="rfc-code">RFC 9340</span> define os princípios arquiteturais, propondo uma estrutura em camadas inspirada no modelo clássico OSI e a separação entre planos de dados e controle.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  A <span class="rfc-code">RFC 9583</span> sistematiza os cenários de aplicação e requisitos da Internet Quântica para orientar o desenvolvimento de soluções.
                </span>
              </li>
              <li data-step="4">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Essa padronização já em curso reflete o amadurecimento atual da área e prepara o caminho para a futura Internet Quântica.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>
`);
