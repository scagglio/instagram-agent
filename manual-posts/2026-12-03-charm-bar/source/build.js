// Renders the "Stocking up for a bag charm bar" post. Run: node build.js
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const D = __dirname;
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');
const C = { bg:'#0b0612', pink:'#ff4fb0', mag:'#d62aa8', purple:'#7b3cff', gold:'#ffcf5a', white:'#fdf8f5' };
const bolt = (s,o,rot) => `<svg width="${s}" height="${s*1.6}" viewBox="0 0 20 32" style="opacity:${o};transform:rotate(${rot}deg)"><path d="M12 0L1 18h7l-3 14L19 12h-7l3-12z" fill="${C.pink}"/></svg>`;
const bead = (ch, s, x, y, rot) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:50%;background:${C.white};color:#111;display:flex;align-items:center;justify-content:center;font:700 ${s*0.55}px 'Inter',sans-serif;transform:rotate(${rot}deg);box-shadow:0 0 0 3px ${C.pink},0 0 18px rgba(255,79,176,.7),0 8px 16px rgba(0,0,0,.6)">${ch}</div>`;
const headline = (sz) => `
  <div style="font-weight:800;font-size:${sz*0.42}px;letter-spacing:${sz*0.06}px;color:#f1dcea">STOCKING UP FOR A</div>
  <div style="font-weight:900;font-style:italic;font-size:${sz}px;line-height:.95;letter-spacing:-1px;background:linear-gradient(90deg,${C.pink},#ff8a5c 55%,${C.gold});-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 ${C.mag}) drop-shadow(0 10px 22px rgba(0,0,0,.6))">BAG CHARM BAR</div>`;
const pill = (fs) => `<div style="display:inline-flex;align-items:center;gap:12px;background:rgba(255,79,176,.14);border:2px solid ${C.pink};padding:9px 24px;border-radius:999px;font-size:${fs}px;font-weight:600">🎄 Free shipping with code <b style="color:${C.gold};letter-spacing:2px">XMAS26</b> thru Dec 15</div>`;
const footer = (b, fs) => `<div style="position:absolute;left:0;right:0;bottom:${b}px;text-align:center;font-size:${fs}px;font-weight:700;letter-spacing:4px;color:#cdb8d6">3D CHARGED <span style="color:${C.pink}">⚡</span> CUSTOM BAG CHARMS ON ETSY</div>`;
const bg = (cx, cy) => `background:radial-gradient(700px 560px at ${cx}px ${cy}px, #3a0c3a 0%, transparent 70%),radial-gradient(600px 500px at 0% 100%, #2a0f55 0%, transparent 70%),radial-gradient(600px 500px at 100% 0%, #4a0c2c 0%, transparent 70%),${C.bg}`;
const photo = (x,y,w,h,rot) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);border:8px solid ${C.white};border-radius:18px;box-shadow:0 0 50px rgba(255,79,176,.55),0 20px 40px rgba(0,0,0,.7);background:url(${img('photo.jpg')}) center top/cover"></div>`;
const logo = (x,y,L) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${L}px;height:${L}px;border-radius:50%;background:#000 url(${img('logo.jpg')}) center/cover no-repeat;box-shadow:0 0 0 5px ${C.white},0 0 34px ${C.pink},0 12px 30px rgba(0,0,0,.7)"></div>`;
const tag = (x,y,fs) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(-6deg);background:linear-gradient(90deg,${C.pink},${C.purple});padding:10px 22px;border-radius:12px;font-weight:900;font-size:${fs}px;letter-spacing:3px;box-shadow:0 8px 20px rgba(0,0,0,.5)">FRESH OFF THE PRINTER</div>`;
const sub = (fs) => `<div style="font-size:${fs}px;font-weight:600;line-height:1.35;color:#efe3ec">Pick your letters.<br>Pick your colors.<br>Make it yours. ✨</div>`;

function tall() { // 1080x1350
  const W=660, H=780, x=540-W/2, y=350;
  return `<div style="position:relative;width:1080px;height:1350px;overflow:hidden;${bg(540,y+H/2)}">
  <div style="position:absolute;left:36px;top:420px">${bolt(70,.18,-12)}</div>
  <div style="position:absolute;right:40px;top:860px">${bolt(90,.16,14)}</div>
  <div style="position:absolute;left:0;right:0;top:56px;text-align:center">${headline(118)}<div style="margin-top:18px;font-size:30px;font-weight:600;color:#efe3ec">Pick your letters. Pick your colors. Make it yours. ✨</div></div>
  ${photo(x,y,W,H,-2)}
  ${tag(x-40,y-6,26)}
  ${logo(x+W-80,y+H-110,150)}
  ${bead('B',82,x-60,y+H-150,-14)}
  ${bead('A',70,x-90,y+H-60,10)}
  <div style="position:absolute;left:0;right:0;top:${y+H+44}px;text-align:center">${pill(24)}</div>
  ${footer(46,22)}</div>`;
}
function square() { // 1080x1080
  const W=480, H=600, x=60, y=240;
  return `<div style="position:relative;width:1080px;height:1080px;overflow:hidden;${bg(x+W/2,y+H/2)}">
  <div style="position:absolute;right:50px;top:620px">${bolt(80,.16,14)}</div>
  <div style="position:absolute;left:0;right:0;top:44px;text-align:center">${headline(112)}</div>
  ${photo(x,y,W,H,-2)}
  ${tag(x-20,y-14,22)}
  ${logo(x+W-70,y+H-100,130)}
  <div style="position:absolute;left:600px;top:${y+40}px;width:430px">
    ${sub(32)}
    <div style="margin-top:28px;font-size:26px;font-weight:600;line-height:1.5;color:#d9c6d6">💖 Names, initials &amp; team words<br>🎨 Any colors you want<br>🧷 Paracord + carabiner clip</div>
    <div style="position:relative;height:120px;margin-top:26px">${bead('Y',78,10,10,-10)}${bead('O',78,100,26,6)}${bead('U',78,190,6,-4)}</div>
  </div>
  <div style="position:absolute;left:0;right:0;top:${y+H+36}px;text-align:center">${pill(22)}</div>
  ${footer(30,20)}</div>`;
}
const wrap = (H, body) => `<html><head><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:${H}px;font-family:'Inter Display',Inter,sans-serif;color:${C.white};overflow:hidden}</style></head><body>${body}</body></html>`;
(async () => {
  const b = await chromium.launch(), out = process.argv[2] || D;
  for (const [H, name, fn] of [[1080,'charm-bar-square.png',square],[1350,'charm-bar-4x5.png',tall]]) {
    const p = await b.newPage({ viewport:{width:1080,height:H}, deviceScaleFactor:1 });
    await p.setContent(wrap(H, fn())); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, name) });
  }
  await b.close();
})();
