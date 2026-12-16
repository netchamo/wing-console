import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 640 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/demo.html'); await p.waitForTimeout(800); const g = await p.$('button.ghost'); if (g) await g.click();
console.log('defaults', await p.evaluate(() => [__app.state.prefs.showIcons, __app.state.prefs.msStack]));
await p.evaluate(() => __app.setState({ sendPop: { i: 0, bank: 0 } })); await p.waitForTimeout(400);
const h = await p.evaluateHandle(() => [...document.querySelectorAll('.sendmove span')].find(e => e.textContent.trim() && e.style.cursor === 'grab'));
const r = await h.asElement().boundingBox(); const y = r.y + r.height / 2;
await p.mouse.move(r.x + 300, y); await p.mouse.down(); for (let k = 1; k <= 12; k++) { await p.mouse.move(r.x + 300 - k * 20, y); await p.waitForTimeout(16); }
await p.screenshot({ path: 'x-spsw.png' }); await p.mouse.up(); await p.waitForTimeout(700);
console.log('send bank', await p.evaluate(() => __app.state.sendPop && __app.state.sendPop.bank));
await p.evaluate(() => __app.setState({ sendPop: null, screen: 'home', eqCh: 1 })); await p.waitForTimeout(400);
await p.click('button[aria-label="EQ full screen"]'); await p.waitForTimeout(400);
console.log('eq fs', await p.evaluate(() => [__app.state.screen, __app.state.eq.fs]), errs); await b.close();
