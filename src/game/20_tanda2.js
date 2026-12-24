/* =====================================================================
   TANDA 2 (2026-12-10, peticions de l'usuari)
   1. Apuntar amunt i avall: el punt de mira es mou (ratolí, R/V, arrossegar)
   2. Portes: rètol a cada porta i avís clar quan en Bernat hi topa
   3. Tutorial de la galeria: llista de tecles que es van marcant + dianes de pràctica
   4. Personatges redissenyats: en Bernat i les quatre criatures
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. PUNT DE MIRA MÒBIL
   aimX/aimY en coordenades de pantalla normalitzades (-1..1). El tret surt
   de la càmera cap al punt de mira, no cap al centre.
   --------------------------------------------------------------------- */
G.aimX=0; G.aimY=TUNING.mira.inicialY; G.aimTX=0; G.aimTY=TUNING.mira.inicialY;
var elCross=document.getElementById('crosshair'), elCrossDot=document.getElementById('crossDot');
function clampAim(){
  /* Es limita l'objectiu; la mira hi arriba suaument (80_controls_fona.js) */
  G.aimTX=Math.max(-TUNING.mira.maxX,Math.min(TUNING.mira.maxX,G.aimTX));
  G.aimTY=Math.max(TUNING.mira.minY,Math.min(TUNING.mira.maxY,G.aimTY));
}
function placeCrosshair(){
  var l=((G.aimX+1)/2*100)+'%', t=((1-G.aimY)/2*100)+'%';
  elCross.style.left=l; elCross.style.top=t; elCrossDot.style.left=l; elCrossDot.style.top=t;
}
var aimTouch={id:null,lx:0,ly:0};
renderer.domElement.addEventListener('pointerdown',function(e){
  if(e.pointerType!=='mouse'){ aimTouch.id=e.pointerId; aimTouch.lx=e.clientX; aimTouch.ly=e.clientY; }
});
window.addEventListener('pointermove',function(e){
  if(G.mode!=='playing'||!G.aiming)return;
  if(e.pointerType==='mouse'){
    // Ratolí: el punt de mira segueix el cursor
    G.aimTX=(e.clientX/window.innerWidth)*2-1; G.aimTY=-((e.clientY/window.innerHeight)*2-1);
    clampAim(); tutoMark('aim');
  } else if(aimTouch.id===e.pointerId){
    // Pantalla tàctil: arrossegar mou la mira en totes direccions, suau;
    // si la mira arriba a la vora, en Bernat gira seguint-la
    var dx=e.clientX-aimTouch.lx, dy=e.clientY-aimTouch.ly;
    aimTouch.lx=e.clientX; aimTouch.ly=e.clientY;
    G.aimTX+=dx*TUNING.mira.tactil*1.6; G.aimTY-=dy*TUNING.mira.tactil*1.6;
    if(G.aimTX>TUNING.mira.maxX)G.yaw-=(G.aimTX-TUNING.mira.maxX)*1.4;
    if(G.aimTX<-TUNING.mira.maxX)G.yaw-=(G.aimTX+TUNING.mira.maxX)*1.4;
    clampAim(); if(Math.abs(dx)+Math.abs(dy)>2)tutoMark('aim');
  }
});
window.addEventListener('pointerup',function(e){ if(aimTouch.id===e.pointerId)aimTouch.id=null; });
window.addEventListener('wheel',function(e){
  if(G.mode!=='playing')return;
  G.aimTY-=Math.sign(e.deltaY)*0.06; clampAim(); tutoMark('aim');
},{passive:true});

