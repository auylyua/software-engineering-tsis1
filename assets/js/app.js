"use strict";

const languageKey = "portfolio-language";
const languageButtons = document.querySelectorAll("[data-language]");
const localizedText = document.querySelectorAll("[data-copy]");
const localizedLabels = document.querySelectorAll("[data-label]");
const mediaFigures = document.querySelectorAll("[data-image]");
const description = document.querySelector('meta[name="description"]');

function applyLanguage(language) {
  const copy = portfolioTranslations[language];

  document.documentElement.lang = language;
  document.title = copy.title;
  description.content = copy.description;
  localizedText.forEach((element) => {
    element.textContent = copy[element.dataset.copy];
  });
  localizedLabels.forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.label]);
  });
  mediaFigures.forEach((figure) => {
    const image = figure.querySelector("img");
    if (image) {
      image.alt = copy[figure.dataset.imageLabel];
    }
  });
  languageButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === language));
  });
}

let savedLanguage;
try {
  savedLanguage = localStorage.getItem(languageKey);
} catch {
  // The English page remains available when storage is blocked.
}

applyLanguage(Object.hasOwn(portfolioTranslations, savedLanguage) ? savedLanguage : "en");
document.querySelector(".language").hidden = false;

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.language);
    try {
      localStorage.setItem(languageKey, button.dataset.language);
    } catch {
      // The choice still applies for the current visit.
    }
  });
});

const localMedia = document.body.hasAttribute("data-local-media");
const mediaDirectory = localMedia ? "preview-media/" : "assets/images/";
const activeMedia = [...mediaFigures].filter((figure) =>
  localMedia || figure.hasAttribute("data-public-image")
);

activeMedia.forEach((figure) => {
  const gallery = figure.closest(".gallery");
  if (gallery) {
    gallery.hidden = false;
  }

  const image = document.createElement("img");
  const status = figure.querySelector(".media-status");
  image.alt = portfolioTranslations[document.documentElement.lang][figure.dataset.imageLabel];
  image.loading = figure.dataset.loading;
  image.addEventListener("load", () => {
    figure.classList.add("has-image");
    status.hidden = true;
  }, { once: true });
  image.addEventListener("error", () => {
    status.dataset.copy = "mediaMissing";
    status.textContent = portfolioTranslations[document.documentElement.lang].mediaMissing;
    image.remove();
  }, { once: true });
  image.src = mediaDirectory + figure.dataset.image;
  figure.prepend(image);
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
  if (!heading) {
    return;
  }
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  setMenu(false);
});

mobile.addEventListener("change", syncMenu);
syncMenu();
