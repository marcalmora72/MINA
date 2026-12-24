// Captures de pantalla per revisar visualment les millores (escriptori i mòbil).
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const ROOT = require('path').resolve(__dirname, '..');
(async () => {
  const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: process.env.GPU ? ['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'] : ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  for (const vp of [{ w: 1280, h: 720, n: 'pc' }, { w: 390, h: 844, n: 'mobil' }]) {
    const p = await b.newPage({ viewport: { width: vp.w, height: vp.h } });
    await p.goto('file:///' + ROOT.replace(/\\/g, '/').replace(/^\//, '') + '/dist/mina.html?proves'); await p.waitForTimeout(1500);
    await p.click('#btnStart'); await p.waitForTimeout(400);
    const E = f => p.evaluate(f); const until = async (fn, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (await p.evaluate(fn)) return; await p.waitForTimeout(150); } };
    await E(() => { __mina.gates.forEach(g => g.open = true); __mina.setPos(1, -90); __mina.G.yaw = 0; });
    await p.waitForTimeout(800);
    await E(() => __mina.ext.throwLight());
    await until(() => __mina.ext.flyLights[0] && __mina.ext.flyLights[0].landed, 15000);
    await p.waitForTimeout(500);
    await p.screenshot({ path: ROOT + `/cap_${vp.n}_llum.png` });
    await E(() => { __mina.setPos(0, -152); __mina.G.yaw = Math.PI; __mina.G.diving = true; __mina.G.oxygen = 22; __mina.G.oxWarn = {}; });
    await p.waitForTimeout(2500);
    await p.screenshot({ path: ROOT + `/cap_${vp.n}_busseig.png` });
    await p.close();
  }
  await b.close();
})();
