// Renders the "Kiera" glitter name charm post. Run: node build.js
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const D = __dirname;
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');
const C = { bg:'#0b0612', pink:'#ff4fb0', mag:'#d62aa8', purple:'#7b3cff', gold:'#ffcf5a', green:'#2fd47a', white:'#fdf8f5' };
const bolt = (s,o,rot) => `<svg width="${s}" height="${s*1.6}" viewBox="0 0 20 32" style="opacity:${o};transform:rotate(${rot}deg)"><path d="M12 0L1 18h7l-3 14L19 12h-7l3-12z" fill="${C.pink}"/></svg>`;
const sparkle = (x,y,s,o,c) => `<svg style="position:absolute;left:${x}px;top:${y}px;opacity:${o}" width="${s}" height="${s}" viewBox="0 0 20 20"><path d="M10 0C11 7 13 9 20 10C13 11 11 13 10 20C9 13 7 11 0 10C7 9 9 7 10 0Z" fill="${c}"/></svg>`;
const headline = (sz) => `
  <div style="font-weight:800;font-size:${sz*0.4}px;letter-spacing:${sz*0.06}px;color:#f1dcea">YOUR NAME. YOUR COLORS.</div>
  <div style="font-weight:900;font-style:italic;font-size:${sz}px;line-height:.98;letter-spacing:-1px;white-space:nowrap;background:linear-gradient(90deg,${C.pink},#ff8a5c 55%,${C.gold});-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 ${C.mag}) drop-shadow(0 10px 22px rgba(0,0,0,.6))">CROWNED IN GLITTER</div>`;
const pill = (fs) => `<div style="display:inline-flex;align-items:center;gap:12px;background:rgba(255,79,176,.14);border:2px solid ${C.pink};padding:9px 24px;border-radius:999px;font-size:${fs}px;font-weight:600">🎄 Free shipping with code <b style="color:${C.gold};letter-spacing:2px">XMAS26</b> thru Dec 15</div>`;
const footer = (b, fs) => `<div style="position:absolute;left:0;right:0;bottom:${b}px;text-align:center;font-size:${fs}px;font-weight:700;letter-spacing:4px;color:#cdb8d6">3D CHARGED <span style="color:${C.pink}">⚡</span> SHOP ON ETSY<div style="margin-top:8px;letter-spacing:1px;font-size:${fs*1.15}px;color:${C.white}">🛍️ etsy.com/listing/4616070087</div></div>`;
const bg = (cx, cy) => `background:radial-gradient(700px 600px at ${cx}px ${cy}px, #3a0c3a 0%, transparent 70%),radial-gradient(600px 500px at 0% 100%, #2a0f55 0%, transparent 70%),radial-gradient(600px 500px at 100% 0%, #4a0c2c 0%, transparent 70%),${C.bg}`;
const photo = (x,y,w,h,rot) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${rot}deg);border:8px solid ${C.white};border-radius:18px;box-shadow:0 0 50px rgba(255,79,176,.55),0 20px 40px rgba(0,0,0,.7);background:url(${img('photo.jpg')}) center/cover"></div>`;
const logo = (x,y,L) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${L}px;height:${L}px;border-radius:50%;background:#000 url(${img('logo.jpg')}) center/cover no-repeat;box-shadow:0 0 0 5px ${C.white},0 0 34px ${C.pink},0 12px 30px rgba(0,0,0,.7)"></div>`;
const tag = (x,y,fs) => `<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(-6deg);background:linear-gradient(90deg,${C.pink},${C.purple});padding:10px 22px;border-radius:12px;font-weight:900;font-size:${fs}px;letter-spacing:3px;box-shadow:0 8px 20px rgba(0,0,0,.5)">CUSTOM ORDER 👑</div>`;
const feat = (fs, gap) => {
  const row = (ic, t, s) => `<div style="display:flex;gap:18px;align-items:flex-start;margin-bottom:${gap}px"><div style="font-size:${fs*1.25}px;line-height:1">${ic}</div><div><div style="font-weight:800;font-size:${fs}px">${t}</div><div style="font-size:${fs*0.78}px;font-weight:500;color:#d9c6d6;margin-top:4px">${s}</div></div></div>`;
  return row('✨','Glitter letter medallions','Any name, any length') +
         row('👑','Crown + bow add-ons','Topped off and tied up') +
         row('🎨','Your team colors','Shown here in green + black') +
         row('🧷','Paracord + carabiner','Clips right on any bag');
};
function tall() { // 1080x1350
  const W=500, H=805, x=70, y=290;
  return `<div style="position:relative;width:1080px;height:1350px;overflow:hidden;${bg(x+W/2,y+H/2)}">
  ${sparkle(990,790,40,.7,C.green)}${sparkle(640,1040,28,.6,C.gold)}${sparkle(30,250,30,.5,C.pink)}
  <div style="position:absolute;right:40px;top:930px">${bolt(80,.16,14)}</div>
  <div style="position:absolute;left:0;right:0;top:56px;text-align:center">${headline(88)}</div>
  ${photo(x,y,W,H,-2)}
  ${tag(x-24,y-14,24)}
  <div style="position:absolute;left:${x+W+60}px;top:${y+40}px;width:420px">${feat(30,34)}</div>
  ${logo(x+W+150,y+H-215,190)}
  <div style="position:absolute;left:0;right:0;top:${y+H+48}px;text-align:center">${pill(24)}</div>
  ${footer(40,22)}</div>`;
}
function square() { // 1080x1080
  const W=430, H=690, x=70, y=215;
  return `<div style="position:relative;width:1080px;height:1080px;overflow:hidden;${bg(x+W/2,y+H/2)}">
  ${sparkle(990,260,36,.7,C.green)}${sparkle(560,860,26,.6,C.gold)}
  <div style="position:absolute;left:0;right:0;top:40px;text-align:center">${headline(90)}</div>
  ${photo(x,y,W,H,-2)}
  ${tag(x-24,y-14,22)}
  <div style="position:absolute;left:${x+W+60}px;top:${y+30}px;width:480px">${feat(28,26)}</div>
  ${logo(x+W+170,y+H-180,160)}
  <div style="position:absolute;left:0;right:0;top:${y+H+26}px;text-align:center">${pill(22)}</div>
  ${footer(18,20)}</div>`;
}
const wrap = (H, body) => `<html><head><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:${H}px;font-family:'Inter Display',Inter,sans-serif;color:${C.white};overflow:hidden}</style></head><body>${body}</body></html>`;
(async () => {
  const b = await chromium.launch(), out = process.argv[2] || D;
  for (const [H, name, fn] of [[1080,'kiera-charm-square.png',square],[1350,'kiera-charm-4x5.png',tall]]) {
    const p = await b.newPage({ viewport:{width:1080,height:H}, deviceScaleFactor:1 });
    await p.setContent(wrap(H, fn())); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, name) });
  }
  await b.close();
})();
