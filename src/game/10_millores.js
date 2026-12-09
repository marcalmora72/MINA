/* =====================================================================
   MILLORES DEL DOSSIER (secció 5, 6 i 7)
   1. Cuques de llum llançables (il·luminació activa)
   2. Gestió de l'aire: avisos progressius, bosses d'aire i flors subaquàtiques
   3. Tret sònic no letal: les criatures s'espanten i fugen (mai no moren)
   4. Quadern visual de descobertes amb dades de Buferrera i pistes de l'aigua
   5. Millores d'equip pis a pis: focus (pis 1), ganxo (pis 2), visor (pis 3)
   ===================================================================== */

/* ---------- Estat nou ---------- */
G.llum=TUNING.llum.carregues; G.llumMax=TUNING.llum.carregues; G.llumRecT=0;
G.sonicCd=0; G.oxWarn={}; G.upg={lamp:false,hook:false,visor:false};
G.journal=[]; G.jSeen={}; G.pocketHint=false; G.scareHint=false; G.lightHint=false;

/* ---------- HUD i botons nous ---------- */
(function hudExtra(){
  var row=document.createElement('div');
  row.style.cssText='margin-top:3px;font-size:13px';
  row.innerHTML='✨ <b id="llumCount">3/3</b> · 🔊 <b id="sonicState">llest</b> · Equip <span id="upgIcons"></span>';
  survDiv.appendChild(row);
  var css=document.createElement('style');
  css.textContent=
   '#toast{position:fixed;left:50%;top:calc(46px + env(safe-area-inset-top,0px));transform:translateX(-50%);padding:6px 14px;font-size:13.5px;z-index:7;display:none;pointer-events:none;color:#ffe9b0}'+
   '#btnQuadern{position:fixed;right:10px;top:calc(156px + env(safe-area-inset-top,0px));z-index:6;pointer-events:auto;padding:6px 12px;font-size:13px;color:#ffe9b0;display:none}'+
   '#oxyAlert{position:fixed;inset:0;pointer-events:none;z-index:3;opacity:0;transition:opacity .25s}'+
   '#journal{position:fixed;inset:0;z-index:9;display:none;align-items:center;justify-content:center;background:rgba(5,3,2,.72)}'+
   '#journal .book{width:min(760px,94vw);max-height:88vh;overflow:auto;padding:18px 20px;background:#efe2c4;color:#3a2a18;border-radius:8px;border:6px solid #6b4a26;box-shadow:0 10px 40px rgba(0,0,0,.6);font-family:Georgia,"Times New Roman",serif}'+
   '#journal h2{margin:0 0 2px;font-size:24px;color:#5a3a1a}#journal .sub{font-size:13px;color:#7a5a36;margin-bottom:10px}'+
   '#journal h3{margin:14px 0 6px;font-size:16px;border-bottom:1px solid #b89a6a;color:#6b4a26}'+
   '#journal .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px}'+
   '#journal .e{background:#f7eedb;border:1px solid #cdb68a;border-radius:6px;padding:7px 9px;font-size:13.5px;line-height:1.4}'+
   '#journal .e b{display:block;color:#5a3a1a;margin-bottom:2px}#journal .e.off{color:#a99878;font-style:italic;background:#ece0c4}'+
   '#journal .close{margin-top:12px;min-height:44px;padding:8px 18px;background:#6b4a26;color:#fbeed2;border:0;border-radius:6px;font-size:15px}'+
   '@media (max-width:560px){#btnQuadern{top:auto;right:auto;left:12px;bottom:calc(118px + env(safe-area-inset-bottom,0px));font-size:12px;padding:4px 9px}'+
   '#depth{top:calc(92px + env(safe-area-inset-top,0px)) !important;max-width:44vw;font-size:11px !important}'+
   '#story{top:calc(236px + env(safe-area-inset-top,0px)) !important}#toast{top:calc(200px + env(safe-area-inset-top,0px));font-size:12px;max-width:92vw}}'+
   '#journal .clue{font-size:14px;line-height:1.5;background:#f7eedb;border-left:4px solid #2e6b8a;padding:8px 10px}';
  document.head.appendChild(css);
  var toast=document.createElement('div'); toast.id='toast'; toast.className='plate'; document.body.appendChild(toast);
  var oxA=document.createElement('div'); oxA.id='oxyAlert'; document.body.appendChild(oxA);
  var bq=document.createElement('button'); bq.id='btnQuadern'; bq.className='plate'; bq.textContent='📓 Quadern (N)';
  document.body.appendChild(bq);
  bq.addEventListener('click',function(e){ e.preventDefault(); audio(); toggleJournal(); });
  var j=document.createElement('div'); j.id='journal'; document.body.appendChild(j);
  var bL=document.createElement('button'); bL.className='actBtn'; bL.id='btnLlum'; bL.textContent='LLUM'; bL.style.background='rgba(70,95,20,.92)';
  var bS=document.createElement('button'); bS.className='actBtn'; bS.id='btnSonic'; bS.textContent='SÒNIC'; bS.style.background='rgba(20,70,95,.92)';
  actsBox.insertBefore(bS,actsBox.firstChild); actsBox.insertBefore(bL,actsBox.firstChild);
  bL.addEventListener('pointerdown',function(e){ e.preventDefault(); audio(); throwLight(); });
  bS.addEventListener('pointerdown',function(e){ e.preventDefault(); audio(); sonicPulse(); });
  window.addEventListener('keydown',function(e){
    if(e.code==='KeyQ')throwLight();
    if(e.code==='KeyC')sonicPulse();
    if(e.code==='KeyN')toggleJournal();
    if(e.code==='Escape'&&G.mode==='quadern')toggleJournal();
  });
})();
var toastT=0, toastPrio=0;
/* prio: els avisos d'aire (2) no els tapa cap avís menys urgent */
function toast(html,dur,prio){ prio=prio||0; if(toastT>0&&toastPrio>prio)return;
  var t=document.getElementById('toast'); t.innerHTML=html; t.style.display='block'; toastT=dur||2.6; toastPrio=prio; }
