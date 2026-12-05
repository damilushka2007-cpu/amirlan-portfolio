(() => {
  "use strict";

  const preferenceKey = "amirlan-portfolio.locale";
  const siteRoot = new URL("../../", document.currentScript.src);
  const routes = new Map([
    ["kk", "./?lang=kk"],
    ["ru", "./ru/"],
    ["en", "./en/"],
  ]);
  const sections = new Set([
    "#main-content", "#home", "#about", "#hobbies", "#achievements",
    "#activities", "#education", "#subjects", "#skills", "#projects",
    "#future", "#contact", "#privacy",
  ]);

  for (const link of document.querySelectorAll("a[data-locale]")) {
    link.addEventListener("click", (event) => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return;
      }

      const locale = link.dataset.locale;
      const route = routes.get(locale);
      if (!route) return;

      const destination = new URL(route, siteRoot);
      if (sections.has(location.hash)) destination.hash = location.hash;

      try {
        localStorage.setItem(preferenceKey, locale);
      } catch {
        // In restricted browsers the explicit locale link still works.
      }

      event.preventDefault();
      location.assign(destination.href);
    });
  }

  const isBareRoot = location.pathname === siteRoot.pathname &&
    !location.search && !location.hash;
  const navigation = performance.getEntriesByType?.("navigation")[0];
  if (!isBareRoot || navigation?.type !== "navigate") return;

  let savedLocale;
  try {
    savedLocale = localStorage.getItem(preferenceKey);
  } catch {
    return;
  }

  // Keep the existing entry for an explicit URL, reload, or history traversal.
  if (savedLocale === "ru" || savedLocale === "en") {
    location.replace(new URL(routes.get(savedLocale), siteRoot).href);
  }
})();