/* Ajuda a la punteria: si la mira passa a prop d'una criatura, el tret hi va */
var _aimV=new THREE.Vector3();
function aimTarget(){
  var best=null, bd=TUNING.mira.ajuda;
  enemies.forEach(function(e){
    if(e.flee>0)return;
    _aimV.set(e.g.position.x,e.g.position.y+(e.kind==='bat'?0:0.42),e.g.position.z).project(camera);
    if(_aimV.z>1)return;
    var d=Math.hypot(_aimV.x-G.aimX,_aimV.y-G.aimY);
    if(d<bd){ bd=d; best={x:_aimV.x,y:_aimV.y}; }
  });
  return best||{x:G.aimX,y:G.aimY};
}
var _setFromCam=raycaster.setFromCamera.bind(raycaster);
raycaster.setFromCamera=function(c,cam){ _setFromCam(aimTarget(),cam); };

/* Dianes de pràctica de la galeria: una a terra, una a mitja alçada i una al sostre */
var practiceTargets=[];
(function buildTargets(){
  var c=document.createElement('canvas'); c.width=c.height=128; var g=c.getContext('2d');
  ['#f3e9d2','#c8321e','#f3e9d2','#c8321e','#ffd23f'].forEach(function(col,i){
    g.fillStyle=col; g.beginPath(); g.arc(64,64,62-i*13,0,Math.PI*2); g.fill(); });
  var tex=new THREE.CanvasTexture(c);
  [{x:-3.0,y:0.45,z:-8,nom:'baixa'},{x:0.6,y:1.7,z:-10.5,nom:'mitjana'},{x:3.1,y:3.7,z:-8,nom:'alta'}].forEach(function(p){
    var grp=new THREE.Group(); grp.position.set(p.x,FY(p.z)+p.y,p.z); scene.add(grp);
    var face=new THREE.Mesh(new THREE.CircleGeometry(0.42,24),new THREE.MeshStandardMaterial({map:tex,roughness:0.7,emissive:0x331a08,emissiveIntensity:0.6}));
    face.position.z=0.03; grp.add(face);
    box(0.95,0.95,0.05,MAT.woodDark,0,0,0,grp);
    if(p.y>2) { var ch=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,2.2,5),MAT.darkMetal); ch.position.y=1.5; grp.add(ch); }
    else { var post=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,p.y,6),MAT.woodDark); post.position.y=-p.y/2; grp.add(post); }
    practiceTargets.push({g:grp,face:face,hit:false,nom:p.nom});
  });
})();
function hitPracticeTarget(){
  var meshes=practiceTargets.filter(function(t){return !t.hit;}).map(function(t){return t.face;});
  if(!meshes.length)return;
  var h=raycaster.intersectObjects(meshes,false); if(!h.length)return;
  var t=practiceTargets.filter(function(t){return t.face===h[0].object;})[0];
  t.hit=true; t.face.material=t.face.material.clone(); t.face.material.color.setHex(0x7dff8a);
  t.face.material.emissive.setHex(0x1f8a2a);
  burst(h[0].point.x,h[0].point.y,h[0].point.z,0xffe27a,12,3,0.4,4); sPickup(); addScore(20);
  var n=practiceTargets.filter(function(x){return x.hit;}).length;
  toast('🎯 Diana '+t.nom+' encertada · '+n+'/3',2.2,1);
  if(n===3){ tutoMark('targets');
    story('En Bernat','Bona punteria','Amunt, avall i al centre: la mira respon bé. Amb aquestes pedres ja puc trencar barricades i desviar roques.',4.5); }
}
var _tsT2=tryShoot;
tryShoot=function(){
  var ready=G.mode==='playing'&&G.fireCd<=0;
  _tsT2();
  if(ready){ tutoMark('shoot'); hitPracticeTarget(); }
};

/* ---------------------------------------------------------------------
   2. PORTES QUE EXPLIQUEN PER QUÈ NO S'OBREN
   --------------------------------------------------------------------- */
