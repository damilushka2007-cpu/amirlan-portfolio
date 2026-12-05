"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const http = require("node:http");
const path = require("node:path");

const outputDirectory = process.env.T6_EVIDENCE_DIR;
if (!outputDirectory?.trim()) {
  throw new Error("Set T6_EVIDENCE_DIR to a new directory under an existing parent.");
}
const evidence = path.resolve(outputDirectory);
try {
  fs.mkdirSync(evidence);
} catch (error) {
  if (error.code !== "EEXIST") throw error;
  throw new Error(`Evidence output already exists: ${evidence}. Choose a new directory.`);
}

const { chromium } = require(process.env.T6_PLAYWRIGHT || "playwright");
const site = path.resolve(process.env.T6_SITE_DIR || path.join(__dirname, "../../site"));
const screenshotDir = path.join(evidence, "screenshots");
const languages = { kk: "/?lang=kk", ru: "/ru/", en: "/en/" };
const labels = { kk: "Amirlan Akhmetzhan портреті", ru: "Портрет Amirlan Akhmetzhan", en: "Portrait of Amirlan Akhmetzhan" };
const preferenceKey = "amirlan-portfolio.locale";
const contactUrls = [
  "https://www.linkedin.com/in/akhmetzhan-amirlan-20152a452",
  "https://github.com/damilushka2007-cpu",
  "https://t.me/Damilushka2007",
];
const engines = {
  Chrome: process.env.T6_CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe",
  Edge: process.env.T6_EDGE || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
};
const contentTypes = {
  ".html": "text/html; charset=UTF-8",
  ".css": "text/css; charset=UTF-8",
  ".js": "text/javascript; charset=UTF-8",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
};
const report = { started: new Date().toISOString(), browsers: {}, checks: [] };
let origin;

const server = http.createServer((request, response) => {
  const route = new URL(request.url, "http://127.0.0.1").pathname;
  const requested = path.resolve(site, "." + route + (route.endsWith("/") ? "index.html" : ""));
  const type = contentTypes[path.extname(requested)];
  if (!requested.startsWith(site + path.sep) || !type || !fs.existsSync(requested)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { "Content-Type": type });
  fs.createReadStream(requested).pipe(response);
});

async function check(name, action) {
  try {
    const observed = await action();
    report.checks.push({ name, status: "PASS", observed });
    console.log("PASS " + name);
  } catch (error) {
    report.checks.push({ name, status: "FAIL", error: error.message });
    console.log("FAIL " + name + " " + error.message);
  }
}

async function withPage(browser, options, action) {
  const context = await browser.newContext(options);
  const requests = [];
  const errors = [];
  const badResponses = [];
  context.on("request", request => requests.push({ url: request.url(), method: request.method() }));
  context.on("response", response => {
    if (response.status() >= 400) badResponses.push({ url: response.url(), status: response.status() });
  });
  const page = await context.newPage();
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error") errors.push(message.text());
  });
  try {
    return await action(page, context, { requests, errors, badResponses });
  } finally {
    await context.close();
  }
}

async function open(page, route) {
  const response = await page.goto(origin + route);
  assert.equal(response.status(), 200);
}

async function choose(page, code, fragment = "") {
  const target = origin + languages[code] + fragment;
  await Promise.all([page.waitForURL(target), page.locator(`a[data-locale="${code}"]`).press("Enter")]);
  assert.equal(await page.locator("html").getAttribute("lang"), code);
  assert.equal(await page.locator("[aria-current='page']").getAttribute("data-locale"), code);
  return page.url();
}

async function snapshot(page) {
  return page.evaluate(() => {
    const image = document.querySelector(".hero-portrait img");
    const decode = node => node.innerText.trim();
    return {
      lang: document.documentElement.lang,
      viewport: window.innerWidth,
      contentWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      projectCount: document.querySelectorAll(".project-card").length,
      awards: [...document.querySelectorAll(".award")].map(decode),
      headerLinks: [...document.querySelectorAll(".primary-nav a")].map(a => [decode(a), a.hash]),
      portrait: { loaded: image.complete && image.naturalWidth > 0, src: image.currentSrc, alt: image.alt,
        width: image.getBoundingClientRect().width, height: image.getBoundingClientRect().height },
      beyondViewport: [...document.querySelectorAll("a, h1, h2, h3, .award, .project-card, .hero-portrait")].filter(node => {
        if (node.classList.contains("skip-link")) return false;
        const box = node.getBoundingClientRect();
        return box.width && (box.left < -1 || box.right > document.documentElement.clientWidth + 1);
      }).map(node => node.id || node.className || node.tagName),
    };
  });
}

function assertLayout(data, code) {
  assert.equal(data.lang, code);
  assert.equal(data.projectCount, 5);
  assert.equal(data.awards.length, 2);
  assert(data.portrait.loaded);
  assert.equal(data.portrait.alt, labels[code]);
  assert.equal(data.contentWidth, data.scrollWidth);
  assert.deepEqual(data.beyondViewport, []);
}

