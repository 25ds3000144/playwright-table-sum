const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // List of URLs
  const seeds = [65, 66, 67, 68, 69, 70, 71, 72, 73, 74];
  let totalSum = 0;

  for (const seed of seeds) {
    const url = `https://www.scrapethissite.com/pages/forms/?seed=${seed}`; // adjust if given differently
    console.log(`Visiting: ${url}`);
    await page.goto(url, { waitUntil: 'domcontentloaded' });

    // Extract all numbers in all table cells
    const numbers = await page.$$eval('table td', cells =>
      cells
        .map(td => parseFloat(td.textContent.replace(/[^0-9.-]/g, '')))
        .filter(n => !isNaN(n))
    );

    const pageSum = numbers.reduce((a, b) => a + b, 0);
    console.log(`Sum for seed ${seed}: ${pageSum}`);
    totalSum += pageSum;
  }

  console.log(`✅ TOTAL SUM: ${totalSum}`);
  await browser.close();
})();
