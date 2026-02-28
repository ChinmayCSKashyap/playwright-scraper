const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const urls = [
    'https://sanand0.github.io/tdsdata/js_table/?seed=39',
    'https://sanand0.github.io/tdsdata/js_table/?seed=40',
    'https://sanand0.github.io/tdsdata/js_table/?seed=41',
    'https://sanand0.github.io/tdsdata/js_table/?seed=42',
    'https://sanand0.github.io/tdsdata/js_table/?seed=43',
    'https://sanand0.github.io/tdsdata/js_table/?seed=44',
    'https://sanand0.github.io/tdsdata/js_table/?seed=45',
    'https://sanand0.github.io/tdsdata/js_table/?seed=46',
    'https://sanand0.github.io/tdsdata/js_table/?seed=47',
    'https://sanand0.github.io/tdsdata/js_table/?seed=48'
  ];

  let totalSum = 0;

  for (const url of urls) {
    console.log(`Visiting: ${url}`);
    await page.goto(url, { waitUntil: 'networkidle' });

    // Wait for tables to fully load dynamic content
    await page.waitForSelector('table', { timeout: 10000 });

    // Extract all text from table cells, filter numbers, sum them
    const cellTexts = await page.$$eval('table td, table th', cells =>
      cells.map(cell => cell.innerText.trim()).filter(text => !isNaN(text) && text !== '')
    );

    const pageSum = cellTexts.reduce((sum, text) => sum + parseFloat(text), 0);
    totalSum += pageSum;
    console.log(`Page sum: ${pageSum.toFixed(2)}`);
  }

  console.log(`GRAND TOTAL SUM: ${totalSum.toFixed(2)}`);
  await browser.close();
})();
