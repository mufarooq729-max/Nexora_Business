/* =========================================================
   NEXORA — PORTFOLIO.JS
   ========================================================= */

const NEXORA_PROJECTS = [
  {
    id: "ecommerce",
    name: "E-Commerce Platform",
    category: "web",
    catLabel: "Web",
    icon: "fa-cart-shopping",
    desc: "A full-featured online storefront with cart, checkout, and inventory management.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
    features: [
      "Product catalog & search",
      "Cart & checkout flow",
      "Admin inventory panel",
      "Order tracking",
    ],
    client: "Digital World",
    year: "2024",
  },
  {
    id: "healthcare",
    name: "Healthcare Management System",
    category: "business",
    catLabel: "Business",
    icon: "fa-notes-medical",
    desc: "Patient records, appointment scheduling, and billing for a mid-size clinic network.",
    tech: ["JavaScript", "Node.js", "MongoDB", "Chart.js"],
    features: [
      "Appointment scheduling",
      "Patient records",
      "Billing & invoices",
      "Staff dashboard",
    ],
    client: "Nova Healthcare",
    year: "2023",
  },
  {
    id: "food-delivery",
    name: "Food Delivery Platform",
    category: "mobile",
    catLabel: "Mobile",
    icon: "fa-utensils",
    desc: "On-demand food ordering app connecting restaurants, riders, and customers in real time.",
    tech: ["React Native", "Node.js", "Socket.io", "MongoDB"],
    features: [
      "Live order tracking",
      "Rider dispatch",
      "In-app payments",
      "Ratings & reviews",
    ],
    client: "FoodieGo",
    year: "2023",
  },
  {
    id: "business-dashboard",
    name: "Business Dashboard",
    category: "business",
    catLabel: "Business",
    icon: "fa-chart-pie",
    desc: "A unified analytics dashboard for tracking revenue, projects, and team performance.",
    tech: ["JavaScript", "Canvas API", "REST API"],
    features: [
      "Custom charts",
      "Role-based access",
      "Exportable reports",
      "Real-time KPIs",
    ],
    client: "Smart Solutions",
    year: "2024",
  },
  {
    id: "ai-chatbot",
    name: "AI Chatbot",
    category: "ai",
    catLabel: "AI",
    icon: "fa-comments",
    desc: "An intelligent customer-support chatbot with natural language understanding.",
    tech: ["JavaScript", "Node.js", "NLP API"],
    features: [
      "24/7 automated support",
      "Multi-language replies",
      "Ticket handoff",
      "Analytics",
    ],
    client: "TechVision Ltd",
    year: "2025",
  },
  {
    id: "social-media",
    name: "Social Media Platform",
    category: "web",
    catLabel: "Web",
    icon: "fa-share-nodes",
    desc: "A niche community platform with feeds, messaging, and creator tools.",
    tech: ["JavaScript", "Node.js", "WebSockets", "MongoDB"],
    features: [
      "Real-time feed",
      "Direct messaging",
      "Creator analytics",
      "Content moderation",
    ],
    client: "Digital World",
    year: "2025",
  },
];

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("portfolio-grid");
  if (!grid) return;

  grid.innerHTML = NEXORA_PROJECTS.map(
    (p) => `
    <div class="project-card" data-category="${p.category}" data-id="${p.id}" data-reveal="fade-up">
      <div class="project-thumb"><i class="fa-solid ${p.icon}"></i><span class="project-cat">${p.catLabel}</span></div>
      <div class="project-body">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <div class="project-actions">
          <button class="btn btn-primary btn-sm view-project" data-id="${p.id}">View Project</button>
          <a href="https://github.com" target="_blank" rel="noopener" class="btn btn-outline btn-sm"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
    </div>
  `,
  ).join("");

  // Re-run reveal observer for injected cards
  const items = grid.querySelectorAll("[data-reveal]");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  items.forEach((el) => revealObserver.observe(el));

  // Filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      grid.querySelectorAll(".project-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hide", !match);
      });
    });
  });

  // Modal
  const overlay = document.getElementById("project-modal");
  const modalBody = document.getElementById("project-modal-body");

  function openProject(id) {
    const p = NEXORA_PROJECTS.find((pr) => pr.id === id);
    if (!p) return;
    modalBody.innerHTML = `
      <div class="modal-head"><i class="fa-solid ${p.icon} hero-icon"></i>
        <button class="modal-close" id="modal-close-btn" aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">
        <h2>${p.name}</h2>
        <p style="color:var(--text-muted);margin-top:10px;">${p.desc}</p>
        <div class="modal-meta">
          <div><span>Client</span><strong>${p.client}</strong></div>
          <div><span>Year</span><strong>${p.year}</strong></div>
          <div><span>Category</span><strong>${p.catLabel}</strong></div>
          <div><span>Status</span><strong>Completed</strong></div>
        </div>
        <h4 style="margin-bottom:10px;">Key Features</h4>
        <ul class="feature-check">${p.features.map((f) => `<li><i class="fa-solid fa-check"></i>${f}</li>`).join("")}</ul>
        <h4 style="margin:16px 0 10px;">Technologies</h4>
        <div class="tech-tags">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
        <div class="modal-actions">
          <a href="#" class="btn btn-primary" onclick="showToast('Live Demo','Demo link is illustrative for this showcase project.','info');return false;"><i class="fa-solid fa-arrow-up-right-from-square"></i> Live Demo</a>
          <a href="https://github.com" target="_blank" rel="noopener" class="btn btn-outline"><i class="fa-brands fa-github"></i> GitHub</a>
        </div>
      </div>
    `;
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
    document
      .getElementById("modal-close-btn")
      .addEventListener("click", closeProject);
  }
  function closeProject() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  }
  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".view-project");
    if (btn) openProject(btn.dataset.id);
  });
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeProject();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProject();
  });
});
