import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1180, height: 640 } }); const errs = []; p.on('pageerror', e => errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/index.html'); await p.waitForTimeout(900);
await p.evaluate(() => { __wingNative([{ type: 'osc', address: '/ch/1/fdr', args: [0, 0.7, -5] }, { type: 'nativeOpen' }]); setInterval(() => __wingNative([{ type: 'osc', address: '/ch/2/mute', args: ['0', 0, 0] }]), 1000); });
const id = (await p.evaluate(() => { const s = document.documentElement.outerHTML; return null; }));
await p.evaluate(() => { const ids = {}; return 0; });
await p.evaluate(() => __wingNative([1, 2, 3].map(k => ({ type: 'nat', id: parseInt(({ 1: 'r1jf9s', 2: '1yihvrb', 3: '1vgjy6y' })[k], 36) | 0, v: 0 })).concat([{ type: 'nat', id: parseInt('4496tv', 36) | 0, s: 'DRUMS' }])));
await p.waitForTimeout(300);
await p.evaluate(() => __app.setLive(true)); await p.waitForTimeout(1800);
await p.evaluate(() => { calls.length = 0; }); await p.click('button[aria-label="Mute groups"]'); await p.waitForTimeout(1500);
console.log('open row sends', JSON.stringify(await p.evaluate(() => calls.filter(c => c[0] === 'setNative'))));
await p.click('button[aria-label^="Mute group 3"]'); await p.waitForTimeout(800);
console.log('tap mg3', JSON.stringify(await p.evaluate(() => calls.filter(c => c[0] === 'setNative'))), await p.evaluate(() => document.querySelector('button[aria-label^="Mute group 1"]').textContent));
// other new UI, live: swipe layers, chain open, fine gain open, sends pin open -> nothing sent
await p.evaluate(() => { calls.length = 0; __app.setPref({ showIcons: true, layerGrid: true, msStack: true, pinSend: { 0: 20 } }); __app.setState({ mgOn: false }); }); await p.waitForTimeout(500);
for (const st of [{ screen: 'main', bank: 1 }, { screen: 'chain', eqCh: 1 }, { screen: 'home', eqCh: 1 }, { screen: 'main', sendPop: { i: 0, bank: 0 } }, { screen: 'config', eqCh: 1, sendPop: null, gainFine: { s: { grp: 'LCL', n: 2, mode: 'M' } } }, { gainFine: null, screen: 'eq', eqCh: 1 }]) { await p.evaluate(x => __app.setState(x), st); await p.waitForTimeout(700); }
console.log('walk sends', JSON.stringify(await p.evaluate(() => calls.filter(c => c[0] === 'setNative' || c[0] === 'set'))), errs); await b.close();