function refreshExtraHUD(){
  document.getElementById('llumCount').textContent=G.llum+'/'+G.llumMax;
  document.getElementById('sonicState').textContent=G.sonicCd>0?(G.sonicCd.toFixed(1)+' s'):'llest';
  document.getElementById('upgIcons').innerHTML=
    '<span title="Focus millorat" style="opacity:'+(G.upg.lamp?1:0.25)+'">🔦</span>'+
    '<span title="Ganxo de tirolina" style="opacity:'+(G.upg.hook?1:0.25)+'">🪝</span>'+
    '<span title="Visor subaquàtic" style="opacity:'+(G.upg.visor?1:0.25)+'">🥽</span>';
}

/* =====================================================================
   1. CUQUES DE LLUM LLANÇABLES
   ===================================================================== */
var flyLights=[], flyPool=[];
for(var fli=0;fli<3;fli++){ var flp=new THREE.PointLight(0xc8ff7a,0,TUNING.llum.abast,1.5); scene.add(flp); flyPool.push({light:flp,busy:false}); }
var flyGeo=new THREE.SphereGeometry(0.13,10,10);
var flyMat=new THREE.MeshStandardMaterial({color:0xe2ff9a,emissive:0xb8f04a,emissiveIntensity:3});
var flyHaloGeo=new THREE.SphereGeometry(0.45,12,10);
var flyHaloMat=new THREE.MeshBasicMaterial({color:0xd8ff8a,transparent:true,opacity:0.22,depthWrite:false,blending:THREE.AdditiveBlending});
function pitUnder(x,z){
  for(var i=0;i<pits.length;i++){ var p=pits[i];
    var onPlank=p.plank&&x>=p.plank.x0&&x<=p.plank.x1;
    if(!onPlank&&x>p.x0&&x<p.x1&&z<p.z0&&z>p.z1)return p; }
  return null;
}
/* Les portes tancades aturen les cuques (comprovació de creuament exacte, per a passos llargs) */
function lightGateBlock(fz,tz,tx){
  if(Math.abs(tx)>5)return false;
  for(var i=0;i<gates.length;i++){ var g=gates[i]; if(g.open)continue;
    if((fz>g.z+0.3&&tz<=g.z+0.3)||(fz<g.z-0.3&&tz>=g.z-0.3)||(fz<=g.z+0.3&&fz>=g.z-0.3&&tz<fz))return true; }
  return false;
}
function throwLight(){
  if(G.mode!=='playing'||G.anim||G.llum<1)return;
  var slot=null;
  for(var i=0;i<flyPool.length;i++) if(!flyPool[i].busy){ slot=flyPool[i]; break; }
  if(!slot){ var old=flyLights.shift(); removeFly(old); slot=old.slot; }
  G.llum--; G.llumRecT=0;
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw);
  var g=new THREE.Group(); var core=new THREE.Mesh(flyGeo,flyMat); g.add(core);
  var halo=new THREE.Mesh(flyHaloGeo,flyHaloMat); g.add(halo);
  var n=14, pos=new Float32Array(n*3), geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  var pts=new THREE.Points(geo,new THREE.PointsMaterial({color:0xd8ff8a,size:0.11,transparent:true,opacity:0.95}));
  g.add(pts);
  g.position.set(G.px+fx*0.6,G.py+1.5,G.pz+fz*0.6); dyn.add(g);
  slot.busy=true; slot.light.intensity=TUNING.llum.intensitat;
  var v=TUNING.llum.velocitat;
  var f={g:g,pts:pts,slot:slot,vx:fx*v,vy:TUNING.llum.impuls,vz:fz*v,life:TUNING.llum.vidaS,landed:false,pit:null,ph:Math.random()*6};
  flyLights.push(f);
  beep(1100,1700,0.18,'sine',0.06);
  if(!G.lightHint){ G.lightHint=true;
    story('En Bernat','Cuques de llum','Les cuques volen fins on les llanço i s\'hi queden una estona, brillant. Així puc mirar dins un forat, veure si el sostre està esquerdat o trobar un cristall abans de saltar-hi.',5.5); }
}
function removeFly(f){ if(!f)return; dyn.remove(f.g); f.pts.geometry.dispose(); f.slot.light.intensity=0; f.slot.busy=false; }
function updateFlyLights(dt){
  boomCrystals.forEach(function(b){ if(!b.dead)b.g.children[1].material.emissiveIntensity=1.1; });
  if(G.llum<G.llumMax){ G.llumRecT+=dt; if(G.llumRecT>=TUNING.llum.recarregaS){ G.llumRecT=0; G.llum++; } }
  for(var i=flyLights.length-1;i>=0;i--){ var f=flyLights[i], p=f.g.position;
    f.life-=dt;
    if(!f.landed){
      f.vy-=13*dt;
      var nx=p.x+f.vx*dt, nz=p.z+f.vz*dt;
      if(!inWalk(nx,nz)||blockedAt(nx,nz)||lightGateBlock(p.z,nz,nx)){ f.vx*=-0.25; f.vz*=-0.25; nx=p.x; nz=p.z; }
      p.x=nx; p.z=nz; p.y+=f.vy*dt;
      var ceil=FY(p.z)+5.3; if(p.y>ceil){ p.y=ceil; f.vy=-Math.abs(f.vy)*0.3; }
      f.pit=pitUnder(p.x,p.z);
      var floorY=f.pit?FY(p.z)-2.6:groundY(p.x,p.z);
      if(p.y<=floorY+0.35){ p.y=floorY+0.35; f.landed=true;
        if(f.pit&&!G.jSeen['pitlight']){ G.jSeen['pitlight']=true; toast('✨ La llum cau dins el '+f.pit.label+': és fondo. Creua pel tauló.',3.2); } }
    }
    /* núvol de cuques que balla al voltant del punt */
    f.ph+=dt; var pa=f.pts.geometry.attributes.position;
    for(var k=0;k<pa.count;k++){ var a=f.ph*1.6+k*0.45, r=0.35+0.25*Math.sin(f.ph*2+k);
      pa.setXYZ(k,Math.cos(a)*r,0.2+Math.sin(f.ph*3+k)*0.3,Math.sin(a)*r); }
    pa.needsUpdate=true;
    var fade=Math.min(1,f.life/3);
    f.slot.light.position.set(p.x,p.y+0.4,p.z);
    f.slot.light.intensity=TUNING.llum.intensitat*fade*(0.9+Math.sin(f.ph*9)*0.1);
    f.pts.material.opacity=0.95*fade; f.g.children[0].scale.setScalar(0.4+0.6*fade); f.g.children[1].scale.setScalar((0.6+0.4*fade)*(1+Math.sin(f.ph*5)*0.12));
    /* la llum revela cristalls explosius propers: bateguen */
    boomCrystals.forEach(function(b){ if(!b.dead&&Math.hypot(b.x-p.x,b.z-p.z)<TUNING.llum.abast*0.6){
      b.g.children[1].material.emissiveIntensity=1.1+Math.abs(Math.sin(elapsed*6))*1.6; } });
    if(f.life<=0){ removeFly(f); flyLights.splice(i,1); }
  }
}

