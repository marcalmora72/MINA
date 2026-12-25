/* ================= PISTES DE PAS (v13, v14) =================
   Els taulons i la paret esquerdada cauen amb dinamita. Al davant, el joc diu
   què cal prémer i, si no en portes, on n'hi ha. Mentre quedi una paret dreta
   sempre es pot aconseguir dinamita: ningú s'hi pot encallar. */
(function pistes(){
  var css=document.createElement('style');
  css.textContent='#pista{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(150px + env(safe-area-inset-bottom,0px));width:max-content;max-width:min(92vw,430px);box-sizing:border-box;z-index:8;display:none;pointer-events:none;text-align:center;background:rgba(16,11,7,.9);border:2px solid #ffc84a;border-radius:14px;padding:10px 14px;color:#fff1cf;font-size:15px;line-height:1.35}#pista b{color:#ffd76a}'+
    '@media (orientation:portrait){#pista{left:12px;transform:none;bottom:calc(238px + env(safe-area-inset-bottom,0px));max-width:72vw}}body.pista #toast,body.pista #objective{display:none!important}body.escena #pista{display:none!important}#btnDyn{width:74px!important;height:74px!important;font-size:11px!important}#btnDyn.ara{background:#ffc84a!important;color:#2a1608!important;box-shadow:0 0 0 6px rgba(255,200,74,.45)}';
  document.head.appendChild(css);
  var el=document.createElement('div'); el.id='pista'; el.setAttribute('role','status'); document.body.appendChild(el);
  /* una caixa abans de cada paret; a la galeria (la primera) sempre s'hi arriba */
  addPickup('dynamite',-8.6,-110.6); addPickup('dynamite',2.9,-114.6);
  var CAIXES=pickups.filter(function(p){return p.kind==='dynamite'&&p.z<-88;});
  function parets(){ var P=barricades.filter(function(b){return !b.dead;}).map(function(b){return {x:b.x,z:b.z,fusta:true};}); if(rockWall.alive)P.push({x:-2,z:-119}); return P; }
  function paretProp(d){ var m=null; parets().forEach(function(p){ var q=Math.hypot(G.px-p.x,G.pz-p.z); if(q<d){d=q;m=p;} }); return m; }
  /* si no en queda cap i encara hi ha parets dretes, la caixa de la galeria es torna a omplir */
  function reposa(){ if(G.dynamite>0||liveDyn||!parets().length||CAIXES.some(function(p){return !p.taken;}))return; CAIXES[0].taken=false; CAIXES[0].g.visible=true; }
  function on(){ var d=1e9, m=null; CAIXES.forEach(function(p){ if(p.taken)return; var r=rutaCap(p.x,p.z), q=r?r.dist:900; if(q<d){d=q;m=p;} }); return m===CAIXES[1]?'a l\'altra banda dels taulons de l\'esquerra':m===CAIXES[2]?'una mica abans de la porta':'al començament d\'aquest nivell, al costat de les vies'; }
  /* un senyal que es veu de lluny damunt de cada cartutx */
  pickups.forEach(function(p){ if(p.kind!=='dynamite')return; var h=new THREE.Mesh(new THREE.SphereGeometry(0.42,16,12),new THREE.MeshBasicMaterial({color:0xff5a2a,transparent:true,opacity:0.22,depthWrite:false})); h.position.y=0.34; p.g.add(h); });
  function text(){
    if(G.mode!=='playing'||G.anim)return '';
    var p=paretProp(4.8); if(!p)return '';
    if(liveDyn)return '💥 <b>Enrere!</b>';
    var nom=p.fusta?'🪵 <b>Taulons vells.</b> ':'🪨 <b>Paret esquerdada.</b> ';
    return nom+(G.dynamite>0?'Prem <b>DINAMITA</b>'+(isTouch?'':' (X)')+' i aparta\'t.':'Cal dinamita. N\'hi ha <b>'+on()+'</b>.');
  }
  var ara='', t=0;
  updateWorld=(function(_u){ return function(dt){ _u(dt); t-=dt; if(t>0)return; t=0.15; reposa(); mostra(text()); btnDyn.textContent='DINAMITA ×'+G.dynamite; btnDyn.classList.toggle('ara',G.dynamite>0&&!liveDyn&&!!paretProp(4.8)); }; })(updateWorld);
  function mostra(q){ if(q===ara)return; ara=q; el.innerHTML=q; el.style.display=q?'block':'none'; document.body.classList.toggle('pista',!!q); }
  setInterval(function(){ if(G.mode!=='playing')mostra(''); },300);
  /* a prop d'una paret, el cartutx va a parar al seu peu: no es pot malgastar per mirar malament */
  useDynamite=(function(_d){ return function(){ var abans=liveDyn, p=paretProp(5.5); _d(); if(!p||!liveDyn||liveDyn===abans)return; var d=Math.max(0.1,Math.hypot(G.px-p.x,G.pz-p.z)), k=Math.max(0,d-1.1)/d, D=liveDyn; D.x=G.px+(p.x-G.px)*k; D.z=G.pz+(p.z-G.pz)*k; D.g.position.set(D.x,solY(D.x,D.z)+0.25,D.z); }; })(useDynamite);
  /* la dinamita fa caure els taulons */
  explodeDynamite=(function(_e){ return function(){ var d=liveDyn; _e(); barricades.forEach(function(b){ if(b.dead||Math.hypot(b.x-d.x,b.z-d.z)>4)return; b.dead=true; dyn.remove(b.g); burst(b.x,solY(b.x,b.z)+1.3,b.z,0xa5763a,26,5,0.7,7); addScore(50); }); }; })(explodeDynamite);
})();
