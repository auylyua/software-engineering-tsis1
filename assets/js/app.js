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
  document.dispatchEvent(new Event("portfolio-languagechange"));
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
  image.width = Number(figure.dataset.width);
  image.height = Number(figure.dataset.height);
  if (image.loading === "eager") {
    image.fetchPriority = "high";
  }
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

const backToTop = document.querySelector(".back-to-top");
const pageTop = document.querySelector("#page-top");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

let backToTopVisible = false;
function syncBackToTop() {
  const visible = window.scrollY >= (backToTopVisible ? 360 : 400);
  if (visible === backToTopVisible) {
    return;
  }
  if (!visible && document.activeElement === backToTop) {
    pageTop.focus({ preventScroll: true });
  }
  backToTop.inert = !visible;
  backToTop.classList.toggle("is-visible", visible);
  backToTopVisible = visible;
}

let scrollFrame = 0;
function queueBackToTop() {
  if (!scrollFrame) {
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      syncBackToTop();
    });
  }
}

window.addEventListener("scroll", queueBackToTop, { passive: true });
window.addEventListener("resize", queueBackToTop);
window.addEventListener("pageshow", queueBackToTop);
let touchPressStarted = 0;
let touchReleaseTimer = 0;
backToTop.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "touch" && !reducedMotion.matches) {
    clearTimeout(touchReleaseTimer);
    touchPressStarted = performance.now();
    backToTop.classList.add("is-touch-pressed");
  }
});

function releaseBackToTopPress(event) {
  if (event.pointerType !== "touch" || !touchPressStarted) {
    return;
  }
  // Give a quick tap enough time to show a press before the face returns.
  const remaining = Math.max(0, 110 - (performance.now() - touchPressStarted));
  touchPressStarted = 0;
  touchReleaseTimer = setTimeout(() => backToTop.classList.remove("is-touch-pressed"), remaining);
}

backToTop.addEventListener("pointerup", releaseBackToTopPress);
backToTop.addEventListener("pointercancel", releaseBackToTopPress);
backToTop.addEventListener("click", (event) => {
  event.preventDefault();
  pageTop.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "instant" : "smooth" });
});
queueBackToTop();

if (localMedia) {
  const previewLimit = 30;
  let activePreview = null;

  document.querySelector(".audio-preview-hint").hidden = false;

  const previews = [...document.querySelectorAll("[data-preview-audio]")].map((card) => {
    const art = card.querySelector(".song-art");
    const track = card.querySelector("h3");
    const button = document.createElement("button");
    const status = document.createElement("p");

    button.className = "record-button";
    button.type = "button";
    button.setAttribute("aria-pressed", "false");
    status.id = track.id + "-preview-status";
    status.className = "audio-preview-status";
    status.setAttribute("role", "status");
    button.setAttribute("aria-describedby", status.id);

    art.removeAttribute("aria-hidden");
    art.prepend(button);
    button.append(art.querySelector(".song-record"));
    art.after(status);

    return { button, track, status, filename: card.dataset.previewAudio, message: "" };
  });

  function updatePreviewText(preview) {
    const copy = portfolioTranslations[document.documentElement.lang];
    preview.button.setAttribute("aria-label", copy.audioPreviewLabel + " — " + preview.track.textContent);
    preview.status.textContent = preview.message ? copy[preview.message] : "";
  }

  function setPreviewMessage(preview, message) {
    preview.message = message;
    updatePreviewText(preview);
  }

  function stopPreview(session = activePreview) {
    if (!session || session !== activePreview) {
      return;
    }

    activePreview = null;
    clearTimeout(session.timer);
    session.preview.button.setAttribute("aria-pressed", "false");
    session.audio.pause();
    if (session.audio.readyState > 0) {
      session.audio.currentTime = 0;
    }
    session.audio.removeAttribute("src");
    session.audio.load();
  }

  function startPreview(preview) {
    stopPreview();
    setPreviewMessage(preview, "");

    const audio = new Audio();
    const session = { audio, preview, timer: null };
    activePreview = session;
    audio.preload = "none";
    audio.src = "preview-media/audio/" + encodeURIComponent(preview.filename) + "#t=0," + previewLimit;

    function reportFailure(message) {
      if (activePreview === session) {
        stopPreview(session);
        setPreviewMessage(preview, message);
      }
    }

    audio.addEventListener("playing", () => {
      if (activePreview === session) {
        preview.button.setAttribute("aria-pressed", "true");
        session.timer = setTimeout(() => stopPreview(session), previewLimit * 1000);
      }
    }, { once: true });
    audio.addEventListener("timeupdate", () => {
      if (audio.currentTime >= previewLimit) {
        stopPreview(session);
      }
    });
    audio.addEventListener("ended", () => stopPreview(session), { once: true });
    audio.addEventListener("pause", () => stopPreview(session), { once: true });
    audio.addEventListener("error", () => reportFailure("audioPreviewMissing"), { once: true });

    audio.play().catch((error) => {
      reportFailure(error.name === "NotAllowedError" ? "audioPreviewBlocked" : "audioPreviewMissing");
    });
  }

  previews.forEach((preview) => {
    const { button } = preview;
    updatePreviewText(preview);

    button.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && activePreview?.preview !== preview) {
        startPreview(preview);
      }
    });
    button.addEventListener("pointerleave", (event) => {
      if (event.pointerType === "mouse" && activePreview?.preview === preview) {
        stopPreview();
      }
    });
    button.addEventListener("click", () => {
      if (activePreview?.preview === preview && button.getAttribute("aria-pressed") === "true") {
        stopPreview();
      } else {
        startPreview(preview);
      }
    });
    button.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && activePreview?.preview === preview) {
        stopPreview();
      }
    });
  });

  document.addEventListener("portfolio-languagechange", () => previews.forEach(updatePreviewText));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopPreview();
    }
  });
  window.addEventListener("pagehide", () => stopPreview());
}