/* =====================================================================
   2. AIRE: avisos progressius, bosses d'aire i flors subaquàtiques
   ===================================================================== */
var AIR_POCKETS=[{x:0.2,z:-155.7}];
var underFlowers=[];
(function underwater(){
  var y=-10.55;
  AIR_POCKETS.forEach(function(ap){
    var ring=new THREE.Mesh(new THREE.TorusGeometry(0.75,0.06,8,24),new THREE.MeshStandardMaterial({color:0xbff4ff,emissive:0x7fdcff,emissiveIntensity:1.6}));
    ring.rotation.x=Math.PI/2; ring.position.set(ap.x,y+0.05,ap.z); scene.add(ring);
    var dome=new THREE.Mesh(new THREE.SphereGeometry(0.9,14,10,0,Math.PI*2,0,Math.PI/2),
      new THREE.MeshStandardMaterial({color:0xcff6ff,transparent:true,opacity:0.22,roughness:0.05,emissive:0x3aa8d8,emissiveIntensity:0.5}));
    dome.position.set(ap.x,-9.75,ap.z); dome.rotation.x=Math.PI; scene.add(dome);
    ap.ring=ring;
  });
  /* flors que marquen el camí cap a les cambres segures (coves laterals) i cap a la bossa d'aire */
  var pts=[[-3.9,-151.4],[-3.9,-154.2],[3.9,-151.4],[3.9,-154.2],[-1.2,-155.8],[1.6,-155.8]];
  pts.forEach(function(q){
    var g=new THREE.Group(); g.position.set(q[0],y,q[1]); scene.add(g);
    var m=new THREE.MeshStandardMaterial({color:0x7dfce8,emissive:0x1fd8b0,emissiveIntensity:1.2,roughness:0.3});
    for(var p=0;p<5;p++){ var pet=new THREE.Mesh(new THREE.SphereGeometry(0.08,6,6),m);
      pet.position.set(Math.cos(p*1.256)*0.12,0.32,Math.sin(p*1.256)*0.12); g.add(pet); }
    var st=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.03,0.32,5),new THREE.MeshStandardMaterial({color:0x2a7a3a}));
    st.position.y=0.16; g.add(st);
    underFlowers.push({g:g,mat:m});
  });
})();
var oxAlertEl=document.getElementById('oxyAlert'), beatT=0;
function updateAir(dt){
  var inP=inPool(G.px,G.pz);
  /* bombolles de les bosses d'aire */
  AIR_POCKETS.forEach(function(ap){ if(Math.abs(G.pz-ap.z)<22&&Math.random()<dt*6)burst(ap.x+(Math.random()-0.5)*0.6,-10.4,ap.z+(Math.random()-0.5)*0.6,0xcff6ff,1,0.4,1.1,-2.2);
    ap.ring.material.emissiveIntensity=1.3+Math.sin(elapsed*4)*0.5; });
  /* flors subaquàtiques: més brillants amb el visor i quan bussejes */
  var fi=G.diving?(G.upg.visor?3.2:2.0):1.0;
  underFlowers.forEach(function(u,k){ u.mat.emissiveIntensity=fi*(0.85+0.15*Math.sin(elapsed*3+k)); });
  if(G.diving){
    for(var i=0;i<AIR_POCKETS.length;i++){ var ap=AIR_POCKETS[i];
      if(Math.hypot(G.px-ap.x,G.pz-ap.z)<1.3){
        G.oxygen=Math.min(100,G.oxygen+dt*(TUNING.oxigen.bossaRecarregaS+oxygenDrain()));
        if(G.oxygen>55)G.oxWarn={};
        if(!G.pocketHint){ G.pocketHint=true; sPickup();
          story('En Bernat','Una bossa d\'aire','Una bombolla d\'aire atrapada sota la roca. Hi puc respirar sense pujar: és com una cambra segura dins l\'aigua.',4.5); }
      } }
    var av=TUNING.oxigen.avisos;
    for(var a=0;a<av.length;a++){ var th=av[a];
      if(G.oxygen<=th&&!G.oxWarn[th]){ G.oxWarn[th]=true;
        var sev=a+1;
        for(var b=0;b<sev;b++)beep(880+a*220,660+a*220,0.12,'sine',0.09,b*0.18);
        toast(th<=15?'🫧 <b>AIRE '+th+'%</b> · puja ara (B) o vés a la bossa d\'aire!':
          '🫧 Aire '+th+'% · les flors brillants marquen la bossa d\'aire i les coves',2.8,2);
      } }
    if(G.oxygen<=TUNING.oxigen.avisos[2]){ beatT-=dt; if(beatT<=0){ beatT=0.9; beep(120,90,0.12,'sine',0.12); } }
    var danger=G.oxygen<=30?(1-G.oxygen/30):0;
    oxAlertEl.style.boxShadow='inset 0 0 '+(60+danger*80)+'px rgba(255,60,40,'+(0.25+danger*0.5)+')';
    oxAlertEl.style.opacity=danger>0?(0.6+0.4*Math.abs(Math.sin(elapsed*(3+danger*5)))):0;
  } else {
    oxAlertEl.style.opacity=0;
    if(G.oxygen>55)G.oxWarn={};
  }
  if(G.upg.visor&&G.diving)diveOverlay.style.opacity=0.45;
  var ob=document.getElementById('oxyBar');
  ob.style.background=G.oxygen<=15?'#ff5a3c':(G.oxygen<=30?'#ffb43c':'');
  if(inP&&!G.jSeen['poolIntro']){ G.jSeen['poolIntro']=true;
    toast('🤿 Busseja amb <b>B</b>. L\'aire baixa a poc a poc i t\'avisarà amb sons i colors.',3.5); }
}

