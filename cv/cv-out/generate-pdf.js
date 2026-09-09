const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  const htmlPath = path.resolve(__dirname, 'cv-Romeran-Rodriguez.html');
  await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

  await page.pdf({
    path: path.resolve(__dirname, 'cv-Romeran-Rodriguez.pdf'),
    format: 'letter',
    printBackground: true,
    margin: { top: '0.5in', bottom: '0.5in', left: '0.75in', right: '0.75in' },
  });

  await browser.close();
  console.log('PDF generado: cv-out/cv-Romeran-Rodriguez.pdf');
})();
