/* =========================================================
   NEXORA — MAIN.JS  (shared across every page)
   ========================================================= */

/* ---------- Utility: LocalStorage helpers ---------- */
const NexoraStore = {
  get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.error("NexoraStore.get error", e);
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error("NexoraStore.set error", e);
    }
  },
};

/* ---------- Loading Screen ---------- */
window.addEventListener("load", () => {
  const loader = document.getElementById("loading-screen");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 400);
  }
});
// Safety net in case 'load' already fired
setTimeout(() => {
  const loader = document.getElementById("loading-screen");
  if (loader) loader.classList.add("hidden");
}, 2500);

/* ---------- Theme (Dark Mode) ---------- */
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll(".theme-icon").forEach((icon) => {
    icon.className =
      "fa-solid theme-icon " + (theme === "dark" ? "fa-sun" : "fa-moon");
  });
}
(function initTheme() {
  const saved = localStorage.getItem("theme") || "light";
  applyTheme(saved);
})();
function toggleTheme() {
  const current =
    document.documentElement.getAttribute("data-theme") === "dark"
      ? "dark"
      : "light";
  const next = current === "dark" ? "light" : "dark";
  localStorage.setItem("theme", next);
  applyTheme(next);
  showToast(
    "Theme switched",
    `${next === "dark" ? "Dark" : "Light"} mode is now active.`,
    "info",
  );
}
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll(".dark-mode-btn")
    .forEach((btn) => btn.addEventListener("click", toggleTheme));
});