/* =====================================================================
   3. TRET SÒNIC NO LETAL: espantar, mai matar
   ===================================================================== */
var sonicRing=new THREE.Mesh(new THREE.TorusGeometry(1,0.07,8,32),new THREE.MeshBasicMaterial({color:0x9fe8ff,transparent:true,opacity:0}));
scene.add(sonicRing); var sonicAnim=-1;
function sonicPulse(){
  if(G.mode!=='playing'||G.anim||G.sonicCd>0)return;
  G.sonicCd=TUNING.sonic.recarregaS;
  beep(180,60,0.45,'sine',0.16); beep(520,140,0.35,'triangle',0.08,0.04);
  G.shake=Math.min(0.3,G.shake+0.12); sonicAnim=0;
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw), half=TUNING.sonic.conGraus*Math.PI/360, R=TUNING.sonic.abast;
  function inCone(x,z){ var dx=x-G.px, dz=z-G.pz, d=Math.hypot(dx,dz); if(d>R)return false; if(d<1.2)return true;
    return Math.acos(Math.max(-1,Math.min(1,(dx*fx+dz*fz)/d)))<=half; }
  var n=0;
  enemies.slice().forEach(function(e){ if(!(e.flee>0)&&inCone(e.x,e.z)){ killEnemy(e); n++; } });
  boomCrystals.forEach(function(b){ if(!b.dead&&inCone(b.x,b.z))explodeBoom(b,null); });
  if(n===0&&!G.jSeen['sonicTry']){ G.jSeen['sonicTry']=true;
    toast('🔊 El tret sònic espanta les criatures i fa esclatar cristalls dins el con de davant',3.2); }
}
function updateSonic(dt){
  if(G.sonicCd>0)G.sonicCd=Math.max(0,G.sonicCd-dt);
  if(sonicAnim>=0){ sonicAnim+=dt; var k=sonicAnim/0.45;
    var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw);
    sonicRing.position.set(G.px+fx*(1+k*TUNING.sonic.abast*0.8),G.py+1.2,G.pz+fz*(1+k*TUNING.sonic.abast*0.8));
    sonicRing.rotation.set(0,G.yaw,0); sonicRing.scale.setScalar(0.6+k*3.2);
    sonicRing.material.opacity=Math.max(0,0.8*(1-k));
    if(k>=1){ sonicAnim=-1; sonicRing.material.opacity=0; } }
}
/* Substitueix "matar" per "espantar": la criatura fuig cap a la foscor i desapareix */
killEnemy=function(ent){
  if(!ent||ent.flee>0)return;
  ent.flee=TUNING.fugida.durada; ent.stun=0;
  ent.g.traverse(function(o){ if(o.isMesh){ o.material=o.material.clone(); o.material.transparent=true; } });
  burst(ent.g.position.x,ent.g.position.y+0.6,ent.g.position.z,0x9fe8ff,10,3,0.5,2);
  beep(700,1400,0.16,'sine',0.07);
  G.kills++; addScore(ent.score);
  if(!G.scareHint){ G.scareHint=true;
    story('En Bernat','Fuig!','No li he fet mal: només s\'ha espantat i ha tornat cap al seu cau. Aquests animals viuen aquí des de molt abans que nosaltres.',4.5); }
};
function fleeStep(e,i,dt){
  e.flee-=dt;
  var dx=e.x-G.px, dz=e.z-G.pz, d=Math.hypot(dx,dz)||1, sp=TUNING.fugida.velocitat;
  var ex=e.x+dx/d*sp*dt, ez=e.z+dz/d*sp*dt;
  if(inWalk(ex,ez)&&!blockedAt(ex,ez)){ e.x=ex; e.z=ez; }
  else if(inWalk(e.x,ez)&&!blockedAt(e.x,ez))e.z=ez;
  else if(inWalk(ex,e.z)&&!blockedAt(ex,e.z))e.x=ex;
  var ey=FY(e.z), k=Math.max(0,e.flee/TUNING.fugida.durada);
  e.g.position.set(e.x,ey+(e.kind==='bat'?2.3+(1-k)*2.5:0),e.z);
  e.g.rotation.y=Math.atan2(dx,dz)+Math.PI;
  if(e.wl){ e.wl.rotation.y=Math.sin(e.flap*3)*0.9; e.wr.rotation.y=-Math.sin(e.flap*3)*0.9; }
  e.g.traverse(function(o){ if(o.isMesh)o.material.opacity=k; });
  if(e.flee<=0){ dyn.remove(e.g); enemies.splice(i,1); }
}
function stunStep(e,dt){
  e.stun-=dt;
  e.g.rotation.y+=dt*6;
  if(Math.random()<dt*8)burst(e.g.position.x,e.g.position.y+(e.kind==='bat'?0.5:1.0),e.g.position.z,0xffe27a,1,1.2,0.35,0);
  if(e.kind==='bat')e.g.position.y=FY(e.z)+1.4;
}

