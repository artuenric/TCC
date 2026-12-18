window.DECK_SECTIONS = window.DECK_SECTIONS || [];
window.DECK_SECTIONS.push(`
      <!-- =========================================================
           SLIDE 1: CAPA
           ========================================================= -->
      <section class="slide slide--white is-active" data-stage="Capa">
        <svg class="cover-wave" viewBox="0 0 520 720" fill="none" aria-hidden="true">
          <path d="M415 0C365 110 385 180 330 250C265 335 305 425 220 480C150 525 145 620 95 720H520V0H415Z" fill="#7A9CE0" fill-opacity="0.72" />
          <path d="M520 120C445 190 465 295 395 365C335 425 365 510 295 570C240 615 235 675 215 720H520V120Z" fill="#1649C4" />
          <path d="M520 350C465 405 465 475 410 530C365 575 345 645 315 720H520V350Z" fill="#0F2647" />
        </svg>

        <div class="cover-top">
          <div class="cover-logos">
            <div class="cover-atom-badge" aria-hidden="true">
              <svg width="54" height="54" viewBox="0 0 48 48" fill="none" stroke="#FFFFFF" stroke-width="2.2">
                <ellipse cx="24" cy="24" rx="18" ry="7.5" />
                <ellipse cx="24" cy="24" rx="18" ry="7.5" transform="rotate(60 24 24)" />
                <ellipse cx="24" cy="24" rx="18" ry="7.5" transform="rotate(120 24 24)" />
                <circle cx="24" cy="24" r="2.8" fill="#FFFFFF" stroke="none" />
              </svg>
            </div>
            <img
              src="logo-ufpa.png"
              alt="Universidade Federal do Pará"
              class="cover-ufpa-logo"
            />
          </div>
        </div>

        <div class="cover-main">
          <span class="cover-doc-type">Trabalho de Conclusão de Curso</span>
          <h1 class="cover-brand">QuantumNet</h1>
          <p class="cover-title">
            Um Simulador de Redes Quânticas baseado em uma Arquitetura em Camadas com Interface Gráfica
          </p>
        </div>

        <div class="cover-meta">
          <div class="cover-person">
            <span class="cover-person-role">Discente</span>
            <span class="cover-person-name">Arthur Pimentel</span>
          </div>
          <div class="cover-person">
            <span class="cover-person-role">Orientador</span>
            <span class="cover-person-name">Antônio Abelém</span>
          </div>
          <div class="cover-person">
            <span class="cover-person-role">Data</span>
            <span class="cover-person-name">18/12/26</span>
          </div>
        </div>
      </section>

      <!-- =========================================================
           SLIDE 2: AGENDA
           ========================================================= -->
      <section class="slide slide--light" data-stage="Agenda">
        <svg class="wave-decor" viewBox="0 0 440 220" fill="none" aria-hidden="true">
          <path d="M90 220C140 150 205 125 270 145C335 165 375 95 440 70V220H90Z" fill="#7A9CE0" fill-opacity="0.35" />
          <path d="M165 220C215 168 275 155 330 170C380 183 410 135 440 115V220H165Z" fill="#1649C4" fill-opacity="0.88" />
          <path d="M250 220C295 188 345 185 385 194C415 200 430 175 440 165V220H250Z" fill="#0F2647" />
        </svg>

        <header class="slide-header">
          <div class="slide-title-group">
            <h1 class="slide-title">Agenda</h1>
          </div>
          <span class="page-number">2</span>
        </header>

        <div class="slide-body">
          <ul class="agenda-list">
            <li>
              <button type="button" class="agenda-item" data-target-stage="Contexto">
                <span class="agenda-page" data-agenda-page>3</span>
                <span class="agenda-title">Introdução</span>
              </button>
            </li>
            <li>
              <button type="button" class="agenda-item" data-target-stage="Motivação">
                <span class="agenda-page" data-agenda-page>4</span>
                <span class="agenda-title">Motivação</span>
              </button>
            </li>
            <li>
              <button type="button" class="agenda-item" data-target-stage="Fundamentos">
                <span class="agenda-page" data-agenda-page>5</span>
                <span class="agenda-title">Fundamentos</span>
              </button>
            </li>
            <li>
              <button type="button" class="agenda-item" data-target-stage="Justificativa">
                <span class="agenda-page" data-agenda-page>6</span>
                <span class="agenda-title">Trabalhos Relacionados</span>
              </button>
            </li>
            <li>
              <button type="button" class="agenda-item" data-target-stage="Proposta">
                <span class="agenda-page" data-agenda-page>7</span>
                <span class="agenda-title">Proposta: QuantumNet</span>
              </button>
            </li>
            <li>
              <button type="button" class="agenda-item" data-target-stage="Resultados">
                <span class="agenda-page" data-agenda-page>8</span>
                <span class="agenda-title">Resultados</span>
              </button>
            </li>
          </ul>
        </div>
      </section>
`);