function gateSignDraw(gs){
  var fi=floorAt(gs.gate.z+2), left=floorCables(fi.n).filter(function(c){return !c.done;}).length;
  if(left===gs.left)return; gs.left=left;
  var g=gs.ctx; g.fillStyle='#2b1006'; g.fillRect(0,0,512,160);
  g.strokeStyle='#ff9a3d'; g.lineWidth=8; g.strokeRect(6,6,500,148);
  g.textAlign='center'; g.textBaseline='middle';
  g.fillStyle='#ffd23f'; g.font='bold 46px Trebuchet MS, sans-serif';
  g.fillText('PORTA TANCADA',256,50);
  g.fillStyle='#f3e9d2'; g.font='bold 32px Trebuchet MS, sans-serif';
  g.fillText(left>0?((left===1?'Falta 1 quadre':'Falten '+left+' quadres')):'Oberta',256,110);
  gs.tex.needsUpdate=true;
}
var gateSigns=gates.map(function(gate){
  var c=document.createElement('canvas'); c.width=512; c.height=160;
  var tex=new THREE.CanvasTexture(c);
  var m=new THREE.Mesh(new THREE.PlaneGeometry(3.4,1.06),new THREE.MeshBasicMaterial({map:tex}));
  m.position.set(0,3.55,0.2); gate.group.add(m);
  var bulbs=[-1.9,1.9].map(function(x){ var b=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),
    new THREE.MeshStandardMaterial({color:0xff4422,emissive:0xff2200,emissiveIntensity:2})); b.position.set(x,3.55,0.22); gate.group.add(b); return b; });
  var gs={gate:gate,ctx:c.getContext('2d'),tex:tex,mesh:m,bulbs:bulbs,left:-1}; gateSignDraw(gs); return gs;
});
function nearestCableHint(n){
  var best=null, bd=1e9;
  floorCables(n).forEach(function(c){ if(c.done)return; var d=Math.hypot(c.x-G.px,c.z-G.pz); if(d<bd){bd=d;best=c;} });
  if(!best)return '';
  var ru=rutaCap(best.x,best.z), mi=ru||best; if(ru)bd=ru.dist;
  var ang=Math.atan2(-(mi.x-G.px),-(mi.z-G.pz))-G.yaw;
  ang=Math.atan2(Math.sin(ang),Math.cos(ang));
  var dir=Math.abs(ang)<0.6?'davant teu':Math.abs(ang)>2.4?'darrere teu':(ang>0?'a l\'esquerra':'a la dreta');
  return ' El camí al més proper és '+dir+', a '+Math.round(bd)+' m.';
}
G.gateToastT=0; G.gateStoryT=0;
var _gbT2=gateBlock;
gateBlock=function(fz,tz,tx){
  var blocked=_gbT2(fz,tz,tx);
  if(blocked&&G.mode==='playing'&&G.gateToastT<=0){
    G.gateToastT=3.5;
    var fi=floorAt(G.pz), left=floorCables(fi.n).filter(function(c){return !c.done;}).length;
    toast('🔒 <b>Porta tancada.</b> S\'obre sola quan reparis els '+left+' cable'+(left===1?'':'s')+' que falten a la galeria '+fi.n+
      ' (quadres amb bombeta vermella, mantén <b>E</b> o REPARA).'+nearestCableHint(fi.n),4.5,1);
    if(G.gateStoryT<=0){ G.gateStoryT=25;
      story('En Bernat','Aquesta porta no es mou','Porta elèctrica sense corrent. Cal posar en verd tots els quadres de la galeria per obrir-la.',5); }
  }
  return blocked;
};

/* ---------------------------------------------------------------------
   3. TUTORIAL INICIAL
   --------------------------------------------------------------------- */
