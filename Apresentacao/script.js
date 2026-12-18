(() => {
  const viewport = document.querySelector(".deck-viewport");
  const stage = document.getElementById("deck-stage");
  const pageStrip = document.getElementById("page-strip");
  const footer = document.getElementById("deck-footer");
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const fsBtn = document.getElementById("btn-fullscreen");
  const counter = document.getElementById("slide-counter");

  // Monta os slides modulares registrados em slides/*.js
  if (Array.isArray(window.DECK_SECTIONS) && window.DECK_SECTIONS.length > 0) {
    stage.innerHTML = window.DECK_SECTIONS.join("\n");
  }

  const slides = Array.from(document.querySelectorAll(".slide"));

  const SLIDE_W = 1280;
  const SLIDE_H = 720;
  const BOTTOM_TRIGGER_PX = 84;
  let current = 0;
  let currentStep = 0;

  function getMaxStep(slide) {
    if (!slide) return 0;
    const stepEls = slide.querySelectorAll("[data-step], [data-step-only], [data-step-range]");
    let max = 0;
    stepEls.forEach((el) => {
      const range = el.getAttribute("data-step-range");
      if (range) {
        const parts = range.split("-").map(Number);
        const end = parts[1] || parts[0] || 0;
        if (end > max) max = end;
        return;
      }
      const n = Number(el.getAttribute("data-step") || el.getAttribute("data-step-only")) || 0;
      if (n > max) max = n;
    });
    return max;
  }

  function applySteps(slide, step) {
    if (!slide) return;
    slide.querySelectorAll("[data-step]").forEach((el) => {
      const n = Number(el.getAttribute("data-step")) || 0;
      el.classList.toggle("is-step-visible", n <= step);
    });
    slide.querySelectorAll("[data-step-only]").forEach((el) => {
      const n = Number(el.getAttribute("data-step-only")) || 0;
      el.classList.toggle("is-step-visible", n === step);
    });
    slide.querySelectorAll("[data-step-range]").forEach((el) => {
      const parts = el.getAttribute("data-step-range").split("-").map(Number);
      const start = parts[0] || 0;
      const end = parts[1] || start;
      el.classList.toggle("is-step-visible", step >= start && step <= end);
    });
  }

  // Gera automaticamente um quadradinho numerado para cada slide
  const pageButtons = slides.map((_, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "page-sq";
    btn.textContent = String(idx + 1);
    btn.setAttribute("aria-label", `Ir para página ${idx + 1}`);
    btn.addEventListener("click", () => goTo(idx, 0));
    pageStrip.appendChild(btn);
    return btn;
  });

  // Numera automaticamente os indicadores no canto superior direito
  slides.forEach((slide, idx) => {
    const numEl = slide.querySelector(".page-number");
    if (numEl) {
      numEl.textContent = String(idx + 1);
    }
  });

  // Sincroniza os números de página e a navegação clicável da Agenda
  document.querySelectorAll(".agenda-item[data-target-stage]").forEach((item) => {
    const stageName = item.getAttribute("data-target-stage");
    const targetIdx = slides.findIndex(
      (slide) => slide.getAttribute("data-stage") === stageName
    );
    if (targetIdx === -1) return;

    const pageEl = item.querySelector("[data-agenda-page]");
    if (pageEl) {
      pageEl.textContent = String(targetIdx + 1);
    }

    item.addEventListener("click", () => goTo(targetIdx, 0));
  });

  function scaleStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / SLIDE_W, vh / SLIDE_H);
    stage.style.transform = `scale(${scale})`;
  }

  function centerActiveSquare(idx) {
    const btn = pageButtons[idx];
    if (!btn) return;
    const targetLeft = btn.offsetLeft - pageStrip.clientWidth / 2 + btn.offsetWidth / 2;
    pageStrip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }

  function syncNavButtons() {
    const maxStep = getMaxStep(slides[current]);
    counter.textContent = `${current + 1} / ${slides.length}`;
    prevBtn.disabled = current === 0 && currentStep === 0;
    nextBtn.disabled = current === slides.length - 1 && currentStep >= maxStep;
  }

  function goTo(index, step = 0) {
    const target = Math.max(0, Math.min(slides.length - 1, index));
    current = target;
    currentStep = Math.max(0, Math.min(getMaxStep(slides[current]), step));

    slides.forEach((slide, i) => {
      const isCurrent = i === current;
      slide.classList.toggle("is-active", isCurrent);
      if (isCurrent) {
        applySteps(slide, currentStep);
      }
    });

    pageButtons.forEach((btn, i) => {
      const active = i === current;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });

    centerActiveSquare(current);
    syncNavButtons();
  }

  function nextStepOrSlide() {
    const maxStep = getMaxStep(slides[current]);
    if (currentStep < maxStep) {
      currentStep += 1;
      applySteps(slides[current], currentStep);
      syncNavButtons();
    } else if (current < slides.length - 1) {
      goTo(current + 1, 0);
    }
  }

  function prevStepOrSlide() {
    if (currentStep > 0) {
      currentStep -= 1;
      applySteps(slides[current], currentStep);
      syncNavButtons();
    } else if (current > 0) {
      const prevMax = getMaxStep(slides[current - 1]);
      goTo(current - 1, prevMax);
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function syncFullscreenState() {
    const isFs = Boolean(document.fullscreenElement);
    viewport.classList.toggle("is-fullscreen", isFs);
    if (!isFs) {
      viewport.classList.remove("show-footer");
    }
    fsBtn.textContent = isFs ? "Sair tela cheia (F)" : "Tela cheia (F)";
  }

  document.addEventListener("mousemove", (e) => {
    if (!document.fullscreenElement) return;
    const nearBottom = e.clientY >= window.innerHeight - BOTTOM_TRIGGER_PX;
    const overFooter = footer.matches(":hover");
    viewport.classList.toggle("show-footer", nearBottom || overFooter);
  });

  footer.addEventListener("mouseleave", () => {
    if (document.fullscreenElement) {
      viewport.classList.remove("show-footer");
    }
  });

  document.addEventListener("fullscreenchange", syncFullscreenState);

  prevBtn.addEventListener("click", prevStepOrSlide);
  nextBtn.addEventListener("click", nextStepOrSlide);
  fsBtn.addEventListener("click", toggleFullscreen);

  stage.addEventListener("click", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("button, a, input, select, textarea")) return;
    const selection = window.getSelection();
    if (selection && selection.toString().length > 0) return;

    const rect = stage.getBoundingClientRect();
    const midpoint = rect.left + rect.width / 2;
    if (e.clientX >= midpoint) {
      nextStepOrSlide();
    } else {
      prevStepOrSlide();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      nextStepOrSlide();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      prevStepOrSlide();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0, 0);
    } else if (e.key === "End") {
      e.preventDefault();
      const last = slides.length - 1;
      goTo(last, getMaxStep(slides[last]));
    } else if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  window.addEventListener("resize", scaleStage);
  scaleStage();
  syncFullscreenState();
  goTo(0, 0);
})();
