/* ================= SENSE FORCES: TORNA AL PRINCIPI DEL NIVELL (v18) =================
   Demanat per l'usuari: quedar-se sense vida no és cap final. En Bernat torna al
   començament del nivell on era, amb el cor ple, i conserva tot el que havia fet. */
var TUNING_TORNA={fos:700, lectura:2600, reserva:70};
function iniciNivell(){
  if(G.px>60)return {x:G.riba?G.riba[0]:G.px, z:G.riba?G.riba[1]:G.pz};   /* llac de fora: la riba */
  if(G.pz>6)return {x:0,z:108};
  var f=floorAt(G.pz), z, x;
  for(z=f.z0-1.5;z>f.z1;z-=0.5)for(x=0;x<=3;x+=0.5){ if(solids.cap(x,z))return {x:x,z:z}; if(solids.cap(-x,z))return {x:-x,z:z}; }
  return {x:0,z:f.z0-2};
}
(function(){
  var css=document.createElement('style'); css.textContent='#torna{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:#07090d;opacity:0;pointer-events:none;transition:opacity .6s}#torna.on{opacity:1;pointer-events:auto}#torna div{max-width:min(420px,84vw);text-align:center;color:#efe3c8;font-size:18px;line-height:1.45;font-weight:600}#torna b{display:block;color:#ffd98a;font-size:26px;line-height:1.2;margin-bottom:10px}#torna span{display:block;margin-top:10px;color:#9fe8b0}@media(prefers-reduced-motion:reduce){#torna{transition:none}}';
  document.head.appendChild(css);
  var el=document.createElement('div'), txt=document.createElement('div'); el.id='torna'; el.setAttribute('role','status'); el.setAttribute('aria-live','polite'); el.appendChild(txt); document.body.appendChild(el);
  function motiu(){
    if(G.diving||G.oxygen<=0)return 'S\'ha quedat sense aire sota l\'aigua.';
    if(G.thirst<=0&&G.hunger<=0)return 'Feia massa estona que no bevia ni menjava.';
    if(G.thirst<=0)return 'Feia massa estona que no bevia.';
    if(G.hunger<=0)return 'Feia massa estona que no menjava.';
    return 'Massa cops seguits.';
  }
  function torna(){
    if(G.mode==='torna')return;
    var lloc=iniciNivell(), on=G.px>60?'a la riba del llac':G.pz>6?'a l\'entrada de la mina':'al començament del nivell '+floorAt(G.pz).n;
    txt.innerHTML='<b>En Bernat no pot més</b>'+motiu()+'<span>Torna '+on+', amb el cor ple. No perds res del que has fet.</span>';
    G.mode='torna'; window.__corre=false; for(var k in keys)keys[k]=false; jumpQueued=false; storyQ.length=0; storyTimer=0.01; sHurt(); el.classList.add('on');
    setTimeout(function(){
      warnings.slice().forEach(function(w){ dyn.remove(w.ring); }); warnings.length=0; fallRocks.slice().forEach(function(r){ dyn.remove(r.m); }); fallRocks.length=0;
      if(liveDyn){ dyn.remove(liveDyn.g); liveDyn=null; }
      wave.state='idle'; wave.t=30; wave.mesh.visible=false;
      G.anim=null; G.diving=false; G.vy=0; G.grounded=true; G.shake=0; G.py=-99; G.px=lloc.x; G.pz=lloc.z; G.py=groundY(lloc.x,lloc.z); G.yaw=G.px>60?G.yaw:0;
      G.health=100; G.oxygen=100; G.thirst=Math.max(G.thirst,TUNING_TORNA.reserva); G.hunger=Math.max(G.hunger,TUNING_TORNA.reserva); G.warnT=G.warnH=false; G.hurtCd=2;
      camSmooth=null; visT=0; canari.p.set(G.px,G.py+2,G.pz); if(G.px<60)ambientNivell(0,true); updateHUD();
    },TUNING_TORNA.fos);
    setTimeout(function(){ G.mode='playing'; lastT=performance.now(); el.classList.remove('on'); if(window.__desa)window.__desa(); },TUNING_TORNA.fos+TUNING_TORNA.lectura);
  }
  endGame=(function(_e){ return function(win){ if(win)_e(true); else torna(); }; })(endGame);
  updateWorld=(function(_u){ return function(dt){ if(G.px>60&&G.px<300&&!G.riba)G.riba=[G.px,G.pz]; _u(dt); }; })(updateWorld);
})();