var isTouch=window.matchMedia&&window.matchMedia('(pointer:coarse)').matches;
var TUTO=[
  {id:'move',   k:isTouch?'◯ joystick':'W A S D',     t:isTouch?'Camina i gira amb el cercle':'Camina (A/D: de costat)'},
  {id:'turn',   k:isTouch?'◀ ▶ / arrossega':'◀ ▶ o arrossega', t:'Gira la vista'},
  {id:'aim',    k:isTouch?'arrossega per apuntar':'ratolí · R/V · roda', t:'Prem FONA, apunta i torna a prémer per tirar'},
  {id:'shoot',  k:isTouch?'🪨 FONA':'clic · F',      t:'Primera premuda apunta, segona tira amb arc de fona'},
  {id:'targets',k:'🎯 0/3',                           t:'Encerta les 3 dianes (terra, mig i sostre)'},
  {id:'jump',   k:isTouch?'SALT':'Espai',            t:'Salta forats i trinxeres'},
  {id:'light',  k:isTouch?'LLUM':'Q',                t:'Llança cuques de llum'},
  {id:'sonic',  k:isTouch?'SÒNIC':'C',               t:'Tret sònic: espanta criatures'},
  {id:'repair', k:isTouch?'REPARA':'E mantingut',    t:'Repara un quadre de bombeta vermella'},
  {id:'book',   k:isTouch?'📓':'N',                  t:'Obre el quadern'}
];
var tutoDone={}, tutoVisible=true, tutoClosed=false, tutoFolded=true;
(function buildTuto(){
  var css=document.createElement('style');
  css.textContent='#tuto{position:fixed;left:10px;top:calc(150px + env(safe-area-inset-top,0px));z-index:5;width:290px;padding:8px 10px;font-size:13px;pointer-events:auto;display:none}'+
   '#tuto h4{margin:0 0 5px;font-size:13px;color:#ffd98a;text-transform:uppercase;letter-spacing:.08em;display:flex;justify-content:space-between;align-items:center}'+
   '#tuto h4 button{min-height:26px;min-width:26px;padding:0 6px;background:none;border:1px solid rgba(255,190,90,.4);color:#ffe9b0;border-radius:6px;font-size:12px}'+
   '#tuto .r{display:flex;gap:7px;align-items:baseline;line-height:1.5}#tuto .r .c{width:14px;color:#5a4630}'+
   '#tuto .r .k{color:#ffe9b0;font-weight:700;white-space:nowrap}#tuto .r.ok{opacity:.5}#tuto .r.ok .c{color:#7dff8a}'+
   '#tuto .nota{margin-top:5px;font-size:12px;color:#9fd8ff;line-height:1.4}'+
   '#tutoBtn{position:fixed;left:10px;top:calc(150px + env(safe-area-inset-top,0px));z-index:5;min-height:32px;padding:3px 10px;font-size:12.5px;color:#ffe9b0;display:none}'+
   '@media (max-width:560px){#tuto{top:auto;bottom:calc(232px + env(safe-area-inset-bottom,0px));width:min(270px,70vw);font-size:11.5px;padding:5px 8px}#tuto h4{font-size:11px;margin-bottom:2px}'+
   '#tutoBtn{top:auto;bottom:calc(232px + env(safe-area-inset-bottom,0px));min-height:30px;font-size:11.5px}}';
  document.head.appendChild(css);
  var d=document.createElement('div'); d.id='tuto'; d.className='plate'; document.body.appendChild(d);
  var b=document.createElement('button'); b.id='tutoBtn'; b.className='plate'; b.textContent='❔ Tecles (H)'; document.body.appendChild(b);
  b.addEventListener('click',function(e){ e.preventDefault(); toggleTuto(); });
  d.addEventListener('click',function(e){ if(e.target.id==='tutoX')toggleTuto();
    else if(e.target.id==='tutoFold'||e.target.closest('#tutoHead')){ tutoFolded=!tutoFolded; renderTuto(); } });
  window.addEventListener('keydown',function(e){
    if(G.mode!=='playing')return;
    if(e.code==='KeyH')toggleTuto();
  });
})();
function toggleTuto(){ tutoVisible=!tutoVisible; if(!tutoVisible)tutoClosed=true; renderTuto(); }
function renderTuto(){
  var d=document.getElementById('tuto'), b=document.getElementById('tutoBtn');
  var show=G.mode==='playing'||G.mode==='quadern';
  d.style.display=show&&tutoVisible?'block':'none';
  b.style.display=show&&!tutoVisible?'block':'none';
  if(!tutoVisible)return;
  var n=practiceTargets.filter(function(x){return x.hit;}).length;
  var all=TUTO.every(function(s){return tutoDone[s.id];});
  var h='<h4 id="tutoHead" style="cursor:pointer;margin:0"><span>❔ '+(all?'Ja saps jugar':'Com es juga')+'</span><span><button id="tutoFold" title="Plega/desplega">'+(tutoFolded?'▸ obre':'▾ plega')+'</button> <button id="tutoX" title="Amaga (H)">✕</button></span></h4>';
  if(tutoFolded){ d.innerHTML=h; return; }
  var compact=window.innerWidth<=560, shown=0;
  TUTO.forEach(function(s){
    // Al mòbil només es veuen els 2 passos pendents següents
    if(compact&&(tutoDone[s.id]||shown>=2))return; shown++;
    var k=s.id==='targets'?('🎯 '+n+'/3'):s.k;
    h+='<div class="r'+(tutoDone[s.id]?' ok':'')+'"><span class="c">'+(tutoDone[s.id]?'✔':'○')+'</span><span class="k">'+k+'</span><span>'+s.t+'</span></div>';
  });
  if(!compact)h+='<div class="nota">🔒 Les portes s\'obren soles quan tots els quadres de la galeria tenen la bombeta verda. '+
     (isTouch?'Més endavant: DINAMITA i BUSSEJA.':'Més endavant: <b>X</b> dinamita · <b>B</b> bussejar. <b>H</b> mostra/amaga aquesta ajuda.')+'</div>';
  d.innerHTML=h;
}
function tutoMark(id){ if(tutoDone[id])return; tutoDone[id]=true; tutoDirty=true; }
var tutoDirty=true, tutoStart=null, tutoYaw=0;
function updateTuto(){
  if(!tutoStart){ tutoStart={x:G.px,z:G.pz}; tutoYaw=G.yaw; }
  if(Math.hypot(G.px-tutoStart.x,G.pz-tutoStart.z)>3)tutoMark('move');
  if(Math.abs(G.yaw-tutoYaw)>0.5)tutoMark('turn');
  if(!G.grounded&&G.vy>4)tutoMark('jump');
  if(G.llum<G.llumMax)tutoMark('light');
  if(G.sonicCd>0)tutoMark('sonic');
  if(G.cablesTotal>0)tutoMark('repair');
  if(G.mode==='quadern')tutoMark('book');
  // En acabar la galeria amb tot après, l'ajuda es plega sola (H la torna a obrir)
  if(!tutoClosed&&gates[0].open&&TUTO.every(function(s){return tutoDone[s.id];})){ tutoClosed=true; tutoVisible=false; tutoDirty=true; }
  if(tutoDirty){ tutoDirty=false; renderTuto(); }
  // Al mòbil no hi ha lloc per a tot: mentre parla la ràdio, l'ajuda s'aparta
  if(window.innerWidth<=560)document.getElementById('tuto').style.visibility=storyEl.style.display==='block'?'hidden':'visible';
}
window.addEventListener('keydown',function(e){
  if(G.mode!=='playing')return;
  if(e.code==='KeyR'){ G.aimTY+=0.12; clampAim(); tutoMark('aim'); }
  if(e.code==='KeyV'){ G.aimTY-=0.12; clampAim(); tutoMark('aim'); }
});

