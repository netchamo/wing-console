import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 640 }, hasTouch: true }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/demo.html'); await p.waitForTimeout(800); const g = await p.$('button.ghost'); if (g) await g.click();
await p.evaluate(() => __app.setState({ screen: 'eq', eqCh: 1 })); await p.waitForTimeout(400);
const bb = await (await p.$('button[aria-label="Full screen"]')).boundingBox(); await p.touchscreen.tap(bb.x + 20, bb.y + 20); await p.waitForTimeout(400);
console.log('fs', await p.evaluate(() => __app.state.eq.fs)); await p.screenshot({ path: 'x-eqfs.png' });
const b2 = await (await p.$('button[aria-label="Exit full screen"]')).boundingBox(); await p.touchscreen.tap(b2.x + 20, b2.y + 20); await p.waitForTimeout(300);
console.log('fs', await p.evaluate(() => __app.state.eq.fs), errs); await b.close();
