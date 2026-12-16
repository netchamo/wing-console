import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 640 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/demo.html'); await p.waitForTimeout(800); const g = await p.$('button.ghost'); if (g) await g.click();
await p.evaluate(() => __app.setState({ screen: 'config', eqCh: 1 })); await p.waitForTimeout(400);
const f = await p.$$('button.fader:not([disabled])'); let bb = null;
for (const x of f) { const r = await x.boundingBox(); if (r && r.height > 100 && r.x < 500) { bb = r; break; } }
await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height * 0.6); await p.mouse.down(); await p.waitForTimeout(650); await p.mouse.up(); await p.waitForTimeout(300);
console.log('pop', await p.evaluate(() => JSON.stringify(__app.state.gainFine)));
const g0 = await p.evaluate(() => { const s = __app.state.gainFine.s; return __app.srcOf(s).gain; });
const w = await (await p.$('[aria-label="Gain wheel, drag up or down"]')).boundingBox();
await p.mouse.move(w.x + 60, w.y + 150); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(w.x + 60, w.y + 150 - k * 8); await p.waitForTimeout(16); } await p.mouse.up();
await p.screenshot({ path: 'x-gf.png' });
console.log('gain', g0, '->', await p.evaluate(() => __app.srcOf(__app.state.gainFine.s).gain), errs); await b.close();
