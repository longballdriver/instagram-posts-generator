// Renders every slide in post.html to PNG. Usage: node render.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.join(__dirname, 'post.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForLoadState('networkidle');
  const shot = async (id, file) => (await p.$('#' + id)).screenshot({ path: path.join(__dirname, file) });
  for (let i = 1; i <= 5; i++) await shot('s' + i, `slide-${i}.png`);
  await shot('story', 'story-guide.png');                // shows where to put the link sticker
  await p.addStyleTag({ content: '#story .sticker{visibility:hidden}' });
  await shot('story', 'story.png');                      // clean version to upload
  await b.close();
})();