async function chromeChecks(browser) {
  for (const width of [320, 390, 768, 1440]) {
    for (const [code, route] of Object.entries(languages)) {
      await check(`TC-09/14 ${code} at ${width}px`, () => withPage(browser, {
        viewport: { width, height: width < 600 ? 844 : 960 },
        deviceScaleFactor: width === 390 ? 2 : 1,
        isMobile: width === 390,
        hasTouch: width === 390,
        reducedMotion: "reduce",
      }, async (page, context, net) => {
        await open(page, route);
        const data = await snapshot(page);
        assertLayout(data, code);
        assert.equal(data.viewport, width);
        assert.deepEqual(net.errors, []);
        assert.deepEqual(net.badResponses, []);
        const capture = width === 390 || width === 1440;
        const file = `${code}-${width === 390 ? "mobile" : "desktop"}.png`;
        if (capture) await page.screenshot({ path: path.join(screenshotDir, file), fullPage: true });
        return { ...data, screenshot: capture ? "screenshots/" + file : null, ...net };
      }));
    }
  }

  for (const [from, route] of Object.entries(languages)) {
    for (const to of Object.keys(languages).filter(code => code !== from)) {
      await check(`TC-05 ${from} to ${to}`, () => withPage(browser, { reducedMotion: "reduce" }, async (page) => {
        await open(page, route + "#education");
        const target = await choose(page, to, "#education");
        await page.reload();
        assert.equal(page.url(), target);
        await page.goBack();
        assert.equal(page.url(), origin + route + "#education");
        await page.goForward();
        assert.equal(page.url(), target);
        return { from: origin + route + "#education", destination: target, reloadBackForward: true };
      }));
    }
  }

  for (const [code, route] of Object.entries(languages)) {
    await check(`TC-08/11 ${code} section and contact navigation`, () => withPage(browser, { reducedMotion: "reduce" }, async (page) => {
      await open(page, route);
      const anchors = await page.locator("a[href^='#']").evaluateAll(items => items.map(item => item.hash));
      const regions = await page.locator(["main[id]", "main section[id]", "footer[id]"].join(",")).evaluateAll(items => items.map(item => item.id));
      for (const fragment of new Set([...anchors, ...regions.map(id => "#" + id)])) {
        await page.goto(origin + route + fragment);
        const target = page.locator(fragment);
        assert(await target.isVisible());
        const y = await target.evaluate(el => {
          const bounds = el.getBoundingClientRect();
          return bounds.bottom > 0 && bounds.top < window.innerHeight;
        });
        assert(y, fragment + " does not scroll into view");
      }
      for (const fragment of ["#projects", "#contact"]) {
        await page.locator(`.primary-nav a[href="${fragment}"]`).press("Enter");
        await page.waitForURL(origin + route + fragment);
      }
      const links = await page.locator("#contact a[href^='https:']").evaluateAll(items => items.map(a => ({
        url: a.href, label: a.textContent.trim(), relation: a.rel,
      })));
      assert.deepEqual(links.map(link => link.url), contactUrls);
      assert(links.every(link => link.label && link.relation === "noreferrer"));
      return { fragments: [...new Set(anchors)], directRegionCount: regions.length, activationsToProjectsAndContact: 1, links };
    }));

    await check(`TC-10 ${code} keyboard and text resizing`, () => withPage(browser, {
      viewport: { width: 320, height: 900 }, reducedMotion: "reduce",
    }, async (page) => {
      await open(page, route);
      await page.keyboard.press("Tab");
      const skip = await page.evaluate(() => ({ href: document.activeElement.hash, outline: getComputedStyle(document.activeElement).outlineStyle }));
      assert.deepEqual(skip, { href: "#main-content", outline: "solid" });
      await page.keyboard.press("Enter");
      assert.equal(await page.evaluate(() => document.activeElement.id), "main-content");
      await open(page, route + (route.includes("?") ? "&" : "?") + "keyboard=1");
      const focus = await page.locator("a[href]").evaluateAll(items => items.filter(item => item.getClientRects().length).map(item => item.getAttribute("href")));
      const actual = [];
      const invisible = [];
      for (let index = 0; index < focus.length; index++) {
        await page.keyboard.press("Tab");
        const step = await page.evaluate(() => {
          const active = document.activeElement;
          const box = active.getBoundingClientRect();
          return { href: active.getAttribute("href"), outline: getComputedStyle(active).outlineStyle,
            inView: box.bottom > 0 && box.top < innerHeight && box.right > 0 && box.left < innerWidth };
        });
        actual.push(step.href);
        if (step.outline !== "solid" || !step.inView) invisible.push(step);
      }
      assert.deepEqual(actual, focus);
      assert.deepEqual(invisible, []);
      await page.addStyleTag({ content: "html { font-size: 200% }" });
      const zoom = await snapshot(page);
      assertLayout(zoom, code);
      return { skip, focusStops: actual.length, invisible, textResizePercent: 200, zoom };
    }));

    await check(`TC-15 ${code} reduced motion`, async () => {
      const states = {};
      for (const mode of ["no-preference", "reduce"]) {
        states[mode] = await withPage(browser, { reducedMotion: mode }, async (page) => {
          await open(page, route);
          const css = await page.evaluate(() => ({
            scroll: getComputedStyle(document.documentElement).scrollBehavior,
            startup: getComputedStyle(document.querySelector(".hero"), "::before").animationDuration,
            transitions: getComputedStyle(document.querySelector(".hero .button")).transitionDuration,
            reduce: matchMedia("(prefers-reduced-motion: reduce)").matches,
          }));
          await page.locator(".primary-nav a[href='#projects']").press("Enter");
          await page.waitForURL(origin + route + "#projects");
          assert(await page.locator("#projects h2").isVisible());
          await page.keyboard.press("Tab");
          const nextFocus = await page.evaluate(() => document.activeElement.getAttribute("href"));
          assert.equal(nextFocus, contactUrls[0]);
          return { ...css, nextFocus };
        });
      }
      assert.deepEqual(states.reduce, { scroll: "auto", startup: "0s", transitions: "0s", reduce: true, nextFocus: contactUrls[0] });
      assert.equal(states["no-preference"].scroll, "smooth");
      assert(parseFloat(states["no-preference"].startup) <= 0.3);
      assert(Math.max(...states["no-preference"].transitions.split(",").map(parseFloat)) <= 0.3);
      return states;
    });

    await check(`TC-20 ${code} unknown fragment recovery`, () => withPage(browser, { reducedMotion: "reduce" }, async (page, context, net) => {
      await open(page, route + "#missing-section");
      assert(await page.locator("h1").isVisible());
      const replacement = code === "en" ? "ru" : "en";
      const changed = await choose(page, replacement);
      await open(page, route + "#missing-section");
      await page.locator(".primary-nav a[href='#projects']").press("Enter");
      await page.waitForURL(origin + route + "#projects");
      assert.deepEqual(net.errors, []);
      return { changed, validFragment: page.url(), errors: net.errors };
    }));
  }

  for (const code of ["ru", "en"]) {
    await check(`TC-12/21 save and restore ${code}`, () => withPage(browser, {}, async (page, context, net) => {
      await open(page, "/");
      assert.equal(await page.locator("html").getAttribute("lang"), "kk");
      assert.deepEqual(await page.evaluate(() => ({ ...localStorage })), {});
      assert.deepEqual(await context.cookies(), []);
      await choose(page, code);
      const stored = await page.evaluate(() => ({ ...localStorage }));
      assert.deepEqual(stored, { [preferenceKey]: code });
      await page.goto(origin + "/");
      await page.waitForURL(origin + languages[code]);
      const restored = page.url();
      await open(page, "/?lang=kk");
      assert.equal(await page.locator("html").getAttribute("lang"), "kk");
      await page.reload();
      assert.equal(page.url(), origin + "/?lang=kk");
      const explicit = code === "ru" ? "en" : "ru";
      await open(page, languages[explicit] + "#education");
      assert.equal(await page.locator("html").getAttribute("lang"), explicit);
      assert.deepEqual(await page.evaluate(() => ({ ...localStorage })), stored);
      await choose(page, "kk", "#education");
      assert.deepEqual(await page.evaluate(() => ({ ...localStorage })), { [preferenceKey]: "kk" });
      await open(page, "/");
      assert.equal(await page.locator("html").getAttribute("lang"), "kk");
      assert.deepEqual(await context.cookies(), []);
      assert(net.requests.every(request => request.url.startsWith(origin + "/") && request.method === "GET"));
      assert.deepEqual(net.errors, []);
      return { stored, restored, explicit, finalLocale: "kk", cookies: [], ...net };
    }));
  }

  await check("TC-21 invalid, cleared and denied storage", async () => {
    const observed = await withPage(browser, {}, async (page) => {
      await open(page, "/?lang=kk");
      await page.evaluate(key => localStorage.setItem(key, "invalid-locale"), preferenceKey);
      await open(page, "/");
      assert.equal(await page.locator("html").getAttribute("lang"), "kk");
      await choose(page, "en");
      await page.evaluate(() => localStorage.clear());
      await open(page, "/");
      assert.equal(await page.locator("html").getAttribute("lang"), "kk");
      return { invalidAndClearedFallBackTo: "kk" };
    });
    return await withPage(browser, {}, async (page, context, net) => {
      await context.addInitScript(() => Object.defineProperty(window, "localStorage", {
        get() { throw new DOMException("Storage denied for this test", "SecurityError"); },
      }));
      await open(page, "/");
      assert.equal(await page.locator("html").getAttribute("lang"), "kk");
      await choose(page, "en");
      await open(page, "/");
      assert.equal(await page.locator("html").getAttribute("lang"), "kk");
      assert.deepEqual(net.errors, []);
      const displayedPrivacy = await page.locator("#privacy p").innerText();
      return { ...observed, deniedStillNavigates: true, deniedFallsBackTo: "kk", displayedPrivacy };
    });
  });

  if (process.env.T6_AXE_JS) {
    for (const [code, route] of Object.entries(languages)) {
      await check(`TC-10 ${code} axe WCAG A/AA screen`, () => withPage(browser, { viewport: { width: 1440, height: 960 } }, async (page) => {
        await open(page, route);
        await page.addScriptTag({ path: process.env.T6_AXE_JS });
        const axe = await page.evaluate(() => window.axe.run({
          runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
        }));
        const output = { version: axe.testEngine.version, passedRules: axe.passes.map(result => result.id),
          violations: axe.violations, incomplete: axe.incomplete };
        fs.writeFileSync(path.join(evidence, `axe-${code}.json`), JSON.stringify(output, null, 2) + "\n");
        assert.equal(axe.violations.length, 0, axe.violations.map(result => result.id).join(", "));
        return { version: output.version, passes: axe.passes.length, incomplete: axe.incomplete.map(rule => rule.id) };
      }));
    }
  }

  for (const [code, route] of Object.entries(languages)) {
    await check(`TC-16 ${code} local throttled performance sample`, async () => {
      const samples = [];
      for (let index = 0; index < 3; index++) {
        samples.push(await withPage(browser, {
          viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
        }, async (page, context) => {
          await context.addInitScript(() => {
            window.t6Lcp = 0;
            new PerformanceObserver(list => {
              window.t6Lcp = list.getEntries().at(-1).startTime;
            }).observe({ type: "largest-contentful-paint", buffered: true });
          });
          const cdp = await context.newCDPSession(page);
          await cdp.send("Network.enable");
          await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
          await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
          await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
          await open(page, route);
          await page.waitForLoadState("networkidle");
          await page.waitForFunction(() => window.t6Lcp > 0);
          return await page.evaluate(() => ({
            lcpMs: Math.round(window.t6Lcp),
            transferBytes: [...performance.getEntriesByType("navigation"), ...performance.getEntriesByType("resource")]
              .filter(item => new URL(item.name).origin === location.origin)
              .reduce((sum, item) => sum + item.transferSize, 0),
          }));
        }));
      }
      const medianLcpMs = samples.map(sample => sample.lcpMs).sort((a, b) => a - b)[1];
      return { samples, medianLcpMs, meetsLocalThreshold: medianLcpMs <= 2500 && samples.every(s => s.transferBytes <= 512000) };
    });
  }
}