/* ---------------------------------------------------------------------
   4. PERSONATGES REDISSENYATS (low-poly amb més detall, mateixa identitat:
   casc groc, granota blau marí, franges reflectants (Bíblia d'Art))
   --------------------------------------------------------------------- */
function std(col,o){ o=o||{}; o.color=col; if(o.roughness===undefined)o.roughness=0.75; o.flatShading=true; return new THREE.MeshStandardMaterial(o); }
function mesh(geo,mat,x,y,z,parent){ var m=new THREE.Mesh(geo,mat); m.position.set(x||0,y||0,z||0); m.castShadow=true; (parent||scene).add(m); return m; }
var BERNAT={};
(function rebuildBernat(){
  // Treu el model antic (es conserva el focus del casc i el seu objectiu)
  player.children.slice().forEach(function(o){ if(o!==headLamp&&o!==headLamp.target)player.remove(o); });
  var suit=std(0x2f4a8a), pants=std(0x2e3d55,{roughness:0.9}), skin=std(0xe0ac82,{roughness:0.6});
  var vest=std(0x33477a,{roughness:0.6});
  var refl=std(0xe8eef2,{roughness:0.2,metalness:0.6,emissive:0x8899aa,emissiveIntensity:0.5});
  var helmetM=std(0xffd23f,{roughness:0.3,metalness:0.15}), boot=std(0x3b2614,{roughness:0.9}), sole=std(0x161210);
  var glove=std(0x8a6a3c,{roughness:0.9}), belt=std(0x1d1a17,{roughness:0.6}), hair=std(0xcfcac2,{roughness:1});
  var dark=std(0x1a1512), cheek=std(0xd0906a), scarf=std(0xa3241c);
  // Cames (pivot al maluc)
  function leg(sx){
    var g=new THREE.Group(); g.position.set(sx,0.7,0); player.add(g);
    mesh(new THREE.CapsuleGeometry(0.11,0.4,3,8),pants,0,-0.3,0,g);
    mesh(new THREE.BoxGeometry(0.23,0.05,0.25),refl,0,-0.42,0,g);           // franja reflectant
    mesh(new THREE.BoxGeometry(0.22,0.2,0.3),boot,0,-0.6,-0.03,g);
    mesh(new THREE.BoxGeometry(0.24,0.05,0.34),sole,0,-0.68,-0.04,g);
    return g;
  }
  legL=leg(-0.14); legR=leg(0.14);
  // Tors
  mesh(new THREE.CapsuleGeometry(0.27,0.36,4,10),suit,0,1.0,0,player).scale.set(1,1,0.68);
  var v=mesh(new THREE.CylinderGeometry(0.3,0.29,0.42,10),vest,0,1.07,0,player); v.scale.set(1,1,0.72);
  mesh(new THREE.BoxGeometry(0.62,0.05,0.44),refl,0,1.0,0,player);
  mesh(new THREE.BoxGeometry(0.62,0.05,0.44),refl,0,1.18,0,player);
  mesh(new THREE.BoxGeometry(0.6,0.08,0.42),belt,0,0.73,0,player);
  mesh(new THREE.BoxGeometry(0.1,0.08,0.03),std(0xc9a447,{metalness:0.8,roughness:0.3}),0,0.73,-0.21,player); // sivella
  mesh(new THREE.BoxGeometry(0.2,0.16,0.1),dark,0.18,0.78,0.22,player);    // bateria del focus al cinturó
  mesh(new THREE.TorusGeometry(0.13,0.035,6,12),scarf,0,1.36,0,player).rotation.x=Math.PI/2; // mocador
  // Motxilla amb corda
  mesh(new THREE.BoxGeometry(0.42,0.48,0.2),std(0x5a3d22),0,1.02,0.27,player);
  mesh(new THREE.BoxGeometry(0.36,0.14,0.06),std(0x4a3019),0,0.9,0.39,player);
  var rope=mesh(new THREE.TorusGeometry(0.13,0.04,6,14),std(0xc9b17a,{roughness:1}),0,1.34,0.3,player); rope.rotation.x=Math.PI/2.4;
  // Cap
  var headG=new THREE.Group(); headG.position.set(0,1.56,0); player.add(headG); BERNAT.head=headG;
  mesh(new THREE.CylinderGeometry(0.08,0.09,0.1,8),skin,0,-0.15,0,headG);
  var hd=mesh(new THREE.IcosahedronGeometry(0.19,1),skin,0,0.02,0,headG); hd.scale.set(0.95,1.05,0.95);
  [-0.07,0.07].forEach(function(x){
    mesh(new THREE.SphereGeometry(0.028,6,5),std(0xffffff,{roughness:0.3}),x,0.05,-0.165,headG);
    mesh(new THREE.SphereGeometry(0.017,6,5),dark,x,0.05,-0.188,headG);
    mesh(new THREE.BoxGeometry(0.08,0.022,0.03),hair,x,0.11,-0.17,headG).rotation.z=x>0?-0.15:0.15;   // celles
    mesh(new THREE.SphereGeometry(0.035,6,5),cheek,x*1.3,-0.02,-0.15,headG);
    mesh(new THREE.SphereGeometry(0.045,6,5),skin,x*2.6,0.02,0,headG).scale.set(0.5,1,0.8);           // orelles
  });
  mesh(new THREE.ConeGeometry(0.035,0.08,5),skin,0,0.0,-0.2,headG).rotation.x=-Math.PI/2;              // nas
  var must=mesh(new THREE.CapsuleGeometry(0.03,0.13,2,6),hair,0,-0.055,-0.175,headG); must.rotation.z=Math.PI/2;
  mesh(new THREE.BoxGeometry(0.3,0.08,0.18),hair,0,-0.06,0.1,headG);                                  // cabell gris del clatell
  // Casc amb llum
  var hel=mesh(new THREE.SphereGeometry(0.235,14,8,0,Math.PI*2,0,Math.PI/2),helmetM,0,0.12,0,headG); hel.scale.set(1,0.9,1.08);
  mesh(new THREE.CylinderGeometry(0.29,0.29,0.03,16),helmetM,0,0.12,0.02,headG);
  mesh(new THREE.BoxGeometry(0.04,0.05,0.42),helmetM,0,0.33,0,headG);                                 // cresta
  var lampBox=mesh(new THREE.CylinderGeometry(0.06,0.07,0.08,10),dark,0,0.22,-0.24,headG); lampBox.rotation.x=Math.PI/2;
  mesh(new THREE.CircleGeometry(0.05,12),new THREE.MeshStandardMaterial({color:0xfff2b0,emissive:0xffdf80,emissiveIntensity:2.4}),0,0.22,-0.285,headG).rotation.y=Math.PI;
  // Braços (pivot a l'espatlla). armR antic queda com a valor "fantasma" que llegeix l'animació
  function arm(sx){
    var g=new THREE.Group(); g.position.set(sx,1.25,0); player.add(g);
    mesh(new THREE.SphereGeometry(0.1,8,6),suit,0,0,0,g);
    mesh(new THREE.CapsuleGeometry(0.075,0.36,3,8),suit,0,-0.26,0,g);
    mesh(new THREE.BoxGeometry(0.16,0.04,0.16),refl,0,-0.3,0,g);
    mesh(new THREE.SphereGeometry(0.085,8,6),glove,0,-0.5,0,g);
    return g;
  }
  BERNAT.armL=arm(-0.37); BERNAT.armR=arm(0.37);
  armR=new THREE.Object3D();
  // Eina de precisió a la mà dreta, apuntant endavant
  var tool=new THREE.Group(); tool.position.set(0,-0.52,-0.02); BERNAT.armR.add(tool); BERNAT.tool=tool;
  mesh(new THREE.BoxGeometry(0.11,0.14,0.4),MAT.darkMetal,0,0,-0.12,tool);
  mesh(new THREE.BoxGeometry(0.07,0.16,0.08),dark,0,-0.1,0.02,tool);
  var bit=mesh(new THREE.CylinderGeometry(0.025,0.045,0.26,8),MAT.metal,0,0.01,-0.44,tool); bit.rotation.x=Math.PI/2;
  mesh(new THREE.SphereGeometry(0.035,8,8),new THREE.MeshStandardMaterial({color:0x9fe8ff,emissive:0x66ccff,emissiveIntensity:2}),0,0.01,-0.59,tool);
  // Cable de la bateria al casc
  var cab=mesh(new THREE.CylinderGeometry(0.012,0.012,0.75,4),dark,0.15,1.15,0.2,player); cab.rotation.x=0.12;
})();
function animBernat(dt){
  // armR.rotation.x és -0.5 en repòs (i oscil·la caminant): el braç dret apunta endavant
  var sw=armR.rotation.x+0.5;
  BERNAT.armR.rotation.x=1.15+sw*0.5+G.aimY*0.6;
  BERNAT.tool.rotation.x=-1.15-sw*0.5-G.aimY*0.6;
  BERNAT.armL.rotation.x=-legL.rotation.x*0.7;
  BERNAT.armL.rotation.z=-0.08;
  BERNAT.head.rotation.x=G.aimY*0.25;
}

