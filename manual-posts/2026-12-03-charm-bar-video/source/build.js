// Renders the overlay layers for the printer timelapse video. Run: node build.js  then: bash render.sh <source.mov>
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const D = __dirname;
const img = (f, t='jpeg') => `data:image/${t};base64,` + fs.readFileSync(path.join(D, f)).toString('base64');
const C = { bg:'#0b0612', pink:'#ff4fb0', mag:'#d62aa8', purple:'#7b3cff', gold:'#ffcf5a', white:'#fdf8f5' };
const bgCss = (W, H) => `background:radial-gradient(${W*0.75}px ${H*0.35}px at 50% 50%, #3a0c3a 0%, transparent 70%),radial-gradient(${W*0.7}px ${H*0.3}px at 0% 100%, #2a0f55 0%, transparent 70%),radial-gradient(${W*0.7}px ${H*0.3}px at 100% 0%, #4a0c2c 0%, transparent 70%),${C.bg}`;
const bolt = (s,o,rot) => `<svg width="${s}" height="${s*1.6}" viewBox="0 0 20 32" style="opacity:${o};transform:rotate(${rot}deg)"><path d="M12 0L1 18h7l-3 14L19 12h-7l3-12z" fill="${C.pink}"/></svg>`;
const grad = `background:linear-gradient(90deg,${C.pink},#ff8a5c 55%,${C.gold});-webkit-background-clip:text;color:transparent;filter:drop-shadow(0 4px 0 ${C.mag}) drop-shadow(0 10px 22px rgba(0,0,0,.6))`;
const tag = (fs, txt) => `<div style="display:inline-block;transform:rotate(-4deg);background:linear-gradient(90deg,${C.pink},${C.purple});padding:10px 24px;border-radius:12px;font-weight:900;font-size:${fs}px;letter-spacing:3px;box-shadow:0 8px 20px rgba(0,0,0,.5)">${txt}</div>`;
const logo = (L) => `<div style="width:${L}px;height:${L}px;border-radius:50%;background:#000 url(${img('logo.jpg')}) center/cover no-repeat;box-shadow:0 0 0 5px ${C.white},0 0 34px ${C.pink},0 12px 30px rgba(0,0,0,.7)"></div>`;
const pill = (fs) => `<div style="display:inline-flex;align-items:center;gap:12px;background:rgba(255,79,176,.14);border:2px solid ${C.pink};padding:10px 26px;border-radius:999px;font-size:${fs}px;font-weight:600">🎄 Free shipping with code <b style="color:${C.gold};letter-spacing:2px">XMAS26</b> thru Dec 15</div>`;

// Video window geometry (shared with render.sh): see LAYOUT below.
const LAYOUT = {
  reel: { W:1080, H:1920, vx:40, vy:640, vw:1000, vh:563 },
  feed: { W:1080, H:1350, vx:60, vy:330, vw:960,  vh:540 },
};

// Background layer for the timelapse part (opaque).
function bgLayer(k) {
  const { W, H, vx, vy, vw, vh } = LAYOUT[k], reel = k === 'reel';
  const headTop = reel ? 300 : 52, hs = reel ? 120 : 104;
  const below = vy + vh + (reel ? 70 : 50);
  return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;${bgCss(W,H)}">
    <div style="position:absolute;left:30px;top:${reel?1400:1060}px">${bolt(80,.16,-12)}</div>
    <div style="position:absolute;right:40px;top:${reel?190:250}px">${bolt(70,.14,14)}</div>
    <div style="position:absolute;left:0;right:0;top:${headTop}px;text-align:center">
      <div style="font-weight:800;font-size:${hs*0.4}px;letter-spacing:${hs*0.06}px;color:#f1dcea">WATCH IT PRINT ✨</div>
      <div style="font-weight:900;font-style:italic;font-size:${hs}px;line-height:1;letter-spacing:-1px;${grad}">BAG CHARM BAR</div>
      <div style="font-weight:800;font-size:${hs*0.4}px;letter-spacing:${hs*0.06}px;color:#f1dcea;margin-top:6px">LOADING…</div>
    </div>
    <div style="position:absolute;left:0;right:0;top:${below}px;text-align:center;font-size:${reel?42:34}px;font-weight:700;line-height:1.35;color:#efe3ec">
      Pick your letters. Pick your colors.<br><span style="color:${C.pink}">Make it yours.</span>
    </div>
  </div>`;
}
// Foreground layer for the timelapse part (transparent, drawn over the video).
function fgLayer(k) {
  const { W, H, vx, vy, vw, vh } = LAYOUT[k], reel = k === 'reel';
  const L = reel ? 150 : 130;
  return `<div style="position:relative;width:${W}px;height:${H}px">
    <div style="position:absolute;left:${vx-8}px;top:${vy-8}px;width:${vw+16}px;height:${vh+16}px;border:8px solid ${C.white};border-radius:22px;box-shadow:0 0 50px rgba(255,79,176,.55)"></div>
    <div style="position:absolute;left:${vx-10}px;top:${vy-34}px">${tag(reel?28:24,'FRESH OFF THE PRINTER')}</div>
    <div style="position:absolute;left:${vx+vw-L+20}px;top:${vy+vh-L+40}px">${logo(L)}</div>
  </div>`;
}
// End card for the Reel: the existing 4:5 charm-bar graphic on a 9:16 canvas.
function reelEnd() {
  const W=1080, H=1920, gw=920, gh=1150, gy=230;
  return `<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;${bgCss(W,H)}">
    <div style="position:absolute;left:${(W-gw)/2}px;top:${gy}px;width:${gw}px;height:${gh}px;border-radius:24px;overflow:hidden;box-shadow:0 0 60px rgba(255,79,176,.5),0 20px 40px rgba(0,0,0,.7);background:url(${img('charm-bar-4x5.png','png')}) center/cover"></div>
    <div style="position:absolute;left:0;right:0;top:${gy+gh+44}px;text-align:center;font-size:40px;font-weight:800;letter-spacing:2px">🛍️ SHOP ON <span style="color:${C.pink}">ETSY</span> · LINK IN BIO</div>
  </div>`;
}
const wrap = (W, H, body, transparent) => `<html><head><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:${W}px;height:${H}px;font-family:'Inter Display',Inter,sans-serif;color:${C.white};overflow:hidden;${transparent?'background:transparent':''}}</style></head><body>${body}</body></html>`;

(async () => {
  const b = await chromium.launch(), out = path.join(D, 'layers'); fs.mkdirSync(out, { recursive:true });
  const jobs = [
    ['reel-bg.png', 1080,1920, bgLayer('reel'), false],
    ['reel-fg.png', 1080,1920, fgLayer('reel'), true],
    ['reel-end.png',1080,1920, reelEnd(), false],
    ['feed-bg.png', 1080,1350, bgLayer('feed'), false],
    ['feed-fg.png', 1080,1350, fgLayer('feed'), true],
  ];
  for (const [name, W, H, body, tr] of jobs) {
    const p = await b.newPage({ viewport:{width:W,height:H}, deviceScaleFactor:1 });
    await p.setContent(wrap(W, H, body, tr)); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, name), omitBackground: tr });
  }
  await b.close();
  fs.writeFileSync(path.join(out, 'layout.json'), JSON.stringify(LAYOUT));
})();
