(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const deck = document.getElementById("deck");
  const shell = document.querySelector(".stage-shell");
  const currentEl = document.getElementById("currentSlide");
  const totalEl = document.getElementById("totalSlides");
  const progressEl = document.getElementById("progressBar");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const params = new URLSearchParams(window.location.search);
  const captureMode = params.get("capture") === "1" || params.has("slide");
  let current = 0;

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function fitDeck() {
    const scale = Math.min(shell.clientWidth / 1920, shell.clientHeight / 1080);
    deck.style.setProperty("--scale", scale);
  }

  function showSlide(index, updateHash = true) {
    current = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
      slide.setAttribute("aria-hidden", i === current ? "false" : "true");
    });
    currentEl.textContent = pad(current + 1);
    totalEl.textContent = pad(slides.length);
    progressEl.style.width = `${((current + 1) / slides.length) * 100}%`;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === slides.length - 1;
    if (updateHash) history.replaceState(null, "", `#${current + 1}`);
    document.title = `${pad(current + 1)}｜AI時代のゲームクリエイターに求められる力`;
  }

  function move(delta) {
    showSlide(current + delta);
  }

  prevBtn.addEventListener("click", () => move(-1));
  nextBtn.addEventListener("click", () => move(1));

  window.addEventListener("keydown", (event) => {
    if (event.target instanceof HTMLInputElement) return;
    const nextKeys = ["ArrowRight", " ", "PageDown"];
    const prevKeys = ["ArrowLeft", "PageUp"];
    if (nextKeys.includes(event.key)) {
      event.preventDefault();
      move(1);
    } else if (prevKeys.includes(event.key)) {
      event.preventDefault();
      move(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      showSlide(0);
    } else if (event.key === "End") {
      event.preventDefault();
      showSlide(slides.length - 1);
    }
  });

  window.addEventListener("hashchange", () => {
    const requested = Number.parseInt(location.hash.slice(1), 10);
    if (Number.isFinite(requested)) showSlide(requested - 1, false);
  });

  window.addEventListener("resize", fitDeck);

  if (captureMode) document.body.classList.add("capture-mode");
  const querySlide = Number.parseInt(params.get("slide"), 10);
  const hashSlide = Number.parseInt(location.hash.slice(1), 10);
  const initial = Number.isFinite(querySlide) ? querySlide : hashSlide;
  fitDeck();
  showSlide(Number.isFinite(initial) ? initial - 1 : 0, false);

  window.slideDeck = {
    get current() { return current + 1; },
    get total() { return slides.length; },
    goTo(number) { showSlide(number - 1); }
  };
})();
