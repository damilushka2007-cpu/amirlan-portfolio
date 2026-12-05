"use strict";

const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const { chromium } = require(process.env.T6_PLAYWRIGHT || "playwright");

const root = path.resolve(__dirname, "../../..");
const site = path.join(root, "site");
const routes = { kk: "/?lang=kk", ru: "/ru/", en: "/en/" };
const contacts = [
  "https://www.linkedin.com/in/akhmetzhan-amirlan-20152a452",
  "https://github.com/damilushka2007-cpu",
  "https://t.me/Damilushka2007",
];
const languageDisclosure = {
  kk: [
    "JavaScript пен браузердің жергілікті жады қолжетімді болса",
    "тілді ауыстыра аласыз, бірақ таңдауыңыз келесі кіргенде сақталмайды",
  ],
  ru: [
    "Если JavaScript и локальное хранилище браузера доступны",
    "язык можно переключить, но выбор не сохранится для следующих посещений",
  ],
  en: [
    "If JavaScript and browser storage are available",
    "you can still switch languages, and the site cannot remember your selection for later visits",
  ],
};
const types = {
  ".html": "text/html; charset=UTF-8",
  ".css": "text/css; charset=UTF-8",
  ".js": "text/javascript; charset=UTF-8",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
};
const server = http.createServer((request, response) => {
  const pathname = new URL(request.url, "http://127.0.0.1").pathname;
  const file = path.resolve(site, "." + pathname + (pathname.endsWith("/") ? "index.html" : ""));
  const type = types[path.extname(file)];
  if (!file.startsWith(site + path.sep) || !type || !fs.existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "Content-Type": type });
  fs.createReadStream(file).pipe(response);
});

const report = { testedAt: new Date().toISOString(), cases: [] };
let origin;

function record(caseId, locale, pass, details) {
  report.cases.push({ caseId, locale, result: pass ? "PASS" : "FAIL", ...details });
}

async function probeStorage(browser, locale, mode) {
  const context = await browser.newContext({ javaScriptEnabled: mode !== "js-off", reducedMotion: "reduce" });
  if (mode === "denied") {
    await context.addInitScript(() => Object.defineProperty(window, "localStorage", {
      get() { throw new DOMException("Test storage restriction", "SecurityError"); },
    }));
  }
  try {
    const page = await context.newPage();
    await page.goto(origin + routes[locale]);
    const privacy = await page.locator("#privacy p").innerText();
    const choice = locale === "en" ? "ru" : "en";
    const selectionURL = origin + routes[choice];
    await Promise.all([page.waitForURL(selectionURL), page.locator(`a[data-locale="${choice}"]`).press("Enter")]);
    const selectionLocale = await page.locator("html").getAttribute("lang");
    const storage = mode === "allowed" ? await page.evaluate(() => ({ ...localStorage })) : null;
    const rootLocale = mode === "allowed" ? choice : "kk";
    await page.goto(origin + "/");
    await page.waitForURL(origin + (mode === "allowed" ? routes[choice] : "/"));
    const freshRootLocale = await page.locator("html").getAttribute("lang");
    const savedExpected = mode !== "allowed" ||
      Object.keys(storage).length === 1 && storage["amirlan-portfolio.locale"] === choice;
    return { mode, selectionLocale, freshRootLocale, storage, privacy,
      behaviorMatches: selectionLocale === choice && freshRootLocale === rootLocale && savedExpected,
      disclosureMatches: languageDisclosure[locale].every(clause => privacy.includes(clause)) };
  } finally {
    await context.close();
  }
}

async function probeContacts(browser, locale) {
  const context = await browser.newContext({ viewport: { width: 320, height: 900 }, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    const activations = [];
    for (const url of contacts) {
      await context.route(url, async route => {
        activations.push({ url: route.request().url(), method: route.request().method() });
        await route.fulfill({ body: "Local routing check.", contentType: "text/plain" });
      });
    }
    const contactPage = origin + routes[locale] + "#contact";
    await page.goto(contactPage);
    const shown = await page.locator("#contact a").evaluateAll(links => links.map(link => ({
      href: link.href,
      rel: link.rel,
      label: link.textContent.trim(),
      withinViewport: link.getBoundingClientRect().right <= document.documentElement.clientWidth,
    })));
    const permitted = shown.filter(link => contacts.includes(link.href));
    const allOutbound = shown.filter(link => !link.href.startsWith(origin + "/"));
    const phoneLinkCount = allOutbound.filter(link => {
      const url = new URL(link.href);
      return url.protocol === "tel:" || url.hostname === "wa.me" || url.hostname === "api.whatsapp.com" ||
        (url.hostname === "t.me" && /^\/\+?\d{9,}/.test(url.pathname));
    }).length;
    for (const link of permitted) {
      await page.goto(contactPage);
      await Promise.all([page.waitForURL(link.href), page.locator(`a[href="${link.href}"]`).press("Enter")]);
    }
    const pass = phoneLinkCount === 0 && allOutbound.length === contacts.length &&
      contacts.every(url => permitted.some(link => link.href === url)) &&
      permitted.every(link => link.rel === "noreferrer" && link.label && link.withinViewport) &&
      activations.length === contacts.length;
    return { pass, details: { contacts: permitted, phoneLinkCount, outboundCount: allOutbound.length, activations } };
  } finally {
    await context.close();
  }
}

async function main() {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.T7_CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe",
  });
  try {
    report.browser = browser.version();
    for (const locale of Object.keys(routes)) {
      const evidence = [];
      for (const mode of ["allowed", "denied", "js-off"]) evidence.push(await probeStorage(browser, locale, mode));
      record("TC-12 disclosure", locale, evidence.every(row => row.disclosureMatches), { privacy: evidence[0].privacy });
      record("TC-12/21 storage and fallback", locale, evidence.every(row => row.behaviorMatches),
        { modes: evidence.map(({ privacy, ...observed }) => observed) });
      const contact = await probeContacts(browser, locale);
      record("TC-11 local routing and phone omission", locale, contact.pass, contact.details);
    }
  } finally {
    await browser.close();
  }
  const commits = Number(execFileSync("git", ["rev-list", "--all", "--count"], { cwd: root, encoding: "utf8" }).trim());
  record("TC-18 repository history", null, commits >= 2, { reachableCommits: commits });
}

main().catch(error => {
  report.error = error.message;
}).finally(() => {
  server.close();
  report.counts = { PASS: report.cases.filter(row => row.result === "PASS").length, FAIL: report.cases.filter(row => row.result === "FAIL").length };
  console.log(JSON.stringify(report, null, 2));
  if (report.error || report.counts.FAIL) process.exitCode = 1;
});