/* ---------- Sticky / solid header ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) header.classList.add("solid");
      else header.classList.remove("solid");
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
  }
});

/* ---------- Mobile Nav ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".hamburger");
  const mobileNav = document.querySelector(".mobile-nav");
  const overlay = document.querySelector(".nav-overlay");
  const closeBtn = document.querySelector(".mobile-close");

  function openMenu() {
    hamburger.classList.add("open");
    mobileNav.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    hamburger.classList.remove("open");
    mobileNav.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }
  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.contains("open") ? closeMenu() : openMenu();
    });
  }
  if (overlay) overlay.addEventListener("click", closeMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);
  document
    .querySelectorAll(".mobile-nav a")
    .forEach((a) => a.addEventListener("click", closeMenu));
});

/* ---------- Active nav link detection ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = location.pathname.split("/").pop() || "index.html";
  document
    .querySelectorAll(".nav-link, .mobile-nav a[data-page]")
    .forEach((link) => {
      const target = link.getAttribute("data-page");
      if (target === page) link.classList.add("active");
    });
});

/* ---------- Scroll progress bar ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;
  window.addEventListener("scroll", () => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    bar.style.width = scrolled + "%";
  });
});

/* ---------- Back to top ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 500);
  });
  btn.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
});

/* ---------- Custom cursor ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const cursor = document.querySelector(".custom-cursor");
  if (!cursor) return;
  window.addEventListener("mousemove", (e) => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });
  document
    .querySelectorAll("a, button, .service-card, .project-card")
    .forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("grow"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("grow"));
    });
});

/* ---------- Magnetic buttons ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.25}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "translate(0,0)";
    });
  });
});

/* ---------- Scroll Reveal (IntersectionObserver) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll("[data-reveal]");
  if (!items.length) return;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  items.forEach((el) => observer.observe(el));
});

/* ---------- Toast Notifications ---------- */
function showToast(title, message, type = "info") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }
  const icons = {
    success: "fa-circle-check",
    error: "fa-circle-xmark",
    warning: "fa-triangle-exclamation",
    info: "fa-circle-info",
  };
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${icons[type] || icons.info} toast-icon"></i>
    <div class="toast-text"><strong>${title}</strong><span>${message}</span></div>
    <button class="toast-close" aria-label="Close notification"><i class="fa-solid fa-xmark"></i></button>
  `;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  const remove = () => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 350);
  };
  toast.querySelector(".toast-close").addEventListener("click", remove);
  setTimeout(remove, 5000);
}
window.showToast = showToast;

/* ---------- Cookie Consent Banner ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const banner = document.getElementById("cookie-banner");
  if (!banner) return;
  if (!localStorage.getItem("cookieConsent")) {
    setTimeout(() => banner.classList.add("show"), 1200);
  }
  banner.querySelectorAll("[data-cookie-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      localStorage.setItem("cookieConsent", btn.dataset.cookieAction);
      banner.classList.remove("show");
    });
  });
});

/* ---------- Search Overlay & Command Palette (Ctrl+K) ---------- */
const NEXORA_INDEX = [
  { label: "Home", type: "Page", url: "index.html", icon: "fa-house" },
  { label: "About Us", type: "Page", url: "about.html", icon: "fa-building" },
  {
    label: "Services",
    type: "Page",
    url: "services.html",
    icon: "fa-layer-group",
  },
  {
    label: "Portfolio",
    type: "Page",
    url: "portfolio.html",
    icon: "fa-briefcase",
  },
  { label: "FAQ", type: "Page", url: "faq.html", icon: "fa-circle-question" },
  { label: "Contact", type: "Page", url: "contact.html", icon: "fa-envelope" },
  {
    label: "Login",
    type: "Page",
    url: "login.html",
    icon: "fa-right-to-bracket",
  },
  {
    label: "Register",
    type: "Page",
    url: "register.html",
    icon: "fa-user-plus",
  },
  { label: "Dashboard", type: "Page", url: "dashboard.html", icon: "fa-gauge" },
  {
    label: "Web Development",
    type: "Service",
    url: "services.html#web-development",
    icon: "fa-code",
  },
  {
    label: "Mobile App Development",
    type: "Service",
    url: "services.html#mobile-development",
    icon: "fa-mobile-screen",
  },
  {
    label: "UI/UX Design",
    type: "Service",
    url: "services.html#ui-ux-design",
    icon: "fa-pen-ruler",
  },
  {
    label: "Digital Marketing",
    type: "Service",
    url: "services.html#digital-marketing",
    icon: "fa-bullhorn",
  },
  {
    label: "Cloud Solutions",
    type: "Service",
    url: "services.html#cloud-solutions",
    icon: "fa-cloud",
  },
  {
    label: "AI & Automation",
    type: "Service",
    url: "services.html#ai-automation",
    icon: "fa-robot",
  },
  {
    label: "E-Commerce Platform",
    type: "Project",
    url: "portfolio.html",
    icon: "fa-cart-shopping",
  },
  {
    label: "Healthcare Management System",
    type: "Project",
    url: "portfolio.html",
    icon: "fa-notes-medical",
  },
  {
    label: "Food Delivery Platform",
    type: "Project",
    url: "portfolio.html",
    icon: "fa-utensils",
  },
  {
    label: "Business Dashboard",
    type: "Project",
    url: "portfolio.html",
    icon: "fa-chart-pie",
  },
  {
    label: "AI Chatbot",
    type: "Project",
    url: "portfolio.html",
    icon: "fa-comments",
  },
  {
    label: "Social Media Platform",
    type: "Project",
    url: "portfolio.html",
    icon: "fa-share-nodes",
  },
];

function setupOverlay(overlayId, inputId, resultsId) {
  const overlay = document.getElementById(overlayId);
  if (!overlay) return null;
  const input = document.getElementById(inputId);
  const results = document.getElementById(resultsId);

  function render(list) {
    results.innerHTML =
      list
        .map(
          (item) => `
      <a href="${item.url}" class="overlay-result-item">
        <i class="fa-solid ${item.icon}"></i>
        <span>${item.label}</span>
        <span style="margin-left:auto;color:var(--text-muted);font-size:0.75rem;">${item.type}</span>
      </a>`,
        )
        .join("") ||
      `<div class="overlay-result-item" style="color:var(--text-muted);">No results found</div>`;
  }
  render(NEXORA_INDEX.slice(0, 8));

  input.addEventListener("input", () => {
    const q = input.value.toLowerCase().trim();
    const filtered = q
      ? NEXORA_INDEX.filter((i) => i.label.toLowerCase().includes(q))
      : NEXORA_INDEX.slice(0, 8);
    render(filtered);
  });

  function open() {
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    setTimeout(() => input.focus(), 50);
  }
  function close() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    input.value = "";
    render(NEXORA_INDEX.slice(0, 8));
  }
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });

  return { open, close };
}

document.addEventListener("DOMContentLoaded", () => {
  const search = setupOverlay(
    "search-overlay",
    "search-overlay-input",
    "search-overlay-results",
  );
  const palette = setupOverlay(
    "command-palette",
    "command-palette-input",
    "command-palette-results",
  );

  document
    .querySelectorAll("[data-open-search]")
    .forEach((btn) =>
      btn.addEventListener("click", () => search && search.open()),
    );
  document
    .querySelectorAll("[data-open-palette]")
    .forEach((btn) =>
      btn.addEventListener("click", () => palette && palette.open()),
    );

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palette && palette.open();
    }
  });
});

/* ---------- Generic dropdown toggler (notifications / profile) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-dropdown-trigger]").forEach((trigger) => {
    const panelId = trigger.getAttribute("data-dropdown-trigger");
    const panel = document.getElementById(panelId);
    if (!panel) return;
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      document.querySelectorAll(".dropdown-panel.open").forEach((p) => {
        if (p !== panel) p.classList.remove("open");
      });
      panel.classList.toggle("open");
    });
  });
  document.addEventListener("click", (e) => {
    document.querySelectorAll(".dropdown-panel.open").forEach((panel) => {
      if (!panel.contains(e.target)) panel.classList.remove("open");
    });
  });
});

/* ---------- Newsletter subscribe (footer) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletter-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const emailInput = form.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast(
        "Invalid email",
        "Please enter a valid email address.",
        "error",
      );
      return;
    }
    const list = NexoraStore.get("newsletterSubscribers", []);
    list.push({ email, date: new Date().toISOString() });
    NexoraStore.set("newsletterSubscribers", list);
    showToast("Subscribed!", "You will now receive Nexora updates.", "success");
    form.reset();
  });
});

/* ---------- Auth-aware header state ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const loggedIn = localStorage.getItem("loggedIn") === "true";
  const username = localStorage.getItem("username") || "User";
  document.querySelectorAll("[data-auth-login]").forEach((el) => {
    el.style.display = loggedIn ? "none" : "";
  });
  document.querySelectorAll("[data-auth-dashboard]").forEach((el) => {
    el.style.display = loggedIn ? "" : "none";
    if (loggedIn && el.tagName === "A") el.href = "dashboard.html";
  });
  document.querySelectorAll("[data-username]").forEach((el) => {
    el.textContent = username;
  });
});

/* ---------- Footer year ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll("[data-year]")
    .forEach((el) => (el.textContent = new Date().getFullYear()));
});
