const CONTACT_EMAIL = "you@example.com";

function setActiveNavLink() {
  const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  const canonical = path === "" ? "index.html" : path;
  const links = document.querySelectorAll("[data-nav]");

  for (const link of links) {
    const href = (link.getAttribute("href") || "").toLowerCase();
    if (href === canonical) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function buildMailto({ name, email, subject, message }) {
  const safeName = (name || "").trim();
  const safeEmail = (email || "").trim();
  const safeSubject = (subject || "").trim();
  const safeMessage = (message || "").trim();

  const fullSubject = safeSubject
    ? `${safeSubject} — from ${safeName || "Website visitor"}`
    : `Website inquiry — from ${safeName || "Website visitor"}`;

  const bodyLines = [
    safeMessage,
    "",
    "---",
    `Name: ${safeName || "(not provided)"}`,
    `Email: ${safeEmail || "(not provided)"}`,
  ];

  const body = bodyLines.join("\n");
  return `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${encodeURIComponent(
    fullSubject,
  )}&body=${encodeURIComponent(body)}`;
}

function wireContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const directLink = document.querySelector("[data-direct-email]");
  if (directLink) {
    directLink.textContent = CONTACT_EMAIL;
    directLink.setAttribute("href", `mailto:${CONTACT_EMAIL}`);
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const subject = String(data.get("subject") || "");
    const message = String(data.get("message") || "");

    if (!message.trim()) {
      const messageEl = form.querySelector("#message");
      if (messageEl) messageEl.focus();
      return;
    }

    window.location.href = buildMailto({ name, email, subject, message });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setActiveNavLink();
  wireContactForm();
});