/* =====================================================================
   5. MILLORES D'EQUIP PIS A PIS  (+ segona tirolina al pis 4)
   ===================================================================== */
var zip2={x:-3.4,z0:-133.5,z1:-148.6,y0:FY(-133.5)+3.6,y1:FY(-148.6)+2.1};
(function buildZip2(){
  var pts=[new THREE.Vector3(zip2.x,zip2.y0,zip2.z0),new THREE.Vector3(zip2.x,zip2.y1,zip2.z1)];
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xcccccc})));
  box(1.4,0.25,1.4,MAT.wood,zip2.x,FY(zip2.z0)+0.12,zip2.z0);
  var post=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,3.6,8),MAT.wood);
  post.position.set(zip2.x,FY(zip2.z0)+1.8,zip2.z0); post.castShadow=true; scene.add(post);
  var post2=post.clone(); post2.position.set(zip2.x,FY(zip2.z1)+1.0,zip2.z1); post2.scale.y=0.6; scene.add(post2);
})();
var UPGRADES=[
  {key:'lamp',floor:1,title:'Millora · Bateria del focus',
   text:'Amb la xarxa del pis 1 en marxa, en Bernat recarrega el casc amb una bateria nova: el focus il·lumina més lluny i més ample.',
   apply:function(){ var m=TUNING.focus.millorat; headLamp.intensity=m.intensitat; headLamp.distance=m.distancia; headLamp.angle=m.angle; }},
  {key:'hook',floor:2,title:'Millora · Ganxo de tirolina',
   text:'Al taller del pis 2 hi ha un ganxo amb politja de rodaments: les tirolines ara es creuen el doble de ràpid. Al pis 4 n\'hi ha una que passa per sobre de la galeria inundada.',
   apply:function(){}},
  {key:'visor',floor:3,title:'Millora · Visor subaquàtic',
   text:'Dins la caixa d\'eines dels túnels hi ha unes ulleres de bus antigues però senceres: sota l\'aigua hi veuràs clar, les flors fluorescents brillaran més i l\'aire et durarà més.',
   apply:function(){}}
];
function checkUpgrades(){
  UPGRADES.forEach(function(u){
    if(G.upg[u.key])return;
    var fc=floorCables(u.floor);
    if(fc.length&&fc.every(function(c){return c.done;})){
      G.upg[u.key]=true; u.apply(); sFixed();
      story('Ràdio · Marta',u.title,u.text,6.5);
      addJournal('equip',u.key,u.title.replace('Millora · ',''),u.text);
    } });
}

