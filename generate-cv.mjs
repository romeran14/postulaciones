import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";
import puppeteer from "puppeteer";

const __dirname = dirname(fileURLToPath(import.meta.url));

const useEs = process.argv.includes("--es");
const useFrontend = process.argv.includes("--frontend");
const useMobile = process.argv.includes("--mobile");
const mdPath = resolve(__dirname, useMobile ? "cv/cv-base-mobile.md" : useFrontend ? "cv/cv-base-frontend.md" : useEs ? "cv/cv-base-es.md" : "cv/cv-base.md");
const cssPath = resolve(__dirname, "cv/cv-out/cv-style.css");

const outDir = resolve(__dirname, useMobile ? "cv/cv-out/mobile" : useFrontend ? "cv/cv-out/frontend" : useEs ? "cv/cv-out/es" : "cv/cv-out/fullstack");
mkdirSync(outDir, { recursive: true });

const outHtml = resolve(outDir, "cv-Romeran-Rodriguez.html");
const outPdf = resolve(outDir, "cv-Romeran-Rodriguez.pdf");

const md = readFileSync(mdPath, "utf-8");
const css = readFileSync(cssPath, "utf-8");

// Strip the markdown title line (first # heading) and the blockquote comment
let bodyMd = md.replace(/^# .*\n+/, "").replace(/^> .*\n+/g, "");
const htmlBody = marked.parse(bodyMd);

const fullHtml = `<!DOCTYPE html>
<html lang="${useEs ? "es" : "en"}">
<head>
<meta charset="UTF-8">
<title>CV — Romeran Rodriguez</title>
<style>${css}</style>
</head>
<body>
${htmlBody}
</body>
</html>`;

writeFileSync(outHtml, fullHtml, "utf-8");

const browser = await puppeteer.launch({ headless: true });
const page = await browser.newPage();
await page.setContent(fullHtml, { waitUntil: "networkidle0" });
await page.pdf({
  path: outPdf,
  format: "Letter",
  margin: { top: "0.6in", bottom: "0.6in", left: "0.7in", right: "0.7in" },
  printBackground: true,
});
await browser.close();

console.log(`OK  ${outHtml}`);
console.log(`OK  ${outPdf}`);
