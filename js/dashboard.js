/* =========================================================
   NEXORA — DASHBOARD.JS
   ========================================================= */

/* ---------- Demo data seeding ---------- */
function seedDashboardData() {
  if (!NexoraStore.get("projects")) {
    NexoraStore.set("projects", [
      {
        id: "PRJ-1001",
        name: "E-Commerce Platform",
        client: "Digital World",
        category: "Web",
        status: "completed",
        deadline: "2024-05-12",
        budget: 4200,
      },
      {
        id: "PRJ-1002",
        name: "Healthcare Management System",
        client: "Nova Healthcare",
        category: "Business",
        status: "in-progress",
        deadline: "2026-09-30",
        budget: 8600,
      },
      {
        id: "PRJ-1003",
        name: "Food Delivery App",
        client: "FoodieGo",
        category: "Mobile",
        status: "in-progress",
        deadline: "2026-10-18",
        budget: 6100,
      },
      {
        id: "PRJ-1004",
        name: "AI Customer Support",
        client: "TechVision Ltd",
        category: "AI",
        status: "pending",
        deadline: "2026-11-05",
        budget: 5300,
      },
      {
        id: "PRJ-1005",
        name: "Business Analytics Dashboard",
        client: "Smart Solutions",
        category: "Business",
        status: "completed",
        deadline: "2024-02-20",
        budget: 3900,
      },
    ]);
  }
  if (!NexoraStore.get("clients")) {
    NexoraStore.set("clients", [
      {
        id: "CLT-01",
        name: "Alex Johnson",
        company: "TechVision Ltd",
        email: "alex@techvision.com",
        project: "AI Customer Support",
        status: "active",
        joined: "2023-03-11",
      },
      {
        id: "CLT-02",
        name: "Priya Sharma",
        company: "Nova Healthcare",
        email: "priya@novahealth.com",
        project: "Healthcare Management System",
        status: "active",
        joined: "2023-07-02",
      },
      {
        id: "CLT-03",
        name: "Daniel Reyes",
        company: "FoodieGo",
        email: "daniel@foodiego.com",
        project: "Food Delivery App",
        status: "active",
        joined: "2024-01-15",
      },
      {
        id: "CLT-04",
        name: "Sara Malik",
        company: "Digital World",
        email: "sara@digitalworld.com",
        project: "E-Commerce Platform",
        status: "inactive",
        joined: "2022-11-08",
      },
      {
        id: "CLT-05",
        name: "Omar Farid",
        company: "Smart Solutions",
        email: "omar@smartsolutions.com",
        project: "Business Analytics Dashboard",
        status: "active",
        joined: "2023-09-27",
      },
    ]);
  }
  if (!NexoraStore.get("invoices")) {
    NexoraStore.set("invoices", [
      {
        id: "INV-2001",
        client: "TechVision Ltd",
        date: "2026-07-01",
        amount: 2400,
        status: "paid",
      },
      {
        id: "INV-2002",
        client: "Nova Healthcare",
        date: "2026-07-15",
        amount: 3600,
        status: "pending",
      },
      {
        id: "INV-2003",
        client: "FoodieGo",
        date: "2026-06-20",
        amount: 1800,
        status: "overdue",
      },
      {
        id: "INV-2004",
        client: "Digital World",
        date: "2026-05-30",
        amount: 4200,
        status: "paid",
      },
      {
        id: "INV-2005",
        client: "Smart Solutions",
        date: "2026-08-05",
        amount: 2900,
        status: "pending",
      },
    ]);
  }
  if (!NexoraStore.get("contactMessages")) {
    NexoraStore.set("contactMessages", [
      {
        id: "MSG-1",
        name: "Alex Johnson",
        email: "alex@techvision.com",
        phone: "+1 555 0101",
        company: "TechVision Ltd",
        service: "AI & Automation",
        budget: "$5,000 - $10,000",
        message: "We would like a proposal for an AI support chatbot.",
        date: "2026-08-10T10:00:00Z",
        read: true,
        archived: false,
      },
      {
        id: "MSG-2",
        name: "Priya Sharma",
        email: "priya@novahealth.com",
        phone: "+1 555 0102",
        company: "Nova Healthcare",
        service: "Web Development",
        budget: "$10,000+",
        message: "Interested in a full patient management portal.",
        date: "2026-08-14T14:20:00Z",
        read: false,
        archived: false,
      },
      {
        id: "MSG-3",
        name: "Daniel Reyes",
        email: "daniel@foodiego.com",
        phone: "+1 555 0103",
        company: "FoodieGo",
        service: "Mobile App Development",
        budget: "$5,000 - $10,000",
        message: "Need a delivery rider tracking feature added.",
        date: "2026-08-18T09:15:00Z",
        read: false,
        archived: false,
      },
      {
        id: "MSG-4",
        name: "Sara Malik",
        email: "sara@digitalworld.com",
        phone: "+1 555 0104",
        company: "Digital World",
        service: "Digital Marketing",
        budget: "$1,000 - $5,000",
        message: "Looking for an SEO and marketing audit.",
        date: "2026-08-20T16:40:00Z",
        read: false,
        archived: false,
      },
      {
        id: "MSG-5",
        name: "Omar Farid",
        email: "omar@smartsolutions.com",
        phone: "+1 555 0105",
        company: "Smart Solutions",
        service: "Cloud Solutions",
        budget: "$5,000 - $10,000",
        message: "We want to migrate our infrastructure to the cloud.",
        date: "2026-08-22T11:05:00Z",
        read: true,
        archived: false,
      },
    ]);
  }
  if (!NexoraStore.get("dashSettings")) {
    NexoraStore.set("dashSettings", {
      emailNotif: true,
      projectNotif: true,
      messageNotif: false,
      compactSidebar: false,
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (!document.body.classList.contains("dashboard-body")) return;
  seedDashboardData();

  /* ---------- Greeting / username ---------- */
  const username = localStorage.getItem("username") || "User";
  document
    .querySelectorAll("[data-username]")
    .forEach((el) => (el.textContent = username));
  document
    .querySelectorAll("[data-user-initial]")
    .forEach((el) => (el.textContent = username.charAt(0).toUpperCase()));

  /* ---------- Sidebar navigation (SPA-style sections) ---------- */
  const links = document.querySelectorAll(".dash-link[data-section]");
  const sections = document.querySelectorAll(".dash-section");
  function showSection(id) {
    sections.forEach((s) => s.classList.toggle("active", s.id === id));
    links.forEach((l) =>
      l.classList.toggle("active", l.dataset.section === id),
    );
    const titleEl = document.getElementById("dash-current-title");
    const active = document.querySelector(`.dash-link[data-section="${id}"]`);
    if (titleEl && active)
      titleEl.textContent = active.querySelector("span").textContent;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      showSection(link.dataset.section);
      document.querySelector(".dash-sidebar").classList.remove("open");
    });
  });
  document.querySelectorAll("[data-go-section]").forEach((btn) => {
    btn.addEventListener("click", () => showSection(btn.dataset.goSection));
  });
  showSection("overview");

  /* ---------- Sidebar collapse / mobile toggle ---------- */
  const sidebarToggle = document.getElementById("sidebar-toggle");
  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        document.querySelector(".dash-sidebar").classList.toggle("open");
      } else {
        document.body.classList.toggle("sidebar-collapsed");
      }
    });
  }

  /* ================= KPI + Overview ================= */
  renderKpis();
  renderActivityFeed();

  /* ================= Charts ================= */
  let currentRange = "30";
  drawCharts(currentRange);
  document.querySelectorAll(".range-tabs button").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".range-tabs button")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentRange = btn.dataset.range;
      drawCharts(currentRange);
    });
  });

  /* ================= Tables ================= */
  renderProjectsTable();
  renderClientsTable();
  renderInvoicesTable();
  renderMessages("unread");

  /* ================= Settings ================= */
  initSettings();

  /* ================= Quick actions ================= */
  document.querySelectorAll(".quick-action[data-quick]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.dataset.quick;
      if (action === "add-project") {
        showSection("projects");
        openProjectModal();
      }
      if (action === "add-client") {
        showSection("clients");
        openClientModal();
      }
      if (action === "new-invoice") {
        showSection("invoices");
        openInvoiceModal();
      }
      if (action === "view-messages") {
        showSection("messages");
      }
    });
  });
});

