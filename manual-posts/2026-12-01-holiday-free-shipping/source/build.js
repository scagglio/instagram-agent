const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const D = __dirname;
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');
const C = { bg:'#0a0710', red:'#e0263f', gold:'#ffcf5a', pink:'#ff4fb0', white:'#fdf8f5' };
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const snow = (W,H,n) => Array.from({length:n},()=>{const r=1+rnd()*3.2;return `<div style="position:absolute;left:${rnd()*W}px;top:${rnd()*H}px;width:${r*2}px;height:${r*2}px;border-radius:50%;background:#fff;opacity:${.12+rnd()*.45}"></div>`}).join('');
const flake = (s,o) => `<svg width="${s}" height="${s}" viewBox="-50 -50 100 100" style="opacity:${o}" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none">${[0,60,120].map(a=>`<g transform="rotate(${a})"><path d="M0 -46V46"/><path d="M-10 -34L0 -24L10 -34M-10 34L0 24L10 34"/></g>`).join('')}</svg>`;

// [file, background-position]
const tiles = [['athena.jpg','50% 50%'],['names.jpg','50% 35%'],['rose.jpg','55% 55%'],['crown.jpg','45% 55%'],['softball.jpg','50% 60%'],['heart.jpg','50% 50%']];
const rots = [-2,1.5,-1.5,2,-1,1.8];

function page(H) {
  const tall = H > 1080;
  const top = 36, gx = 18, tw = (1080 - 2*36 - 2*gx)/3, th = tall ? 330 : 248, gy = 20;
  const grid = tiles.map(([f,pos],i)=>{const c=i%3,r=Math.floor(i/3);
    return `<div style="position:absolute;left:${36+c*(tw+gx)}px;top:${top+r*(th+gy)}px;width:${tw}px;height:${th}px;transform:rotate(${rots[i]}deg);border:6px solid ${C.white};border-radius:14px;box-shadow:0 14px 34px rgba(0,0,0,.6);background:url(${img(f)}) ${pos}/cover"></div>`}).join('');
  const gridBottom = top + 2*th + gy;
  const L = tall ? 200 : 176;
  const logoTop = gridBottom - L*0.5;
  const offerTop = logoTop + L + (tall ? 70 : 6);
  return `<html><head><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:${H}px;font-family:'Inter Display',Inter,sans-serif;color:${C.white};overflow:hidden}</style></head><body>
<div style="position:relative;width:1080px;height:${H}px;overflow:hidden;background:radial-gradient(800px 500px at 15% 100%, #4a0c2c 0%, transparent 65%),radial-gradient(700px 500px at 100% 90%, #3b0a14 0%, transparent 65%),radial-gradient(900px 600px at 50% 30%, #1a1030 0%, transparent 70%),${C.bg}">
  ${snow(1080,H,150)}
  <div style="position:absolute;left:-50px;top:${H-300}px">${flake(230,.07)}</div>
  <div style="position:absolute;right:-50px;top:${H-360}px">${flake(200,.06)}</div>
  ${grid}
  <div style="position:absolute;left:${540-L/2}px;top:${logoTop}px;width:${L}px;height:${L}px;border-radius:50%;background:#000 url(${img('logo.jpg')}) center/cover no-repeat;box-shadow:0 0 0 5px ${C.white},0 0 40px ${C.pink},0 16px 40px rgba(0,0,0,.7)"></div>
  <div style="position:absolute;left:0;right:0;top:${offerTop}px;text-align:center">
    <div style="font-size:24px;font-weight:700;letter-spacing:8px;color:${C.gold};margin-bottom:4px">HOLIDAY SPECIAL</div>
    <div style="font-style:italic;font-weight:900;font-size:${tall?120:104}px;line-height:1;letter-spacing:-2px;text-shadow:0 6px 0 ${C.red},0 14px 30px rgba(0,0,0,.6)">FREE SHIPPING</div>
    <div style="display:inline-flex;align-items:center;gap:18px;margin-top:${tall?26:20}px;background:${C.red};padding:${tall?14:10}px 30px;border-radius:14px;border:3px dashed ${C.white}">
      <span style="font-size:26px;font-weight:700">USE CODE</span>
      <span style="font-size:${tall?52:46}px;font-weight:900;letter-spacing:4px;color:${C.gold}">XMAS26</span>
    </div>
    <div style="margin-top:${tall?22:16}px;font-size:26px;font-weight:600;color:#e6dbe4">Now through <b style="color:${C.white}">December 15</b> &nbsp;•&nbsp; Shop on <b style="color:${C.white}">Etsy</b></div>
  </div>
</div></body></html>`;
}
(async () => {
  const b = await chromium.launch(), out = process.argv[2];
  for (const [H, name] of [[1080,'free-shipping-xmas26-square.png'],[1350,'free-shipping-xmas26-4x5.png']]) {
    const p = await b.newPage({ viewport:{width:1080,height:H}, deviceScaleFactor:1 });
    await p.setContent(page(H)); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, name) });
  }
  await b.close();
})();
