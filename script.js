// Reveal-on-scroll for elements with .animate
const animatedEls = document.querySelectorAll(".animate");

function revealOnScroll() {
  const threshold = window.innerHeight - 100;
  animatedEls.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < threshold) {
      el.style.opacity = "1"; // let CSS animation play
    }
  });
}
revealOnScroll();
window.addEventListener("scroll", revealOnScroll);

// Active nav link highlight based on section in view
const navLinks = [...document.querySelectorAll("header nav a")];
const sections = navLinks.map(a => document.querySelector(a.getAttribute("href")));

function setActiveLink() {
  let idx = 0;
  sections.forEach((sec, i) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) idx = i;
  });
  navLinks.forEach((a, i) => a.classList.toggle("active", i === idx));
}
setActiveLink();
window.addEventListener("scroll", setActiveLink);

// Optional: close hash focus outline after click (mobile aesthetics)
navLinks.forEach(a => {
  a.addEventListener("click", () => {
    a.blur();
  });
});