/* =====================================================================
   4. QUADERN VISUAL DE DESCOBERTES
   ===================================================================== */
var JCATS=[
  {id:'mineral',nom:'🔮 Minerals no catalogats',total:4},
  {id:'flor',nom:'🌸 Flors fluorescents',total:5},
  {id:'niu',nom:'🥚 Nius de llangardaix',total:2},
  {id:'mapa',nom:'🗺 Mapes i baguls',total:2},
  {id:'llum',nom:'💡 Punts de llum',total:3},
  {id:'equip',nom:'🎒 Millores d\'equip',total:3}
];
var JTEXTS={
  mineral:[
    ['Mineral nº 1 · violeta','Dada: Buferrera es va obrir cap al 1879. S\'hi extreia manganès, mercuri i ferro, al principi a pic i pala.'],
    ['Mineral nº 2 · negre brillant','Dada: el mineral baixava amb ases fins a Cangas de Onís, d\'allà en tren fins a Ribadesella, i en vaixell cap a Europa.'],
    ['Mineral nº 3 · vermellós','Dada: durant la Primera Guerra Mundial, Buferrera va ser la principal mina europea de ferro-manganès per als aliats.'],
    ['Mineral nº 4 · translúcid','Dada: l\'explotació va funcionar fins al 1973 i es va tancar del tot el 1979.']],
  flor:[
    ['Flor 1','Pista: només creixen on la roca està sempre humida. Aquí l\'aigua fa anys que s\'escola, no només aquesta nit.'],
    ['Flor 2','Pista: les arrels busquen l\'oest, cap al llac Enol. Una part de l\'aigua ve d\'allà.'],
    ['Flor 3','Pista: aigua freda i neta, sense òxid. No és pluja: és aigua de llac filtrada per la roca.'],
    ['Flor 4','Pista: calç a la paret de l\'est. L\'aigua de l\'Ercina també entra, per les galeries velles.'],
    ['Flor 5','Pista: les dues filtracions s\'ajunten cap avall. Les galeries velles fan d\'embut fins al pis 5.']],
  niu:[
    ['Niu dels túnels','Els llangardaixos de la mina ponen on la roca guarda calor. Si se\'ls espanta, tornen al niu: no cal fer-los mal.'],
    ['Niu de la cova negada','Aquest niu és a tocar de l\'aigua nova: els llangardaixos han pujat fugint de la inundació.']],
  mapa:{3:['Mapa del pis 3','Un miner antic hi va dibuixar els dos túnels laterals i els cables. A la cantonada hi diu: «el desguàs del fons, sempre ben tancat».'],
        5:['Mapa del pis 5','El desguàs del transformador es tanca amb un tap de vàlvula. Algú el va deixar mal tancat: per això l\'aigua dels llacs no marxa.']}
};
function addJournal(cat,id,title,text){
  var key=cat+':'+id; if(G.jSeen[key])return; G.jSeen[key]=true;
  G.journal.push({cat:cat,id:id,title:title,text:text});
  toast('📓 Nova entrada al quadern: <b>'+title+'</b> (N)',2.8);
}
var jCount={mineral:0,flor:0,niu:0,llum:0};
function checkJournal(){
  while(jCount.mineral<G.minerals){ var m=JTEXTS.mineral[jCount.mineral]; addJournal('mineral',jCount.mineral,m[0],m[1]); jCount.mineral++; }
  while(jCount.flor<G.flowers){ var f=JTEXTS.flor[jCount.flor]; addJournal('flor',jCount.flor,f[0],f[1]); jCount.flor++; }
  while(jCount.niu<G.nestsFound){ var n=JTEXTS.niu[jCount.niu]; addJournal('niu',jCount.niu,n[0],n[1]); jCount.niu++; }
  while(jCount.llum<G.lightPoints){ jCount.llum++; addJournal('llum',jCount.llum,'Punt de llum '+jCount.llum,'Connectat. Cada làmpada encesa fa la mina una mica més llegible.'); }
  for(var fl in G.maps){ if(G.maps[fl]&&JTEXTS.mapa[fl])addJournal('mapa',fl,JTEXTS.mapa[fl][0],JTEXTS.mapa[fl][1]); }
}
function toggleJournal(){
  var j=document.getElementById('journal');
  if(G.mode==='quadern'){ j.style.display='none'; G.mode='playing'; lastT=performance.now(); return; }
  if(G.mode!=='playing')return;
  G.mode='quadern';
  var html='<div class="book"><h2>📓 Quadern de la mina</h2><div class="sub">Buferrera, 1879–1979 · el que en Bernat ha anat descobrint pis a pis</div>';
  var clues=G.journal.filter(function(e){return e.cat==='flor'||e.cat==='mapa';}).length;
  html+='<h3>💧 D\'on ve l\'aigua?</h3><div class="clue">'+
    (clues===0?'Encara no ho sé. Les flors fluorescents i els mapes dels baguls haurien de donar pistes.':
     clues<4?'Comença a quadrar: l\'aigua no és de pluja, ve dels llacs i baixa per les galeries velles. Em falten peces.':
     'Ho tinc: l\'aigua de l\'Enol i l\'Ercina es filtra per les galeries velles i baixa com per un embut fins al pis 5, on el tap del desguàs està mal tancat. Si giro el tap, l\'aigua marxarà.')+
    (G.tapDone?'<br><b>Fet:</b> el tap ja és fora. Ara cal un dic al llac perquè no torni a passar.':'')+'</div>';
  JCATS.forEach(function(c){
    var got=G.journal.filter(function(e){return e.cat===c.id;});
    html+='<h3>'+c.nom+' · '+got.length+'/'+c.total+'</h3><div class="grid">';
    got.forEach(function(e){ html+='<div class="e"><b>'+e.title+'</b>'+e.text+'</div>'; });
    for(var k=got.length;k<c.total;k++)html+='<div class="e off">Per descobrir…</div>';
    html+='</div>';
  });
  html+='<button class="close" id="jClose">Tanca el quadern (N)</button></div>';
  j.innerHTML=html; j.style.display='flex';
  document.getElementById('jClose').addEventListener('click',function(){ toggleJournal(); });
}