async function compatibility(browser, name) {
  for (const js of [true, false]) {
    await check(`TC-17 ${name}, JavaScript ${js ? "on" : "off"}`, () => withPage(browser, {
      javaScriptEnabled: js,
      reducedMotion: "reduce",
    }, async (page, context, net) => {
      const observed = [];
      for (const [code, route] of Object.entries(languages)) {
        await open(page, route);
        assertLayout(await snapshot(page), code);
        await page.locator(".primary-nav a[href='#projects']").press("Enter");
        await page.waitForURL(origin + route + "#projects");
        const next = code === "en" ? "kk" : "en";
        observed.push(await choose(page, next, js ? "#projects" : ""));
      }
      assert.deepEqual(net.errors, []);
      assert.deepEqual(net.badResponses, []);
      return { observed, errors: net.errors, badResponses: net.badResponses };
    }));
  }
}

async function main() {
  fs.mkdirSync(screenshotDir);
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  origin = `http://127.0.0.1:${server.address().port}`;
  report.origin = origin;
  for (const [name, executablePath] of Object.entries(engines)) {
    const browser = await chromium.launch({ executablePath, headless: true });
    try {
      report.browsers[name] = browser.version();
      console.log(name + " " + browser.version());
      if (name === "Chrome") await chromeChecks(browser);
      await compatibility(browser, name);
    } finally {
      await browser.close();
    }
  }
}

main().catch(error => {
  report.fatal = error.message;
  console.error(error);
}).finally(() => {
  server.close();
  report.finished = new Date().toISOString();
  report.counts = Object.fromEntries(["PASS", "FAIL"].map(status => [
    status, report.checks.filter(item => item.status === status).length,
  ]));
  fs.writeFileSync(path.join(evidence, "browser-results.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report.counts));
  if (report.fatal || report.counts.FAIL) process.exitCode = 1;
});
