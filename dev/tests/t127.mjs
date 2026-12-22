import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1180,height:640}}); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/demo.html'); await p.waitForTimeout(800); const g=await p.$('button.ghost'); if(g) await g.click(); await p.waitForTimeout(400);
const knobOf = async el => { const c = await el.$('.cap,[data-knob]'); return c.boundingBox(); };
async function pair(name, sel, read, axis='y') {
  const el = (await p.$$(sel))[0]; if (!el) { console.log(name, 'NOT FOUND'); return; }
  const r = await el.boundingBox(); let k = await knobOf(el);
  const kc = axis==='y' ? [r.x + r.width/2, k.y + k.height/2] : [k.x + k.width/2, r.y + r.height/2];
  const off = axis==='y' ? [kc[0], kc[1] + (kc[1] > r.y + r.height/2 ? -90 : 90)] : [kc[0] + (kc[0] > r.x + r.width/2 ? -90 : 90), kc[1]];
  const mv = ([x,y], d) => axis==='y' ? [x, y + d] : [x - d, y];
  let v0 = await read(); await p.mouse.move(...off); await p.mouse.down(); for (let s=1;s<=8;s++) await p.mouse.move(...mv(off, -s*6));
  const ov = await p.evaluate(()=>JSON.stringify(__app.state.fw)); await p.mouse.up(); await p.waitForTimeout(150); const dOff = (await read()) - v0;
  await p.waitForTimeout(500); k = await knobOf(el); const kc2 = axis==='y' ? [r.x + r.width/2, k.y + k.height/2] : [k.x + k.width/2, r.y + r.height/2];
  v0 = await read(); await p.mouse.move(...kc2); await p.mouse.down(); for (let s=1;s<=8;s++) await p.mouse.move(...mv(kc2, -s*6)); await p.mouse.up(); await p.waitForTimeout(150); const dKnob = (await read()) - v0;
  console.log(name, 'knob', +dKnob.toFixed(3), 'off', +dOff.toFixed(3), 'wheel', ov, 'after', await p.evaluate(()=>!!__app.state.fw));
  await p.waitForTimeout(500);
}
// sends window: strip fader + pinned
await p.evaluate(()=>{ __app.setPref({ pinSend: { 1: 3 } }); __app.setState({ sendPop: { i: 1, bank: 0 } }); }); await p.waitForTimeout(400);
await pair('pinned', 'button.fader[aria-label^="Mon Drums "]', () => p.evaluate(()=>__app.state.chans[1].sends[3]));
await p.screenshot({path:'t127-pop.png'});
await pair('pinnedV', 'button.fader[aria-label="Mon Drums ' + await p.evaluate(()=>{const e=[...document.querySelectorAll('button.fader')].find(e=>/^Mon Drums -?[\d.∞-]+ dB$/.test(e.getAttribute('aria-label')));return e?e.getAttribute('aria-label').slice(10):'x';}) + '"]', () => p.evaluate(()=>__app.state.chans[1].sends[3]));
await pair('popstrip', 'button.fader[aria-label^="' + await p.evaluate(()=>__app.state.chans[1].name) + ' "]', () => p.evaluate(()=>__app.state.chans[1].v));
await p.evaluate(()=>__app.setState({ sendPop: null, screen: 'sends', eqCh: 1 })); await p.waitForTimeout(500);
await pair('sendsTab', 'button.fader[aria-label*=" send "]', () => p.evaluate(()=>__app.state.chans[1].sends[0]));
await p.evaluate(()=>__app.setState({ sendWheel: { i: 1, off: 0 } })); await p.waitForTimeout(400);
const hz = await p.$$('button.panmini[aria-label*="drag sideways"]'); console.log('horizontal sends', hz.length);
if (hz.length) await pair('sendsTabX', 'button.panmini[aria-label*=" send "]', () => p.evaluate(()=>__app.state.chans[1].sends[0]), 'x'); await p.screenshot({path:'t127-x.png'}); await p.evaluate(()=>__app.setState({ sendWheel: null }));
let gc = -1; for (let c = 0; c < 40 && gc < 0; c++) { await p.evaluate(c=>__app.setState({ screen: 'home', eqCh: c }), c); await p.waitForTimeout(150); if (await p.$('button.fader[aria-label^="Gain "]:not([disabled])')) gc = c; } console.log('gain ch', gc);
const gread = () => p.evaluate(() => parseFloat(document.querySelector('button.fader[aria-label^="Gain "]:not([disabled])').getAttribute('aria-label').slice(5)));
await pair('gainHome', 'button.fader[aria-label^="Gain "]:not([disabled])', gread);
await p.evaluate(()=>(__app.updSrc({ grp: 'A', n: 3 }, { gain: 0 }), __app.setState({ screen: 'config' }))); await p.waitForTimeout(500);
await pair('gainConfig', 'button.fader[aria-label^="Gain "]:not([disabled])', gread);
console.log(errs); await b.close();