/* ---------- KPI cards ---------- */
function renderKpis() {
  const wrap = document.getElementById("kpi-grid");
  if (!wrap) return;
  const kpis = [
    {
      label: "Total Revenue",
      value: "$84,250",
      change: "+12.4%",
      up: true,
      icon: "fa-sack-dollar",
      color: "var(--success)",
    },
    {
      label: "Total Projects",
      value: "128",
      change: "+8.1%",
      up: true,
      icon: "fa-diagram-project",
      color: "var(--primary)",
    },
    {
      label: "Active Clients",
      value: "64",
      change: "+4.6%",
      up: true,
      icon: "fa-users",
      color: "var(--secondary)",
    },
    {
      label: "Pending Tasks",
      value: "17",
      change: "-3.2%",
      up: false,
      icon: "fa-list-check",
      color: "var(--warning)",
    },
  ];
  wrap.innerHTML = kpis
    .map(
      (k) => `
    <div class="kpi-card">
      <div class="kpi-top">
        <div class="kpi-icon" style="background:${k.color}"><i class="fa-solid ${k.icon}"></i></div>
        <span class="kpi-change ${k.up ? "up" : "down"}"><i class="fa-solid ${k.up ? "fa-arrow-up" : "fa-arrow-down"}"></i> ${k.change}</span>
      </div>
      <div class="kpi-value">${k.value}</div>
      <div class="kpi-label">${k.label}</div>
      <canvas class="kpi-spark" width="220" height="34" data-spark="${k.up ? 1 : 0}"></canvas>
    </div>
  `,
    )
    .join("");
  wrap
    .querySelectorAll("[data-spark]")
    .forEach((c) => drawSpark(c, c.dataset.spark === "1"));
}
function drawSpark(canvas, up) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width,
    h = canvas.height;
  const points = Array.from({ length: 12 }, () => Math.random());
  if (!up) points.reverse();
  ctx.clearRect(0, 0, w, h);
  ctx.beginPath();
  points.forEach((p, i) => {
    const x = (i / (points.length - 1)) * w;
    const y = h - p * (h - 6) - 3;
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = up ? "#10B981" : "#EF4444";
  ctx.lineWidth = 2;
  ctx.stroke();
}

/* ---------- Activity feed ---------- */
function renderActivityFeed() {
  const wrap = document.getElementById("activity-feed");
  if (!wrap) return;
  const items = [
    'New project "AI Customer Support" was created',
    "Invoice INV-2002 marked as pending",
    "Client Sara Malik updated her profile",
    "Message received from Omar Farid",
    'Project "E-Commerce Platform" marked completed',
  ];
  wrap.innerHTML = items
    .map(
      (t, i) => `
    <div class="activity-item"><div class="activity-dot"></div>
      <div><p>${t}</p><span>${i + 1} day${i === 0 ? "" : "s"} ago</span></div>
    </div>`,
    )
    .join("");
}

/* ================= CANVAS CHARTS (no Chart.js) ================= */
function rangeMultiplier(range) {
  return { 7: 7, 30: 30, 90: 90, 365: 12 }[range] || 30;
}
function seededSeries(range, base, variance) {
  const n = range === "365" ? 12 : range === "7" ? 7 : range === "90" ? 12 : 15;
  const arr = [];
  let val = base;
  for (let i = 0; i < n; i++) {
    val += (Math.random() - 0.4) * variance;
    val = Math.max(val, base * 0.3);
    arr.push(Math.round(val));
  }
  return arr;
}

function drawCharts(range) {
  drawLineChart("revenue-chart", seededSeries(range, 4000, 900), "#2563EB");
  drawBarChart("projects-chart", seededSeries(range, 8, 4));
  drawDoughnutChart("clients-chart", [
    { label: "Active", value: 64, color: "#2563EB" },
    { label: "New", value: 18, color: "#06B6D4" },
    { label: "Inactive", value: 12, color: "#EF4444" },
  ]);
}

function setupCanvas(id) {
  const canvas = document.getElementById(id);
  if (!canvas) return null;
  const parent = canvas.parentElement;
  const ratio = window.devicePixelRatio || 1;
  const w = parent.clientWidth;
  const h = 220;
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  canvas.style.width = w + "px";
  canvas.style.height = h + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  return { ctx, w, h };
}

function drawLineChart(id, data, color) {
  const setup = setupCanvas(id);
  if (!setup) return;
  const { ctx, w, h } = setup;
  ctx.clearRect(0, 0, w, h);
  const pad = 24;
  const max = Math.max(...data) * 1.15;
  const min = Math.min(...data) * 0.85;
  const stepX = (w - pad * 2) / (data.length - 1);

  // grid
  ctx.strokeStyle = "rgba(148,163,184,0.2)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = pad + ((h - pad * 2) / 4) * i;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(w - pad, y);
    ctx.stroke();
  }

  // gradient fill
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, color + "55");
  grad.addColorStop(1, color + "00");

  ctx.beginPath();
  data.forEach((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.lineTo(w - pad, h - pad);
  ctx.lineTo(pad, h - pad);
  ctx.closePath();
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  data.forEach((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = "round";
  ctx.stroke();

  data.forEach((v, i) => {
    const x = pad + i * stepX;
    const y = h - pad - ((v - min) / (max - min || 1)) * (h - pad * 2);
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });
}

function drawBarChart(id, data) {
  const setup = setupCanvas(id);
  if (!setup) return;
  const { ctx, w, h } = setup;
  ctx.clearRect(0, 0, w, h);
  const pad = 24;
  const max = Math.max(...data) * 1.2;
  const gap = 10;
  const barW = (w - pad * 2 - gap * (data.length - 1)) / data.length;

  data.forEach((v, i) => {
    const barH = (v / max) * (h - pad * 2);
    const x = pad + i * (barW + gap);
    const y = h - pad - barH;
    const grad = ctx.createLinearGradient(0, y, 0, h - pad);
    grad.addColorStop(0, "#7C3AED");
    grad.addColorStop(1, "#2563EB");
    ctx.fillStyle = grad;
    roundRect(ctx, x, y, barW, barH, 5);
    ctx.fill();
  });
}
function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawDoughnutChart(id, segments) {
  const setup = setupCanvas(id);
  if (!setup) return;
  const { ctx, w, h } = setup;
  ctx.clearRect(0, 0, w, h);
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  const cx = w / 2,
    cy = h / 2,
    radius = Math.min(w, h) / 2 - 10,
    inner = radius * 0.6;
  let start = -Math.PI / 2;
  segments.forEach((seg) => {
    const angle = (seg.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, radius, start, start + angle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.fill();
    start += angle;
  });
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle =
    getComputedStyle(document.body).getPropertyValue("--text-color") ||
    "#0F172A";
  ctx.font = "700 16px Poppins, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(total, cx, cy + 6);
}

window.addEventListener("resize", () => {
  const active = document.querySelector(".range-tabs button.active");
  if (document.body.classList.contains("dashboard-body"))
    drawCharts(active ? active.dataset.range : "30");
});

/* ================= PROJECTS TABLE ================= */
function renderProjectsTable(filter = "") {
  const tbody = document.getElementById("projects-tbody");
  if (!tbody) return;
  const data = NexoraStore.get("projects", []).filter(
    (p) =>
      !filter ||
      p.name.toLowerCase().includes(filter) ||
      p.client.toLowerCase().includes(filter),
  );

  tbody.innerHTML = data.length
    ? data
        .map(
          (p) => `
    <tr>
      <td><strong>${p.name}</strong><br><span style="color:var(--text-muted);font-size:0.78rem;">${p.id}</span></td>
      <td>${p.client}</td>
      <td>${p.category}</td>
      <td><span class="status-pill ${p.status}">${p.status.replace("-", " ")}</span></td>
      <td>${p.deadline}</td>
      <td>$${p.budget.toLocaleString()}</td>
      <td class="row-actions">
        <button class="edit-project" data-id="${p.id}" aria-label="Edit"><i class="fa-solid fa-pen"></i></button>
        <button class="del del-project" data-id="${p.id}" aria-label="Delete"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`,
        )
        .join("")
    : `<tr><td colspan="7"><div class="empty-state"><i class="fa-solid fa-folder-open"></i><p>No projects found.</p></div></td></tr>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("projects-search");
  if (search)
    search.addEventListener("input", () =>
      renderProjectsTable(search.value.toLowerCase()),
    );

  const addBtn = document.getElementById("add-project-btn");
  if (addBtn) addBtn.addEventListener("click", () => openProjectModal());

  const tbody = document.getElementById("projects-tbody");
  if (tbody) {
    tbody.addEventListener("click", (e) => {
      const editBtn = e.target.closest(".edit-project");
      const delBtn = e.target.closest(".del-project");
      if (editBtn) openProjectModal(editBtn.dataset.id);
      if (delBtn) {
        const projects = NexoraStore.get("projects", []).filter(
          (p) => p.id !== delBtn.dataset.id,
        );
        NexoraStore.set("projects", projects);
        renderProjectsTable();
        showToast("Project deleted", "The project was removed.", "success");
      }
    });
  }

  const filterSelect = document.getElementById("projects-status-filter");
  if (filterSelect) {
    filterSelect.addEventListener("change", () => {
      const all = NexoraStore.get("projects", []);
      const val = filterSelect.value;
      const tbody = document.getElementById("projects-tbody");
      const filtered = val ? all.filter((p) => p.status === val) : all;
      tbody.innerHTML = filtered.length
        ? filtered
            .map(
              (p) => `
        <tr><td><strong>${p.name}</strong></td><td>${p.client}</td><td>${p.category}</td>
        <td><span class="status-pill ${p.status}">${p.status.replace("-", " ")}</span></td>
        <td>${p.deadline}</td><td>$${p.budget.toLocaleString()}</td>
        <td class="row-actions"><button class="edit-project" data-id="${p.id}"><i class="fa-solid fa-pen"></i></button>
        <button class="del del-project" data-id="${p.id}"><i class="fa-solid fa-trash"></i></button></td></tr>`,
            )
            .join("")
        : `<tr><td colspan="7"><div class="empty-state"><i class="fa-solid fa-folder-open"></i><p>No projects found.</p></div></td></tr>`;
    });
  }
});

function openProjectModal(id) {
  const modal = document.getElementById("generic-modal");
  const body = document.getElementById("generic-modal-body");
  const projects = NexoraStore.get("projects", []);
  const existing = id ? projects.find((p) => p.id === id) : null;

  body.innerHTML = `
    <div class="modal-body">
      <h2>${existing ? "Edit Project" : "Add New Project"}</h2>
      <form id="project-form" style="margin-top:20px;">
        <div class="form-group"><label>Project Name <span class="req">*</span></label><input required class="form-control" id="pf-name" value="${existing ? existing.name : ""}"></div>
        <div class="form-group"><label>Client <span class="req">*</span></label><input required class="form-control" id="pf-client" value="${existing ? existing.client : ""}"></div>
        <div class="form-group"><label>Category</label>
          <select class="form-control" id="pf-category">
            ${["Web", "Mobile", "Business", "AI", "UI/UX"].map((c) => `<option ${existing && existing.category === c ? "selected" : ""}>${c}</option>`).join("")}
          </select>
        </div>
        <div class="form-group"><label>Status</label>
          <select class="form-control" id="pf-status">
            <option value="pending" ${existing && existing.status === "pending" ? "selected" : ""}>Pending</option>
            <option value="in-progress" ${existing && existing.status === "in-progress" ? "selected" : ""}>In Progress</option>
            <option value="completed" ${existing && existing.status === "completed" ? "selected" : ""}>Completed</option>
          </select>
        </div>
        <div class="form-group"><label>Deadline</label><input type="date" class="form-control" id="pf-deadline" value="${existing ? existing.deadline : ""}"></div>
        <div class="form-group"><label>Budget ($)</label><input type="number" class="form-control" id="pf-budget" value="${existing ? existing.budget : ""}"></div>
        <div class="modal-actions">
          <button type="submit" class="btn btn-primary btn-block">${existing ? "Save Changes" : "Add Project"}</button>
        </div>
      </form>
    </div>`;
  showGenericModal();

  document.getElementById("project-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const projects = NexoraStore.get("projects", []);
    const payload = {
      name: document.getElementById("pf-name").value.trim(),
      client: document.getElementById("pf-client").value.trim(),
      category: document.getElementById("pf-category").value,
      status: document.getElementById("pf-status").value,
      deadline: document.getElementById("pf-deadline").value || "TBD",
      budget: parseFloat(document.getElementById("pf-budget").value) || 0,
    };
    if (existing) {
      Object.assign(existing, payload);
    } else {
      projects.push({ id: "PRJ-" + Date.now(), ...payload });
    }
    NexoraStore.set("projects", projects);
    renderProjectsTable();
    closeGenericModal();
    showToast(
      existing ? "Project updated" : "Project added",
      `${payload.name} was saved successfully.`,
      "success",
    );
  });
}

/* ================= CLIENTS TABLE ================= */
function renderClientsTable(filter = "") {
  const tbody = document.getElementById("clients-tbody");
  if (!tbody) return;
  const data = NexoraStore.get("clients", []).filter(
    (c) =>
      !filter ||
      c.name.toLowerCase().includes(filter) ||
      c.company.toLowerCase().includes(filter),
  );
  tbody.innerHTML = data.length
    ? data
        .map(
          (c) => `
    <tr>
      <td><strong>${c.name}</strong></td>
      <td>${c.company}</td>
      <td>${c.email}</td>
      <td>${c.project}</td>
      <td><span class="status-pill ${c.status}">${c.status}</span></td>
      <td>${c.joined}</td>
      <td class="row-actions"><button class="del del-client" data-id="${c.id}" aria-label="Delete"><i class="fa-solid fa-trash"></i></button></td>
    </tr>`,
        )
        .join("")
    : `<tr><td colspan="7"><div class="empty-state"><i class="fa-solid fa-user-slash"></i><p>No clients found.</p></div></td></tr>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("clients-search");
  if (search)
    search.addEventListener("input", () =>
      renderClientsTable(search.value.toLowerCase()),
    );

  const addBtn = document.getElementById("add-client-btn");
  if (addBtn) addBtn.addEventListener("click", () => openClientModal());

  const tbody = document.getElementById("clients-tbody");
  if (tbody) {
    tbody.addEventListener("click", (e) => {
      const delBtn = e.target.closest(".del-client");
      if (delBtn) {
        const clients = NexoraStore.get("clients", []).filter(
          (c) => c.id !== delBtn.dataset.id,
        );
        NexoraStore.set("clients", clients);
        renderClientsTable();
        showToast(
          "Client removed",
          "The client record was deleted.",
          "success",
        );
      }
    });
  }
});

function openClientModal() {
  const body = document.getElementById("generic-modal-body");
  body.innerHTML = `
    <div class="modal-body">
      <h2>Add New Client</h2>
      <form id="client-form" style="margin-top:20px;">
        <div class="form-group"><label>Full Name <span class="req">*</span></label><input required class="form-control" id="cf-name"></div>
        <div class="form-group"><label>Company</label><input class="form-control" id="cf-company"></div>
        <div class="form-group"><label>Email <span class="req">*</span></label><input required type="email" class="form-control" id="cf-email"></div>
        <div class="form-group"><label>Project</label><input class="form-control" id="cf-project"></div>
        <div class="modal-actions"><button type="submit" class="btn btn-primary btn-block">Add Client</button></div>
      </form>
    </div>`;
  showGenericModal();
  document.getElementById("client-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const clients = NexoraStore.get("clients", []);
    clients.push({
      id: "CLT-" + Date.now(),
      name: document.getElementById("cf-name").value.trim(),
      company: document.getElementById("cf-company").value.trim() || "—",
      email: document.getElementById("cf-email").value.trim(),
      project: document.getElementById("cf-project").value.trim() || "—",
      status: "active",
      joined: new Date().toISOString().slice(0, 10),
    });
    NexoraStore.set("clients", clients);
    renderClientsTable();
    closeGenericModal();
    showToast("Client added", "New client was saved successfully.", "success");
  });
}

/* ================= INVOICES TABLE ================= */
function renderInvoicesTable(filter = "") {
  const tbody = document.getElementById("invoices-tbody");
  if (!tbody) return;
  const data = NexoraStore.get("invoices", []).filter(
    (i) =>
      !filter ||
      i.client.toLowerCase().includes(filter) ||
      i.id.toLowerCase().includes(filter),
  );
  tbody.innerHTML = data.length
    ? data
        .map(
          (i) => `
    <tr>
      <td><strong>${i.id}</strong></td>
      <td>${i.client}</td>
      <td>${i.date}</td>
      <td>$${i.amount.toLocaleString()}</td>
      <td><span class="status-pill ${i.status}">${i.status}</span></td>
      <td class="row-actions">
        <button class="download-invoice" data-id="${i.id}" aria-label="Download"><i class="fa-solid fa-download"></i></button>
        <button class="del del-invoice" data-id="${i.id}" aria-label="Delete"><i class="fa-solid fa-trash"></i></button>
      </td>
    </tr>`,
        )
        .join("")
    : `<tr><td colspan="6"><div class="empty-state"><i class="fa-solid fa-file-invoice"></i><p>No invoices found.</p></div></td></tr>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const search = document.getElementById("invoices-search");
  if (search)
    search.addEventListener("input", () =>
      renderInvoicesTable(search.value.toLowerCase()),
    );

  const addBtn = document.getElementById("add-invoice-btn");
  if (addBtn) addBtn.addEventListener("click", () => openInvoiceModal());

  const tbody = document.getElementById("invoices-tbody");
  if (tbody) {
    tbody.addEventListener("click", (e) => {
      const delBtn = e.target.closest(".del-invoice");
      const dlBtn = e.target.closest(".download-invoice");
      if (delBtn) {
        const invoices = NexoraStore.get("invoices", []).filter(
          (i) => i.id !== delBtn.dataset.id,
        );
        NexoraStore.set("invoices", invoices);
        renderInvoicesTable();
        showToast("Invoice deleted", "The invoice was removed.", "success");
      }
      if (dlBtn) downloadInvoice(dlBtn.dataset.id);
    });
  }
});

function openInvoiceModal() {
  const body = document.getElementById("generic-modal-body");
  body.innerHTML = `
    <div class="modal-body">
      <h2>New Invoice</h2>
      <form id="invoice-form" style="margin-top:20px;">
        <div class="form-group"><label>Client <span class="req">*</span></label><input required class="form-control" id="if-client"></div>
        <div class="form-group"><label>Amount ($) <span class="req">*</span></label><input required type="number" class="form-control" id="if-amount"></div>
        <div class="form-group"><label>Status</label>
          <select class="form-control" id="if-status"><option value="pending">Pending</option><option value="paid">Paid</option><option value="overdue">Overdue</option></select>
        </div>
        <div class="modal-actions"><button type="submit" class="btn btn-primary btn-block">Create Invoice</button></div>
      </form>
    </div>`;
  showGenericModal();
  document.getElementById("invoice-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const invoices = NexoraStore.get("invoices", []);
    invoices.unshift({
      id: "INV-" + Date.now().toString().slice(-6),
      client: document.getElementById("if-client").value.trim(),
      date: new Date().toISOString().slice(0, 10),
      amount: parseFloat(document.getElementById("if-amount").value) || 0,
      status: document.getElementById("if-status").value,
    });
    NexoraStore.set("invoices", invoices);
    renderInvoicesTable();
    closeGenericModal();
    showToast("Invoice created", "The new invoice was saved.", "success");
  });
}

function downloadInvoice(id) {
  const invoice = NexoraStore.get("invoices", []).find((i) => i.id === id);
  if (!invoice) return;
  const win = window.open("", "_blank");
  win.document.write(
    `
    <html><head><title>Invoice ${invoice.id}</title>
    <style>
      body{font-family:Arial,sans-serif;padding:40px;color:#0F172A;}
      h1{color:#2563EB;} table{width:100%;border-collapse:collapse;margin-top:30px;}
      td,th{padding:10px;border-bottom:1px solid #E2E8F0;text-align:left;}
      .total{font-size:1.3rem;font-weight:bold;margin-top:20px;text-align:right;}
    </style></head><body>
    <h1>NEXORA Business Solutions</h1>
    <p>Invoice #${invoice.id}</p>
    <table>
      <tr><th>Client</th><td>${invoice.client}</td></tr>
      <tr><th>Date</th><td>${invoice.date}</td></tr>
      <tr><th>Status</th><td>${invoice.status.toUpperCase()}</td></tr>
    </table>
    <p class="total">Total: $${invoice.amount.toLocaleString()}</p>
    <script>window.print();</` +
      `script>
    </body></html>`,
  );
  win.document.close();
  showToast(
    "Invoice ready",
    "Printable invoice opened in a new tab.",
    "success",
  );
}

/* ================= MESSAGES ================= */
function renderMessages(tab = "unread") {
  const wrap = document.getElementById("messages-list");
  if (!wrap) return;
  const all = NexoraStore.get("contactMessages", []);
  let filtered;
  if (tab === "unread") filtered = all.filter((m) => !m.read && !m.archived);
  else if (tab === "read") filtered = all.filter((m) => m.read && !m.archived);
  else filtered = all.filter((m) => m.archived);

  wrap.innerHTML = filtered.length
    ? filtered
        .map(
          (m) => `
    <div class="msg-item ${!m.read ? "unread" : ""}">
      <div class="msg-avatar">${m.name.charAt(0)}</div>
      <div class="msg-content">
        <div class="msg-top"><h4>${m.name} ${m.company ? "· " + m.company : ""}</h4><span class="time">${new Date(m.date).toLocaleDateString()}</span></div>
        <p>${m.message}</p>
        <div class="msg-actions">
          ${!m.read ? `<button class="mark-read" data-id="${m.id}">Mark as Read</button>` : ""}
          ${!m.archived ? `<button class="archive-msg" data-id="${m.id}">Archive</button>` : ""}
          <button class="del-msg" data-id="${m.id}" style="color:var(--danger);">Delete</button>
        </div>
      </div>
    </div>`,
        )
        .join("")
    : `<div class="empty-state"><i class="fa-solid fa-envelope-open"></i><p>No messages in this folder.</p></div>`;
}

document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".msg-tabs button");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      renderMessages(tab.dataset.tab);
    });
  });

  const wrap = document.getElementById("messages-list");
  if (wrap) {
    wrap.addEventListener("click", (e) => {
      const readBtn = e.target.closest(".mark-read");
      const archBtn = e.target.closest(".archive-msg");
      const delBtn = e.target.closest(".del-msg");
      const all = NexoraStore.get("contactMessages", []);
      const activeTab = document.querySelector(".msg-tabs button.active");
      const tabName = activeTab ? activeTab.dataset.tab : "unread";

      if (readBtn) {
        const msg = all.find((m) => m.id === readBtn.dataset.id);
        if (msg) msg.read = true;
        NexoraStore.set("contactMessages", all);
        renderMessages(tabName);
        showToast("Marked as read", "Message updated.", "success");
      }
      if (archBtn) {
        const msg = all.find((m) => m.id === archBtn.dataset.id);
        if (msg) msg.archived = true;
        NexoraStore.set("contactMessages", all);
        renderMessages(tabName);
        showToast("Archived", "Message moved to archive.", "info");
      }
      if (delBtn) {
        NexoraStore.set(
          "contactMessages",
          all.filter((m) => m.id !== delBtn.dataset.id),
        );
        renderMessages(tabName);
        showToast("Deleted", "Message removed permanently.", "success");
      }
    });
  }
});

/* ================= GENERIC MODAL HELPERS ================= */
function showGenericModal() {
  const modal = document.getElementById("generic-modal");
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeGenericModal() {
  const modal = document.getElementById("generic-modal");
  modal.classList.remove("open");
  document.body.style.overflow = "";
}
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("generic-modal");
  if (!modal) return;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeGenericModal();
  });
  document
    .querySelectorAll("[data-close-generic-modal]")
    .forEach((btn) => btn.addEventListener("click", closeGenericModal));
});

/* ================= SETTINGS ================= */
function initSettings() {
  const settings = NexoraStore.get("dashSettings", {});
  const map = {
    "setting-email-notif": "emailNotif",
    "setting-project-notif": "projectNotif",
    "setting-message-notif": "messageNotif",
    "setting-compact-sidebar": "compactSidebar",
  };
  Object.entries(map).forEach(([id, key]) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.checked = !!settings[key];
    el.addEventListener("change", () => {
      const s = NexoraStore.get("dashSettings", {});
      s[key] = el.checked;
      NexoraStore.set("dashSettings", s);
      if (key === "compactSidebar")
        document.body.classList.toggle("sidebar-collapsed", el.checked);
      showToast(
        "Settings saved",
        "Your preference has been updated.",
        "success",
      );
    });
  });
  if (settings.compactSidebar) document.body.classList.add("sidebar-collapsed");

  const profileForm = document.getElementById("profile-settings-form");
  if (profileForm) {
    profileForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const newName = document.getElementById("settings-name").value.trim();
      if (newName) {
        localStorage.setItem("username", newName);
        document
          .querySelectorAll("[data-username]")
          .forEach((el) => (el.textContent = newName));
        showToast("Profile updated", "Your name has been changed.", "success");
      }
    });
  }

  document.querySelectorAll("[data-theme-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const theme = btn.dataset.themeSelect;
      localStorage.setItem("theme", theme);
      applyTheme(theme);
      showToast(
        "Theme applied",
        `${theme === "dark" ? "Dark" : "Light"} theme is now active.`,
        "success",
      );
    });
  });
}
