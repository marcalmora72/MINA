/* ================= PARTIDA GUARDADA (v11) =================
   Es desa sola en aquest aparell. A la portada surt CONTINUA. */
(function desat(){
  var CLAU='mina.partida.v12', t=0;
  function llegeix(){ try{ var d=JSON.parse(localStorage.getItem(CLAU)||'null'); return d&&d.v===1&&typeof d.pz==='number'?d:null; }catch(e){ return null; } }
  function oblida(){ try{ localStorage.removeItem(CLAU); }catch(e){} }
  function bits(a,f){ return a.map(function(o){return f(o)?1:0;}); }
  function desa(){
    if(G.mode!=='playing'||G.anim||G.diving||G.finaleStage>0||G.health<=0||G.pz>104)return;
    try{ localStorage.setItem(CLAU,JSON.stringify({v:1,px:+G.px.toFixed(2),pz:+G.pz.toFixed(2),yaw:G.yaw,score:G.score,health:G.health,hunger:G.hunger,thirst:G.thirst,kills:G.kills,dyn:G.dynamite,keys:G.keys,maps:G.maps,tap:!!G.tapDone,fl:G.flowers,mi:G.minerals,lp:G.lightPoints,ni:G.nestsFound,tr:G.treasures,upg:G.upg,jar:fireflies.active,elev:elevator.repaired,journal:G.journal,jSeen:G.jSeen,jc:jCount,llumMax:G.llumMax,canari:canari.lliure,beats:BEATS,
      cables:bits(cablePoints,function(c){return c.done;}),rastres:bits(RASTRES,function(r){return r.fet;}),pick:bits(pickups.filter(function(p){return !p.fromElevator;}),function(p){return p.taken;}),tres:bits(treasures,function(p){return p.taken;}),bar:bits(barricades,function(b){return b.dead;}),boom:bits(boomCrystals,function(b){return b.dead;}),bag:bits(baguls,function(b){return b.opened;}),lps:bits(lightPoints,function(l){return l.done;}),nst:bits(nests,function(n){return n.found;}),via:bits(VIATGES,function(V){return V.fet;}),wall:rockWall.alive?1:0,fitxes:bits(FITXES,function(f){return f.fet;}),sales:bits(SALES,function(s){return s.vista;}),camp:!!G.campana})); }catch(e){}
  }
  function carrega(d){
    ['score','health','hunger','thirst','kills','keys','maps','upg','journal','jSeen','llumMax'].forEach(function(k){ if(d[k]!==undefined)G[k]=d[k]; });
    G.dynamite=d.dyn||0; G.flowers=d.fl||0; G.minerals=d.mi||0; G.lightPoints=d.lp||0; G.nestsFound=d.ni||0; G.treasures=d.tr||0; G.tapDone=!!d.tap; tapPoint.done=G.tapDone; jCount=d.jc||jCount; G.llum=G.llumMax; for(var b in d.beats)BEATS[b]=d.beats[b];
    cablePoints.forEach(function(c,i){ if(!(d.cables||[])[i])return; c.done=true; G.cablesTotal++; c.bulbMat.color.setHex(0x51ff7a); c.bulbMat.emissive.setHex(0x22cc44); if(c.panelMat){c.panelMat.color.setHex(0x1f8a3d);c.panelMat.emissive.setHex(0x0d5a24);} encenZona(c); });
    gates.forEach(function(g,i){ g.open=floorCables(i+1).every(function(c){return c.done;}); });
    RASTRES.forEach(function(r,i){ r.fet=!!(d.rastres||[])[i]; }); canari.lliure=!!d.canari;
    function tr(a,l,f){ a.forEach(function(o,i){ if((l||[])[i])f(o); }); }
    tr(pickups.filter(function(p){return !p.fromElevator;}),d.pick,function(p){p.taken=true;p.g.visible=false;}); tr(treasures,d.tres,function(p){p.taken=true;p.g.visible=false;});
    tr(barricades,d.bar,function(b){b.dead=true;dyn.remove(b.g);}); tr(boomCrystals,d.boom,function(b){b.dead=true;dyn.remove(b.g);}); tr(baguls,d.bag,function(b){b.opened=true;b.lid.rotation.x=-1.8;});
    tr(lightPoints,d.lps,function(l){l.done=true;l.light.intensity=1.35;l.lampMat.emissiveIntensity=1.8;}); tr(nests,d.nst,function(n){n.found=true;n.spawned=true;});
    tr(VIATGES,d.via,function(V){V.fet=true;V.g.position.set(0,FY(V.a)+0.22,V.a);}); if((d.via||[])[0]){cart.at='B';cart.z=cart.zB;} if(d.wall===0&&rockWall.alive){rockWall.alive=false;dyn.remove(rockWall.g);}
    fireflies.active=!!d.jar; fireflies.pts.visible=fireflies.active; if(fireflies.jar)fireflies.jar.visible=!fireflies.active; if(d.elev){elevator.repaired=true;elevator.bulbMat.color.setHex(0x51ff7a);elevator.bulbMat.emissive.setHex(0x22cc44);}
    [['dynCount',G.dynamite],['flowerCount',G.flowers+'/5'],['mineralCount',G.minerals],['lpCount',G.lightPoints+'/3']].forEach(function(q){var e=document.getElementById(q[0]);if(e)e.textContent=q[1];});
    tr(FITXES,d.fitxes,function(f){f.fet=true;f.g.visible=false;}); tr(SALES,d.sales,function(q){q.vista=true;}); G.campana=!!d.camp;
    G.px=d.px; G.pz=d.pz; G.py=groundY(G.px,G.pz); G.yaw=d.yaw||0; camSmooth=null; visT=0; canari.p.set(G.px,G.py+2,G.pz); ambientNivell(0,true); updateHUD();
  }
  window.__desa=desa;
  var _uwD=updateWorld; updateWorld=function(dt){ _uwD(dt); t+=dt; if(t>3){ t=0; desa(); } };
  document.addEventListener('visibilitychange',function(){ if(document.hidden)desa(); });
  endGame=(function(_e){return function(w){ if(w)oblida(); _e(w); };})(endGame);
  var d0=llegeix(), nova=document.getElementById('btnStart');
  if(d0&&nova){ var b=document.createElement('button'); b.className='bigBtn'; b.id='btnContinua'; b.textContent='CONTINUA ▶'; nova.parentNode.insertBefore(b,nova); nova.textContent='Comença de nou'; nova.style.cssText+=';font-size:16px;opacity:.85;margin-top:10px;transform:scale(.86)';
    b.addEventListener('click',function(){ window.__senseTutorial=true; startGame(); window.__senseTutorial=false; storyQ.length=0; carrega(d0); story('Ràdio · Marta','Et torno a sentir','Ja et torno a sentir, Bernat. Som-hi.',3.5); }); }
})();
