import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 640 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/demo.html'); await p.waitForTimeout(800); const g = await p.$('button.ghost'); if (g) await g.click();
await p.evaluate(() => __app.setPref({ showIcons: true })); await p.waitForTimeout(300);
const r = await (await p.$$('button.cname'))[3].boundingBox(); const y = r.y + r.height / 2;
await p.mouse.move(r.x + 40, y); await p.mouse.down(); for (let k = 1; k <= 10; k++) { await p.mouse.move(r.x + 40 - k * 20, y); await p.waitForTimeout(16); }
await p.screenshot({ path: 'x-sw1.png' }); await p.mouse.up(); await p.waitForTimeout(260); await p.screenshot({ path: 'x-sw2.png' }); await p.waitForTimeout(500);
console.log('bank', await p.evaluate(() => [__app.state.bank, __app.state.screen]));
// small move = tap opens the strip
await p.mouse.click(r.x + 40, y); await p.waitForTimeout(300); console.log('tap', await p.evaluate(() => __app.state.screen));
// sends: tap selected bus again leaves
await p.evaluate(() => __app.setState({ screen: 'main' })); await p.waitForTimeout(200);
await p.evaluate(() => __app.sofToggle()); await p.waitForTimeout(700);
const sel = await p.$('.sofrow button[aria-pressed="true"]'); await sel.click(); await p.waitForTimeout(300);
console.log('sofOn after retap', await p.evaluate(() => __app.state.sofOn));
// mute group toggle in demo
await p.evaluate(() => __app.setState({ mgOn: true })); await p.waitForTimeout(500);
await p.click('button[aria-label^="Mute group 3"]'); await p.waitForTimeout(200);
console.log('mg3', await p.evaluate(() => __app.state.monv['/mgrp/3/mute']));
console.log(errs); await b.close();
