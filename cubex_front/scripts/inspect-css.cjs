const puppeteer = require("puppeteer-core");
(async () => {
  const browser = await puppeteer.launch({ headless: true, executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", args: ["--no-sandbox","--disable-gpu"] });
  const page = await browser.newPage();
  await page.goto("http://localhost:3000", { waitUntil: "networkidle2" });
  const info = await page.evaluate(() => {
    const rules = [];
    for (const sheet of document.styleSheets) {
      try {
        for (const rule of sheet.cssRules) {
          if (rule.selectorText && rule.selectorText.includes(".word")) {
            rules.push({ selector: rule.selectorText, css: rule.cssText.slice(0, 300) });
          }
        }
      } catch (e) {}
    }
    const links = [...document.querySelectorAll('link[rel="stylesheet"]')].map(l => l.href);
    const el = document.querySelector(".word");
    return { rules, links, outer: el?.outerHTML, styles: el ? [...el.classList] : [] };
  });
  console.log(JSON.stringify(info, null, 2));
  await browser.close();
})();
