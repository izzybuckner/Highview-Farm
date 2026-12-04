document.addEventListener("click", (event) => {
  const toggle = event.target.closest("#menu-toggle");
  const nav = document.getElementById("nav");
  if (!toggle || !nav) return;

  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
});

document.getElementById("nav")?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    const nav = document.getElementById("nav");
    const toggle = document.getElementById("menu-toggle");
    nav?.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener(
  "scroll",
  () => {
    document.getElementById("header")?.classList.toggle("is-scrolled", window.scrollY > 12);
  },
  { passive: true }
);

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

// Booking requests open the visitor's email app, addressed to the farm.
const INQUIRY_EMAIL = "hello@highview.farm";

document.getElementById("inquire-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.target);
  const name = String(data.get("name") || "").trim();
  const returning = data.get("returning") ? "Yes, returning guest (10% direct-booking offer)" : "No";
  const subject = `High View Farm booking request from ${name}`;
  const body = [
    `Arrive: ${data.get("arrive")}`,
    `Leave: ${data.get("leave")}`,
    `Guests: ${data.get("guests")}`,
    `Houses: ${data.get("houses")}`,
    `Stayed before: ${returning}`,
    "",
    String(data.get("message") || "").trim(),
    "",
    name,
    data.get("email"),
  ].join("\n");
  window.location.href = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
