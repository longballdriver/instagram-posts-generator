const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(__dirname, 'post.html'));
  await p.evaluate(() => document.fonts.ready);
  for (const id of ['s1', 's2', 's3'])
    await (await p.$('#' + id)).screenshot({ path: path.join(__dirname, `slide-${id.slice(1)}.png`) });
  await b.close();
})();
