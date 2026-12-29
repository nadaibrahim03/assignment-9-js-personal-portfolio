const page = document.documentElement;

const navbar = document.getElementById("header");
const links = document.querySelectorAll(".nav-links a");

function highlightLink() {
  let current = links[0].getAttribute("href");

  links.forEach((link) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top <= navbar.offsetHeight + 100) {
      current = link.getAttribute("href");
    }
  });

  if (window.innerHeight + window.scrollY >= page.scrollHeight - 5) {
    current = links[links.length - 1].getAttribute("href");
  }

  links.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === current);
  });
}

const themeBtn = document.getElementById("theme-toggle-button");

function changeTheme(theme) {
  const isDark = theme === "dark";
  page.classList.toggle("dark", isDark);
  themeBtn.setAttribute("aria-pressed", isDark);
  localStorage.setItem("theme", theme);
}

changeTheme(localStorage.getItem("theme") || "dark");

themeBtn.addEventListener("click", () => {
  changeTheme(page.classList.contains("dark") ? "light" : "dark");
});

const tabs = document.querySelectorAll(".portfolio-filter");
const works = document.querySelectorAll(".portfolio-item");
const onStyles = ["active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white"];
const offStyles = ["bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300"];

tabs.forEach((clicked) => {
  clicked.addEventListener("click", () => {
    tabs.forEach((btn) => {
      const isOn = btn === clicked;
      onStyles.forEach((c) => btn.classList.toggle(c, isOn));
      offStyles.forEach((c) => btn.classList.toggle(c, !isOn));
      btn.setAttribute("aria-pressed", isOn);
    });

    const filter = clicked.dataset.filter;
    works.forEach((project) => {
      const show = filter === "all" || project.dataset.category === filter;
      project.style.display = show ? "" : "none";
    });
    highlightLink();
  });
});

const slider = document.getElementById("testimonials-carousel");
const cards = slider.querySelectorAll(".testimonial-card");
const dotsBox = document.querySelector(".carousel-indicator").parentElement;
let currentSlide = 0;

function howManyCards() {
  if (window.matchMedia("(min-width: 64rem)").matches) return 3;
  if (window.matchMedia("(min-width: 40rem)").matches) return 2;
  return 1;
}

function lastSlide() {
  return cards.length - howManyCards();
}

function showSlide(index) {
  if (index > lastSlide()) index = 0;
  if (index < 0) index = lastSlide();
  currentSlide = index;

  slider.style.transform = `translateX(${currentSlide * cards[0].offsetWidth}px)`;

  [...dotsBox.children].forEach((dot, i) => {
    const isOn = i === currentSlide;
    dot.classList.toggle("bg-accent", isOn);
    dot.classList.toggle("bg-slate-400", !isOn);
    dot.classList.toggle("dark:bg-slate-600", !isOn);
    dot.setAttribute("aria-selected", isOn);
  });
}

function makeDots() {
  const template = dotsBox.firstElementChild;
  const dots = [];

  for (let i = 0; i <= lastSlide(); i++) {
    const dot = template.cloneNode();
    dot.dataset.index = i;
    dot.setAttribute("aria-label", `التوصية ${i + 1}`);
    dot.addEventListener("click", () => showSlide(i));
    dots.push(dot);
  }

  dotsBox.replaceChildren(...dots);
  showSlide(Math.min(currentSlide, lastSlide()));
}

document.getElementById("next-testimonial").addEventListener("click", () => showSlide(currentSlide + 1));
document.getElementById("prev-testimonial").addEventListener("click", () => showSlide(currentSlide - 1));
window.addEventListener("resize", makeDots);
makeDots();

const menu = document.getElementById("settings-sidebar");
const gearBtn = document.getElementById("settings-toggle");

function toggleMenu(isOpen) {
  menu.classList.toggle("translate-x-full", !isOpen);
  menu.setAttribute("aria-hidden", !isOpen);
  menu.inert = !isOpen;
  gearBtn.setAttribute("aria-expanded", isOpen);
  gearBtn.style.right = isOpen ? "20rem" : "0";
}

toggleMenu(false);
gearBtn.addEventListener("click", () => toggleMenu(menu.inert));
document.getElementById("close-settings").addEventListener("click", () => toggleMenu(false));

document.addEventListener("click", (e) => {
  if (!menu.contains(e.target) && !gearBtn.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleMenu(false);
});

const fontBtns = document.querySelectorAll(".font-option");

function changeFont(font) {
  fontBtns.forEach((btn) => {
    const isOn = btn.dataset.font === font;
    document.body.classList.toggle(`font-${btn.dataset.font}`, isOn);
    btn.classList.toggle("active", isOn);
    btn.setAttribute("aria-checked", isOn);
  });
  localStorage.setItem("font", font);
  showSlide(currentSlide);
}

fontBtns.forEach((btn) => {
  btn.addEventListener("click", () => changeFont(btn.dataset.font));
});

const colorSets = [
  ["#6366f1", "#8b5cf6", "#ec4899"],
  ["#ec4899", "#f43f5e", "#f97316"],
  ["#10b981", "#14b8a6", "#06b6d4"],
  ["#3b82f6", "#06b6d4", "#6366f1"],
  ["#f97316", "#f59e0b", "#ef4444"],
  ["#ef4444", "#f43f5e", "#f59e0b"],
  ["#8b5cf6", "#a855f7", "#d946ef"],
  ["#0d9488", "#0284c7", "#22c55e"],
];
const colorBox = document.getElementById("theme-colors-grid");

function changeColor(index) {
  const [primary, secondary, accent] = colorSets[index];
  page.style.setProperty("--color-primary", primary);
  page.style.setProperty("--color-secondary", secondary);
  page.style.setProperty("--color-accent", accent);

  [...colorBox.children].forEach((btn, i) => {
    btn.style.outline = i === index ? "3px solid " + primary : "none";
    btn.style.outlineOffset = "3px";
    btn.setAttribute("aria-pressed", i === index);
  });
  localStorage.setItem("color", index);
}

colorSets.forEach(([primary, secondary], i) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "w-12 h-12 rounded-full cursor-pointer transition-all hover:scale-110";
  btn.style.background = `linear-gradient(135deg, ${primary}, ${secondary})`;
  btn.setAttribute("aria-label", `لون ${i + 1}`);
  btn.addEventListener("click", () => changeColor(i));
  colorBox.appendChild(btn);
});

changeFont(localStorage.getItem("font") || "tajawal");
changeColor(Number(localStorage.getItem("color")) || 0);

document.getElementById("reset-settings").addEventListener("click", () => {
  changeFont("tajawal");
  changeColor(0);
});

const upBtn = document.getElementById("scroll-to-top");

function checkUpBtn() {
  const hide = window.scrollY < 300;
  upBtn.classList.toggle("opacity-0", hide);
  upBtn.classList.toggle("invisible", hide);
}

upBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  highlightLink();
  checkUpBtn();
});
highlightLink();
checkUpBtn();