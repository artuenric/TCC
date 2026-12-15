(() => {
  const stage = document.getElementById("deck-stage");
  const slides = Array.from(document.querySelectorAll(".slide"));
  const crumbs = Array.from(document.querySelectorAll(".crumb-btn"));
  const prevBtn = document.getElementById("btn-prev");
  const nextBtn = document.getElementById("btn-next");
  const fsBtn = document.getElementById("btn-fullscreen");
  const counter = document.getElementById("slide-counter");

  const SLIDE_W = 1280;
  const SLIDE_H = 720;
  let current = 0;

  function scaleStage() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const scale = Math.min(vw / SLIDE_W, vh / SLIDE_H);
    stage.style.transform = `scale(${scale})`;
  }

  function goTo(index) {
    const target = Math.max(0, Math.min(slides.length - 1, index));
    current = target;

    slides.forEach((slide, i) => {
      slide.classList.toggle("is-active", i === current);
    });

    crumbs.forEach((crumb, i) => {
      crumb.classList.toggle("is-active", i === current);
      crumb.setAttribute("aria-current", i === current ? "step" : "false");
    });

    const isDark = slides[current].classList.contains("slide--periwinkle");
    stage.classList.toggle("is-dark-slide", isDark);

    counter.textContent = `${current + 1} / ${slides.length}`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === slides.length - 1;
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));
  fsBtn.addEventListener("click", toggleFullscreen);

  crumbs.forEach((btn, idx) => {
    btn.addEventListener("click", () => goTo(idx));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      goTo(current - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(slides.length - 1);
    } else if (e.key.toLowerCase() === "f") {
      e.preventDefault();
      toggleFullscreen();
    }
  });

  window.addEventListener("resize", scaleStage);
  scaleStage();
  goTo(0);
})();
