"use strict";

const languageKey = "portfolio-language";
const languageButtons = document.querySelectorAll("[data-language]");

function applyLanguage(language) {
  const copy = portfolioTranslations[language] ?? portfolioTranslations.en;

  document.documentElement.lang = copy === portfolioTranslations.en ? "en" : language;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelector(".language-options").setAttribute("aria-label", copy.languages);

  document.querySelectorAll("[data-copy]").forEach((element) => {
    element.textContent = copy[element.dataset.copy] ?? portfolioTranslations.en[element.dataset.copy];
  });
  languageButtons.forEach((button) => {
    if (!button.disabled) {
      button.setAttribute("aria-pressed", String(button.dataset.language === document.documentElement.lang));
    }
  });
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem(languageKey);
} catch {
  // Browser storage may be unavailable.
}

const enabledLanguages = [...languageButtons].filter((button) => !button.disabled);
const initialLanguage = enabledLanguages.find((button) => button.dataset.language === savedLanguage);
applyLanguage(initialLanguage?.dataset.language ?? "en");

enabledLanguages.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    try {
      localStorage.setItem(languageKey, document.documentElement.lang);
    } catch {
      // The active language still works for this visit.
    }
  });
});

const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#section-nav");
const mobile = matchMedia("(max-width: 45rem)");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.hidden = mobile.matches && !open;
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  // Keep the navigation open if resizing would hide a focused link.
  setMenu(mobile.matches && nav.contains(document.activeElement));
}

menu.addEventListener("click", () => setMenu(nav.hidden));

menu.closest("header").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobile.matches && !nav.hidden) {
    menu.focus();
    setMenu(false);
  }
});

nav.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !mobile.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
    return;
  }

  const heading = document.getElementById(link.hash.slice(1));
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  setMenu(false);
});

mobile.addEventListener("change", syncMenu);
syncMenu();
