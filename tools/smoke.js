// Prova de fum: arrenca el joc headless, comença la partida i comprova que no hi ha errors.
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const ROOT = require('path').resolve(__dirname, '..');
(async () => {
  const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: process.env.GPU ? ['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'] : ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  await p.goto('file:///' + ROOT.replace(/\\/g, '/').replace(/^\//, '') + '/dist/mina.html?proves');
  await p.waitForTimeout(2500);
  await p.screenshot({ path: require('path').join(require('os').tmpdir(), 'shot_intro.png') });
  await p.click('#btnStart');
  await p.waitForTimeout(1500);
  await p.keyboard.down('KeyW'); await p.waitForTimeout(2500); await p.keyboard.up('KeyW');
  const st = await p.evaluate(() => ({ mode: __mina.G.mode, pz: __mina.G.pz, err: document.getElementById('err').textContent }));
  await p.screenshot({ path: require('path').join(require('os').tmpdir(), 'shot_play.png') });
  console.log(JSON.stringify(st), errs);
  await b.close();
})();
