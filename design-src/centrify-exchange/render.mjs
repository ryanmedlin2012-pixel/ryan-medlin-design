// Render each tab of exchange.html at 906x653 (1x and 2x), saving PNGs and the text boxes.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
const [file, outDir, dpr = '1'] = process.argv.slice(2);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9346', '--allow-file-access-from-files', '--user-data-dir=/tmp/claude-501/g-ex', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 60; i++) { try { t = await (await fetch('http://127.0.0.1:9346/json')).json(); if (t.find((x) => x.type === 'page')) break; } catch {} await sleep(200); }
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const p = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && p.has(m.id)) { p.get(m.id)(m.result); p.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const n = ++id; p.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
await send('Emulation.setDeviceMetricsOverride', { width: 906, height: 653, deviceScaleFactor: +dpr, mobile: false });
const boxes = {};
for (const tab of (process.env.TABS || 'basic,general,syncoptions,syncschedule').split(',')) {
  await send('Page.navigate', { url: `file://${file}?tab=${tab}${process.env.W ? "&w=" + process.env.W : ""}` }); await sleep(1500);
  const r = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `document.fonts.ready.then(()=>Object.fromEntries([...document.querySelectorAll('[data-id]')].map(e=>{const b=e.getBoundingClientRect();return [e.dataset.id,[b.left,b.top,b.right,b.bottom]]})))` });
  boxes[tab] = r.result.value;
  const s = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 906, height: 653, scale: 1 } });
  writeFileSync(`${outDir}/r_${tab}${dpr === '1' ? '' : '@' + dpr}.png`, Buffer.from(s.data, 'base64'));
}
writeFileSync(`${outDir}/boxes.json`, JSON.stringify(boxes));
ws.close(); chrome.kill(); process.exit(0);
