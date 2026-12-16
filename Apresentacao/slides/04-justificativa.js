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
                  <th data-step="1">Motor Temporal</th>
                  <th data-step="2">Organização Arquitetural</th>
                  <th data-step="3">Relação com o QIRG</th>
                  <th data-step="4">Interface Gráfica</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>NetSquid</td>
                  <td data-step="1">Eventos discretos via PyDynAA</td>
                  <td data-step="2">Componentes físicos sem pilha fixa</td>
                  <td data-step="3">Não explicitada</td>
                  <td data-step="4">Sem interface nativa; scripts ou QNE</td>
                </tr>
                <tr>
                  <td>SeQUeNCe</td>
                  <td data-step="1">Eventos discretos em picossegundos</td>
                  <td data-step="2">Cinco módulos com comunicação cruzada</td>
                  <td data-step="3">Sem separação explícita em planos</td>
                  <td data-step="4">Scripts e JSON; GUI separada</td>
                </tr>
                <tr>
                  <td>QuISP</td>
                  <td data-step="1">Eventos discretos via OMNeT++</td>
                  <td data-step="2">Conjuntos distribuídos de regras</td>
                  <td data-step="3">Arquitetura própria em regras</td>
                  <td data-step="4">IDE desktop do OMNeT++ com NED e INI</td>
                </tr>
                <tr>
                  <td>QuNetSim</td>
                  <td data-step="1">Tempo real por linhas de execução</td>
                  <td data-step="2">Pilha parcial de três camadas</td>
                  <td data-step="3">Divergente em controle e enlace</td>
                  <td data-step="4">Sem interface nativa; scripts Python</td>
                </tr>
                <tr class="just-row-qnet" data-step="5">
                  <td>QuantumNet</td>
                  <td>Eventos discretos por ciclos virtuais</td>
                  <td>Pilha explícita em cinco camadas</td>
                  <td>Planos e RFCs 9340 e 9583 do QIRG</td>
                  <td>Interface web nativa em Streamlit</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 11: JUSTIFICATIVA (ENGENHARIA, USABILIDADE E REPRODUTIBILIDADE)
           ========================================================= -->
      <section class="slide slide--white" data-stage="Engenharia">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Justificativa</h1>
          </div>
          <span class="page-number">11</span>
        </header>

        <div class="slide-body">
          <div class="just-table-wrap">
            <table class="just-table just-table--dense" aria-label="Comparativo de engenharia de software, usabilidade e reprodutibilidade entre os simuladores">
              <thead>
                <tr>
                  <th>Simulador</th>
                  <th data-step="1">Linguagem e Dependências</th>
                  <th data-step="2">Licença e Acesso</th>
                  <th data-step="3">Manutenção</th>
                  <th data-step="4">Interface Gráfica e Configuração</th>
                  <th data-step="5">Telemetria e Reprodutibilidade</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>NetSquid</td>
                  <td data-step="1">Python e Cython sobre PyDynAA em C++</td>
                  <td data-step="2">Proprietária restrita via PyPI privado</td>
                  <td data-step="3">Ativa em ciclo fechado</td>
                  <td data-step="4">Sem interface nativa; scripts ou plataforma externa QNE</td>
                  <td data-step="5">Coletor de eventos e estatísticas em memória</td>
                </tr>
                <tr>
                  <td>SeQUeNCe</td>
                  <td data-step="1">Python puro com suporte paralelo</td>
                  <td data-step="2">Código aberto em repositório público</td>
                  <td data-step="3">Ativa e contínua</td>
                  <td data-step="4">Scripts e JSON; interface separada em <code>sequence-gui</code></td>
                  <td data-step="5">Coleta programática via linha do tempo e JSON</td>
                </tr>
                <tr>
                  <td>QuISP</td>
                  <td data-step="1">C++, NED e INI sobre OMNeT++</td>
                  <td data-step="2">Código aberto em repositório público</td>
                  <td data-step="3">Ativa e contínua</td>
                  <td data-step="4">Ambiente gráfico desktop do OMNeT++ com NED e INI</td>
                  <td data-step="5">Vetores e escalares nativos do OMNeT++</td>
                </tr>
                <tr>
                  <td>QuNetSim</td>
                  <td data-step="1">Python puro com motores externos</td>
                  <td data-step="2">Código aberto em repositório público</td>
                  <td data-step="3">Estagnada sem atualizações</td>
                  <td data-step="4">Sem interface nativa; configuração via scripts Python</td>
                  <td data-step="5">Logs textuais passo a passo</td>
                </tr>
                <tr class="just-row-qnet" data-step="6">
                  <td>QuantumNet</td>
                  <td>Python puro e NetworkX</td>
                  <td>Código aberto em repositório público</td>
                  <td>Ativa e contínua</td>
                  <td>Interface web Streamlit integrada com YAML e JSON</td>
                  <td>Fluxo contínuo CSV e empacotamento Docker</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 12: LACUNAS E TRADE-OFFS
           ========================================================= -->
      <section class="slide slide--light" data-stage="Lacunas">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Lacunas e Trade-offs</h1>
          </div>
          <span class="page-number">12</span>
        </header>

        <div class="slide-body">
          <div class="lacuna-layout">
            <ul class="clean-list lacuna-bullets">
              <li data-step="1">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  As ferramentas existentes priorizam física microscópica de alto custo ou adotam arquiteturas sem uma pilha completa de protocolos.
                </span>
              </li>
              <li data-step="2">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  Entre os simuladores abertos analisados, não se observa separação explícita em cinco camadas inspirada nas <span class="rfc-code">RFCs 9340</span> e <span class="rfc-code">9583</span> do <strong>QIRG</strong> com interface acessível.
                </span>
              </li>
              <li data-step="3">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  <strong>Trade-off deliberado:</strong> o simulador não abrange física microscópica de dispositivos nem correção de erros em larga escala, concentrando-se na experimentação de protocolos.
                </span>
              </li>
              <li data-step="4">
                <span class="list-dot" aria-hidden="true"></span>
                <span>
                  O <strong>QuantumNet</strong> une arquitetura em cinco camadas, inspiração nas RFCs do QIRG e interface gráfica nativa.
                </span>
              </li>
            </ul>

            <div class="lacuna-visual" data-step="4">
              <svg class="lacuna-svg" viewBox="0 0 440 340" fill="none" role="img" aria-label="Três pilares do QuantumNet: separação em cinco camadas, inspiração nas RFCs do QIRG e interface gráfica">
                <!-- Pilar 1: Separação em 5 camadas -->
                <g transform="translate(28, 34)">
                  <rect x="6" y="10" width="44" height="7" rx="3" fill="#1649C4" />
                  <rect x="6" y="21" width="44" height="7" rx="3" fill="#4B72C4" />
                  <rect x="6" y="32" width="44" height="7" rx="3" fill="#1649C4" />
                  <rect x="6" y="43" width="44" height="7" rx="3" fill="#0F2647" />
                  <rect x="6" y="54" width="44" height="7" rx="3" fill="#7A9CE0" />
                  <text x="74" y="32" fill="#1649C4" font-family="Poppins, sans-serif" font-size="20" font-weight="800">Separação em 5 Camadas</text>
                  <text x="74" y="56" fill="#000000" font-family="Poppins, sans-serif" font-size="16" font-weight="500">Da camada física até a aplicação</text>
                </g>

                <line x1="28" y1="124" x2="412" y2="124" stroke="#7A9CE0" stroke-width="1.4" stroke-dasharray="5 5" />

                <!-- Pilar 2: Inspiração nas RFCs do QIRG -->
                <g transform="translate(28, 146)">
                  <rect x="10" y="8" width="36" height="46" rx="5" fill="#FFFFFF" stroke="#0F2647" stroke-width="2.8" />
                  <line x1="18" y1="22" x2="38" y2="22" stroke="#1649C4" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="18" y1="32" x2="38" y2="32" stroke="#1649C4" stroke-width="2.6" stroke-linecap="round" />
                  <line x1="18" y1="42" x2="30" y2="42" stroke="#4B72C4" stroke-width="2.6" stroke-linecap="round" />
                  <text x="74" y="28" fill="#0F2647" font-family="Poppins, sans-serif" font-size="20" font-weight="800">Inspiração no QIRG</text>
                  <text x="74" y="52" fill="#000000" font-family="JetBrains Mono, monospace" font-size="15.5" font-weight="700">RFC 9340 · RFC 9583</text>
                </g>

                <line x1="28" y1="228" x2="412" y2="228" stroke="#7A9CE0" stroke-width="1.4" stroke-dasharray="5 5" />

                <!-- Pilar 3: Interface Gráfica -->
                <g transform="translate(28, 250)">
                  <rect x="6" y="10" width="44" height="38" rx="6" fill="#FFFFFF" stroke="#1649C4" stroke-width="2.8" />
                  <line x1="6" y1="21" x2="50" y2="21" stroke="#1649C4" stroke-width="2.2" />
                  <circle cx="14" cy="15.5" r="2" fill="#1649C4" />
                  <circle cx="21" cy="15.5" r="2" fill="#7A9CE0" />
                  <rect x="14" y="28" width="12" height="12" rx="2" fill="#119949" />
                  <line x1="31" y1="31" x2="43" y2="31" stroke="#0F2647" stroke-width="2.4" stroke-linecap="round" />
                  <line x1="31" y1="38" x2="40" y2="38" stroke="#4B72C4" stroke-width="2.4" stroke-linecap="round" />
                  <text x="74" y="28" fill="#1649C4" font-family="Poppins, sans-serif" font-size="20" font-weight="800">Interface Gráfica</text>
                  <text x="74" y="52" fill="#000000" font-family="Poppins, sans-serif" font-size="16" font-weight="500">Experimentação web em Streamlit</text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </section>
`);
