const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const D = __dirname;
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');
const C = { bg:'#0b0612', pink:'#ff4fb0', mag:'#d62aa8', purple:'#7b3cff', gold:'#ffcf5a', white:'#fdf8f5' };
const star = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9 5.6 21.4 7 14.3 1.7 9.3l7.2-.9z" fill="${C.gold}" stroke="#fff3c4" stroke-width=".6"/></svg>`;
const bolt = (s,o,rot) => `<svg width="${s}" height="${s*1.6}" viewBox="0 0 20 32" style="opacity:${o};transform:rotate(${rot}deg)"><path d="M12 0L1 18h7l-3 14L19 12h-7l3-12z" fill="${C.pink}"/></svg>`;

function page(H) {
  const tall = H > 1080;
  const P = tall ? 680 : 560;               // photo size
  const photoTop = tall ? 96 : 46;
  const L = tall ? 150 : 124;               // logo
  const below = photoTop + P + (tall ? 52 : 30);
  return `<html><head><style>*{margin:0;padding:0;box-sizing:border-box}body{width:1080px;height:${H}px;font-family:'Inter Display',Inter,sans-serif;color:${C.white};overflow:hidden}</style></head><body>
<div style="position:relative;width:1080px;height:${H}px;overflow:hidden;background:radial-gradient(700px 520px at 50% ${photoTop+P/2}px, #3a0c3a 0%, transparent 70%),radial-gradient(600px 500px at 0% 100%, #2a0f55 0%, transparent 70%),radial-gradient(600px 500px at 100% 100%, #4a0c2c 0%, transparent 70%),${C.bg}">
  <div style="position:absolute;left:40px;top:${photoTop+40}px">${bolt(70,.18,-12)}</div>
  <div style="position:absolute;right:46px;top:${photoTop+P-160}px">${bolt(90,.16,14)}</div>
  <div style="position:absolute;left:80px;top:${photoTop+P-60}px">${bolt(44,.12,8)}</div>
  <div style="position:absolute;right:90px;top:${photoTop+30}px">${bolt(40,.12,-6)}</div>

  <div style="position:absolute;left:${540-P/2}px;top:${photoTop}px;width:${P}px;height:${P}px;transform:rotate(-2deg);border:8px solid ${C.white};border-radius:18px;box-shadow:0 0 50px rgba(255,79,176,.55),0 20px 40px rgba(0,0,0,.7);background:url(${img('photo.jpg')}) center/cover"></div>

  <div style="position:absolute;left:${540+P/2-L*0.55}px;top:${photoTop+P-L*0.6}px;width:${L}px;height:${L}px;border-radius:50%;background:#000 url(${img('logo.jpg')}) center/cover no-repeat;box-shadow:0 0 0 5px ${C.white},0 0 34px ${C.pink},0 12px 30px rgba(0,0,0,.7)"></div>

  <div style="position:absolute;left:${540-P/2-40}px;top:${photoTop-22}px;transform:rotate(-6deg);background:linear-gradient(90deg,${C.pink},${C.purple});padding:10px 22px;border-radius:12px;font-weight:900;font-size:${tall?28:24}px;letter-spacing:3px;box-shadow:0 8px 20px rgba(0,0,0,.5)">CUSTOMER REVIEW</div>

  <div style="position:absolute;left:0;right:0;top:${below}px;text-align:center">
    <div style="display:inline-flex;gap:10px;filter:drop-shadow(0 0 12px rgba(255,207,90,.6))">${star(tall?64:54).repeat(5)}</div>
    <div style="margin:${tall?22:14}px auto 0;max-width:940px;font-weight:900;font-style:italic;font-size:${tall?62:50}px;line-height:1.12;letter-spacing:0;word-spacing:4px;text-shadow:0 4px 0 ${C.mag},0 10px 26px rgba(0,0,0,.6)">“As described, fast shipping, good quality”</div>
    <div style="margin-top:${tall?18:12}px;font-size:${tall?28:24}px;font-weight:600;color:#e6dbe4">— Verified Etsy Buyer &nbsp;✔</div>
    <div style="display:inline-flex;align-items:center;gap:14px;margin-top:${tall?34:18}px;background:rgba(255,79,176,.14);border:2px solid ${C.pink};padding:${tall?12:9}px 26px;border-radius:999px;font-size:${tall?24:21}px;font-weight:600">
      🎄 Free shipping with code <b style="color:${C.gold};letter-spacing:2px">XMAS26</b> thru Dec 15
    </div>
  </div>
  <div style="position:absolute;left:0;right:0;bottom:${tall?56:40}px;text-align:center;font-size:${tall?24:21}px;font-weight:700;letter-spacing:4px;color:#cdb8d6">3D CHARGED <span style="color:${C.pink}">⚡</span> CUSTOM BAG CHARMS ON ETSY</div>
</div></body></html>`;
}
(async () => {
  const b = await chromium.launch(), out = process.argv[2] || D;
  for (const [H, name] of [[1080,'review-5star-square.png'],[1350,'review-5star-4x5.png']]) {
    const p = await b.newPage({ viewport:{width:1080,height:H}, deviceScaleFactor:1 });
    await p.setContent(page(H)); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(out, name) });
  }
  await b.close();
})();
