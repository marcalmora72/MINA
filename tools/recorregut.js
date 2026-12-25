// Prova automàtica del recorregut sencer: entrada → 5 pisos → tap → llac → barca.
// Comprova també les 5 millores. Ús: node tools/recorregut.js
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright');
const ROOT = require('path').resolve(__dirname, '..');
const results = []; const ok = (name, cond, info) => { results.push({ name, pass: !!cond, info }); };
(async () => {
  const b = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}), args: process.env.GPU ? ['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist'] : ['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  const errs = [];
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file:///' + ROOT.replace(/\\/g, '/').replace(/^\//, '') + '/dist/mina.html?proves');
  await p.waitForTimeout(2000);
  await p.click('#btnStart'); await p.waitForTimeout(500);
  const E = (fn, arg) => p.evaluate(fn, arg);
  const wait = ms => p.waitForTimeout(ms);
  // Headless va lent (render per programari): esperem condicions, no temps fixos
  const until = async (fn, ms, arg) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await p.evaluate(fn, arg)) return true; await wait(150); } return false; };
  const fps = await E(() => new Promise(r => { let n = 0; const t0 = performance.now(); (function f() { n++; if (performance.now() - t0 < 1000) requestAnimationFrame(f); else r(n); })(); }));
  console.log('FPS headless aprox.:', fps);

  // 1. Entrada: caminar des de l'aparcament fins a la boca sense bloquejos
  await p.keyboard.down('KeyW'); const arribat = await until(() => __mina.G.pz < 6, 300000); // headless va a ~5 FPS: el camí sencer pot trigar uns 3 minuts
  await p.keyboard.up('KeyW');
  let s = await E(() => ({ pz: __mina.G.pz, h: __mina.G.health }));
  ok('Entrada fluida: de l\'aparcament (z=108) a la boca de la mina, caminant recte', arribat && s.h === 100, s);

  // Les voltes (v12): inunda a peu el nivell i comprova que tot s'hi toca i que no hi ha drecera
  s = await E(() => {
    const X = __mina.ext, st = 0.4, K = (a, b) => a + ',' + b;
    X.barris = __mina.barricades.map(b => b.dead); __mina.barricades.forEach(b => { b.dead = true; });
    const inunda = (sense) => { const vist = new Set(), q = [[0, 0]]; vist.add('0,0');
      const tall = (x, z) => sense && X.CIRCUITS.some(C => Math.abs(x) > 5.2 && Math.abs(x) < 60);
      for (let h = 0; h < q.length; h++) { const [a, b] = q[h]; for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c = a + i, d = b + j, k = K(c, d); if (vist.has(k)) continue; const x = c * st, z = d * st; if (z > 4 || z < -206 || !X.lliure(x, z) || tall(x, z)) continue; vist.add(k); q.push([c, d]); } }
      return vist; };
    const v = inunda(false), prop = (x, z, r) => { for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) if (Math.hypot(i, j) * st < r && v.has(K(Math.round(x / st) + i, Math.round(z / st) + j))) return true; return false; };
    const r = { metres: Math.round(X.CIRCUITS.reduce((a, C) => a + C.llarg, 0)), sales: X.SALES.filter(q => !prop(q.x, q.z, Math.min(2.4, q.r * 0.7)) && !prop(q.x + q.r * 0.7, q.z, 1.5)).map(q => q.id), fitxes: X.FITXES.filter(q => !prop(q.x, q.z, 1.2)).map(q => q.s), quadres: __mina.cablePoints.filter(q => !prop(q.x, q.z, 2.2)).map(q => q.label), rastres: X.RASTRES.filter(q => q.z < 6 && !prop(q.x, q.z, 2)).map(q => q.id), provisions: __mina.pickups.filter(q => q.z < 6 && Math.abs(q.x) > 14 && !prop(q.x, q.z, 1.2)).length };
    const u = inunda(true); r.drecera = [...u].some(k => +k.split(',')[1] * st < X.ESFONDRES[0] - 3); __mina.barricades.forEach((b, i) => { b.dead = X.barris[i]; }); return r;
  });
  ok('Voltes: més de 900 m nous, amb sales, fitxes, quadres, rastres i provisions a l\'abast a peu', s.metres > 900 && !s.sales.length && !s.fitxes.length && !s.quadres.length && !s.rastres.length && !s.provisions, s);
  ok('L\'esfondrament obliga a fer la volta (no hi ha drecera)', s.drecera === false, s);
  s = await E(() => { __mina.setPos(0, -20); const c = __mina.cablePoints[1], r = __mina.ext.rutaCap(c.x, c.z); return r && { d: Math.round(r.dist), recta: Math.round(Math.hypot(c.x, c.z + 20)) }; });
  ok('La guia porta a peu fins al quadre, sense travessar la roca', s && s.d > s.recta, s);

  // 2. Pis 1 sense criatures
  await E(() => __mina.setPos(0, -20)); await wait(1500);
  s = await E(() => ({ n: __mina.enemies.length }));
  ok('Pis 1 sense criatures', s.n === 0, s);

  // Porta tancada bloqueja i informa
  await E(() => __mina.setPos(0, -35)); await p.keyboard.down('KeyW'); await until(() => __mina.G.gateToastT > 0, 8000); await p.keyboard.up('KeyW');
  s = await E(() => ({ pz: __mina.G.pz, story: document.getElementById('storyTitle').textContent }));
  ok('La porta del pis 1 tanca el pas mentre falten cables', s.pz > -38, s);
  s = await E(() => document.getElementById('toast').innerText);
  ok('La porta tancada explica que cal reparar els cables (avís en topar-hi)', /Porta tancada/.test(s) && /cable/.test(s), s);

  // Sense dianes (v3.8) i sense «Com es juga» al HUD (v4.6)
  s = await E(() => ['btnShoot', 'btnLlum', 'crosshair'].filter(id => document.getElementById(id)));
  ok('Sense fona ni botó de llum', s.length === 0, s);
  s = await E(() => getComputedStyle(document.getElementById('tuto')).display);
  ok('El «Com es juga» ja no surt al HUD', s === 'none', s);
  await E(() => { __mina.setPos(0, -35); __mina.G.yaw = 0; }); await wait(600);

  // Reparar cables pis a pis i comprovar portes + millores
  // Obre un quadre, el resol amb l'ajuda de proves i espera que es tanqui
  const fixCable = async (i) => {
    const act = await E(i => {
      const c = __mina.cablePoints[i];
      __mina.setPos(Math.abs(c.x) > 6 ? c.x - Math.sign(c.x) * 0.9 : c.x > 0 ? Math.min(c.x - 0.6, 4.4) : Math.max(c.x + 0.6, -4.4), c.z);
      const it = __mina.currentInteract(); if (it && it.act === 'cable') __mina.doInteract(it); return it && it.act;
    }, i);
    await until(() => __mina.G.mode === 'quadre', 3000);
    await E(() => {
      const q = document.querySelector('#quadre .fils');
      if (!q) { if (window.__quadreSol) __quadreSol(); return; }
      const [esq, dre] = q.children; // fils: uneix cada born amb el seu igual
      [...esq.children].forEach(a => { a.click(); [...dre.children].find(d => d.textContent === a.textContent).click(); });
    });
    await until(() => __mina.G.mode === 'playing', 5000);
    return act;
  };
  const repairFloor = async (n) => {
    const acts = [];
    for (const i of await E(n => __mina.cablePoints.map((c, i) => c.floor === n ? i : -1).filter(i => i >= 0), n)) acts.push(await fixCable(i));
    return E(({ n, acts }) => ({ acts, gate: __mina.gates[n - 1] ? __mina.gates[n - 1].open : null, upg: Object.assign({}, __mina.G.upg) }), { n, acts });
  };
  s = await repairFloor(1); await wait(300);
  ok('Pis 1: cables reparats i porta oberta', s.gate === true, s);
  s = await E(() => ({ upg: __mina.G.upg.lamp, dist: __mina.ext.headLamp.distance }));
  ok('Millora pis 1: bateria del focus', s.upg && s.dist > 50, s);

  // 4. Tret sònic al pis 2: espanta, no mata
  await E(() => { __mina.setPos(0, -46); __mina.G.yaw = 0; }); await until(() => __mina.enemies.length > 0, 4000);
  s = await E(() => ({ n: __mina.enemies.length, mode: __mina.G.mode, z: __mina.G.pz, x: __mina.G.px, anim: !!__mina.G.anim }));
  if (!s.n) console.log(s);
  ok('Criatures apareixen a partir del pis 2', s.n > 0, s);
  await E(() => { const e = __mina.enemies[0]; __mina.setPos(e.x, e.z + 4); __mina.G.yaw = 0; });
  s = await E(() => { const k = __mina.G.kills; __mina.ext.sonicPulse(); return { k, flee: __mina.enemies.filter(e => e.flee > 0).length }; });
  await wait(3000);
  const s3 = await E(() => ({ kills: __mina.G.kills, left: __mina.enemies.length }));
  ok('Tret sònic: la criatura fuig i desapareix (comptada com a foragitada)', s.flee >= 1 && s3.kills > s.k, { s, s3 });
  s = await repairFloor(2); await until(() => __mina.G.upg.hook, 8000); s.upg = await E(() => Object.assign({}, __mina.G.upg)); ok('Pis 2: porta oberta', s.gate === true, s);
  ok('Millora pis 2: ganxo de tirolina', s.upg.hook, s.upg);
  // Pis 3: obrir els taulons del túnel amagat abans del cable de dins
  s = await E(() => { __mina.G.dynamite = 0; __mina.pickups.forEach(p => { if (p.kind === 'dynamite') { p.taken = true; p.g.visible = false; } }); __mina.setPos(1.5, -103); return 1; }); await wait(600);
  s = await E(() => __mina.pickups.filter(p => p.kind === 'dynamite' && !p.taken).map(p => ({ x: p.x, z: p.z, guia: !!__mina.ext.rutaCap(p.x, p.z) })));
  ok('Dinamita esgotada amb parets dretes: en torna a sortir on s\'hi arriba a peu', s.length === 1 && s[0].guia, s);
  await E(() => { const p = __mina.pickups.find(p => p.kind === 'dynamite' && !p.taken); __mina.setPos(p.x, p.z); }); await until(() => __mina.G.dynamite === 3, 3000);
  for (const [x, z] of [[1.5, -103], [-1.5, -111], [-1.5, -115.5]]) { await E(([x, z]) => { __mina.G.health = 100; __mina.G.yaw = 2; __mina.setPos(x, z); }, [x, z]); await wait(300); await p.keyboard.press('KeyX'); await wait(2700); }
  s = await E(() => ({ taulons: __mina.barricades.map(b => b.dead), dyn: __mina.G.dynamite, mur: __mina.ext.lliure(-2, -119) }));
  ok('Una caixa de dinamita obre els dos taulons i la paret esquerdada', s.taulons.every(Boolean) && s.mur && s.dyn === 0, s);
  s = await repairFloor(3); await until(() => __mina.G.upg.visor, 8000); s.upg = await E(() => Object.assign({}, __mina.G.upg)); ok('Pis 3: porta oberta', s.gate === true, s);
  ok('Millora pis 3: visor subaquàtic', s.upg.visor, s.upg);

  // Tirolina del pis 4: nivell de costat; es juga sol fins al final
  await E(() => __mina.setPos(__mina.ext.zip2.x, __mina.ext.zip2.z0 - 0.1));
  s = await E(() => { const it = __mina.currentInteract(); if (it && it.act === 'zip') __mina.doInteract(it); return { act: it && it.act }; });
  await until(() => !!window.__tir(), 5000);
  await E(() => { const q = (sel, n) => document.querySelector(sel).dispatchEvent(new PointerEvent(n, { bubbles: true, cancelable: true })); let c = false, j = 0;
    (function g() { const v = window.__tir(); if (!v) return; const C = v.T.cables, o = v.T.ob.find(o => !o.fet), w = !!(o && o.x - v.x < 5 + o.m);
      if (w !== c) { c = w; q('#tirHud .ca', w ? 'pointerdown' : 'pointerup'); }
      if (v.c >= 0 && v.c < C.length - 1 && C[v.c].b - v.x < 2.2 && Date.now() - j > 300) { j = Date.now(); q('#tirHud .sa', 'pointerdown'); }
      window.__tirR = { n: v.n, total: v.T.gemmes.length, caigudes: v.caigudes, cables: C.length }; requestAnimationFrame(g); })(); });
  await until(() => __mina.G.mode === 'playing', 150000);
  const s4 = await E(() => ({ pz: __mina.G.pz, r: window.__tirR }));
  ok('Tirolina del pis 4: de cable en cable fins al final', s.act === 'zip' && s4.pz < -147 && s4.r.cables > 8, { s, s4 });

  // 5. Busseig: avisos d'aire i bossa d'aire
  await E(() => { __mina.setPos(0, -153); __mina.G.diving = true; __mina.G.oxygen = 52; __mina.G.oxWarn = {}; });
  await until(() => __mina.G.oxygen < 49.5, 20000);
  s = await E(() => ({ ox: __mina.G.oxygen, warn: Object.keys(__mina.G.oxWarn), toast: document.getElementById('toast').textContent }));
  ok('Avís d\'aire al 50%', s.warn.includes('50'), s);
  await E(() => { __mina.G.oxygen = 14; });
  await until(() => parseFloat(getComputedStyle(document.getElementById('oxyAlert')).opacity) > 0, 8000);
  s = await E(() => ({ warn: Object.keys(__mina.G.oxWarn), alert: getComputedStyle(document.getElementById('oxyAlert')).opacity }));
  ok('Avisos al 30% i 15% amb vinyeta', s.warn.includes('15') && s.warn.includes('30') && parseFloat(s.alert) > 0, s);
  await E(() => { const a = __mina.ext.AIR_POCKETS[0]; __mina.setPos(a.x, a.z); __mina.G.diving = true; __mina.G.oxygen = 20; });
  await until(() => __mina.G.oxygen > 60, 20000);
  s = await E(() => ({ ox: __mina.G.oxygen, diving: __mina.G.diving }));
  ok('La bossa d\'aire recarrega l\'oxigen sense sortir', s.ox > 50 && s.diving, s);
  await E(() => { __mina.G.diving = false; });

  s = await repairFloor(4); ok('Pis 4: porta oberta', s.gate === true, s);

  // Quadern
  await E(() => { __mina.G.minerals = 2; __mina.G.flowers = 3; __mina.G.maps[3] = true; });
  await wait(400);
  await p.keyboard.press('KeyN'); await wait(300);
  s = await E(() => ({ mode: __mina.G.mode, vis: document.getElementById('journal').style.display, n: __mina.G.journal.length, txt: document.getElementById('journal').innerText.slice(0, 400) }));
  await p.screenshot({ path: require('path').join(require('os').tmpdir(), 'shot_quadern.png') });
  ok('Quadern: s\'obre, pausa el joc i té entrades', s.mode === 'quadern' && s.vis === 'flex' && s.n >= 6, { mode: s.mode, n: s.n });
  await p.keyboard.press('KeyN'); await wait(200);
  s = await E(() => __mina.G.mode); ok('Quadern: es tanca i torna al joc', s === 'playing', s);

  // Pis 5: cable abans del tap -> avís; tap; cable; sortida al llac; barca
  s = await E(() => { __mina.setPos(4.0, -188); const it = __mina.currentInteract(); __mina.doInteract(it);
    return { done: __mina.cablePoints.find(c => c.floor === 5).done }; });
  ok('Pis 5: el cable no es pot reparar abans del tap', s.done === false, s);
  s = await E(() => { __mina.setPos(-3.0, -196); const it = __mina.currentInteract(); if (it && it.act === 'tap') __mina.doInteract(it); return { act: it && it.act, tap: __mina.G.tapDone }; });
  ok('Pis 5: girar el tap', s.tap, s);
  await fixCable(await E(() => __mina.cablePoints.findIndex(c => c.floor === 5)));
  await until(() => __mina.G.finaleStage === 1, 5000); s = await E(() => ({ fin: __mina.G.finaleStage }));
  ok('Pis 5: últim cable → comença el final', s.fin === 1, s);
  await E(() => { __mina.setPos(3.4, -201); const it = __mina.currentInteract(); __mina.doInteract(it); });
  await wait(1500);
  s = await E(() => ({ fin: __mina.G.finaleStage, px: __mina.G.px }));
  await p.screenshot({ path: require('path').join(require('os').tmpdir(), 'shot_llac.png') });
  ok('Sortida subaquàtica al llac', s.fin === 2 && s.px > 100, s);
  await E(() => { __mina.setPos(124, -186.5); const it = __mina.currentInteract(); __mina.doInteract(it); });
  await until(() => __mina.G.mode === 'won', 40000);
  s = await E(() => ({ mode: __mina.G.mode, title: document.getElementById('endTitle').textContent, text: document.getElementById('endText').textContent.includes('Espurna') }));
  await p.screenshot({ path: require('path').join(require('os').tmpdir(), 'shot_final.png') });
  ok('Rescat en barca, victòria i epíleg', s.mode === 'won' && s.text, s);

  // Reinici
  await p.click('#btnAgain'); await wait(500);
  s = await E(() => ({ mode: __mina.G.mode, pz: __mina.G.pz, upg: __mina.G.upg.lamp, j: __mina.G.journal.length }));
  ok('Torna a baixar: tot reiniciat', s.mode === 'playing' && s.pz === 108 && !s.upg && s.j === 0, s);

  ok('Cap error a la consola', errs.length === 0, errs);
  results.forEach(r => console.log((r.pass ? 'OK   ' : 'FALLA') + ' · ' + r.name + (r.pass ? '' : ' · ' + JSON.stringify(r.info))));
  console.log(results.filter(r => r.pass).length + '/' + results.length + ' proves superades');
  await b.close();
  process.exit(results.every(r => r.pass) ? 0 : 1);
})();
