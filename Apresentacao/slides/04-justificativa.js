window.DECK_SECTIONS = window.DECK_SECTIONS || [];
window.DECK_SECTIONS.push(`
      <!-- =========================================================
           SLIDE 10: JUSTIFICATIVA (TABELA COMPARATIVA)
           ========================================================= -->
      <section class="slide slide--white" data-stage="Justificativa">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Justificativa</h1>
          </div>
          <span class="page-number">10</span>
        </header>

        <div class="slide-body">
          <div class="just-table-wrap">
            <table class="just-table" aria-label="Comparativo entre simuladores de redes quânticas e o QuantumNet">
              <thead>
                <tr>
                  <th>Simulador</th>
                  <th>Motor Temporal</th>
                  <th>Organização Arquitetural</th>
                  <th>Alinhamento QIRG</th>
                  <th>Interface Gráfica</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>NetSquid</td>
                  <td><span class="just-mark-ok">✓</span> Eventos discretos (PyDynAA)</td>
                  <td><span class="just-mark-no">✕</span> Componentes físicos sem pilha fixa</td>
                  <td><span class="just-mark-no">✕</span> Não explicitado</td>
                  <td><span class="just-mark-no">✕</span> Externa (QNE) / licença restrita</td>
                </tr>
                <tr>
                  <td>SeQUeNCe</td>
                  <td><span class="just-mark-ok">✓</span> Eventos discretos (picossegundos)</td>
                  <td><span class="just-mark-no">✕</span> Módulos com comunicação cruzada</td>
                  <td><span class="just-mark-no">✕</span> Sem separação em planos</td>
                  <td><span class="just-mark-no">✕</span> Repositório separado de hardware</td>
                </tr>
                <tr>
                  <td>QuISP</td>
                  <td><span class="just-mark-ok">✓</span> Eventos discretos (OMNeT++)</td>
                  <td><span class="just-mark-no">✕</span> Conjuntos distribuídos de regras</td>
                  <td><span class="just-mark-no">✕</span> Arquitetura própria em regras</td>
                  <td><span class="just-mark-no">✕</span> IDE OMNeT++ acoplada a C++</td>
                </tr>
                <tr>
                  <td>QuNetSim</td>
                  <td><span class="just-mark-no">✕</span> Tempo real por threads</td>
                  <td><span class="just-mark-no">✕</span> Pilha parcial de três camadas</td>
                  <td><span class="just-mark-no">✕</span> Divergente em controle e enlace</td>
                  <td><span class="just-mark-no">✕</span> Não possui</td>
                </tr>
                <tr class="just-row-qnet" data-step="1">
                  <td>QuantumNet</td>
                  <td><span class="just-mark-ok">✓</span> Eventos discretos por ciclos</td>
                  <td><span class="just-mark-ok">✓</span> Pilha explícita em cinco camadas</td>
                  <td><span class="just-mark-ok">✓</span> RFCs 9340 e 9583</td>
                  <td><span class="just-mark-ok">✓</span> Nativa em Streamlit</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 11: JUSTIFICATIVA (LACUNA E POSICIONAMENTO)
           ========================================================= -->
      <section class="slide slide--light" data-stage="Lacuna">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Lacuna e Posicionamento</h1>
          </div>
          <span class="page-number">11</span>
        </header>

        <div class="slide-body">
          <div class="lacuna-layout">
            <ul class="clean-list lacuna-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  As ferramentas existentes priorizam física microscópica de alto custo ou simplificam a dimensão temporal e arquitetural.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Falta um simulador alinhado às <span class="rfc-code">RFCs 9340</span> e <span class="rfc-code">9583</span> e aos <em>drafts</em> multiplano do <strong>QIRG</strong> com execução a eventos discretos e pilha em cinco camadas.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  O <strong>QuantumNet</strong> preenche essa lacuna ao unir simulação a eventos discretos, arquitetura em cinco camadas e interface gráfica acessível.
                </span>
              </li>
            </ul>

            <div class="lacuna-visual" data-step="3">
              <svg class="lacuna-svg" viewBox="0 0 460 360" fill="none" role="img" aria-label="Convergência de eventos discretos, alinhamento QIRG e interface gráfica no QuantumNet">
                <!-- Três pilares convergindo para o QuantumNet -->
                <line x1="120" y1="84" x2="230" y2="210" stroke="#C2D1F0" stroke-width="4.5" />
                <line x1="340" y1="84" x2="230" y2="210" stroke="#C2D1F0" stroke-width="4.5" />
                <line x1="230" y1="316" x2="230" y2="210" stroke="#C2D1F0" stroke-width="4.5" />

                <line class="q-link-flow" x1="120" y1="84" x2="230" y2="210" stroke="#1649C4" stroke-width="3.5" />
                <line class="q-link-flow" x1="340" y1="84" x2="230" y2="210" stroke="#1649C4" stroke-width="3.5" />
                <line class="q-link-flow" x1="230" y1="316" x2="230" y2="210" stroke="#1649C4" stroke-width="3.5" />

                <!-- Pilar 1 -->
                <rect x="26" y="28" width="188" height="64" rx="12" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                <text x="120" y="56" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Eventos Discretos</text>
                <text x="120" y="76" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="600">Tempo e decoerência</text>

                <!-- Pilar 2 -->
                <rect x="246" y="28" width="188" height="64" rx="12" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                <text x="340" y="56" text-anchor="middle" fill="#1649C4" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Padrões do QIRG</text>
                <text x="340" y="76" text-anchor="middle" fill="#000000" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">RFC 9340 · RFC 9583</text>

                <!-- Pilar 3 -->
                <rect x="130" y="278" width="200" height="64" rx="12" fill="#FFFFFF" stroke="#0F2647" stroke-width="2.8" />
                <text x="230" y="306" text-anchor="middle" fill="#0F2647" font-family="Poppins, sans-serif" font-size="15.5" font-weight="800">Interface Gráfica</text>
                <text x="230" y="326" text-anchor="middle" fill="#000000" font-family="Poppins, sans-serif" font-size="13.5" font-weight="600">Experimentação acessível</text>

                <!-- Núcleo QuantumNet -->
                <circle class="q-pulse-ring" cx="230" cy="196" r="68" stroke="#4B72C4" stroke-width="2.2" fill="none" />
                <circle cx="230" cy="196" r="56" fill="#1649C4" />
                <text x="230" y="192" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="18" font-weight="800">QuantumNet</text>
                <text x="230" y="214" text-anchor="middle" fill="#FFFFFF" font-family="Poppins, sans-serif" font-size="13" font-weight="600">5 Camadas</text>
              </svg>
            </div>
          </div>
        </div>
      </section>
`);
