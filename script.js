// ==========================================
// KOSI.DEV — PORTFOLIO INTERACTIONS
// ==========================================

// Smooth navigation
const pageLinks = document.querySelectorAll('a[href^="#"]');

pageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Active navigation highlighting
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".topbar nav a");

function updateActiveNavigation() {
  let current = "home";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 170) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle(
      "current",
      link.getAttribute("href") === `#${current}`
    );
  });
}

// Reading progress bar
const progressBar = document.createElement("div");
progressBar.className = "reading-progress";
progressBar.setAttribute("aria-hidden", "true");
document.body.appendChild(progressBar);

// Back-to-top button
const backToTop = document.createElement("button");
backToTop.className = "back-to-top";
backToTop.type = "button";
backToTop.textContent = "↑";
backToTop.setAttribute("aria-label", "Back to top");
document.body.appendChild(backToTop);

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateScrollEffects() {
  updateActiveNavigation();

  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  progressBar.style.width = `${progress}%`;
  backToTop.classList.toggle("visible", window.scrollY > 400);
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();

// Dark / light theme switcher
const themeButton = document.createElement("button");
themeButton.className = "theme-toggle";
themeButton.type = "button";
themeButton.setAttribute("aria-label", "Switch colour theme");

const savedTheme = localStorage.getItem("kosi-portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light-theme");
}

function updateThemeButton() {
  const isLight = document.body.classList.contains("light-theme");
  themeButton.textContent = isLight ? "☾ Dark" : "☀ Light";
  themeButton.setAttribute(
    "aria-label",
    isLight ? "Switch to dark theme" : "Switch to light theme"
  );
}

updateThemeButton();

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");

  const theme = document.body.classList.contains("light-theme")
    ? "light"
    : "dark";

  localStorage.setItem("kosi-portfolio-theme", theme);
  updateThemeButton();
});

const header = document.querySelector(".topbar");

if (header) {
  header.appendChild(themeButton);
}

// Typing animation
const heroRole = document.querySelector(".hero-role");

if (heroRole) {
  const typingLine = document.createElement("p");
  typingLine.className = "typing-line";
  typingLine.setAttribute("aria-live", "polite");

  const typingText = document.createElement("span");
  typingText.className = "typing-text";

  const cursor = document.createElement("span");
  cursor.className = "typing-cursor";
  cursor.textContent = "|";
  cursor.setAttribute("aria-hidden", "true");

  typingLine.append(typingText, cursor);
  heroRole.insertAdjacentElement("afterend", typingLine);

  const phrases = [
    "Building ideas through code.",
    "Creating mobile applications.",
    "Learning something new every day."
  ];

  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeEffect() {
    const phrase = phrases[phraseIndex];

    if (!deleting) {
      typingText.textContent = phrase.slice(0, characterIndex + 1);
      characterIndex++;

      if (characterIndex === phrase.length) {
        deleting = true;
        setTimeout(typeEffect, 1600);
        return;
      }
    } else {
      typingText.textContent = phrase.slice(0, characterIndex - 1);
      characterIndex--;

      if (characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(typeEffect, deleting ? 35 : 75);
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typeEffect();
  } else {
    typingText.textContent = phrases[0];
    cursor.hidden = true;
  }
}

// Expandable skill cards
const skillDescriptions = [
  "Programming languages and foundations I have been learning and practising through projects.",
  "Frameworks and libraries I have explored to build websites and mobile applications.",
  "Development tools and platforms I use to create, test and manage projects."
];

document.querySelectorAll(".skill-card").forEach((card, index) => {
  const description = document.createElement("p");
  description.className = "skill-extra";
  description.textContent = skillDescriptions[index] || "Technologies I am exploring.";

  card.appendChild(description);
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "button");
  card.setAttribute("aria-expanded", "false");

  function toggleCard() {
    const expanded = card.classList.toggle("expanded");
    card.setAttribute("aria-expanded", String(expanded));
  }

  card.addEventListener("click", toggleCard);

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard();
    }
  });
});

// Reveal sections and cards as they enter the screen
const revealElements = document.querySelectorAll(
  "main section, .skill-card, .project-card"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("revealed"));
}
