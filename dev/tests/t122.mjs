import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 640 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/demo.html'); await p.waitForTimeout(800); const g = await p.$('button.ghost'); if (g) await g.click();
await p.evaluate(() => __app.setState({ screen: 'chain', eqCh: 1 })); await p.waitForTimeout(400);
console.log('before', await p.evaluate(() => __app.state.chans[1].proc || 'GEDI'));
const r = await (await p.$('[data-blk="I"]')).boundingBox(); const x0 = r.x + 60, y0 = r.y + 50;
await p.mouse.move(x0, y0); await p.mouse.down(); await p.waitForTimeout(350);
for (let k = 1; k <= 20; k++) { await p.mouse.move(x0 - k * 15, y0 + (k < 10 ? k * 2 : 20)); await p.waitForTimeout(16); }
await p.screenshot({ path: 'x-ch1.png' });
for (let k = 1; k <= 6; k++) { await p.mouse.move(x0 - 300 + k * 20, y0 + 10); await p.waitForTimeout(16); }   // change of mind while dragging
await p.mouse.up(); await p.waitForTimeout(400);
console.log('after', await p.evaluate(() => __app.state.chans[1].proc), errs); await b.close();
