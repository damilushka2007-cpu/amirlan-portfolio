(() => {
  "use strict";

  const preferenceKey = "amirlan-portfolio.locale";
  const siteRoot = new URL("../../", document.currentScript.src);
  const localeNav = document.querySelector(".locale-nav");
  if (!localeNav) return;

  const routes = new Map();
  for (const link of localeNav.querySelectorAll("a[data-locale]")) {
    const destination = new URL(link.href);
    if (destination.origin === siteRoot.origin && destination.pathname.startsWith(siteRoot.pathname)) {
      routes.set(link.dataset.locale, destination.href);
    }
  }

  localeNav.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    const link = event.target.closest("a[data-locale]");
    const route = link && routes.get(link.dataset.locale);
    if (!route) return;

    const destination = new URL(route);
    const section = document.getElementById(location.hash.slice(1));
    if (section?.matches("main, main section, footer")) destination.hash = location.hash;

    try {
      localStorage.setItem(preferenceKey, link.dataset.locale);
    } catch {
      // Site navigation remains available when storage is disabled.
    }
    event.preventDefault();
    location.assign(destination.href);
  });

  // InfinityFree adds this query when validating a fresh bare-root visit.
  const isHostingReturn = siteRoot.origin === "https://amirlan-portfolio.free.nf" &&
    location.search === "?i=1" && document.referrer === siteRoot.href;
  const canRestorePreference = location.pathname === siteRoot.pathname &&
    !location.hash && (!location.search || isHostingReturn);
  if (!canRestorePreference || performance.getEntriesByType?.("navigation")[0]?.type !== "navigate") return;

  let savedLocale;
  try {
    savedLocale = localStorage.getItem(preferenceKey);
  } catch {
    return;
  }

  const savedRoute = routes.get(savedLocale);
  if (savedRoute && savedLocale !== "kk") location.replace(savedRoute);
})();
