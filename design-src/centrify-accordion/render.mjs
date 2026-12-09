// Render each accordion panel at its own size (1x or 2x), saving PNGs and each text's box and target.
import { spawn } from 'node:child_process';
import { writeFileSync, readFileSync } from 'node:fs';
const [file, outDir, dpr = '1'] = process.argv.slice(2);
const crops = JSON.parse(readFileSync(new URL('./crops.json', import.meta.url)));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--remote-debugging-port=9347', '--allow-file-access-from-files', '--user-data-dir=/tmp/claude-501/g-acc', 'about:blank'], { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let t; for (let i = 0; i < 60; i++) { try { t = await (await fetch('http://127.0.0.1:9347/json')).json(); if (t.find((x) => x.type === 'page')) break; } catch {} await sleep(200); }
const ws = new WebSocket(t.find((x) => x.type === 'page').webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0; const p = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && p.has(m.id)) { p.get(m.id)(m.result); p.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const n = ++id; p.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });
const boxes = {};
for (const n of (process.env.PANELS || Object.keys(crops).join(',')).split(',')) {
  const [, , w, h] = crops[n];
  await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: +dpr, mobile: false });
  await send('Page.navigate', { url: `file://${file}?panel=${n}` }); await sleep(1500);
  const r = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: `document.fonts.ready.then(()=>Object.fromEntries([...document.querySelectorAll('[data-id]')].map(e=>{const b=e.getBoundingClientRect();return [e.dataset.id,[b.left,b.top,b.right,b.bottom,+e.dataset.tx,+e.dataset.ty]]})))` });
  boxes[n] = r.result.value;
  const s = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: w, height: h, scale: 1 } });
  writeFileSync(`${outDir}/r_panel${n}${dpr === '1' ? '' : '@' + dpr}.png`, Buffer.from(s.data, 'base64'));
}
writeFileSync(`${outDir}/boxes.json`, JSON.stringify(boxes));
ws.close(); chrome.kill(); process.exit(0);
