/* =========================================================
   NEXORA — AUTH.JS
   ========================================================= */

/* ---------- Password show/hide ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".password-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const input = toggle.closest(".password-wrap").querySelector("input");
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      toggle.innerHTML = `<i class="fa-solid ${showing ? "fa-eye" : "fa-eye-slash"}"></i>`;
    });
  });
});

function getUsers() {
  return NexoraStore.get("nexoraUsers", []);
}
function saveUsers(users) {
  NexoraStore.set("nexoraUsers", users);
}

/* Seed a demo account so login "just works" out of the box */
(function seedDemoUser() {
  const users = getUsers();
  if (!users.some((u) => u.email === "demo@nexora.com")) {
    users.push({
      name: "Demo User",
      email: "demo@nexora.com",
      password: "Demo@1234",
    });
    saveUsers(users);
  }
})();

/* ---------- Register ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("register-form");
  if (!form) return;

  const name = form.querySelector("#r-name");
  const email = form.querySelector("#r-email");
  const password = form.querySelector("#r-password");
  const confirm = form.querySelector("#r-confirm");

  function setError(field, msg) {
    field.classList.toggle("error", !!msg);
    const err = field.closest(".form-group").querySelector(".error-msg");
    if (err) {
      err.textContent = msg || "";
      err.classList.toggle("show", !!msg);
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    if (!name.value.trim() || name.value.trim().length < 2) {
      setError(name, "Please enter your full name.");
      valid = false;
    } else setError(name, "");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      setError(email, "Please enter a valid email.");
      valid = false;
    } else setError(email, "");

    if (password.value.length < 6) {
      setError(password, "Password must be at least 6 characters.");
      valid = false;
    } else setError(password, "");

    if (confirm.value !== password.value || !confirm.value) {
      setError(confirm, "Passwords do not match.");
      valid = false;
    } else setError(confirm, "");

    if (!valid) {
      showToast(
        "Registration failed",
        "Please fix the highlighted fields.",
        "error",
      );
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email.value.trim().toLowerCase())) {
      setError(email, "An account with this email already exists.");
      showToast("Account exists", "Try logging in instead.", "error");
      return;
    }

    users.push({
      name: name.value.trim(),
      email: email.value.trim().toLowerCase(),
      password: password.value,
    });
    saveUsers(users);
    showToast("Account created!", "Redirecting you to login...", "success");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 1200);
  });
});

/* ---------- Login ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("login-form");
  if (!form) return;

  const email = form.querySelector("#l-email");
  const password = form.querySelector("#l-password");
  const remember = form.querySelector("#l-remember");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const users = getUsers();
    const match = users.find(
      (u) =>
        u.email === email.value.trim().toLowerCase() &&
        u.password === password.value,
    );

    if (!match) {
      showToast(
        "Login failed",
        "Invalid email or password. Try demo@nexora.com / Demo@1234",
        "error",
      );
      return;
    }

    localStorage.setItem("loggedIn", "true");
    localStorage.setItem("username", match.name);
    if (remember && remember.checked)
      localStorage.setItem("rememberMe", "true");

    showToast("Welcome back!", `Logged in as ${match.name}`, "success");
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 900);
  });
});

/* ---------- Forgot password (simulation) ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const link = document.getElementById("forgot-password-link");
  if (!link) return;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    showToast(
      "Reset link sent",
      "Check your inbox for password reset instructions (demo only).",
      "info",
    );
  });
});

/* ---------- Logout ---------- */
function nexoraLogout() {
  localStorage.removeItem("loggedIn");
  localStorage.removeItem("username");
  showToast("Logged out", "You have been signed out successfully.", "info");
  setTimeout(() => {
    window.location.href = "login.html";
  }, 700);
}
document.addEventListener("DOMContentLoaded", () => {
  document
    .querySelectorAll("[data-logout]")
    .forEach((btn) => btn.addEventListener("click", nexoraLogout));
});

/* ---------- Guard dashboard page ---------- */
document.addEventListener("DOMContentLoaded", () => {
  if (document.body.classList.contains("dashboard-body")) {
    if (localStorage.getItem("loggedIn") !== "true") {
      window.location.href = "login.html";
    }
  }
});
