import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1180,height:640}}); const errs=[]; p.on('pageerror',e=>errs.push(String(e)));
await p.goto('http://127.0.0.1:8765/demo.html'); await p.waitForTimeout(800); const g=await p.$('button.ghost'); if(g) await g.click(); await p.waitForTimeout(400);
const V = i => p.evaluate(i => __app.state.chans[i].v, i);
const capY = async (f) => { const c = await f.$('.cap'); const r = await c.boundingBox(); return r.y + r.height/2; };
let f = (await p.$$('button.fader'))[1]; let r = await f.boundingBox(); const x = r.x + r.width/2;
// 1. drag on the knob: normal speed
let v0 = await V(1), y = await capY(f);
await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x, y-80, {steps:8}); await p.mouse.up(); const dKnob = (await V(1)) - v0;
// 2. drag below the knob: fine, with the wheel shown during the drag
v0 = await V(1); y = await capY(f);
await p.mouse.move(x, y+90); await p.mouse.down(); await p.mouse.move(x, y+10, {steps:8});
const wheel = await p.evaluate(() => !!document.querySelector('button.fader span[aria-hidden="true"]') && JSON.stringify(__app.state.fw));
await p.screenshot({path:'t126-wheel.png'});
await p.mouse.up(); const dFine = (await V(1)) - v0; const after = await p.evaluate(() => __app.state.fw);
// 3. long press below the knob, no move: sends window
y = await capY(f); await p.mouse.move(x, y+90); await p.mouse.down(); await p.waitForTimeout(700); await p.mouse.up(); await p.waitForTimeout(200);
const pop = await p.evaluate(() => JSON.stringify(__app.state.sendPop));
// 4. send fader in the window: beside the knob fine, still tap changes nothing
console.log(pop); const sfs = await p.$$("button.fader[aria-label*=\" send \"]"); console.log(sfs.length); const sf = sfs[0]; const sr = await sf.boundingBox();
const S = () => p.evaluate(() => __app.state.chans[__app.state.sendPop.i].sends[0]);
let s0 = await S(); const scap = await sf.$('.cap'); const cr = await scap.boundingBox(); const sy = cr.y + cr.height/2;
const ty = sy > sr.y + sr.height/2 ? sy - 100 : sy + 100;
await p.mouse.move(sr.x+sr.width/2, ty); await p.mouse.down(); await p.mouse.up(); const sTap = (await S()) - s0;
await p.mouse.move(sr.x+sr.width/2, ty); await p.mouse.down(); await p.mouse.move(sr.x+sr.width/2, ty-80, {steps:8}); await p.mouse.up(); const sFine = (await S()) - s0;
s0 = await S(); const cr2 = await (await sf.$('.cap')).boundingBox();
await p.mouse.move(sr.x+sr.width/2, cr2.y+cr2.height/2); await p.mouse.down(); await p.mouse.move(sr.x+sr.width/2, cr2.y+cr2.height/2-80, {steps:8}); await p.mouse.up(); const sKnob = (await S()) - s0;
console.log({ dKnob: dKnob.toFixed(3), dFine: dFine.toFixed(3), wheel, after, pop, sTap, sFine: sFine.toFixed(3), sKnob: sKnob.toFixed(3) }, errs);
await b.close();