/* ---------- Criatures ---------- */
function glowM(col,em,k){ return new THREE.MeshStandardMaterial({color:col,emissive:em,emissiveIntensity:k||2}); }
/* els models: 91_criatures.js */
function animCreatures(dt){
  enemies.forEach(function(e){
    if(e.legs) e.legs.forEach(function(l){ l.hip.rotation.y=l.base+Math.sin(e.flap*3+l.ph)*0.25; });
    if(e.tail) e.tail.rotation.y=Math.sin(e.flap*2.4)*0.35;
    if(e.gem) e.gem.rotation.y+=dt*1.5;
  });
}

/* ---------------------------------------------------------------------
   Enganxos
   --------------------------------------------------------------------- */
var _uwT2=updateWorld;
updateWorld=function(dt){
  _uwT2(dt);
  if(G.mode!=='playing')return;
  if(G.gateToastT>0)G.gateToastT-=dt; if(G.gateStoryT>0)G.gateStoryT-=dt;
  gateSigns.forEach(function(gs){ gateSignDraw(gs); var on=!gs.gate.open; gs.mesh.visible=on;
    gs.bulbs.forEach(function(b){ b.material.color.setHex(on?0xff4422:0x51ff7a); b.material.emissive.setHex(on?0xff2200:0x22cc44); }); });
  practiceTargets.forEach(function(t){ if(t.hit&&t.g.rotation.y<Math.PI*2)t.g.rotation.y=Math.min(Math.PI*2,t.g.rotation.y+dt*9); });
  animBernat(dt); animCreatures(dt); updateTuto();
};
var _ucT2=updateCamera;
updateCamera=function(dt){
  _ucT2(dt);
  /* El cursor només s'amaga mentre s'apunta amb la fona (el punt de mira el substitueix);
     la resta del temps es veu, per poder arrossegar la vista i tocar botons a l'ordinador. */
  var cur=G.mode==='playing'&&G.aiming?'none':(G.mode==='playing'?'grab':'');
  if(dragLook.active&&G.mode==='playing'&&!G.aiming)cur='grabbing';
  if(renderer.domElement.style.cursor!==cur)renderer.domElement.style.cursor=cur;
};
var _sgT2=startGame;
startGame=function(){ _sgT2(); placeCrosshair(); renderTuto(); };
var _egT2=endGame;
endGame=function(win){ _egT2(win); renderTuto(); };
var _tjT2=toggleJournal;
toggleJournal=function(){ _tjT2(); if(G.mode==='quadern')tutoMark('book'); renderTuto(); };
var _rgT2=resetGame;
resetGame=function(){
  _rgT2();
  G.aimX=0; G.aimY=TUNING.mira.inicialY; G.aimTX=0; G.aimTY=TUNING.mira.inicialY; placeCrosshair();
  G.gateToastT=0; G.gateStoryT=0;
  practiceTargets.forEach(function(t){ t.hit=false; t.g.rotation.y=0; t.face.material.color.setHex(0xffffff); t.face.material.emissive.setHex(0x331a08); });
  gateSigns.forEach(function(gs){ gs.left=-1; gateSignDraw(gs); });
};
placeCrosshair();
