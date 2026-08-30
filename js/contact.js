/* =========================================================
   NEXORA — CONTACT.JS
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const fields = {
    name: form.querySelector("#c-name"),
    email: form.querySelector("#c-email"),
    phone: form.querySelector("#c-phone"),
    company: form.querySelector("#c-company"),
    service: form.querySelector("#c-service"),
    budget: form.querySelector("#c-budget"),
    message: form.querySelector("#c-message"),
  };

  function setError(field, message) {
    field.classList.toggle("error", !!message);
    const err = field.closest(".form-group").querySelector(".error-msg");
    if (err) {
      err.textContent = message || "";
      err.classList.toggle("show", !!message);
    }
  }

  function validate() {
    let valid = true;

    if (!fields.name.value.trim() || fields.name.value.trim().length < 2) {
      setError(fields.name, "Please enter your full name.");
      valid = false;
    } else setError(fields.name, "");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(fields.email.value.trim())) {
      setError(fields.email, "Please enter a valid email address.");
      valid = false;
    } else setError(fields.email, "");

    const phoneRegex = /^[0-9+\-\s()]{7,20}$/;
    if (!phoneRegex.test(fields.phone.value.trim())) {
      setError(fields.phone, "Please enter a valid phone number.");
      valid = false;
    } else setError(fields.phone, "");

    if (!fields.service.value) {
      setError(fields.service, "Please select a service.");
      valid = false;
    } else setError(fields.service, "");

    if (!fields.budget.value) {
      setError(fields.budget, "Please select a budget range.");
      valid = false;
    } else setError(fields.budget, "");

    if (
      !fields.message.value.trim() ||
      fields.message.value.trim().length < 20
    ) {
      setError(fields.message, "Message must be at least 20 characters long.");
      valid = false;
    } else setError(fields.message, "");

    return valid;
  }

  Object.values(fields).forEach((f) => {
    f.addEventListener("blur", validate);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast(
        "Form incomplete",
        "Please fix the highlighted fields.",
        "error",
      );
      return;
    }
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner spin"></i> Sending...';

    setTimeout(() => {
      const messages = NexoraStore.get("contactMessages", []);
      const newMsg = {
        id: "MSG-" + Date.now(),
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        phone: fields.phone.value.trim(),
        company: fields.company.value.trim(),
        service: fields.service.value,
        budget: fields.budget.value,
        message: fields.message.value.trim(),
        date: new Date().toISOString(),
        read: false,
        archived: false,
      };
      messages.unshift(newMsg);
      NexoraStore.set("contactMessages", messages);

      showToast(
        "Message sent successfully!",
        "We'll get back to you within 24 hours.",
        "success",
      );
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML =
        'Send Message <i class="fa-solid fa-paper-plane"></i>';
    }, 900);
  });
});
