const puppeteer = require("puppeteer-core");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await puppeteer.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--no-sandbox","--disable-gpu","--hide-scrollbars"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 1000 });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  await sleep(1200);
  const info = await page.evaluate(() => {
    const word = document.querySelector(".word");
    const title = document.querySelector(".statement-title");
    const cs = word ? getComputedStyle(word) : null;
    const ts = title ? getComputedStyle(title) : null;
    return {
      text: title?.textContent,
      wordMargin: cs?.marginRight,
      wordDisplay: cs?.display,
      wordFont: cs?.fontSize,
      titleAnimation: ts?.animationName,
      words: Array.from(document.querySelectorAll(".word")).slice(0,3).map(w => ({text: w.textContent, margin: getComputedStyle(w).marginRight, rect: w.getBoundingClientRect().toJSON()}))
    };
  });
  console.log(JSON.stringify(info, null, 2));
  await page.evaluate(() => { const el = document.querySelector(".statement"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 100); });
  await sleep(1000);
  await page.screenshot({ path: "D:/CUBEX/tmp-images/audit/desktop-statement.png" });
  await page.evaluate(() => { const el = document.querySelector(".benefits"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 150); });
  await sleep(700);
  await page.screenshot({ path: "D:/CUBEX/tmp-images/audit/desktop-benefits.png" });
  await page.evaluate(() => { const el = document.querySelector("#para-ti"); window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 84); });
  await sleep(700);
  await page.screenshot({ path: "D:/CUBEX/tmp-images/audit/desktop-audiencia-2.png" });
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
