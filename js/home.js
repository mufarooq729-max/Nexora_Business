/* =========================================================
   NEXORA — HOME.JS
   ========================================================= */

/* ---------- Typing animation ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("typed-text");
  if (!el) return;
  const words = [
    "Digital Solutions",
    "Web Development",
    "Business Automation",
    "AI Solutions",
  ];
  let wordIndex = 0,
    charIndex = 0,
    deleting = false;

  function tick() {
    const current = words[wordIndex];
    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
      }
    }
    setTimeout(tick, deleting ? 45 : 85);
  }
  tick();
});

/* ---------- Animated counters ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll("[data-counter]");
  if (!counters.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.counter);
        const suffix = el.dataset.suffix || "";
        const duration = 1600;
        const start = performance.now();
        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target) + suffix;
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = target + suffix;
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((c) => observer.observe(c));
});

/* ---------- Progress bars (Why choose us) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const bars = document.querySelectorAll(".progress-bar-fill");
  if (!bars.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.value + "%";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 },
  );
  bars.forEach((b) => observer.observe(b));
});

/* ---------- Image / content slider ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".slider");
  if (!slider) return;
  const track = slider.querySelector(".slider-track");
  const slides = Array.from(slider.querySelectorAll(".slide"));
  const dotsWrap = slider.querySelector(".slider-dots");
  const prevBtn = slider.querySelector(".slider-prev");
  const nextBtn = slider.querySelector(".slider-next");
  let index = 0;
  let autoTimer;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, di) => d.classList.toggle("active", di === index));
  }
  function next() {
    goTo(index + 1);
  }
  function prev() {
    goTo(index - 1);
  }
  function startAuto() {
    autoTimer = setInterval(next, 4500);
  }
  function stopAuto() {
    clearInterval(autoTimer);
  }

  nextBtn.addEventListener("click", () => {
    next();
    stopAuto();
    startAuto();
  });
  prevBtn.addEventListener("click", () => {
    prev();
    stopAuto();
    startAuto();
  });
  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);
  slider.setAttribute("tabindex", "0");
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      next();
      stopAuto();
      startAuto();
    }
    if (e.key === "ArrowLeft") {
      prev();
      stopAuto();
      startAuto();
    }
  });

  startAuto();
});

/* ---------- Testimonial carousel ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const track = document.querySelector(".testimonial-track");
  if (!track) return;
  const cards = Array.from(track.children);
  let i = 0;
  setInterval(() => {
    i = (i + 1) % cards.length;
    track.style.transform = `translateX(-${i * 100}%)`;
  }, 5000);
});
