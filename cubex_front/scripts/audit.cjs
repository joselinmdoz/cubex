const puppeteer = require("puppeteer-core");
const fs = require("fs");
const path = require("path");

const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const out = path.join(__dirname, "..", "tmp-images", "audit");
const base = "http://localhost:3000";
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

fs.mkdirSync(out, { recursive: true });

async function settle(page, ms = 900) {
  await sleep(ms);
}

async function overflow(page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const offenders = Array.from(document.querySelectorAll("body *"))
      .map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          tag: el.tagName.toLowerCase(),
          cls:
            typeof el.className === "string"
              ? el.className.slice(0, 70)
              : el.getAttribute("class") || "",
          left: Math.round(rect.left),
          right: Math.round(rect.right),
          width: Math.round(rect.width),
        };
      })
      .filter((item) => item.right > vw + 2 || item.left < -2)
      .slice(0, 20);

    return {
      innerWidth: window.innerWidth,
      clientWidth: vw,
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      offenders,
    };
  });
}

async function walk(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7);
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 90));
    }
    window.scrollTo(0, 0);
  });
  await sleep(1200);
}

async function runViewport(browser, name, width, height, mobile) {
  const page = await browser.newPage();
  const errors = [];

  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text().slice(0, 500));
  });
  page.on("pageerror", (error) => errors.push(`PAGEERROR: ${error.message}`));

  await page.setViewport({
    width,
    height,
    deviceScaleFactor: 1,
    isMobile: mobile,
    hasTouch: mobile,
  });

  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "no-preference" },
  ]);

  await page.goto(base, { waitUntil: "networkidle2", timeout: 90000 });
  await settle(page, 1400);

  const metrics = await overflow(page);
  console.log(`\n[${name}] ${width}x${height}`);
  console.log(JSON.stringify(metrics, null, 2));

  const ui = await page.evaluate(() => {
    const firstWord = document.querySelector(".statement-word");
    const inner = document.querySelector(".header-inner");
    return {
      statementWord: firstWord
        ? {
            display: getComputedStyle(firstWord).display,
            marginRight: getComputedStyle(firstWord).marginRight,
          }
        : null,
      pendingActions: Array.from(
        document.querySelectorAll("[data-external-pending]")
      ).map((el) => ({
        tag: el.tagName.toLowerCase(),
        label: el.getAttribute("aria-label"),
      })),
      headerOverflow:
        inner && inner.scrollWidth > inner.clientWidth
          ? { scrollWidth: inner.scrollWidth, clientWidth: inner.clientWidth }
          : null,
    };
  });
  console.log(`[${name}] ui`, JSON.stringify(ui));

  await page.screenshot({
    path: path.join(out, `${name}-hero.png`),
    fullPage: false,
  });

  await walk(page);
  await page.screenshot({
    path: path.join(out, `${name}-full.png`),
    fullPage: true,
  });

  const sections = [
    ["manifiesto", ".statement"],
    ["productos", "#productos"],
    ["combos", "#combos"],
    ["pasos", "#como-funciona"],
    ["audiencia", "#para-ti"],
    ["faq", "#preguntas"],
    ["contacto", "#contacto"],
  ];

  for (const [label, selector] of sections) {
    await page.evaluate((sel) => {
      const element = document.querySelector(sel);
      if (!element) return;
      const top = element.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo(0, Math.max(top, 0));
    }, selector);
    await settle(page, 950);
    await page.screenshot({
      path: path.join(out, `${name}-${label}.png`),
      fullPage: false,
    });
  }

  await page.evaluate(() =>
    window.scrollTo(0, document.body.scrollHeight)
  );
  await settle(page, 900);
  await page.screenshot({
    path: path.join(out, `${name}-footer.png`),
    fullPage: false,
  });

  if (mobile) {
    await page.evaluate(() => window.scrollTo(0, 0));
    await settle(page, 500);
    await page.click(".burger");
    await settle(page, 650);
    const lock = await page.evaluate(() => ({
      expanded: document
        .querySelector(".burger")
        ?.getAttribute("aria-expanded"),
      bodyOverflow: document.body.style.overflow,
      menuVisible: document
        .querySelector(".mobile-menu")
        ?.classList.contains("is-open"),
    }));
    console.log(`[${name}] menu`, JSON.stringify(lock));
    await page.screenshot({
      path: path.join(out, `${name}-menu.png`),
      fullPage: false,
    });
    await page.click(".burger");
    await settle(page, 400);
  }

  console.log(
    `[${name}] console errors: ${errors.length ? JSON.stringify(errors, null, 2) : "none"}`
  );

  await page.close();
}

(async () => {
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: chrome,
    args: [
      "--no-sandbox",
      "--disable-gpu",
      "--hide-scrollbars",
      "--font-render-hinting=none",
    ],
  });

  await runViewport(browser, "desktop", 1440, 1000, false);
  await runViewport(browser, "tablet", 834, 1112, true);
  await runViewport(browser, "mobile", 390, 844, true);

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto(`${base}/privacidad`, { waitUntil: "networkidle2" });
  await settle(page, 700);
  await page.screenshot({
    path: path.join(out, "desktop-legal.png"),
    fullPage: false,
  });
  await page.goto(`${base}/pagina-inexistente`, { waitUntil: "networkidle2" });
  await settle(page, 700);
  const status = await page.evaluate(() => ({
    heading: document.querySelector("h1")?.textContent,
  }));
  console.log("\n[404]", JSON.stringify(status));
  await page.screenshot({
    path: path.join(out, "desktop-404.png"),
    fullPage: false,
  });

  await page.setViewport({
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  await page.goto(`${base}/privacidad`, { waitUntil: "networkidle2" });
  await settle(page, 600);
  await page.screenshot({
    path: path.join(out, "mobile-legal.png"),
    fullPage: false,
  });

  await browser.close();
  console.log(`\nScreenshots in ${out}`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
