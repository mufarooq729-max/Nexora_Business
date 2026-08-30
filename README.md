# Nexora Business Solutions

A complete, production-style, fully responsive multi-page business website built with **HTML5, CSS3, and vanilla JavaScript only** — no frameworks, no backend. Designed to showcase advanced front-end development skills across marketing pages, authentication, and a full interactive dashboard.

**Developer:** Muhammad Umar Farooq
**Domain:** Software Engineering / Full-Stack Development

---

## 🚀 Live Preview

Open `index.html` directly in a browser, or serve the folder with any static server (see [How to Run](#how-to-run)).

**Demo login:** `demo@nexora.com` / `Demo@1234` (a new account can also be registered from `register.html`).

---

## ✨ Features

### Marketing site
- Sticky, scroll-aware header that turns solid on scroll, with animated mobile hamburger menu
- Hero section with typing animation, floating stat cards, and animated dashboard mockup
- Animated counters (IntersectionObserver-driven)
- Service cards with gradient border hover effects
- "Why Choose Us" split section with animated progress bars
- Fully custom image/content slider — arrows, dots, autoplay, pause-on-hover, keyboard control
- Testimonials carousel and client logo strip
- Detailed services page with monthly/yearly pricing toggle (20% yearly discount)
- Portfolio page with live JavaScript filtering and a project detail modal
- Contact page with complete client-side validation and localStorage message storage
- FAQ page with single-open accordion behavior (10+ questions)
- Login / Register pages with localStorage-simulated authentication
- Cookie consent banner, newsletter subscription, back-to-top button, scroll progress bar
- Command palette (`Ctrl+K`) and search overlay indexing pages, services, and projects
- Dark mode with full-site theming via CSS variables and persisted preference
- Toast notification system (success / error / warning / info)
- Scroll-reveal animations (fade-up, fade-left, fade-right, zoom-in) via IntersectionObserver
- Custom cursor and magnetic buttons on desktop, animated loading screen

### Dashboard (`dashboard.html`)
- Collapsible sidebar + responsive mobile sidebar, sticky topbar with global search
- Notification and profile dropdowns
- KPI cards with animated sparkline indicators
- Revenue, project, and client-growth charts drawn with the **Canvas API only** (no Chart.js), switchable by 7/30/90/365-day range
- Projects table: search, status filter, add/edit/delete via modal, localStorage persistence
- Clients table: search, add/delete, localStorage persistence
- Invoices table: search, create, delete, and a printable/downloadable invoice generator
- Messages inbox fed directly from the public contact form (unread/read/archived tabs)
- Settings: profile editing, notification toggles, compact sidebar, and a live light/dark theme comparison panel

---

## 🛠️ Technologies

- HTML5 (semantic markup, ARIA labels)
- CSS3 (custom properties/variables, Flexbox, Grid, gradients, glassmorphism)
- Vanilla JavaScript (ES6+, IntersectionObserver, Canvas API, localStorage)
- Font Awesome 6 (icons, via CDN)
- Google Fonts — Poppins & Inter

No React, no Bootstrap, no Tailwind, no backend/server required.

---

## 📁 Folder Structure

```
nexora-business/
│
├── index.html
├── about.html
├── services.html
├── portfolio.html
├── contact.html
├── faq.html
├── login.html
├── register.html
├── dashboard.html
│
├── assets/
│   ├── images/
│   └── icons/
│
├── css/
│   ├── style.css          # variables, layout, components
│   ├── responsive.css     # mobile-first breakpoints
│   ├── dashboard.css      # dashboard-specific styles
│   └── animations.css     # keyframes & motion utilities
│
├── js/
│   ├── main.js             # shared: nav, theme, toasts, reveal, overlays
│   ├── home.js              # typing animation, counters, slider, progress bars
│   ├── portfolio.js         # portfolio filtering + project modal
│   ├── contact.js           # contact form validation + storage
│   ├── auth.js               # login/register/logout simulation
│   └── dashboard.js         # sidebar, charts, CRUD tables, invoices, messages
│
└── README.md
```

---

## ▶️ How to Run

No build step is required.

1. Download/unzip the project.
2. Open `index.html` in any modern browser — **or**
3. Serve it locally for the best experience (some browsers restrict certain APIs on `file://`):

   ```bash
   # Python
   python3 -m http.server 8080

   # Node.js
   npx serve .
   ```
4. Visit `http://localhost:8080`.

---

## 🌐 Deployment

### GitHub Pages
1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Set the source branch to `main` (or `master`) and the folder to `/root`.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

### Netlify
1. Drag and drop the `nexora-business` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), **or**
2. Connect the GitHub repository in the Netlify dashboard and deploy with the default settings (no build command needed — it's a static site).

---

## 💾 LocalStorage Keys Used

| Key | Purpose |
|---|---|
| `theme` | `light` / `dark` site theme |
| `loggedIn` | Auth session flag |
| `username` | Display name of the signed-in user |
| `nexoraUsers` | Registered accounts (simulated auth) |
| `contactMessages` | Messages submitted via the contact form |
| `projects` | Dashboard project records |
| `clients` | Dashboard client records |
| `invoices` | Dashboard invoice records |
| `dashSettings` | Notification & appearance preferences |
| `newsletterSubscribers` | Footer newsletter sign-ups |
| `cookieConsent` | Cookie banner choice |

---

## 📱 Responsive Design

Tested and built mobile-first across 320px, 375px, 425px, 768px, 1024px, 1280px, 1440px, and 1920px breakpoints, including a fully responsive dashboard sidebar, tables, forms, and charts.

## ♿ Accessibility

Semantic landmarks, `alt`/ARIA labels on interactive controls, visible focus states, labeled form fields, keyboard-operable slider and modals, and `prefers-reduced-motion` support.

---

## 🔭 Future Improvements

- Replace localStorage simulation with a real backend/auth provider
- Add real image assets and optimize with responsive `srcset`
- Add unit/e2e test coverage for JS modules
- Internationalization (i18n) support
- Progressive Web App (PWA) support with offline caching

---

© 2026 Nexora Business Solutions. All Rights Reserved.