/* =====================================================================
   Enganxos amb el codi existent
   ===================================================================== */
var _ciM=currentInteract;
currentInteract=function(){
  var best=_ciM();
  if(G.finaleStage===0&&Math.hypot(G.px-zip2.x,G.pz-zip2.z0)<2.4){
    var c={x:zip2.x,z:zip2.z0,btn:'TIROLINA',dur:0.5,label:'Tirolina per sobre de la galeria inundada',act:'zip',zp:zip2};
    if(!best||Math.hypot(G.px-c.x,G.pz-c.z)<Math.hypot(G.px-best.x,G.pz-best.z))best=c; }
  return best;
};
var _diM=doInteract;
doInteract=function(it){
  _diM(it);
  if(it.act==='jar'){ G.llumMax=TUNING.llum.carreguesAmbPot; G.llum=G.llumMax;
    story('En Bernat','Més cuques de llum','Amb el pot, ara en porto més: puc llançar-ne fins a '+G.llumMax+' alhora (Q o LLUM).',4.5); }
  if(it.act==='tap')addJournal('mapa','tap','El tap','La vàlvula vermella del fons. Girada: l\'aigua baixa pel desguàs.');
};
var _uwM=updateWorld;
updateWorld=function(dt){
  _uwM(dt);
  if(G.mode!=='playing')return;
  updateFlyLights(dt); updateAir(dt); updateSonic(dt); checkUpgrades(); checkJournal();
  if(toastT>0){ toastT-=dt; if(toastT<=0)document.getElementById('toast').style.display='none'; }
  hudT2-=dt; if(hudT2<=0){ hudT2=0.15; refreshExtraHUD(); }
  document.getElementById('btnQuadern').style.display='block';
};
var hudT2=0;
var _endM=endGame;
endGame=function(win){ _endM(win); document.getElementById('btnQuadern').style.display='none'; oxAlertEl.style.opacity=0; };
var _rgM=resetGame;
resetGame=function(){
  _rgM();
  flyLights.slice().forEach(removeFly); flyLights.length=0;
  G.llum=TUNING.llum.carregues; G.llumMax=TUNING.llum.carregues; G.llumRecT=0;
  G.sonicCd=0; G.oxWarn={}; G.upg={lamp:false,hook:false,visor:false};
  G.journal=[]; G.jSeen={}; G.pocketHint=false; G.scareHint=false; G.lightHint=false;
  jCount={mineral:0,flor:0,niu:0,llum:0};
  var b=TUNING.focus.base; headLamp.intensity=b.intensitat; headLamp.distance=b.distancia; headLamp.angle=b.angle;
  refreshExtraHUD();
};
refreshExtraHUD();
