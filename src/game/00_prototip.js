var errBox=document.getElementById('err');
window.onerror=function(m,s,l){errBox.style.display='block';errBox.textContent='Error: '+m+' (línia '+l+')';};

/* ================= AUDIO ================= */
var AC=null;
function audio(){ if(!AC){ try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){} } if(AC&&AC.state==='suspended')AC.resume(); return AC; }
function beep(f0,f1,dur,type,vol,delay){
  var ac=audio(); if(!ac)return;
  var t0=ac.currentTime+(delay||0);
  var o=ac.createOscillator(),g=ac.createGain();
  o.type=type||'square'; o.frequency.setValueAtTime(f0,t0);
  o.frequency.exponentialRampToValueAtTime(Math.max(28,f1),t0+dur);
  g.gain.setValueAtTime(vol||0.1,t0); g.gain.exponentialRampToValueAtTime(0.001,t0+dur);
  o.connect(g); g.connect(ac.destination); o.start(t0); o.stop(t0+dur);
}
function sShoot(){beep(520,170,0.16,'triangle',0.1); beep(900,500,0.05,'square',0.03);}
function sHit(){beep(300,90,0.1,'sawtooth',0.09);}
function sBoom(){beep(160,35,0.45,'sawtooth',0.2); beep(70,28,0.5,'triangle',0.18);}
function sPickup(){beep(660,990,0.12,'sine',0.13); beep(990,1320,0.14,'sine',0.11,0.08);}
function sJump(){beep(240,430,0.12,'sine',0.06);}
function sHurt(){beep(200,70,0.22,'sawtooth',0.15);}
function sSpark(){beep(1200+Math.random()*800,300,0.05,'square',0.025);}
function sFixed(){beep(523,523,0.1,'sine',0.11); beep(659,659,0.1,'sine',0.11,0.11); beep(784,1174,0.26,'sine',0.13,0.22);}
function sSplash(){beep(400+Math.random()*200,120,0.14,'sine',0.05);}
function sDrain(){beep(300,60,1.4,'sine',0.14); beep(180,45,1.6,'triangle',0.1,0.2);}

/* ================= RENDERER / SCENE ================= */
var renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.34;
document.getElementById('app').appendChild(renderer.domElement);

var scene=new THREE.Scene();
scene.background=new THREE.Color(0x070503);
scene.fog=new THREE.FogExp2(0x0a0603,0.015);
var camera=new THREE.PerspectiveCamera(62,window.innerWidth/window.innerHeight,0.1,320);
/* Llum general pujada: la foscor és ambient, no un obstacle per jugar */
scene.add(new THREE.AmbientLight(0x9a7a50,0.9));
scene.add(new THREE.HemisphereLight(0x6b543a,0x1a110a,0.75));

/* ================= MATERIALS ================= */
function rockTexture(base,speck){
  var c=document.createElement('canvas'); c.width=c.height=256; var g=c.getContext('2d');
  g.fillStyle=base; g.fillRect(0,0,256,256);
  for(var i=0;i<2400;i++){ g.fillStyle=speck[Math.floor(Math.random()*speck.length)]; g.globalAlpha=0.1+Math.random()*0.25;
    g.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*3,1+Math.random()*3); }
  g.globalAlpha=0.22; g.strokeStyle='#000';
  for(var j=0;j<8;j++){ g.beginPath(); var x=Math.random()*256; g.moveTo(x,0); g.lineTo(x+(Math.random()*40-20),256); g.stroke(); }
  var t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; return t;
}
var rockTex=rockTexture('#4a3826',['#5d4830','#38281a','#6b543a','#2a1c10']); rockTex.repeat.set(6,2);
var floorTex=rockTexture('#3a2c1e',['#4c3a26','#2a1e12','#5a4630']); floorTex.repeat.set(3,40);
var MAT={
  rock:new THREE.MeshStandardMaterial({map:rockTex,roughness:0.95}),
  floor:new THREE.MeshStandardMaterial({map:floorTex,roughness:1}),
  wood:new THREE.MeshStandardMaterial({color:0x7a5230,roughness:0.85}),
  woodDark:new THREE.MeshStandardMaterial({color:0x54371e,roughness:0.9}),
  metal:new THREE.MeshStandardMaterial({color:0x9aa0a8,roughness:0.4,metalness:0.6}),
  darkMetal:new THREE.MeshStandardMaterial({color:0x3c4046,roughness:0.5,metalness:0.8}),
  gold:new THREE.MeshStandardMaterial({color:0xffc93f,roughness:0.3,metalness:0.55,emissive:0x553d00,emissiveIntensity:0.4}),
  water:new THREE.MeshStandardMaterial({color:0x2e6b8a,roughness:0.15,metalness:0.1,transparent:true,opacity:0.6,emissive:0x0d2f42,emissiveIntensity:0.5})
};
function box(w,h,d,mat,x,y,z,parent){
  var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
  m.position.set(x,y,z); m.castShadow=true; m.receiveShadow=true;
  (parent||scene).add(m); return m;
}

/* ================= FLOORS (galeries, descending) ================= */
var SEG=[
  {flat:true, floor:1, z0:6,   z1:-38,  y:0},
  {flat:false,z0:-38, z1:-46,  y0:0,   y1:-3},
  {flat:true, floor:2, z0:-46, z1:-80,  y:-3},
  {flat:false,z0:-80, z1:-88,  y0:-3,  y1:-6},
  {flat:true, floor:3, z0:-88, z1:-122, y:-6},
  {flat:false,z0:-122,z1:-130, y0:-6,  y1:-9},
  {flat:true, floor:4, z0:-130,z1:-164, y:-9},
  {flat:false,z0:-164,z1:-172, y0:-9,  y1:-12},
  {flat:true, floor:5, z0:-172,z1:-208, y:-12}
];
var FLOOR_INFO=[
  {n:1,name:"Nivell 1 · La galeria de la boca",z0:6,z1:-38},
  {n:2,name:"Nivell 2 · Les trinxeres antigues",z0:-46,z1:-80},
  {n:3,name:"Nivell 3 · Els túnels dels antics",z0:-88,z1:-122},
  {n:4,name:"Nivell 4 · La galeria inundada",z0:-130,z1:-164},
  {n:5,name:"Nivell 5 · La cambra del transformador",z0:-172,z1:-208}
];
function FY(z){
  for(var i=0;i<SEG.length;i++){ var s=SEG[i];
    if(z<=s.z0&&z>=s.z1){ if(s.flat)return s.y; var t=(s.z0-z)/(s.z0-s.z1); return s.y0+(s.y1-s.y0)*t; } }
  return -12;
}
function floorAt(z){ for(var i=0;i<FLOOR_INFO.length;i++){ if(z<=FLOOR_INFO[i].z0&&z>=FLOOR_INFO[i].z1)return FLOOR_INFO[i]; } 
  if(z>-46)return FLOOR_INFO[0]; if(z>-88)return FLOOR_INFO[1]; if(z>-130)return FLOOR_INFO[2]; if(z>-172)return FLOOR_INFO[3]; return FLOOR_INFO[4]; }

/* Build tunnel per segment */
SEG.forEach(function(s){
  var len=Math.abs(s.z0-s.z1), mid=(s.z0+s.z1)/2;
  if(s.flat){
    box(11,0.4,len,MAT.floor,0,s.y-0.2,mid).castShadow=false;
    box(11,0.4,len,MAT.rock,0,s.y+5.8,mid).castShadow=false;
    // walls (floor 3 has chamber gaps)
    if(s.floor===1){
      wallSeg( 5.3,s.y,6,2); wallSeg( 5.3,s.y,-4,-38);
      wallSeg(-5.3,s.y,6,-8); wallSeg(-5.3,s.y,-14,-38);
    } else if(s.floor===3){
      wallSeg( 5.3,s.y,-88,-97); wallSeg( 5.3,s.y,-109,-122);
      wallSeg(-5.3,s.y,-88,-105); wallSeg(-5.3,s.y,-117,-122);
    } else { wallSeg(5.3,s.y,s.z0,s.z1); wallSeg(-5.3,s.y,s.z0,s.z1); }
    // rails
    box(0.12,0.08,len,MAT.metal,-0.8,s.y+0.05,mid).castShadow=false;
    box(0.12,0.08,len,MAT.metal, 0.8,s.y+0.05,mid).castShadow=false;
    for(var sz=s.z0-1; sz>s.z1; sz-=2.4) box(2.2,0.05,0.5,MAT.woodDark,0,s.y+0.02,sz).castShadow=false;
    // cable run along east wall
    box(0.09,0.09,len,new THREE.MeshStandardMaterial({color:0x1c1c20,roughness:0.6}),4.95,s.y+3.1,mid).castShadow=false;
  } else {
    var drop=s.y0-s.y1, rl=Math.sqrt(len*len+drop*drop)+0.8, ang=-Math.atan2(drop,len), my=(s.y0+s.y1)/2;
    var f=box(11,0.4,rl,MAT.floor,0,my-0.2,mid); f.rotation.x=ang; f.castShadow=false;
    var c=box(11,0.4,rl,MAT.rock,0,my+5.8,mid); c.rotation.x=ang; c.castShadow=false;
    [5.3,-5.3].forEach(function(x){ var w=box(1.2,5.8,rl,MAT.rock,x,my+2.9,mid); w.rotation.x=ang; w.castShadow=false; });
  }
});
function wallSeg(x,y,z0,z1){ var len=Math.abs(z1-z0); if(len<=0.1)return; var w=box(1.2,5.8,len,MAT.rock,x,y+2.9,(z0+z1)/2); w.castShadow=false; }
/* Chambers on floor 3 (y=-6) */
(function chambers(){
  var y=-6;
  // A east: x 5.3..14.3, z -97..-109
  box(9.6,0.4,13.2,MAT.floor,9.8,y-0.2,-103).castShadow=false;
  box(9.6,0.4,13.2,MAT.rock,9.8,y+5.8,-103).castShadow=false;
  box(1.2,5.8,13.2,MAT.rock,14.6,y+2.9,-103).castShadow=false;
  box(9.6,5.8,1.2,MAT.rock,9.8,y+2.9,-109.4).castShadow=false;
  box(9.6,5.8,1.2,MAT.rock,9.8,y+2.9,-96.6).castShadow=false;
  // B west: x -14.3..-5.3, z -105..-117
  box(9.6,0.4,13.2,MAT.floor,-9.8,y-0.2,-111).castShadow=false;
  box(9.6,0.4,13.2,MAT.rock,-9.8,y+5.8,-111).castShadow=false;
  box(1.2,5.8,13.2,MAT.rock,-14.6,y+2.9,-111).castShadow=false;
  box(9.6,5.8,1.2,MAT.rock,-9.8,y+2.9,-117.4).castShadow=false;
  box(9.6,5.8,1.2,MAT.rock,-9.8,y+2.9,-104.6).castShadow=false;
})();
/* Support frames */
for(var fz=2; fz>-206; fz-=9){ var fy=FY(fz);
  box(0.35,5.4,0.35,MAT.wood,-4.7,fy+2.7,fz); box(0.35,5.4,0.35,MAT.wood,4.7,fy+2.7,fz);
  box(9.8,0.35,0.35,MAT.wood,0,fy+5.25,fz);
}
/* Scattered rocks + decorative crystals */
var rockGeo=new THREE.DodecahedronGeometry(1,0);
for(var ri=0;ri<80;ri++){ var rz=4-Math.random()*206, rr=new THREE.Mesh(rockGeo,MAT.rock);
  var rside=Math.random()<0.5?-1:1; rr.position.set(rside*(3.6+Math.random()*1.1),FY(rz)+0.15,rz);
  var rs=0.25+Math.random()*0.7; rr.scale.set(rs,rs*0.7,rs); rr.rotation.set(Math.random()*3,Math.random()*3,0);
  rr.castShadow=true; rr.receiveShadow=true; scene.add(rr); }
var crysGeo=new THREE.OctahedronGeometry(0.32);
var crysMat=new THREE.MeshStandardMaterial({color:0x66d9ff,roughness:0.15,emissive:0x1a5a80,emissiveIntensity:0.8,transparent:true,opacity:0.9});
for(var ci=0;ci<30;ci++){ var cz=2-Math.random()*204, cm=new THREE.Mesh(crysGeo,crysMat), cs2=Math.random()<0.5?-1:1;
  cm.position.set(cs2*4.95,FY(cz)+0.5+Math.random()*2.6,cz); cm.scale.y=1.8; cm.rotation.z=cs2*0.5; scene.add(cm); }

/* Flooded gallery (floor 4) water sheet + floor 5 pool */
var water4=box(10.6,0.06,33,MAT.water,0,-9+0.14,-147); water4.castShadow=false;
var pool5=box(10.6,0.06,20,MAT.water.clone(),0,-12+0.14,-192); pool5.castShadow=false;

/* Flooded electrical panel on floor 1 (the discovery) */
(function panel(){
  var g=new THREE.Group(); g.position.set(4.85,1.5,-18); g.rotation.y=-Math.PI/2; scene.add(g);
  box(1.6,2.2,0.25,MAT.darkMetal,0,0,0,g);
  var lampM=new THREE.MeshStandardMaterial({color:0xff4444,emissive:0xff2222,emissiveIntensity:1.4});
  var l=new THREE.Mesh(new THREE.SphereGeometry(0.09,8,8),lampM); l.position.set(-0.5,0.8,0.18); g.add(l);
  var l2=l.clone(); l2.position.x=0.5; g.add(l2);
  box(1.2,0.5,0.1,new THREE.MeshStandardMaterial({color:0xd8d2c2,roughness:0.8}),0,-0.5,0.16,g);
})();

/* Transformer + the TAP on floor 5 */
var transformer=new THREE.Group(); transformer.position.set(0,-12,-203); scene.add(transformer);
box(3.6,3.2,1.8,MAT.darkMetal,0,1.6,0,transformer);
for(var ti=-1;ti<=1;ti++){ var coil=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,2.2,12),MAT.metal);
  coil.position.set(ti*1.2,1.6,1.15); coil.castShadow=true; transformer.add(coil);
  var ins=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.18,0.7,8),new THREE.MeshStandardMaterial({color:0xb03a2a,roughness:0.5}));
  ins.position.set(ti*1.2,3.5,0); transformer.add(ins); }
var transfLampMat=new THREE.MeshStandardMaterial({color:0xff4444,emissive:0xff2222,emissiveIntensity:1.2});
var transfLamp=new THREE.Mesh(new THREE.SphereGeometry(0.13,10,10),transfLampMat);
transfLamp.position.set(0,3.1,1.0); transformer.add(transfLamp);
/* The tap: big red valve wheel on a drain pipe, west side */
var tapGroup=new THREE.Group(); tapGroup.position.set(-3.6,-12,-196); scene.add(tapGroup);
var pipe=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,2.6,12),MAT.metal);
pipe.rotation.z=Math.PI/2; pipe.position.set(-0.6,0.7,0); pipe.castShadow=true; tapGroup.add(pipe);
var wheelMat=new THREE.MeshStandardMaterial({color:0xc22e22,roughness:0.45,metalness:0.4});
var wheel=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.09,10,24),wheelMat);
wheel.rotation.y=Math.PI/2; wheel.position.set(0.35,1.5,0); wheel.castShadow=true; tapGroup.add(wheel);
for(var sp=0;sp<3;sp++){ var spoke=box(0.08,1.0,0.08,wheelMat,0.35,1.5,0,tapGroup); spoke.rotation.x=sp*Math.PI/3; }
box(0.5,1.1,0.5,MAT.darkMetal,0.35,0.55,0,tapGroup);

/* Walkable areas */
var WALK=[
  {x0:-4.6,x1:4.6,z0:6,z1:-208},
  {x0:4.6,x1:14.0,z0:-97.5,z1:-108.5},
  {x0:-14.0,x1:-4.6,z0:-105.5,z1:-116.5}
];
function inWalk(x,z){ for(var i=0;i<WALK.length;i++){var w=WALK[i]; if(x>=w.x0&&x<=w.x1&&z<=w.z0&&z>=w.z1)return true;} return false; }

/* Gates at the end of floors 1-4 */
var gates=[];
function makeGate(z){
  var y=FY(z), g=new THREE.Group(); g.position.set(0,y,z); scene.add(g);
  var dm=new THREE.MeshStandardMaterial({color:0x6b4a26,roughness:0.8});
  var d1=box(4.5,4.8,0.3,dm,-2.3,2.4,0,g), d2=box(4.5,4.8,0.3,dm,2.3,2.4,0,g);
  box(9.4,0.5,0.4,MAT.woodDark,0,5.0,0,g);
  var gate={group:g,z:z,open:false,d1:d1,d2:d2}; gates.push(gate); return gate;
}
makeGate(-38); makeGate(-80); makeGate(-122); makeGate(-164);
function gateAt(pz){ for(var i=0;i<gates.length;i++){ var g=gates[i]; if(!g.open&&Math.abs(pz-g.z)<0.8)return g; } return null; }

/* Lanterns (light up as cables near them are repaired) */
var zoneLights=[];
function makeLantern(x,z){
  var y=FY(z), g=new THREE.Group(); g.position.set(x,y+3.4,z); scene.add(g);
  var lampMat=new THREE.MeshStandardMaterial({color:0xffca66,emissive:0xffa726,emissiveIntensity:0.5,roughness:0.4});
  var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.14,10,10),lampMat); g.add(lamp);
  zoneLights.push({mat:lampMat,z:z,x:x,y:y,on:false});
}
for(var lz=-2; lz>-206; lz-=8) makeLantern(lz%16===0?-4.95:4.95,lz);
makeLantern(13.9,-103); makeLantern(-13.9,-111); makeLantern(0,-200);
/* Shared pool of real lights assigned to the nearest lit lanterns */
var zonePool=[];
for(var zpi=0;zpi<5;zpi++){ var zpl=new THREE.PointLight(0xffb45e,0,19,1.8); scene.add(zpl); zonePool.push(zpl); }

/* ================= CABLE REPAIR POINTS ================= */
var cablePoints=[];
function makeCable(floor,x,z,label){
  var y=FY(z), g=new THREE.Group(); g.position.set(x,y,z); scene.add(g);
  var side=x>0?1:-1; if(Math.abs(x)>6) side=x>0?1:-1;
  box(0.3,2.4,0.3,MAT.wood,0,1.2,0,g);
  var panelM=new THREE.MeshStandardMaterial({color:0xb03024,emissive:0x661108,emissiveIntensity:0.7,roughness:0.5,metalness:0.4}); /* vermell: no funciona */
  box(0.62,0.8,0.3,panelM,-side*0.1,1.7,0,g);
  var bulbM=new THREE.MeshStandardMaterial({color:0xff4444,emissive:0xff2222,emissiveIntensity:1.6});
  var bulb=new THREE.Mesh(new THREE.SphereGeometry(0.15,10,10),bulbM); bulb.position.set(-side*0.1,2.25,0); g.add(bulb);
  // dangling broken cable ends
  var cm1=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.8,6),new THREE.MeshStandardMaterial({color:0x15151a,roughness:0.6}));
  cm1.position.set(-side*0.1,1.15,0.15); cm1.rotation.x=0.5; g.add(cm1);
  var cp={floor:floor,x:x,z:z,y:y,label:label,done:false,group:g,bulbMat:bulbM,panelMat:panelM,sparkT:0};
  cablePoints.push(cp); return cp;
}
makeCable(1, 4.55,-14,"Cable de la galeria");
makeCable(1,-4.55,-30,"Cable de la galeria");
makeCable(2,-4.55,-56,"Cable de les trinxeres");
makeCable(2, 4.55,-73,"Cable de les trinxeres");
makeCable(3, 4.55,-93,"Cable dels túnels");
makeCable(3, 13.6,-103,"Cable del túnel amagat");
makeCable(4,-4.55,-140,"Cable de la galeria inundada");
makeCable(4, 4.55,-157,"Cable de la galeria inundada");
makeCable(5, 4.55,-188,"Cable del transformador");
var tapPoint={kind:'tap',x:-3.3,z:-196,y:-12,done:false,label:"EL TAP · la vàlvula del fons"};

/* ================= PLAYER ================= */
var player=new THREE.Group();
var legL,legR,armR,headLamp;
(function buildPlayer(){
  var suit=new THREE.MeshStandardMaterial({color:0xb3541e,roughness:0.8});
  var pants=new THREE.MeshStandardMaterial({color:0x2e3d55,roughness:0.9});
  var skin=new THREE.MeshStandardMaterial({color:0xe0ac82,roughness:0.65});
  var vest=new THREE.MeshStandardMaterial({color:0xf2c230,roughness:0.55,emissive:0x664d00,emissiveIntensity:0.35});
  var helmetM=new THREE.MeshStandardMaterial({color:0xf7b500,roughness:0.35,metalness:0.15});
  legL=box(0.2,0.62,0.24,pants,-0.15,0.31,0,player);
  legR=box(0.2,0.62,0.24,pants, 0.15,0.31,0,player);
  box(0.24,0.12,0.3,MAT.darkMetal,-0.15,0.06,0.03,player);
  box(0.24,0.12,0.3,MAT.darkMetal, 0.15,0.06,0.03,player);
  box(0.58,0.66,0.34,suit,0,0.95,0,player);                 // torso (back faces +Z camera)
  box(0.6,0.2,0.36,vest,0,1.12,0,player);                   // reflective vest band
  box(0.16,0.55,0.2,suit,-0.38,0.98,0,player);              // left arm
  armR=box(0.16,0.55,0.2,suit,0.38,0.98,-0.1,player);       // right arm holding tool forward
  var head=box(0.34,0.36,0.34,skin,0,1.5,0,player);
  var helm=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.26,0.16,14),helmetM);
  helm.position.set(0,1.72,0); helm.castShadow=true; player.add(helm);
  box(0.52,0.05,0.52,helmetM,0,1.65,0,player);              // helmet brim
  var lampM=new THREE.MeshStandardMaterial({color:0xfff2b0,emissive:0xffdf80,emissiveIntensity:2.2});
  var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.06,8,8),lampM);
  lamp.position.set(0,1.7,-0.24); player.add(lamp);
  box(0.44,0.5,0.18,MAT.woodDark,0,1.0,0.28,player);        // backpack
  // precision tool (drill/driver) held forward -Z
  var tool=new THREE.Group(); tool.position.set(0.38,0.82,-0.3); player.add(tool);
  box(0.12,0.16,0.42,MAT.darkMetal,0,0,0,tool);
  var bit=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.05,0.3,8),MAT.metal);
  bit.rotation.x=Math.PI/2; bit.position.set(0,0.02,-0.34); tool.add(bit);
  var glow=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,8),new THREE.MeshStandardMaterial({color:0x9fe8ff,emissive:0x66ccff,emissiveIntensity:2}));
  glow.position.set(0,0.02,-0.5); tool.add(glow);
  headLamp=new THREE.SpotLight(0xffe6b0,2.4,46,0.66,0.45,1.2);
  headLamp.position.set(0,1.7,0); player.add(headLamp);
  headLamp.target.position.set(0,1.0,-8); player.add(headLamp.target);
  player.traverse(function(o){ if(o.isMesh)o.castShadow=true; });
  scene.add(player);
})();

/* ================= GAME STATE ================= */
var G={mode:'intro', health:100, score:0, kills:0, treasures:0, cablesTotal:0,
  px:0, pz:3, py:0, vy:0, yaw:0, grounded:true, fireCd:0, hurtCd:0, walkT:0,
  curFloor:1, tapDone:false, endShown:false, shake:0, splashT:0};
var dyn=new THREE.Group(); scene.add(dyn);
var enemies=[], treasures=[], particles=[], fallRocks=[], warnings=[], tracers=[];
var spawnMarks=[];
/* Inici tranquil: cap criatura a l'entrada ni a tot la galeria, perquè el jugador
   aprengui a moure's, saltar i disparar sense perill. Els animals apareixen
   a partir de la galeria, quan ja sap jugar. */
var SPAWNS=[-52,-62,-70,-92,-100,-112,-118,-136,-146,-154,-160,-180,-190,-198];
SPAWNS.forEach(function(z){ spawnMarks.push({z:z,done:false}); });

/* ================= PARTICLES ================= */
var partGeo=new THREE.SphereGeometry(0.06,6,6);
function burst(x,y,z,color,n,speed,life,grav,scale){
  for(var i=0;i<n;i++){
    var m=new THREE.Mesh(partGeo,new THREE.MeshBasicMaterial({color:color,transparent:true}));
    if(scale)m.scale.setScalar(scale);
    m.position.set(x,y,z); dyn.add(m);
    particles.push({m:m,vx:(Math.random()-0.5)*speed,vy:Math.random()*speed*0.8,vz:(Math.random()-0.5)*speed,
      life:(life||0.6)*(0.6+Math.random()*0.7),t:0,grav:(grav===undefined?6:grav)});
  }
}
function updateParticles(dt){
  for(var i=particles.length-1;i>=0;i--){ var p=particles[i]; p.t+=dt;
    if(p.t>=p.life){ dyn.remove(p.m); p.m.material.dispose(); particles.splice(i,1); continue; }
    p.vy-=p.grav*dt; p.m.position.x+=p.vx*dt; p.m.position.y+=p.vy*dt; p.m.position.z+=p.vz*dt;
    p.m.material.opacity=1-p.t/p.life;
  }
}

/* ================= ENEMIES (strange mine creatures — never people) ================= */
function tagTargets(group,ent){ group.traverse(function(o){ if(o.isMesh){o.userData.ent=ent;} }); }
function makeBat(x,z){
  var g=new THREE.Group(); var y=FY(z);
  var bodyM=new THREE.MeshStandardMaterial({color:0x3a2b4d,roughness:0.8});
  var body=new THREE.Mesh(new THREE.SphereGeometry(0.3,10,10),bodyM); body.scale.set(1,0.85,1.25); g.add(body);
  var eyeM=new THREE.MeshStandardMaterial({color:0xffdd55,emissive:0xffbb00,emissiveIntensity:2});
  [-0.11,0.11].forEach(function(ex){ var e=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,6),eyeM); e.position.set(ex,0.08,-0.26); g.add(e); });
  var wingM=new THREE.MeshStandardMaterial({color:0x55406e,roughness:0.9,side:THREE.DoubleSide});
  var wgeo=new THREE.PlaneGeometry(0.85,0.4);
  var wl=new THREE.Mesh(wgeo,wingM); wl.position.set(-0.6,0.12,0); g.add(wl);
  var wr=new THREE.Mesh(wgeo,wingM); wr.position.set(0.6,0.12,0); g.add(wr);
  g.position.set(x,y+2.3,z); dyn.add(g);
  var e={kind:'bat',g:g,hp:1,speed:2.6,dmg:8,x:x,z:z,flap:Math.random()*6,atkCd:0,wl:wl,wr:wr,score:100};
  tagTargets(g,e); enemies.push(e); return e;
}
function makeSpider(x,z){
  var g=new THREE.Group(); var y=FY(z);
  var bodyM=new THREE.MeshStandardMaterial({color:0x241a20,roughness:0.7});
  var body=new THREE.Mesh(new THREE.SphereGeometry(0.34,10,10),bodyM); body.scale.set(1,0.75,1.2); body.position.y=0.42; g.add(body);
  var head2=new THREE.Mesh(new THREE.SphereGeometry(0.2,8,8),bodyM); head2.position.set(0,0.38,-0.38); g.add(head2);
  var eyeM=new THREE.MeshStandardMaterial({color:0xff5545,emissive:0xdd2211,emissiveIntensity:2});
  [-0.08,0.08].forEach(function(ex){ var e2=new THREE.Mesh(new THREE.SphereGeometry(0.04,6,6),eyeM); e2.position.set(ex,0.46,-0.55); g.add(e2); });
  var legM=new THREE.MeshStandardMaterial({color:0x171216,roughness:0.9});
  for(var i=0;i<4;i++){ [-1,1].forEach(function(sd){
    var leg=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.02,0.62,5),legM);
    leg.position.set(sd*0.36,0.28,-0.24+i*0.17); leg.rotation.z=sd*0.8; g.add(leg); }); }
  var spot=new THREE.Mesh(new THREE.SphereGeometry(0.12,8,8),new THREE.MeshStandardMaterial({color:0x7ee06b,emissive:0x2a7a1a,emissiveIntensity:0.9}));
  spot.position.set(0,0.68,0.12); g.add(spot);
  g.position.set(x,y,z); dyn.add(g);
  var e={kind:'spider',g:g,hp:2,speed:3.1,dmg:10,x:x,z:z,flap:Math.random()*6,atkCd:0,score:150};
  tagTargets(g,e); enemies.push(e); return e;
}
function makeBeetle(x,z){
  var g=new THREE.Group(); var y=FY(z);
  var shellM=new THREE.MeshStandardMaterial({color:0x5d4a33,roughness:0.55,metalness:0.35});
  var shell=new THREE.Mesh(new THREE.SphereGeometry(0.5,12,10),shellM); shell.scale.set(1,0.72,1.25); shell.position.y=0.42; g.add(shell);
  var hornM=new THREE.MeshStandardMaterial({color:0xd8cfc0,roughness:0.5});
  var horn=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.5,8),hornM); horn.rotation.x=-1.1; horn.position.set(0,0.5,-0.62); g.add(horn);
  var eyeM=new THREE.MeshStandardMaterial({color:0x7ee0ff,emissive:0x2299cc,emissiveIntensity:2});
  [-0.16,0.16].forEach(function(ex){ var e3=new THREE.Mesh(new THREE.SphereGeometry(0.05,6,6),eyeM); e3.position.set(ex,0.5,-0.5); g.add(e3); });
  var gem=new THREE.Mesh(new THREE.OctahedronGeometry(0.14),new THREE.MeshStandardMaterial({color:0xff77cc,emissive:0xaa2277,emissiveIntensity:1.2,roughness:0.2}));
  gem.position.set(0,0.85,0.1); g.add(gem);
  g.position.set(x,y,z); dyn.add(g);
  var e={kind:'beetle',g:g,hp:3,speed:1.7,dmg:14,x:x,z:z,flap:0,atkCd:0,score:250};
  tagTargets(g,e); enemies.push(e); return e;
}
function spawnFor(z){
  var x=(Math.random()*6.4-3.2);
  var r=Math.random();
  var fl=floorAt(z).n;
  if(r<0.36) makeBat(x,z);
  else if(r<0.7) makeSpider(x,z);
  else makeBeetle(x,z);
  if(fl>=3&&Math.random()<0.5) makeBat(-x,z-3);
  if(fl>=4&&Math.random()<0.4) makeSpider(-x*0.7,z-4);
}

/* ================= TREASURES (secondary, hidden) ================= */
function makeTreasure(x,z,kind){
  var y=FY(z), g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  if(kind==='chest'){
    box(0.72,0.42,0.5,MAT.woodDark,0,0.21,0,g);
    var lid=box(0.72,0.2,0.5,MAT.wood,0,0.5,0,g); lid.rotation.x=-0.25;
    box(0.76,0.08,0.54,MAT.gold,0,0.42,0,g);
    burst(0,0,0,0,0,0,0); // no-op keep structure
    var glow=new THREE.Mesh(new THREE.SphereGeometry(0.16,8,8),new THREE.MeshStandardMaterial({color:0xffe27a,emissive:0xffbf3f,emissiveIntensity:1.6}));
    glow.position.set(0,0.55,0); g.add(glow);
  } else {
    var cols={ruby:0xff4466,emerald:0x3fe08a,sapphire:0x4d9fff};
    var gm=new THREE.Mesh(new THREE.OctahedronGeometry(0.3),new THREE.MeshStandardMaterial({color:cols[kind]||0xffd23f,roughness:0.15,emissive:cols[kind]||0xffd23f,emissiveIntensity:0.55}));
    gm.position.y=0.55; gm.scale.y=1.5; g.add(gm);
    var ring=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.03,8,24),MAT.gold);
    ring.rotation.x=Math.PI/2; ring.position.y=0.06; g.add(ring);
  }
  var t={g:g,x:x,z:z,taken:false,bob:Math.random()*6};
  treasures.push(t); return t;
}
makeTreasure(-3.9,-21,'ruby');
makeTreasure(3.9,-49,'chest');
makeTreasure(-2.8,-66,'emerald');
makeTreasure(12.6,-107,'chest');
makeTreasure(-12.6,-114,'sapphire');
makeTreasure(3.9,-120,'ruby');
makeTreasure(-3.9,-149,'chest');
makeTreasure(2.5,-183,'emerald');

/* ================= EXPLOSIVE CRYSTALS (shootable) ================= */
var boomCrystals=[];
function makeBoom(x,z){
  var y=FY(z), g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  var base=new THREE.Mesh(rockGeo,MAT.rock); base.scale.set(0.55,0.4,0.55); base.position.y=0.15; g.add(base);
  var cm=new THREE.Mesh(new THREE.OctahedronGeometry(0.42),new THREE.MeshStandardMaterial({color:0xff6a2a,emissive:0xcc3300,emissiveIntensity:1.1,roughness:0.25}));
  cm.position.y=0.75; cm.scale.y=1.6; g.add(cm);
  var b={kind:'boom',g:g,x:x,z:z,dead:false};
  tagTargets(g,b); boomCrystals.push(b); return b;
}
makeBoom(3.6,-27); makeBoom(-3.6,-60); makeBoom(3.6,-99); makeBoom(-3.6,-143); makeBoom(3.4,-176);

/* ================= BARRICADES (shootable planks) ================= */
var barricades=[];
function makeBarricade(x,z,alongX){
  var y=FY(z), g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  var w=alongX?3.2:0.25, d=alongX?0.25:3.2;
  for(var i=0;i<3;i++){ var p=box(w,0.5,d,MAT.wood,0,0.35+i*0.55,0,g); p.rotation.z=(i-1)*0.04; }
  box(alongX?0.3:0.25,2.0,alongX?0.25:0.3,MAT.woodDark,alongX?-1.4:0,1.0,alongX?0:-1.4,g);
  box(alongX?0.3:0.25,2.0,alongX?0.25:0.3,MAT.woodDark,alongX?1.4:0,1.0,alongX?0:1.4,g);
  var b={kind:'plank',g:g,x:x,z:z,hp:2,dead:false,
    rect: alongX? {x0:x-1.7,x1:x+1.7,z0:z+0.45,z1:z-0.45} : {x0:x+0.45,x1:x-0.45,z0:z-1.7,z1:z+1.7}};
  if(b.rect.x0>b.rect.x1){var tx=b.rect.x0;b.rect.x0=b.rect.x1;b.rect.x1=tx;}
  if(b.rect.z1>b.rect.z0){var tz=b.rect.z0;b.rect.z0=b.rect.z1;b.rect.z1=tz;}
  tagTargets(g,b); barricades.push(b); return b;
}
makeBarricade(4.55,-103,false);   // hidden tunnel A entrance
makeBarricade(-4.55,-111,false);  // hidden tunnel B entrance
makeBarricade(-2.6,-64,true);     // trench floor barricade (walk around or shoot)

/* ================= TRAPS: pits/trenches, spikes ================= */
var pits=[
  {x0:-4.6,x1:-0.4,z0:-24,z1:-26.6,label:'forat',plank:{x0:-4.55,x1:-3.35}},
  {x0:-4.6,x1:1.6,z0:-57,z1:-60.4,label:'trinxera',plank:{x0:0.45,x1:1.65}},
  {x0:-1.6,x1:4.6,z0:-67,z1:-70.4,label:'trinxera',plank:{x0:-1.65,x1:-0.45}},
  {x0:-14.0,x1:-11.4,z0:-109,z1:-111.6,label:'forat',plank:{x0:-12.55,x1:-11.35}},
  {x0:-0.6,x1:4.6,z0:-145,z1:-147.6,label:'forat sota l\'aigua',plank:{x0:-0.65,x1:0.55}},
  {x0:-4.6,x1:0.2,z0:-180,z1:-182.6,label:'forat',plank:{x0:-0.85,x1:0.25}}
];
pits.forEach(function(p){
  var y=FY((p.z0+p.z1)/2);
  var hole=box(p.x1-p.x0,0.06,p.z0-p.z1,new THREE.MeshBasicMaterial({color:0x020202}),(p.x0+p.x1)/2,y+0.03,(p.z0+p.z1)/2);
  hole.castShadow=false; hole.receiveShadow=false;
  // wooden plank crossing: a safe walkway over every pit/trench
  if(p.plank){ var pw=p.plank.x1-p.plank.x0, pz2=(p.z0+p.z1)/2;
    var pl=box(pw,0.09,(p.z0-p.z1)+0.7,MAT.wood,(p.plank.x0+p.plank.x1)/2,y+0.07,pz2);
    pl.castShadow=false;
    box(pw*0.92,0.05,0.28,MAT.woodDark,(p.plank.x0+p.plank.x1)/2,y+0.13,p.z0-0.1).castShadow=false;
    box(pw*0.92,0.05,0.28,MAT.woodDark,(p.plank.x0+p.plank.x1)/2,y+0.13,p.z1+0.1).castShadow=false; }
  // jagged rim rocks
  for(var i=0;i<5;i++){ var rk=new THREE.Mesh(rockGeo,MAT.rock);
    rk.position.set(p.x0+Math.random()*(p.x1-p.x0),y+0.08,Math.random()<0.5?p.z0+0.15:p.z1-0.15);
    rk.scale.setScalar(0.16+Math.random()*0.15); rk.castShadow=true; scene.add(rk); }
});
var spikes=[];
function makeSpike(x,z){
  var y=FY(z), g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  box(1.5,0.08,1.5,MAT.darkMetal,0,0.04,0,g);
  var tips=new THREE.Group(); g.add(tips);
  var tipM=new THREE.MeshStandardMaterial({color:0xc8ccd2,roughness:0.3,metalness:0.9});
  for(var ix=-0.45;ix<=0.45;ix+=0.45) for(var iz=-0.45;iz<=0.45;iz+=0.45){
    var cone=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.55,6),tipM);
    cone.position.set(ix,0.28,iz); tips.add(cone); }
  tips.position.y=-0.5;
  var s={g:g,tips:tips,x:x,z:z,phase:Math.random()*2.6};
  spikes.push(s); return s;
}
makeSpike(1.8,-33); makeSpike(-1.8,-53); makeSpike(0.5,-76); makeSpike(-2.2,-95);
makeSpike(2.0,-138); makeSpike(-0.8,-160); makeSpike(1.6,-186);

/* Falling-rock trap trigger lines */
var rockTraps=[{z:-20,done:false},{z:-50,done:false},{z:-90,done:false},{z:-133,done:false},{z:-175,done:false}];

/* ================= INPUT ================= */
var keys={}, touch={up:0,down:0,left:0,right:0,shoot:0,jump:0,repair:0};
var jumpQueued=false;
window.addEventListener('keydown',function(e){
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].indexOf(e.code)>=0)e.preventDefault();
  keys[e.code]=true;
  if(e.code==='Space')jumpQueued=true;
  if(G.mode==='intro'&&(e.code==='Enter'||e.code==='Space'))startGame();
});
window.addEventListener('keyup',function(e){ keys[e.code]=false; });
function bindBtn(id,prop){
  var el=document.getElementById(id);
  function on(e){ e.preventDefault(); audio(); touch[prop]=1; if(prop==='jump')jumpQueued=true; }
  function off(e){ e.preventDefault(); touch[prop]=0; }
  el.addEventListener('pointerdown',on); el.addEventListener('pointerup',off);
  el.addEventListener('pointerleave',off); el.addEventListener('pointercancel',off);
}
/* Els 4 botons de direcció s'han substituït pel joystick circular (80) */
bindBtn('btnShoot','shoot'); bindBtn('btnJump','jump'); bindBtn('btnRepair','repair');
/* drag to look + tap canvas to shoot */
var dragLook={active:false,lx:0,moved:0};
renderer.domElement.addEventListener('pointerdown',function(e){ if(e.pointerType!=='mouse')return; dragLook.active=true; dragLook.lx=e.clientX; dragLook.moved=0; });
window.addEventListener('pointermove',function(e){
  if(!dragLook.active||G.mode!=='playing')return;
  var dx=e.clientX-dragLook.lx; dragLook.lx=e.clientX; dragLook.moved+=Math.abs(dx);
  G.yaw-=dx*0.005;
});
window.addEventListener('pointerup',function(e){
  if(dragLook.active&&dragLook.moved<6&&G.mode==='playing'&&e.target===renderer.domElement) tryShoot();
  dragLook.active=false;
});

/* ================= STORY ================= */
var storyEl=document.getElementById('story'), storyQ=[], storyTimer=0;
function story(who,title,text,dur){
  storyQ.push({who:who,title:title,text:text,dur:dur||5});
}
function updateStory(dt){
  if(storyTimer>0){ storyTimer-=dt; if(storyTimer<=0)storyEl.style.display='none'; return; }
  if(storyQ.length){
    var s=storyQ.shift();
    document.getElementById('storyWho').textContent=s.who;
    document.getElementById('storyTitle').textContent=s.title;
    document.getElementById('storyText').textContent=s.text;
    storyEl.style.display='block'; storyTimer=s.dur;
  }
}
var BEATS={discover:false,f2:false,f3:false,f4:false,f5:false,tapHint:false};
function checkBeats(){
  if(!BEATS.discover&&G.pz<-15){ BEATS.discover=true;
    story('En Bernat','El quadre elèctric, negat','El quadre fumeja dins un bassal. L\'aigua puja de baix… hauré de baixar els les galeries fins al tap.',6); }
  if(!BEATS.f2&&G.pz<-46){ BEATS.f2=true;
    story('Ràdio · Marta','Les trinxeres','Bernat, entres a les trinxeres antigues. Són fondes: busca els taulons o enganxa\'t a la tirolina.',5.5);
    story('Ràdio · Marta','Fauna subterrània','Alerta amb les aranyes i els ratpenats: amb el tret sònic els espantaràs sense fer-los mal. Fugen i s\'amagen.',5.5); }
  if(!BEATS.f3&&G.pz<-88){ BEATS.f3=true;
    story('Ràdio · Marta','Túnels amagats','Els plànols antics marquen túnels amagats darrere els taulons vells. Obre pas amb pedres o amb dinamita.',5.5); }
  if(!BEATS.f4&&G.pz<-130){ BEATS.f4=true;
    story('En Bernat','La galeria negada','Aigua fins als turmells i passos de tuneladora estrets. Sort de les cuques de llum.',5.5); }
  if(!BEATS.f5&&G.pz<-172){ BEATS.f5=true;
    story('En Bernat','La cambra del transformador','El transformador escup espurnes dins l\'aigua. I allà a la paret: la vàlvula vermella. El tap!',6); }
  /* Closed-gate hint: say why the door will not open and what is missing */
  gates.forEach(function(g){ if(g.open)return; var gk='gate'+g.z;
    if(!BEATS[gk]&&Math.abs(G.pz-g.z)<3.4&&Math.abs(G.px)<4.7){ BEATS[gk]=true;
      var fi=floorAt(g.z+2), fc=floorCables(fi.n), left=fc.filter(function(c){return !c.done;}).length;
      if(left>0)story('En Bernat','La porta de la galeria '+(fi.n+1)+' no s\'obre','Sense llum, la porta no es mou. Em falten '+left+(left===1?' cable':' cables')+' per reparar en aquesta galeria: els quadres són als pals de les parets, amb la bombeta vermella encesa.',6.5); } });
}

/* ================= HUD ================= */
var elScore=document.getElementById('score'), elTreas=document.getElementById('treasures'),
    elKills=document.getElementById('kills'), elHealth=document.getElementById('healthBar'),
    elLevel=document.getElementById('levelName'), elPips=document.getElementById('cablePips'),
    elCount=document.getElementById('cableCount'), elDepth=document.getElementById('depth'),
    elObj=document.getElementById('objective'), elObjText=document.getElementById('objectiveText'),
    elRepWrap=document.getElementById('repairWrap'), elRepBar=document.getElementById('repairBar'),
    elBtnRepair=document.getElementById('btnRepair'), elDmg=document.getElementById('dmg');
function floorCables(n){ return cablePoints.filter(function(c){return c.floor===n;}); }
function updateHUD(){
  elScore.textContent=G.score; elKills.textContent=G.kills;
  elTreas.textContent=G.treasures+'/8';
  elHealth.style.width=Math.max(0,G.health)+'%';
  var fi=floorAt(G.pz); G.curFloor=fi.n;
  elLevel.textContent=fi.name;
  elDepth.textContent='Profunditat · '+fi.n+' de 5 · '+(Math.round(-G.py*1))+' m sota la boca';
  var fc=floorCables(fi.n), done=fc.filter(function(c){return c.done;}).length;
  var pips=''; fc.forEach(function(c){ pips+='<span class="'+(c.done?'pipOn':'pipOff')+'">●</span>'; });
  elPips.innerHTML=pips; elCount.textContent=done+'/'+fc.length;
}

/* ================= DAMAGE / SCORE ================= */
function hurtPlayer(dmg){
  if(G.mode!=='playing'||G.hurtCd>0)return;
  G.health-=dmg; G.hurtCd=0.7; G.shake=Math.min(0.5,G.shake+0.28);
  elDmg.style.opacity='1'; setTimeout(function(){elDmg.style.opacity='0';},130);
  sHurt(); updateHUD();
  if(G.health<=0){ G.health=0; endGame(false); }
}
function addScore(n){ G.score+=n; updateHUD(); }

/* ================= SHOOTING ================= */
var raycaster=new THREE.Raycaster(); raycaster.far=70;
var muzzle=new THREE.Vector3();
function tryShoot(){
  if(G.mode!=='playing'||G.fireCd>0)return;
  G.fireCd=0.18; sShoot();
  /* Pedra petita: surt de la mà d'en Bernat cap on hi ha la mira */
  raycaster.setFromCamera({x:0,y:0},camera);
  var targets=[];
  enemies.forEach(function(e){ e.g.traverse(function(o){ if(o.isMesh)targets.push(o); }); });
  boomCrystals.forEach(function(b){ if(!b.dead)b.g.traverse(function(o){ if(o.isMesh)targets.push(o); }); });
  barricades.forEach(function(b){ if(!b.dead)b.g.traverse(function(o){ if(o.isMesh)targets.push(o); }); });
  fallRocks.forEach(function(r){ targets.push(r.m); });
  var hits=raycaster.intersectObjects(targets,false);
  // La pedra vola fins al punt de mira (amb una mica d'arc)
  var from=new THREE.Vector3(G.px-Math.sin(G.yaw)*0.45,G.py+1.45,G.pz-Math.cos(G.yaw)*0.45);
  var dir=new THREE.Vector3(); dir.copy(raycaster.ray.direction);
  var to=camera.position.clone().add(dir.clone().multiplyScalar(40));
  if(hits.length) to.copy(hits[0].point);
  var pedra=new THREE.Mesh(new THREE.DodecahedronGeometry(0.14,0),
    new THREE.MeshStandardMaterial({color:0x8a7a66,roughness:0.95,flatShading:true}));
  pedra.position.copy(from); pedra.castShadow=true; scene.add(pedra);
  tracers.push({m:pedra,from:from,to:to,t:0,dur:Math.max(0.08,from.distanceTo(to)/30)});
  if(!hits.length)return;
  var ent=hits[0].object.userData.ent; var pt=hits[0].point;
  if(!ent){ // fall rock mesh has ent set directly
    for(var i=0;i<fallRocks.length;i++) if(fallRocks[i].m===hits[0].object){ destroyFallRock(i,true); return; }
    return;
  }
  if(ent.kind==='rock'){
    for(var ri2=0;ri2<fallRocks.length;ri2++) if(fallRocks[ri2].m===hits[0].object){ destroyFallRock(ri2,true); return; }
    return;
  }
  if(ent.kind==='rockwall'){
    burst(pt.x,pt.y,pt.z,0xc9b18a,8,3,0.4,7); sHit();
    if(!G.rockHint){ G.rockHint=true;
      story('En Bernat','Roca massa dura','Les pedres hi reboten: aquesta paret esquerdada només la obrirà una bona explosió de dinamita. En vaig veure cartutxos pel túnel amagat…',5.5); }
    return;
  }
  if(ent.kind==='boom'){ explodeBoom(ent,pt); return; }
  if(ent.kind==='plank'){
    ent.hp--; sHit(); burst(pt.x,pt.y,pt.z,0xa5763a,8,3,0.4,7);
    if(ent.hp<=0){ ent.dead=true; dyn.remove(ent.g); burst(pt.x,pt.y,pt.z,0xa5763a,22,4.5,0.6,7); addScore(50);
      story('En Bernat','Pas obert','Els taulons vells han cedit. A veure què amaga aquest túnel…',3.5); }
    return;
  }
  // creature
  ent.hp--; sHit(); ent.stun=TUNING.stun.shotS;
  ent.g.traverse(function(o){ if(o.isMesh&&o.material.emissive){ o.material=o.material.clone(); o.material.emissive=new THREE.Color(0xff2222); o.material.emissiveIntensity=0.9; } });
  setTimeout(function(){ ent.g.traverse(function(o){ if(o.isMesh&&o.material.emissiveIntensity!==undefined&&o.material.emissive)o.material.emissiveIntensity=0.15; }); },90);
  burst(pt.x,pt.y,pt.z,0xbfe86b,7,3,0.35,6);
  if(ent.hp<=0) killEnemy(ent);
}
function killEnemy(ent){
  var idx=enemies.indexOf(ent); if(idx<0)return;
  enemies.splice(idx,1); dyn.remove(ent.g);
  burst(ent.g.position.x,ent.g.position.y+0.5,ent.g.position.z,0x9fe86b,18,4.5,0.6,7);
  burst(ent.g.position.x,ent.g.position.y+0.5,ent.g.position.z,0xffe27a,8,3,0.5,6);
  G.kills++; addScore(ent.score); sHit();
}
function explodeBoom(b,pt){
  if(b.dead)return; b.dead=true; dyn.remove(b.g); sBoom(); G.shake=Math.min(0.6,G.shake+0.3);
  burst(b.x,FY(b.z)+0.8,b.z,0xff7a2a,30,7,0.7,5,1.6);
  burst(b.x,FY(b.z)+0.8,b.z,0xffd23f,16,5,0.6,5,1.2);
  addScore(75);
  enemies.slice().forEach(function(e){
    var d=Math.hypot(e.x-b.x,e.z-b.z); if(d<4.2){ e.hp-=3; if(e.hp<=0)killEnemy(e); }
  });
  if(Math.hypot(G.px-b.x,G.pz-b.z)<2.0) hurtPlayer(8);
}
function destroyFallRock(i,byShot){
  var r=fallRocks[i]; if(!r)return;
  dyn.remove(r.m); fallRocks.splice(i,1);
  burst(r.m.position.x,r.m.position.y,r.m.position.z,0x9a8468,12,3.5,0.45,7);
  if(byShot){ addScore(50); sHit(); }
}

/* ================= FALLING ROCKS ================= */
var rockFallGeo=new THREE.DodecahedronGeometry(0.42,0);
function spawnFallRock(x,z,vy){
  var m=new THREE.Mesh(rockFallGeo,MAT.rock);
  m.position.set(x,FY(z)+5.4,z); m.castShadow=true;
  m.userData.ent={kind:'rock'}; dyn.add(m);
  fallRocks.push({m:m,vy:vy||0});
}
function warnThenRock(x,z,delay){
  var y=FY(z);
  var ring=new THREE.Mesh(new THREE.TorusGeometry(0.8,0.06,8,24),new THREE.MeshBasicMaterial({color:0xff4433}));
  ring.rotation.x=Math.PI/2; ring.position.set(x,y+0.1,z); dyn.add(ring);
  warnings.push({ring:ring,x:x,z:z,t:delay||0.9});
}
var ambientRockT=5;

/* ================= SURVIVAL + EXTRA HUD (injected) ================= */
G.thirst=100; G.hunger=100; G.oxygen=100; G.diving=false; G.dynamite=0;
G.flowers=0; G.minerals=0; G.lightPoints=0; G.warnT=false; G.warnH=false;
var hudLeft=document.querySelector('#hudTop .hudBox');
var survDiv=document.createElement('div');
survDiv.innerHTML='<div style="margin-top:5px">💧 <span style="display:inline-block;width:86px;height:8px;background:#2a1c10;border:1px solid rgba(120,200,255,.5);border-radius:4px;vertical-align:middle;overflow:hidden"><span id="thirstBar" style="display:block;height:100%;width:100%;background:#4db2ff"></span></span> 🥫 <span style="display:inline-block;width:86px;height:8px;background:#2a1c10;border:1px solid rgba(255,190,90,.5);border-radius:4px;vertical-align:middle;overflow:hidden"><span id="hungerBar" style="display:block;height:100%;width:100%;background:#f2a03d"></span></span></div>'+
'<div id="oxyWrap" style="display:none;margin-top:3px">🤿 Oxigen <span style="display:inline-block;width:86px;height:8px;background:#2a1c10;border:1px solid rgba(160,255,220,.5);border-radius:4px;vertical-align:middle;overflow:hidden"><span id="oxyBar" style="display:block;height:100%;width:100%;background:#7dffe0"></span></span></div>'+
'<div style="margin-top:3px;font-size:13px">🌸 <b id="flowerCount">0/5</b> · 🔮 <b id="mineralCount">0/4</b> · 🧨 <b id="dynCount">0</b> · 💡 <b id="lpCount">0/3</b></div>';
hudLeft.appendChild(survDiv);
var actsBox=document.querySelector('.acts');
var btnDive=document.createElement('button'); btnDive.className='actBtn'; btnDive.id='btnDive'; btnDive.textContent='BUSSEJA'; btnDive.style.display='none'; btnDive.style.background='rgba(20,60,110,.92)';
var btnDyn=document.createElement('button'); btnDyn.className='actBtn'; btnDyn.id='btnDyn'; btnDyn.textContent='DINAMITA'; btnDyn.style.background='rgba(110,60,10,.92)';
actsBox.insertBefore(btnDive,actsBox.firstChild); actsBox.insertBefore(btnDyn,actsBox.firstChild);
var diveOverlay=document.createElement('div');
diveOverlay.style.cssText='position:fixed;inset:0;pointer-events:none;background:rgba(10,60,110,.28);opacity:0;transition:opacity .3s;z-index:3';
document.body.appendChild(diveOverlay);
btnDive.addEventListener('pointerdown',function(e){ e.preventDefault(); audio(); if(inPool(G.px,G.pz)){ G.diving=!G.diving; if(G.diving)sSplash(); } });
btnDyn.addEventListener('pointerdown',function(e){ e.preventDefault(); audio(); useDynamite(); });
window.addEventListener('keydown',function(e){ if(e.code==='KeyX')useDynamite(); if(e.code==='KeyB'&&inPool(G.px,G.pz))G.diving=!G.diving; });

/* ================= POOL / LEDGE / SECRET CAVE ================= */
var POOL={x0:-4.6,x1:4.6,z0:-150.5,z1:-156.5};
function inPool(x,z){ return x>=POOL.x0&&x<=POOL.x1&&z<=POOL.z0&&z>=POOL.z1; }
WALK.push({x0:4.6,x1:11.0,z0:-155.5,z1:-150.5}); // secret dive cave (air pocket)
(function cave(){
  var y=-9;
  box(7.2,0.4,6.2,MAT.floor,7.8,y-0.2,-153).castShadow=false;
  box(7.2,0.4,6.2,MAT.rock,7.8,y+5.8,-153).castShadow=false;
  box(1.2,5.8,6.2,MAT.rock,11.2,y+2.9,-153).castShadow=false;
  box(7.2,5.8,1.2,MAT.rock,7.8,y+2.9,-156.4).castShadow=false;
  box(7.2,5.8,1.2,MAT.rock,7.8,y+2.9,-149.6).castShadow=false;
  // dark arch at the underwater entrance
  var am=new THREE.MeshStandardMaterial({color:0x14100c,roughness:1});
  box(0.5,3.0,0.5,am,4.75,y+1.5,-150.6); box(0.5,3.0,0.5,am,4.75,y+1.5,-155.4);
  box(0.5,0.5,5.3,am,4.75,y+3.1,-153);
  // deep pool floor visual
  var deep=box(9.2,0.1,6,new THREE.MeshStandardMaterial({color:0x0a2e44,roughness:0.4}),0,y-1.55,-153.5);
  deep.castShadow=false;
  var vol=box(9.2,1.7,6,new THREE.MeshStandardMaterial({color:0x2e7bab,transparent:true,opacity:0.35,roughness:0.1}),0,y-0.7,-153.5);
  vol.castShadow=false;
})();
/* Climb ledge in chamber B */
var LEDGE={x0:-14.0,x1:-11.5,z0:-114,z1:-108,y:-4};
(function ledge(){
  box(2.9,0.35,6.4,MAT.rock,-12.75,-4.18,-111).castShadow=false;
  for(var i=0;i<4;i++) box(0.5,0.14,0.3,MAT.wood,-11.7,-5.9+i*0.5,-111);
  var rope=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,2.1,6),new THREE.MeshStandardMaterial({color:0xb09a72,roughness:1}));
  rope.position.set(-11.7,-5.0,-110.2); scene.add(rope);
})();
function groundY(x,z){
  if(x>=LEDGE.x0&&x<=LEDGE.x1&&z<=LEDGE.z0&&z>=LEDGE.z1)return LEDGE.y;
  if(inPool(x,z))return G.diving?-10.3:-9.3;
  return FY(z);
}

/* ================= STATIC BLOCKERS (narrow tunnel, rock wall) ================= */
var staticBlockers=[
  {x0:-4.6,x1:-1.1,z0:-97,z1:-100.5},
  {x0:1.1,x1:4.6,z0:-97,z1:-100.5}
];
(function narrow(){
  var y=FY(-98.7);
  var a=new THREE.Mesh(rockGeo,MAT.rock); a.scale.set(3.4,2.6,3.4); a.position.set(-3.1,y+0.8,-98.7); a.castShadow=true; scene.add(a);
  var b=new THREE.Mesh(rockGeo,MAT.rock); b.scale.set(3.4,2.9,3.4); b.position.set(3.1,y+0.9,-98.7); b.castShadow=true; scene.add(b);
  var c=new THREE.Mesh(rockGeo,MAT.rock); c.scale.set(2.2,1.6,2.4); c.position.set(-3.4,y+0.4,-96.2); c.castShadow=true; scene.add(c);
})();
/* Cracked rock wall (dynamite only) on floor 3 */
var rockWall={alive:true,g:new THREE.Group(),rect:{x0:-4.6,x1:0.6,z0:-118.3,z1:-119.7}};
(function buildRockWall(){
  var y=FY(-119); rockWall.g.position.set(0,y,-119); dyn.add(rockWall.g);
  for(var i=0;i<7;i++){ var rk=new THREE.Mesh(rockGeo,new THREE.MeshStandardMaterial({color:0x6a5138,roughness:0.95}));
    rk.position.set(-4.2+i*0.75,0.5+((i%2)*0.75),0); rk.scale.set(0.85,0.8,0.8); rk.rotation.y=i; rk.castShadow=true; rockWall.g.add(rk); }
  var rk2=new THREE.Mesh(rockGeo,MAT.rock); rk2.position.set(-2,1.9,0); rk2.scale.set(1.1,0.9,0.9); rockWall.g.add(rk2);
  rockWall.g.traverse(function(o){ if(o.isMesh)o.userData.ent={kind:'rockwall'}; });
})();
function blockedAt(x,z){
  var i,r;
  for(i=0;i<staticBlockers.length;i++){ r=staticBlockers[i]; if(x>r.x0&&x<r.x1&&z<r.z0&&z>r.z1)return true; }
  for(i=0;i<barricades.length;i++){ if(!barricades[i].dead){ r=barricades[i].rect; if(x>r.x0&&x<r.x1&&z<r.z0&&z>r.z1)return true; } }
  if(rockWall.alive){ r=rockWall.rect; if(x>r.x0&&x<r.x1&&z<r.z0&&z>r.z1)return true; }
  return false;
}

/* ================= ZIPLINE (floor 2, over the trench) ================= */
var zip={x:3.4,z0:-65.4,z1:-73.2,y0:FY(-65.4)+3.6,y1:FY(-73.2)+2.1};
(function buildZip(){
  var pts=[new THREE.Vector3(zip.x,zip.y0,zip.z0),new THREE.Vector3(zip.x,zip.y1,zip.z1)];
  var line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xcccccc}));
  scene.add(line);
  box(1.4,0.25,1.4,MAT.wood,zip.x,FY(zip.z0)+0.12,zip.z0);
  box(1.4,0.25,1.4,MAT.wood,zip.x,FY(zip.z1)+0.12,zip.z1);
  var post=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,3.6,8),MAT.wood);
  post.position.set(zip.x,FY(zip.z0)+1.8,zip.z0); post.castShadow=true; scene.add(post);
})();

/* ================= FIREFLIES ================= */
var fireflies={active:false,pts:null,light:null,data:[]};
(function buildFireflies(){
  var n=26, pos=new Float32Array(n*3), geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  var mat=new THREE.PointsMaterial({color:0xcfff7a,size:0.14,transparent:true,opacity:0.95});
  fireflies.pts=new THREE.Points(geo,mat); fireflies.pts.visible=false; scene.add(fireflies.pts);
  for(var i=0;i<n;i++)fireflies.data.push({a:Math.random()*6.28,r:0.7+Math.random()*1.1,h:0.6+Math.random()*1.6,s:0.6+Math.random()*1.4});
  fireflies.light=new THREE.PointLight(0xaee86b,0,10,1.8); scene.add(fireflies.light);
  // the jar, on floor 2 near the gate
  var jar=new THREE.Group(); jar.position.set(-3.8,FY(-78),-78); dyn.add(jar);
  var glass=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.26,0.5,10),new THREE.MeshStandardMaterial({color:0xbfe8ff,transparent:true,opacity:0.35,roughness:0.1}));
  glass.position.y=0.25; jar.add(glass);
  var glow=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,8),new THREE.MeshStandardMaterial({color:0xd8ff8a,emissive:0x9fd84a,emissiveIntensity:2}));
  glow.position.y=0.25; jar.add(glow);
  fireflies.jar=jar;
})();

/* ================= PICKUPS (survival + collectibles) ================= */
var pickups=[];
function addPickup(kind,x,z,opts){
  opts=opts||{}; var y=opts.y!==undefined?opts.y:FY(z);
  var g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  if(kind==='water'){
    var b=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,0.42,10),new THREE.MeshStandardMaterial({color:0x2e8fd8,roughness:0.3}));
    b.position.y=0.35; g.add(b);
    var cap=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.1,8),MAT.metal); cap.position.y=0.6; g.add(cap);
  } else if(kind==='can'){
    var cn=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.24,12),MAT.metal); cn.position.y=0.3; g.add(cn);
    var lb=new THREE.Mesh(new THREE.CylinderGeometry(0.135,0.135,0.12,12),new THREE.MeshStandardMaterial({color:0xc23b2a,roughness:0.5}));
    lb.position.y=0.3; g.add(lb);
  } else if(kind==='dynamite'){
    for(var i=0;i<3;i++){ var st=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.5,8),new THREE.MeshStandardMaterial({color:0xc22e22,roughness:0.5}));
      st.position.set((i-1)*0.13,0.32,0); st.rotation.z=0.12*(i-1); g.add(st); }
    box(0.42,0.08,0.16,MAT.woodDark,0,0.32,0,g);
  } else if(kind==='flower'){
    var stem=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.035,0.5,6),new THREE.MeshStandardMaterial({color:0x2a7a3a,roughness:0.8}));
    stem.position.y=0.25; g.add(stem);
    for(var p=0;p<5;p++){ var pet=new THREE.Mesh(new THREE.SphereGeometry(0.075,6,6),new THREE.MeshStandardMaterial({color:0x7dfce8,emissive:0x1fd8b0,emissiveIntensity:1.6,roughness:0.3}));
      pet.position.set(Math.cos(p*1.256)*0.11,0.52,Math.sin(p*1.256)*0.11); g.add(pet); }
    var ctr=new THREE.Mesh(new THREE.SphereGeometry(0.05,6,6),new THREE.MeshStandardMaterial({color:0xfff2a0,emissive:0xffdf5e,emissiveIntensity:2}));
    ctr.position.y=0.54; g.add(ctr);
  } else if(kind==='mineral'){
    var mm=new THREE.MeshStandardMaterial({color:0xb46bff,emissive:0x7a2be0,emissiveIntensity:0.9,roughness:0.15});
    for(var k=0;k<3;k++){ var cr=new THREE.Mesh(new THREE.OctahedronGeometry(0.1),mm);
      cr.position.set((k-1)*0.09,0.22+((k===1)?0.09:0),0); cr.scale.y=1.9; cr.rotation.y=k; g.add(cr); }
  }
  var pk={kind:kind,g:g,x:x,z:z,taken:false,needDive:!!opts.needDive,bob:Math.random()*6,fromElevator:!!opts.fromElevator};
  pickups.push(pk); return pk;
}
addPickup('water',-3.8,-10); addPickup('can',2.5,-27);
addPickup('water',3.8,-58); addPickup('can',-3.8,-74);
addPickup('dynamite',8,-100);
addPickup('water',6,-106); addPickup('can',-7,-115.5);
addPickup('flower',-13,-116.3); addPickup('flower',-12.2,-106.5);
addPickup('mineral',-12.8,-110.5,{y:LEDGE.y});
addPickup('dynamite',-3.8,-136); addPickup('water',-3.5,-144);
addPickup('mineral',0,-153.5,{y:-10.6,needDive:true}); addPickup('can',-2.5,-152,{y:-10.6,needDive:true});
addPickup('flower',9,-151.3); addPickup('flower',10.4,-155); addPickup('mineral',10,-153);
addPickup('can',9,-154.6);
addPickup('flower',3.8,-133);
addPickup('water',3.8,-182); addPickup('can',-3.8,-193); addPickup('mineral',-2,-200.5);

/* ================= LIGHT POINTS (connectable lamp posts) ================= */
var lightPoints=[];
function addLightPoint(x,z,label){
  var y=FY(z), g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  var post=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.08,2.0,8),MAT.darkMetal); post.position.y=1.0; post.castShadow=true; g.add(post);
  var lampM=new THREE.MeshStandardMaterial({color:0xfff2b0,emissive:0xffdf80,emissiveIntensity:0.08});
  var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.15,10,10),lampM); lamp.position.y=2.05; g.add(lamp);
  var pl=new THREE.PointLight(0xffe2a0,0,13,1.7); pl.position.y=2.1; g.add(pl);
  var lp={kind:'light',x:x,z:z,done:false,light:pl,lampMat:lampM,label:label};
  lightPoints.push(lp); return lp;
}
addLightPoint(-3.9,-63.5,"Punt de llum de la trinxera");
addLightPoint(12.2,-99,"Punt de llum del túnel amagat");
addLightPoint(9.6,-152,"Punt de llum de la cova secreta");

/* ================= SUPPLY ELEVATOR (floor 1) ================= */
var elevator={x:-4.3,z:-6,repaired:false,cd:0};
(function buildElevator(){
  var y=FY(-6), g=new THREE.Group(); g.position.set(-4.55,y,-6); scene.add(g);
  box(0.25,5.2,0.25,MAT.metal,-0.9,2.6,-1.1,g); box(0.25,5.2,0.25,MAT.metal,-0.9,2.6,1.1,g);
  box(0.25,0.3,2.6,MAT.metal,-0.9,5.2,0,g);
  box(1.5,0.18,2.2,MAT.wood,0.35,0.4,0,g);
  box(1.3,0.9,0.15,MAT.darkMetal,1.0,1.2,0,g);
  var bl=new THREE.Mesh(new THREE.SphereGeometry(0.08,8,8),new THREE.MeshStandardMaterial({color:0xff4444,emissive:0xff2222,emissiveIntensity:1.4}));
  bl.position.set(1.0,1.85,0.12); g.add(bl); elevator.bulbMat=bl.material; elevator.group=g;
})();

/* ================= DYNAMITE (thrown) ================= */
var liveDyn=null;
function useDynamite(){
  if(G.mode!=='playing'||G.dynamite<=0||liveDyn||G.anim)return;
  G.dynamite--;
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw);
  var g=new THREE.Group();
  for(var i=0;i<3;i++){ var st=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,0.5,8),new THREE.MeshStandardMaterial({color:0xc22e22,roughness:0.5}));
    st.position.set((i-1)*0.13,0,0); st.rotation.z=Math.PI/2.2; g.add(st); }
  g.position.set(G.px+fx*1.4,G.py+0.25,G.pz+fz*1.4); dyn.add(g);
  liveDyn={g:g,t:1.25,x:g.position.x,z:g.position.z};
  beep(900,1400,0.15,'square',0.06);
  document.getElementById('dynCount').textContent=G.dynamite;
}
function explodeDynamite(){
  var d=liveDyn; liveDyn=null; dyn.remove(d.g); sBoom(); G.shake=Math.min(0.7,G.shake+0.4);
  var y=FY(d.z);
  burst(d.x,y+0.6,d.z,0xff7a2a,36,8,0.8,5,1.7); burst(d.x,y+0.6,d.z,0xffd23f,18,5,0.6,5,1.2);
  burst(d.x,y+0.6,d.z,0x8a7360,20,6,0.9,4,1.4);
  enemies.slice().forEach(function(e){ if(Math.hypot(e.x-d.x,e.z-d.z)<3.8){ e.hp-=5; if(e.hp<=0)killEnemy(e); } });
  if(Math.hypot(G.px-d.x,G.pz-d.z)<1.9)hurtPlayer(10);
  if(rockWall.alive&&Math.hypot(-2,d.z+119)<99){
    var rc={x:-2,z:-119};
    if(Math.hypot(rc.x-d.x,rc.z-d.z)<4.2){
      rockWall.alive=false; dyn.remove(rockWall.g); addScore(150);
      story('En Bernat','La paret ha cedit!','Darrere les roques hi havia la reserva vella dels miners: aigua i llaunes per continuar. La dinamita, ben feta servir, també obre camins.',5.5);
      addPickup('water',-3.4,-120.8); addPickup('can',-1.2,-120.8);
    }
  }
}

/* ================= PLATFORMS (safe spots in the flooded floor) ================= */
var PLATFORMS=[
  {x0:3.2,x1:4.6,z0:-141.5,z1:-139,y:-8.15},
  {x0:-4.6,x1:-3.2,z0:-153.5,z1:-151,y:-8.15}
];
PLATFORMS.forEach(function(p){
  box(p.x1-p.x0,0.85,p.z0-p.z1,MAT.wood,(p.x0+p.x1)/2,-9+0.42,(p.z0+p.z1)/2);
  box(p.x1-p.x0-0.3,0.5,p.z0-p.z1-0.3,MAT.woodDark,(p.x0+p.x1)/2,-9+1.05,(p.z0+p.z1)/2);
});
function groundY2(x,z){
  if(x>=LEDGE.x0&&x<=LEDGE.x1&&z<=LEDGE.z0&&z>=LEDGE.z1)return LEDGE.y;
  for(var i=0;i<PLATFORMS.length;i++){ var p=PLATFORMS[i]; if(x>=p.x0&&x<=p.x1&&z<=p.z0&&z>=p.z1)return p.y; }
  if(inPool(x,z))return G.diving?-10.3:-9.3;
  return FY(z);
}
groundY=groundY2;

/* ================= SECOND UNDERWATER CAVE ================= */
WALK.push({x0:-11.0,x1:-4.6,z0:-155.5,z1:-150.5});
(function cave2(){
  var y=-9;
  box(7.0,0.4,6.2,MAT.floor,-7.8,y-0.2,-153).castShadow=false;
  box(7.0,0.4,6.2,MAT.rock,-7.8,y+5.8,-153).castShadow=false;
  box(1.2,5.8,6.2,MAT.rock,-11.2,y+2.9,-153).castShadow=false;
  box(7.0,5.8,1.2,MAT.rock,-7.8,y+2.9,-156.4).castShadow=false;
  box(7.0,5.8,1.2,MAT.rock,-7.8,y+2.9,-149.6).castShadow=false;
  var am=new THREE.MeshStandardMaterial({color:0x14100c,roughness:1});
  box(0.5,3.0,0.5,am,-4.75,y+1.5,-150.6); box(0.5,3.0,0.5,am,-4.75,y+1.5,-155.4);
  box(0.5,0.5,5.3,am,-4.75,y+3.1,-153);
})();

/* ================= LIZARDS + NESTS WITH EGGS ================= */
function makeLizard(x,z){
  var g=new THREE.Group(); var y=FY(z);
  var skinM=new THREE.MeshStandardMaterial({color:0x4d8a3a,roughness:0.6});
  var body=new THREE.Mesh(new THREE.SphereGeometry(0.3,10,8),skinM); body.scale.set(0.8,0.55,1.5); body.position.y=0.3; g.add(body);
  var head=new THREE.Mesh(new THREE.SphereGeometry(0.16,8,8),skinM); head.scale.set(0.9,0.7,1.3); head.position.set(0,0.32,-0.5); g.add(head);
  var eyeM=new THREE.MeshStandardMaterial({color:0xffd94d,emissive:0xcc9900,emissiveIntensity:1.6});
  [-0.08,0.08].forEach(function(ex){ var e=new THREE.Mesh(new THREE.SphereGeometry(0.035,6,6),eyeM); e.position.set(ex,0.42,-0.58); g.add(e); });
  var tail=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.07,0.85,6),skinM);
  tail.rotation.x=1.25; tail.position.set(0,0.28,0.75); g.add(tail);
  var crest=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.22,5),new THREE.MeshStandardMaterial({color:0xe0a33e,roughness:0.6}));
  crest.position.set(0,0.52,-0.1); g.add(crest);
  g.position.set(x,y,z); dyn.add(g);
  var e2={kind:'lizard',g:g,hp:2,speed:3.6,dmg:9,x:x,z:z,flap:Math.random()*6,atkCd:0,score:175};
  tagTargets(g,e2); enemies.push(e2); return e2;
}
var nests=[];
function makeNest(x,z,y){
  var g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  var ring=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.16,8,18),new THREE.MeshStandardMaterial({color:0x8a6f42,roughness:1}));
  ring.rotation.x=Math.PI/2; ring.position.y=0.1; ring.scale.y=1; g.add(ring);
  var eggM=new THREE.MeshStandardMaterial({color:0xf2e8d0,roughness:0.35});
  for(var i=0;i<4;i++){ var egg=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,8),eggM);
    egg.scale.y=1.3; egg.position.set(Math.cos(i*1.7)*0.22,0.16,Math.sin(i*1.7)*0.22); egg.rotation.z=0.3*Math.cos(i*2.1); g.add(egg); }
  for(var j=0;j<6;j++){ var rk=new THREE.Mesh(rockGeo,MAT.rock);
    rk.position.set(Math.cos(j*1.05)*0.75,0.06,Math.sin(j*1.05)*0.75); rk.scale.setScalar(0.14); g.add(rk); }
  var n={g:g,x:x,z:z,found:false,spawned:false};
  nests.push(n); return n;
}
makeNest(12.4,-98.2,-6);
makeNest(-8.6,-153,-9);
G.nestsFound=0;

/* ================= KEYS + LOCKED CHESTS WITH MAPS ================= */
G.keys={}; G.maps={};
function makeKey(kind,x,z,y){
  var g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  var km=new THREE.MeshStandardMaterial({color:kind==='keyCopper'?0xc47b3a:0xd8dde2,roughness:0.3,metalness:0.95});
  var ring=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.035,8,16),km); ring.position.y=0.42; g.add(ring);
  var shaft=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.34,8),km); shaft.position.set(0.12,0.24,0); shaft.rotation.z=0.5; g.add(shaft);
  box(0.1,0.05,0.05,km,0.2,0.12,0,g);
  var pk={kind:kind,g:g,x:x,z:z,taken:false,bob:Math.random()*6};
  pickups.push(pk); return pk;
}
makeKey('keyCopper',3.9,-76.5,-3);
makeKey('keySilver',-9.6,-154.6,-9);
var baguls=[];
function makeBagul(id,x,z,keyKind,label,mapFloor){
  var y=FY(z), g=new THREE.Group(); g.position.set(x,y,z); dyn.add(g);
  box(1.05,0.6,0.72,MAT.woodDark,0,0.3,0,g);
  var lid=box(1.05,0.28,0.72,MAT.wood,0,0.72,-0.05,g);
  box(1.09,0.1,0.76,MAT.metal,0,0.45,0,g);
  box(0.2,0.26,0.08,MAT.gold,0,0.5,0.38,g);
  var b={id:id,x:x,z:z,key:keyKind,label:label,mapFloor:mapFloor,opened:false,g:g,lid:lid};
  baguls.push(b); return b;
}
makeBagul(1,12,-106,'keyCopper','Bagul de coure',3);
makeBagul(2,-3.5,-185,'keySilver','Bagul de plata',5);

/* ================= MINE CART RIDE ================= */
var cart={g:new THREE.Group(),z:-4,at:'A',zA:-4,zB:-34};
(function buildCart(){
  cart.g.position.set(0,FY(-4)+0.22,-4); scene.add(cart.g);
  box(1.7,0.65,2.4,MAT.darkMetal,0,0.45,0,cart.g);
  box(1.85,0.18,2.55,MAT.metal,0,0.82,0,cart.g);
  var coal=new THREE.Mesh(rockGeo,new THREE.MeshStandardMaterial({color:0x17171c,roughness:0.9}));
  coal.scale.set(0.7,0.35,0.9); coal.position.y=0.95; cart.g.add(coal);
  [[-0.8,-0.85],[0.8,-0.85],[-0.8,0.85],[0.8,0.85]].forEach(function(w){
    var wh=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.26,0.1,14),MAT.metal);
    wh.rotation.z=Math.PI/2; wh.position.set(w[0],0.05,w[1]); cart.g.add(wh); });
  cart.g.traverse(function(o){ if(o.isMesh)o.castShadow=true; });
})();

/* ================= FLASH FLOOD (riuada) on floor 4 ================= */
var wave={t:22,state:'idle',mesh:null,z:-166};
(function buildWave(){
  wave.mesh=box(10.6,2.4,1.8,new THREE.MeshStandardMaterial({color:0x3d8ab5,transparent:true,opacity:0.75,roughness:0.15,emissive:0x0d3a55,emissiveIntensity:0.6}),0,-9+1.1,-166);
  wave.mesh.visible=false; wave.mesh.castShadow=false;
})();

/* ================= INTERACT SYSTEM ================= */
G.anim=null; G.pendingWin=0;
var interactProg=0, interactCur=null;
function currentInteract(){
  var list=[], i, c;
  for(i=0;i<cablePoints.length;i++){ c=cablePoints[i]; if(!c.done)
    list.push({x:c.x,z:c.z,btn:'REPARA',dur:1.6,label:(c.floor===5&&!G.tapDone)?'El quadre és sota l\'aigua: primer cal girar EL TAP':'⚡ '+c.label+' · mantén premut REPARA fins que la barra s\'ompli',cp:c,act:'cable'}); }
  if(!tapPoint.done) list.push({x:tapPoint.x,z:tapPoint.z,btn:'GIRA EL TAP',dur:2.4,label:'Gira EL TAP per buidar l\'aigua del transformador',act:'tap'});
  for(i=0;i<lightPoints.length;i++){ c=lightPoints[i]; if(!c.done)
    list.push({x:c.x,z:c.z,btn:'CONNECTA',dur:1.2,label:'Connecta · '+c.label,lp:c,act:'light'}); }
  if(!elevator.repaired) list.push({x:elevator.x,z:elevator.z,btn:'ARREGLA',dur:2.0,label:'Arregla l\'ascensor de subministraments',act:'elevFix'});
  else if(elevator.cd<=0) list.push({x:elevator.x,z:elevator.z,btn:'CRIDA',dur:0.8,label:'Crida l\'ascensor: baixarà aigua i menjar',act:'elevCall'});
  if(Math.hypot(G.px-zip.x,G.pz-zip.z0)<2.4) list.push({x:zip.x,z:zip.z0,btn:'TIROLINA',dur:0.5,label:'Baixa per la tirolina sobre la trinxera',act:'zip'});
  list.push({x:-11.2,z:-111,btn:'ESCALA',dur:0.9,label:'Escala fins a la cornisa de la cova',act:'climbUp'});
  list.push({x:-11.9,z:-111,btn:'BAIXA',dur:0.7,label:'Baixa de la cornisa per la corda',act:'climbDown'});
  if(fireflies.jar&&!fireflies.active) list.push({x:-3.8,z:-78,btn:'ALLIBERA',dur:0.8,label:'Allibera les cuques de llum: t\'il·luminaran el camí',act:'jar'});
  var cartCables=floorCables(1).filter(function(c){return !c.done;}).length;
  if(cartCables>0) list.push({x:0,z:cart.z,btn:'🔒 VAGONETA',dur:0.5,
    label:'🔒 No pots pujar a la vagoneta fins que reparis els '+cartCables+' cable'+(cartCables===1?'':'s')+' de la galeria · segueix el GPS ⚡',act:'cartLocked'});
  else list.push({x:0,z:cart.z,btn:'VAGONETA',dur:0.5,label:'Puja a la vagoneta i viatja per les vies',act:'cart'});
  for(i=0;i<baguls.length;i++){ c=baguls[i]; if(!c.opened)
    list.push({x:c.x,z:c.z,btn:'OBRE',dur:1.2,label:G.keys[c.key]?('Obre · '+c.label):(c.label+' · et falta la '+(c.key==='keyCopper'?'clau de coure':'clau de plata')),bg:c,act:'bagul'}); }
  var best=null,bd=2.7;
  for(i=0;i<list.length;i++){ var d=Math.hypot(G.px-list[i].x,G.pz-list[i].z); if(d<bd){bd=d;best=list[i];} }
  return best;
}
function doInteract(it){
  if(it.act==='cable'){
    var cp=it.cp;
    if(cp.floor===5&&!G.tapDone){ story('En Bernat','Sota l\'aigua, no','El quadre del transformador és dins el bassal. Si hi toco ara, les espurnes em poden fer molt de mal. Primer: EL TAP.',4.5); return; }
    cp.done=true; cp.bulbMat.color.setHex(0x51ff7a); cp.bulbMat.emissive.setHex(0x22cc44); if(cp.panelMat){cp.panelMat.color.setHex(0x1f8a3d); cp.panelMat.emissive.setHex(0x0d5a24);} /* verd: funciona */
    sFixed(); addScore(200); G.cablesTotal++;
    zoneLights.forEach(function(zl){ if(Math.abs(zl.z-cp.z)<14)zl.on=true; });
    var fc=floorCables(cp.floor), done=fc.filter(function(x){return x.done;}).length;
    if(done<fc.length){ story('En Bernat','Cable reparat','Aquest cable ja té llum. Encara '+((fc.length-done)===1?'falta 1 cable':'falten '+(fc.length-done)+' cables')+' en aquesta galeria.',4); setTimeout(function(){ story('Ràdio · Marta','Entès, Bernat','Entès. Aquí ja ens indica que s\'ha arreglat el primer tram. Continua així.',4.5); },4200); }
    else {
      if(cp.floor<5){ var gt=gates[cp.floor-1]; if(gt)gt.open=true; sFixed();
        story('Ràdio · Marta','Galeria il·luminada!','Tota la llum d\'aquesta galeria torna a funcionar i la porta següent s\'ha obert. Baixa amb compte.',5.5);
      } else {
        transfLampMat.color.setHex(0x51ff7a); transfLampMat.emissive.setHex(0x22cc44);
        story('La Mina','LA LLUM HA TORNAT','El transformador brunz i tots les galeries s\'encenen! A dalt, la Marta crida per ràdio: «Ho has fet, Bernat! La mina torna a brillar!»',7);
        G.pendingWin=3.2;
      }
    }
    updateHUD();
  }
  else if(it.act==='tap'){
    tapPoint.done=true; G.tapDone=true; sDrain(); addScore(150);
    story('En Bernat','EL TAP ÉS FORA','Gira… i fora! L\'aigua baixa rugint pel desguàs. El transformador és lliure: ara l\'últim cable!',6);
  }
  else if(it.act==='light'){
    it.lp.done=true; it.lp.light.intensity=1.35; it.lp.lampMat.emissiveIntensity=1.8;
    G.lightPoints++; document.getElementById('lpCount').textContent=G.lightPoints+'/3';
    sFixed(); addScore(75);
    story('En Bernat','Punt de llum connectat','Una làmpada més que crema a la foscor. Així, tros a tros, la mina es torna a fer visible.',3.5);
  }
  else if(it.act==='elevFix'){
    elevator.repaired=true; elevator.bulbMat.color.setHex(0x51ff7a); elevator.bulbMat.emissive.setHex(0x22cc44);
    sFixed(); addScore(100);
    story('En Bernat','Ascensor arreglat','El motor de l\'ascensor de subministraments torna a girar. Quan em faci falta aigua o menjar, el podré cridar des d\'aquí.',5);
  }
  else if(it.act==='elevCall'){
    elevator.cd=45;
    var n=0; pickups.forEach(function(p){ if(p.fromElevator&&!p.taken)n++; });
    if(n<2){ addPickup('water',-3.3,-4.4,{fromElevator:true}); addPickup('can',-3.3,-7.6,{fromElevator:true}); }
    sFixed();
    story('Ràdio · Marta','Subministraments en camí','L\'ascensor baixa una caixa amb aigua dolça i una llauna. Menja i beu, Bernat: encara et queda molta mina.',4.5);
  }
  else if(it.act==='jar'){
    fireflies.active=true; fireflies.pts.visible=true; fireflies.jar.visible=false;
    addScore(100);
    story('En Bernat','Cuques de llum','El pot s\'obre i una nuvolada de cuques de llum m\'envolta, ballant. La seva llum verdosa em seguirà per tota la mina.',5);
  }
  else if(it.act==='zip'){
    var zp=it.zp||zip; G.anim={type:'zip',t:0,dur:TUNING.zip.dur*(G.upg&&G.upg.hook?TUNING.zip.hookFactor:1),x0:G.px,z0:G.pz,x1:zp.x,z1:zp.z1,zp:zp};
    beep(500,900,0.3,'sine',0.08);
  }
  else if(it.act==='climbUp'){
    G.anim={type:'climb',t:0,dur:0.9,x0:G.px,z0:G.pz,y0:G.py,x1:-12.6,z1:-111,y1:LEDGE.y};
    sJump();
  }
  else if(it.act==='climbDown'){
    G.anim={type:'climb',t:0,dur:0.8,x0:G.px,z0:G.pz,y0:G.py,x1:-10.6,z1:-111,y1:FY(-111)};
    sJump();
  }
  else if(it.act==='cartLocked'){
    beep(180,120,0.18,'square',0.09);
    story('En Bernat','La vagoneta, aturada','Sense electricitat no es mou. Cal buscar els quadres amb la llum vermella i mantenir premut el botó de reparar. El GPS ⚡ em marca on són.',6);
  }
  else if(it.act==='cart'){
    var target=(cart.at==='A')?cart.zB:cart.zA;
    G.anim={type:'cart',t:0,dur:Math.abs(target-cart.z)/1.5 /* recorregut 5x més llarg */,z0:cart.z,z1:target};
    beep(220,180,0.4,'triangle',0.1);
    story('En Bernat','En marxa, vagoneta!','Les rodes grinyolen sobre les vies i la vagoneta s\'emporta en Bernat galeria endins, amb la làmpada ballant.',3.5);
  }
  else if(it.act==='bagul'){
    var bg=it.bg;
    if(!G.keys[bg.key]){ story('En Bernat','Tancat amb clau','El bagul no s\'obre: el pany és '+(bg.key==='keyCopper'?'de coure':'de plata')+'. La clau ha de brillar en algun racó d\'aquesta mina…',4.5); beep(180,120,0.15,'square',0.08); return; }
    bg.opened=true; bg.lid.rotation.x=-1.8; G.maps[bg.mapFloor]=true;
    sPickup(); addScore(200);
    addPickup('can',bg.x+0.9,bg.z+0.6); addPickup('water',bg.x-0.9,bg.z+0.6);
    story('En Bernat','Un mapa dins el bagul!','Sota les eines velles hi ha el mapa fet a mà d\'un miner antic: marca els cables de la galeria '+bg.mapFloor+'. A partir d\'ara, el mapa et guiarà cap al cable més proper d\'aquesta galeria.',6.5);
  }
}

/* ================= PICKUP COLLECTION ================= */
function collectPickups(){
  for(var i=0;i<pickups.length;i++){ var p=pickups[i]; if(p.taken)continue;
    if(p.needDive&&!G.diving)continue;
    var baseY=p.g.position.y;
    if(Math.hypot(G.px-p.x,G.pz-p.z)<1.25&&Math.abs(G.py-baseY)<1.7){
      p.taken=true; p.g.visible=false; sPickup();
      if(p.kind==='water'){ G.thirst=Math.min(100,G.thirst+48); addScore(25); if(G.thirst>40)G.warnT=false; }
      else if(p.kind==='can'){ G.hunger=Math.min(100,G.hunger+42); addScore(25); if(G.hunger>40)G.warnH=false; }
      else if(p.kind==='dynamite'){ G.dynamite++; document.getElementById('dynCount').textContent=G.dynamite; addScore(25);
        story('En Bernat','Dinamita','Un cartutx de dinamita. Serveix per obrir parets esquerdades: posa-t\'hi a prop, prem DINAMITA i allunya-t\'en. Sense dinamita, aquelles parets no s\'obren.',6); }
      else if(p.kind==='flower'){ G.flowers++; document.getElementById('flowerCount').textContent=G.flowers+'/5'; addScore(50);
        if(G.flowers===1)story('En Bernat','Flors fluorescents','Aquestes flors brillen sense cap llum: viuen de la foscor mateixa. Els botànics no n\'han vist mai cap.',4.5);
        if(G.flowers===5)story('En Bernat','Totes les flors','Has trobat les 5 flors fluorescents de la mina. Un petit jardí de llum que ningú no coneixia.',4.5); }
      else if(p.kind==='mineral'){ G.minerals++; document.getElementById('mineralCount').textContent=G.minerals+'/4'; addScore(150);
        if(G.minerals===1)story('En Bernat','Un mineral desconegut','Aquest cristall violeta no surt a cap catàleg de minerals. La mina encara guarda secrets que no són d\'or.',3);
        if(G.minerals===4)story('En Bernat','Tots els minerals','Has descobert els 4 minerals no catalogats. El museu de geologia no s\'ho creurà.',3); }
      else if(p.kind==='keyCopper'){ G.keys.keyCopper=true; addScore(75);
        story('En Bernat','La clau de coure','Una clau pesada de coure, amb pols de fa cinquanta anys. Ha d\'obrir algun bagul d\'aquesta mina.',4.5); }
      else if(p.kind==='keySilver'){ G.keys.keySilver=true; addScore(75);
        story('En Bernat','La clau de plata','Brilla fins i tot sota l\'aigua. Una clau de plata per a un bagul de plata, segur.',4.5); }
    }
  }
  for(var t=0;t<treasures.length;t++){ var tr=treasures[t]; if(tr.taken)continue;
    if(Math.hypot(G.px-tr.x,G.pz-tr.z)<1.3&&Math.abs(G.py-FY(tr.z))<1.8){
      tr.taken=true; tr.g.visible=false; G.treasures++; sPickup(); addScore(250);
      if(G.treasures===1)story('En Bernat','Un tresor dels antics','Una gemma dels miners de fa un segle. No és la missió… però farà bonic a la vitrina del poble.',4.5);
      updateHUD();
    }
  }
}

/* ================= MOVEMENT ================= */
function gateBlock(fz,tz,tx){
  if(Math.abs(tx)>5)return false;
  for(var i=0;i<gates.length;i++){ var g=gates[i]; if(g.open)continue;
    if((fz>g.z+0.2&&tz<=g.z+0.2)||(fz<g.z-0.2&&tz>=g.z-0.2))return true; }
  return false;
}
function stepOK(nx,nz){
  if(inPool(G.px,G.pz)||inPool(nx,nz))return true;
  return groundY(nx,nz)<=G.py+0.95;
}
function movePlayer(dt){
  var fwd=(keys.KeyW||keys.ArrowUp||touch.up?1:0)-(keys.KeyS||keys.ArrowDown||touch.down?1:0);
  var str=(keys.KeyD?1:0)-(keys.KeyA?1:0);
  var rot=(keys.ArrowLeft||touch.left?1:0)-(keys.ArrowRight||touch.right?1:0);
  G.yaw+=rot*1.9*dt;
  var speed=5.2;
  if(inPool(G.px,G.pz))speed=3.1;
  if(G.thirst<15||G.hunger<15)speed*=0.55;
  if(window.__corre)speed*=1.75;
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw);
  var rx=Math.cos(G.yaw), rz=-Math.sin(G.yaw);
  var mx=(fx*fwd+rx*str), mz=(fz*fwd+rz*str);
  var ml=Math.hypot(mx,mz); if(ml>0.01){ mx/=ml; mz/=ml; }
  var moving=ml>0.01;
  if(moving){
    G.walkT+=dt*9;
    var nx=G.px+mx*speed*dt;
    if(inWalk(nx,G.pz)&&!blockedAt(nx,G.pz)&&stepOK(nx,G.pz))G.px=nx;
    var nz=G.pz+mz*speed*dt;
    if(inWalk(G.px,nz)&&!blockedAt(G.px,nz)&&!gateBlock(G.pz,nz,G.px)&&stepOK(G.px,nz))G.pz=nz;
    if(inPool(G.px,G.pz)&&Math.random()<dt*6){ burst(G.px,G.py+0.35,G.pz,0x9fd8ff,2,1.2,0.3,3); if(Math.random()<0.3)sSplash(); }
  }
  legL.rotation.x=moving?Math.sin(G.walkT)*0.65:0;
  legR.rotation.x=moving?-Math.sin(G.walkT)*0.65:0;
  armR.rotation.x=moving?Math.sin(G.walkT)*0.2-0.5:-0.5;
  // vertical physics
  if(inPool(G.px,G.pz)){
    var tg=groundY(G.px,G.pz);
    G.py+=(tg-G.py)*Math.min(1,dt*7); G.vy=0; G.grounded=false;
  } else {
    if(jumpQueued&&G.grounded){ G.vy=8.4; G.grounded=false; sJump(); }
    G.vy-=24*dt; G.py+=G.vy*dt;
    var g2=groundY(G.px,G.pz);
    if(G.py<=g2){ if(!G.grounded&&G.vy<-9)G.shake=Math.min(0.4,G.shake+0.15); G.py=g2; G.vy=0; G.grounded=true; }
    else G.grounded=false;
  }
  jumpQueued=false;
  if(!inPool(G.px,G.pz)&&G.diving)G.diving=false;
}

/* ================= ANIMATIONS (zipline / climb / cart) ================= */
function updateAnim(dt){
  var a=G.anim; if(!a)return;
  a.t+=dt; var k=Math.min(1,a.t/a.dur), e=k*k*(3-2*k);
  if(a.type==='zip'){
    var zq=a.zp||zip;
    G.px=a.x0+(zq.x-a.x0)*e; G.pz=a.z0+(a.z1-a.z0)*e;
    var cy=zq.y0+(zq.y1-zq.y0)*e;
    G.py=cy-1.35;
    if(Math.random()<dt*20)burst(G.px,G.py+1.6,G.pz,0xd8d2c2,1,0.8,0.2,0);
    if(k>=1){ G.py=groundY(G.px,G.pz); G.anim=null; addScore(30); }
  } else if(a.type==='climb'){
    G.px=a.x0+(a.x1-a.x0)*e; G.pz=a.z0+(a.z1-a.z0)*e; G.py=a.y0+(a.y1-a.y0)*e;
    if(k>=1){ G.anim=null; G.vy=0; G.grounded=true; }
  } else if(a.type==='cart'){
    cart.z=a.z0+(a.z1-a.z0)*e;
    cart.g.position.z=cart.z; cart.g.position.y=FY(cart.z)+0.22;
    G.px=0; G.pz=cart.z; G.py=FY(cart.z)+0.95; G.yaw=0;
    if(Math.random()<dt*14)burst(G.px-0.7,G.py-0.6,G.pz+1,0xffc46b,1,1,0.25,2);
    if(k>=1){ cart.at=(a.z1===cart.zB)?'B':'A'; G.px=1.9; G.py=groundY(G.px,G.pz); G.anim=null; }
  }
}

/* ================= WORLD UPDATES ================= */
var elapsed=0, hudT=0;
function updateWorld(dt){
  elapsed+=dt;
  if(G.fireCd>0)G.fireCd-=dt;
  if(G.hurtCd>0)G.hurtCd-=dt;
  if(G.shake>0)G.shake=Math.max(0,G.shake-dt*1.4);
  if(elevator.cd>0)elevator.cd-=dt;
  if(G.pendingWin>0){ G.pendingWin-=dt; if(G.pendingWin<=0){ endGame(true); return; } }
  /* survival */
  G.thirst=Math.max(0,G.thirst-dt*0.40); G.hunger=Math.max(0,G.hunger-dt*0.27);
  if(G.thirst<25&&!G.warnT){ G.warnT=true; story('En Bernat','Tinc set…','Tinc la boca seca… necessito aigua dolça aviat.',4); }
  if(G.hunger<25&&!G.warnH){ G.warnH=true; story('En Bernat','Tinc gana…','Em fallen les forces… una llauna em vindria de primera.',4); }
  if(G.thirst<=0||G.hunger<=0){ G.health-=dt*1.6; if(G.health<=0){ G.health=0; updateHUD(); endGame(false); return; } }
  /* oxygen */
  if(G.diving){ G.oxygen=Math.max(0,G.oxygen-dt*oxygenDrain());
    if(G.oxygen<=0){ G.diving=false; hurtPlayer(6); story('En Bernat','Sense aire!','Em quedo sense aire! Necessito pujar o trobar una bossa d\'aire ara mateix!',4); }
    if(Math.random()<dt*8)burst(G.px,G.py+1.5,G.pz,0xcfeaff,1,0.7,0.4,-1.5);
  } else G.oxygen=Math.min(100,G.oxygen+dt*30);
  diveOverlay.style.opacity=G.diving?0.9:(inPool(G.px,G.pz)?0.35:0);
  btnDive.style.display=inPool(G.px,G.pz)?'block':'none';
  btnDive.textContent=G.diving?'PUJA':'BUSSEJA';
  /* spawns by progress */
  spawnMarks.forEach(function(m){ if(!m.done&&G.pz<m.z+15){ m.done=true; if(enemies.length<7)spawnFor(m.z); } });
  checkBeats();
  /* enemies */
  for(var i=enemies.length-1;i>=0;i--){ var e=enemies[i];
    e.flap+=dt*10; if(e.atkCd>0)e.atkCd-=dt;
    /* No letal: les criatures espantades fugen i les atordides queden quietes */
    if(e.flee>0){ fleeStep(e,i,dt); continue; }
    if(e.stun>0){ stunStep(e,dt); continue; }
    var dx=G.px-e.x, dz=G.pz-e.z, d=Math.hypot(dx,dz);
    /* Les criatures NO ataquen mai: si en Bernat s'acosta, fugen i s'amagen */
    if(d<7&&d>0.01){
      var sp=e.speed*1.35;
      var ex=e.x-dx/d*sp*dt, ez=e.z-dz/d*sp*dt;
      if(inWalk(ex,ez)&&!blockedAt(ex,ez)){ e.x=ex; e.z=ez; }
      else if(inWalk(ex,e.z)&&!blockedAt(ex,e.z))e.x=ex;
      else if(inWalk(e.x,ez)&&!blockedAt(e.x,ez))e.z=ez;
    }
    var ey=FY(e.z);
    if(e.kind==='bat'){ e.g.position.set(e.x,ey+2.3+Math.sin(e.flap*1.7)*0.3,e.z);
      if(e.wl){ e.wl.rotation.y=Math.sin(e.flap*2.2)*0.75; e.wr.rotation.y=-Math.sin(e.flap*2.2)*0.75; } }
    else if(e.kind==='lizard'){ e.g.position.set(e.x,ey+Math.abs(Math.sin(e.flap*1.6))*0.05,e.z); }
    else e.g.position.set(e.x,ey,e.z);
    e.g.rotation.y=Math.atan2(-(G.px-e.x),-(G.pz-e.z))+Math.PI;
    /* sense atac: mai no fan mal ni atrapen en Bernat */
  }
  /* nests: guardians + discovery */
  nests.forEach(function(n){
    var d=Math.hypot(G.px-n.x,G.pz-n.z);
    if(!n.spawned&&d<5.5){ n.spawned=true; makeLizard(n.x+1.6,n.z+1); makeLizard(n.x-1.4,n.z-1.2);
      story('En Bernat','Un niu de llangardaixos!','Les mares surten a defensar els ous. Els ous no es toquen: són vida de la mina, com les flors i els minerals.',5); }
    if(!n.found&&d<3.2){ n.found=true; G.nestsFound++; addScore(100);
      story('En Bernat','Niu descobert ('+G.nestsFound+'/2)','Ous blancs i calents entre les pedres. Qui ho havia de dir: la mina també és una llar.',4.5); }
  });
  /* treasures bob */
  treasures.forEach(function(t){ if(!t.taken){ t.bob+=dt*2; t.g.rotation.y+=dt*0.8; } });
  pickups.forEach(function(p){ if(!p.taken&&(p.kind==='mineral'||p.kind==='keyCopper'||p.kind==='keySilver'))p.g.rotation.y+=dt*1.2; });
  /* spikes */
  spikes.forEach(function(s){
    var t=(elapsed+s.phase)%2.6;
    var up=(t>1.7&&t<2.35)?1:0;
    s.tips.position.y+= ((up?-0.02:-0.5)-s.tips.position.y)*Math.min(1,dt*14);
    if(up&&Math.hypot(G.px-s.x,G.pz-s.z)<0.85&&G.grounded)hurtPlayer(12);
  });
  /* pits / trenches */
  if(G.grounded&&!inPool(G.px,G.pz)){
    for(var pi=0;pi<pits.length;pi++){ var p=pits[pi];
      var onPlank=p.plank&&G.px>=p.plank.x0&&G.px<=p.plank.x1;
      if(!onPlank&&G.px>p.x0&&G.px<p.x1&&G.pz<p.z0&&G.pz>p.z1){
        hurtPlayer(15); G.pz=p.z0+1.6; G.px=Math.max(p.x0+0.6,Math.min(p.x1-0.6,G.px)); G.vy=0;
        burst(G.px,G.py+0.4,G.pz,0x8a7360,14,3.5,0.5,7);
        story('En Bernat','Ai! Un '+p.label,'El terra ha cedit sota els peus. Aquests forats i trinxeres cal saltar-los o creuar-los pels taulons de fusta, no trepitjar-los.',4);
        break;
      } }
  }
  /* falling-rock trap lines */
  rockTraps.forEach(function(rt){
    if(!rt.done&&G.pz<rt.z){ rt.done=true;
      warnThenRock(G.px,G.pz-1,0.9); warnThenRock(G.px+1.2,G.pz-3,1.35); warnThenRock(G.px-1.2,G.pz-5,1.8);
      story('En Bernat','El sostre cruix…','Roques a punt de caure! Les marques vermelles diuen on cauran: mou-te i, si pots, trenca\'ls a l\'aire amb una pedra.',4);
    } });
  /* ambient falling rocks */
  ambientRockT-=dt;
  if(ambientRockT<=0){ ambientRockT=6+Math.random()*5; if(G.mode==='playing'&&G.pz<0)warnThenRock(G.px+(Math.random()*3-1.5),G.pz-6-Math.random()*5,1.0); }
  /* warnings -> rocks */
  for(var wi=warnings.length-1;wi>=0;wi--){ var w=warnings[wi]; w.t-=dt;
    w.ring.scale.setScalar(1+Math.sin(elapsed*16)*0.12);
    if(w.t<=0){ dyn.remove(w.ring); warnings.splice(wi,1); spawnFallRock(w.x,w.z,4); } }
  /* falling rocks */
  for(var fi=fallRocks.length-1;fi>=0;fi--){ var r=fallRocks[fi];
    r.vy+=26*dt; r.m.position.y-=r.vy*dt; r.m.rotation.x+=dt*3;
    var gy=FY(r.m.position.z);
    if(r.m.position.y<=gy+0.35){
      if(Math.hypot(G.px-r.m.position.x,G.pz-r.m.position.z)<1.5)hurtPlayer(12);
      burst(r.m.position.x,gy+0.3,r.m.position.z,0x9a8468,10,3,0.4,7); sHit();
      dyn.remove(r.m); fallRocks.splice(fi,1);
    } }
  /* flood wave on floor 4 */
  if(floorAt(G.pz).n===4){
    if(wave.state==='idle'){ wave.t-=dt;
      if(wave.t<5&&wave.t+dt>=5){ story('Ràdio · Marta','Ve una riuada!','Bernat, l\'aigua puja de cop pla galeria! Puja dalt d\'una caixa de fusta fins que passi la riuada!',5); beep(700,700,0.15,'square',0.12); beep(700,700,0.15,'square',0.12,0.25); }
      if(wave.t<=0){ wave.state='run'; wave.z=-166; wave.mesh.visible=true; sDrain(); } }
    else { wave.z+=14*dt; wave.mesh.position.z=wave.z;
      if(Math.random()<dt*20)burst((Math.random()*8-4),-9+1.8,wave.z,0x9fd8ff,2,2,0.4,2);
      if(Math.abs(wave.z-G.pz)<1.5&&groundY(G.px,G.pz)<=FY(G.pz)+0.15){
        hurtPlayer(12); G.pz=Math.min(G.pz+7,-131); burst(G.px,G.py+0.8,G.pz,0x9fd8ff,18,4,0.6,4);
        story('En Bernat','La riuada m\'ha arrossegat!','L\'aigua m\'ha empès galeria amunt. Dalt de les caixes, la riuada no m\'hi arriba.',4);
      }
      if(wave.z>-128){ wave.state='idle'; wave.t=30+Math.random()*14; wave.mesh.visible=false; } }
  }
  /* cable sparks + bulbs */
  cablePoints.forEach(function(cp){
    cp.bulbMat.emissiveIntensity=cp.done?1.3:(1.3+Math.sin(elapsed*7+cp.z)*0.8);
    if(!cp.done){ cp.sparkT-=dt;
      if(cp.sparkT<=0&&Math.abs(cp.z-G.pz)<26){ cp.sparkT=0.14+Math.random()*0.25;
        burst(cp.x,cp.y+1.6,cp.z,Math.random()<0.5?0xffe27a:0x9fd8ff,2,1.6,0.25,4);
        if(Math.abs(cp.z-G.pz)<9&&Math.random()<0.4)sSpark(); } }
  });
  transfLampMat.emissiveIntensity=G.pendingWin>0?1.4:(1.1+Math.sin(elapsed*6)*0.6);
  /* zone lights ease on */
  zoneLights.forEach(function(zl){ zl.mat.emissiveIntensity=zl.on?1.9:0.5; });
  var onL=zoneLights.filter(function(z){return z.on;});
  onL.sort(function(a,b){return Math.abs(a.z-G.pz)-Math.abs(b.z-G.pz);});
  for(var zp=0;zp<zonePool.length;zp++){
    if(zp<onL.length){ var LL=onL[zp]; zonePool[zp].position.set(LL.x,LL.y+3.2,LL.z);
      zonePool[zp].intensity+=(1.3-zonePool[zp].intensity)*Math.min(1,dt*2.5); }
    else zonePool[zp].intensity=0;
  }
  /* gates slide */
  gates.forEach(function(g){
    var t1=g.open?-4.8:-2.3, t2=g.open?4.8:2.3;
    g.d1.position.x+=(t1-g.d1.position.x)*Math.min(1,dt*2);
    g.d2.position.x+=(t2-g.d2.position.x)*Math.min(1,dt*2);
  });
  /* tap: wheel spins + pool drains */
  if(G.tapDone){ wheel.rotation.x+=dt*0.8;
    if(pool5.position.y>-12.75){ pool5.position.y-=dt*0.25; pool5.material.opacity=Math.max(0.1,pool5.material.opacity-dt*0.12); } }
  /* dynamite fuse */
  if(liveDyn){ liveDyn.t-=dt; liveDyn.g.rotation.y+=dt*9;
    if(Math.random()<dt*16)burst(liveDyn.g.position.x,liveDyn.g.position.y+0.3,liveDyn.g.position.z,0xffc46b,1,1,0.2,1);
    if(liveDyn.t<=0)explodeDynamite(); }
  /* fireflies follow */
  if(fireflies.active){
    var pos=fireflies.pts.geometry.attributes.position;
    for(var ffi=0;ffi<fireflies.data.length;ffi++){ var fd=fireflies.data[ffi];
      fd.a+=dt*fd.s;
      pos.setXYZ(ffi,G.px+Math.cos(fd.a)*fd.r,G.py+fd.h+Math.sin(elapsed*2+ffi)*0.2,G.pz+Math.sin(fd.a)*fd.r); }
    pos.needsUpdate=true;
    fireflies.light.position.set(G.px,G.py+1.6,G.pz);
    fireflies.light.intensity=0.85+Math.sin(elapsed*7)*0.2;
  }
  /* interact */
  var it=(G.mode==='playing'&&!G.anim)?currentInteract():null;
  interactCur=it;
  if(it){
    elObj.style.display='block'; elObjText.innerHTML='<b>'+it.label+'</b>';
    elBtnRepair.style.display='block'; elBtnRepair.textContent=it.btn;
    var holding=keys.KeyE||touch.repair;
    if(holding){ interactProg+=dt/it.dur; elRepWrap.style.display='block'; elRepBar.style.width=Math.min(100,interactProg*100)+'%';
      elObjText.innerHTML='<b>'+it.label+'</b><br>Mantenint premut… '+Math.min(100,Math.round(interactProg*100))+'%';
      if(Math.random()<dt*8)sSpark();
      if(interactProg>=1){ interactProg=0; elRepWrap.style.display='none'; doInteract(it); } }
    else { interactProg=Math.max(0,interactProg-dt*3); if(interactProg<=0)elRepWrap.style.display='none'; else elRepBar.style.width=interactProg*100+'%'; }
  } else {
    elBtnRepair.style.display='none'; elRepWrap.style.display='none'; interactProg=0;
    var fi=floorAt(G.pz);
    if(G.mode==='playing'&&G.maps[fi.n]){
      var fc=floorCables(fi.n).filter(function(c){return !c.done;});
      var tgt=null;
      if(fi.n===5&&!tapPoint.done)tgt={x:tapPoint.x,z:tapPoint.z,nom:'EL TAP'};
      else if(fc.length)tgt={x:fc[0].x,z:fc[0].z,nom:'un cable'};
      if(tgt){ var dd=Math.round(Math.hypot(G.px-tgt.x,G.pz-tgt.z));
        elObj.style.display='block';
        elObjText.innerHTML='🗺 El mapa marca <b>'+tgt.nom+'</b> a '+dd+' m, '+(tgt.z<G.pz?'endavant':'enrere')+'.';
      } else elObj.style.display='none';
    } else elObj.style.display='none';
  }
  updateParticles(dt);
  for(var ti=tracers.length-1;ti>=0;ti--){ var tr2=tracers[ti]; tr2.t+=dt;
    var tt=Math.min(1,tr2.t/tr2.dur);
    tr2.m.position.lerpVectors(tr2.from,tr2.to,tt);
    tr2.m.position.y+=Math.sin(tt*Math.PI)*0.35*(1-tt);
    tr2.m.rotation.x+=dt*14; tr2.m.rotation.z+=dt*9;
    if(tt>=1){ burst(tr2.to.x,tr2.to.y,tr2.to.z,0xc9b18a,5,2,0.3,5);
      scene.remove(tr2.m); tr2.m.geometry.dispose(); tracers.splice(ti,1); } }
  collectPickups();
  updateStory(dt);
  /* HUD throttle */
  hudT-=dt;
  if(hudT<=0){ hudT=0.12; updateHUD();
    document.getElementById('thirstBar').style.width=G.thirst+'%';
    document.getElementById('hungerBar').style.width=G.hunger+'%';
    document.getElementById('oxyBar').style.width=G.oxygen+'%';
    document.getElementById('oxyWrap').style.display=inPool(G.px,G.pz)?'block':'none';
  }
}

/* ================= CAMERA ================= */
var camPos=new THREE.Vector3(0,3.4,11);
function updateCamera(dt){
  player.position.set(G.px,G.py,G.pz);
  player.rotation.y=G.yaw;
  if(G.mode==='intro'){
    var t=elapsed*0.12;
    camera.position.set(Math.sin(t)*3.4,2.1,9.5+Math.cos(t)*1.2);
    camera.lookAt(0,1.1,-2);
    return;
  }
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw);
  /* La càmera s'acosta si la posició normal cau dins una paret o un edifici */
  function camOK(x,z){
    if(Math.abs(G.px)<=4.6&&G.pz<=66&&G.pz>=-208){
      var lim=(z>24&&z<46)?2.3:4.25;
      if(Math.abs(x)>lim)return false;
    }
    return !blockedAt(x,z)&&!blockedAt(x+0.45,z)&&!blockedAt(x-0.45,z)&&!blockedAt(x,z+0.45)&&!blockedAt(x,z-0.45);
  }
  var camDist=2.6, dists=[6.8,5.6,4.4,3.4,2.6];
  for(var di=0;di<dists.length;di++){ if(camOK(G.px-fx*dists[di],G.pz-fz*dists[di])){ camDist=dists[di]; break; } }
  var want=new THREE.Vector3(G.px-fx*camDist,G.py+3.1,G.pz-fz*camDist);
  camPos.lerp(want,1-Math.exp(-dt*5.5));
  if(Math.abs(G.px)<=4.6&&G.pz<=66&&G.pz>=-208){
    var camLim=(camPos.z>24&&camPos.z<46)?2.3:4.25;
    camPos.x=Math.max(-camLim,Math.min(camLim,camPos.x));
  }
  camera.position.copy(camPos);
  if(G.shake>0)camera.position.x+=(Math.random()-0.5)*G.shake*0.5, camera.position.y+=(Math.random()-0.5)*G.shake*0.4;
  camera.lookAt(G.px+fx*7,G.py+1.3,G.pz+fz*7);
}

/* ================= START / END / RESET ================= */
function startGame(){
  if(G.mode==='playing')return;
  audio();
  document.getElementById('introScreen').style.display='none';
  document.getElementById('endScreen').style.display='none';
  document.getElementById('hud').style.display='block';
  document.getElementById('controls').style.display='flex';
  G.mode='playing';
  camPos.set(G.px,G.py+3.1,G.pz+7);
  story('Ràdio · Marta','Hola, sóc la Marta','Hola, Bernat, sóc la Marta. Et guiaré a través de la mina per l\'intercomunicador. Has d\'estar a l\'aparcament d\'accés… m\'ho confirmes?',6);
  story('Ràdio · Marta','El transformador, negat','El transformador s\'ha negat i tota la mina és a les fosques. Quan arribis al centre d\'interpretació, entra-hi: hi trobaràs aliments per emportar-te dins la cova.',6.5);
  story('En Bernat','La missió','Cinc galeries cap avall. A cada galeria, arreglar els cables; al fons, trobar el tap.',5);
  updateHUD();
}
function endGame(win){
  if(G.endShown)return; G.endShown=true; G.mode=win?'won':'lost';
  document.getElementById('controls').style.display='none';
  document.getElementById('hud').style.display='none';
  var es=document.getElementById('endScreen'); es.style.display='flex';
  document.getElementById('endTitle').textContent=win?'☀ La mina torna a brillar':'💔 Vida a zero: la foscor ha guanyat… aquesta vegada';
  document.getElementById('endText').textContent=win?
    'En Bernat busseja pel conducte inundat i emergeix, xop i sense alè, a l\'aigua freda del llac, sota el cel de les muntanyes. A prop, una barca de rescat que patrullava el llac el recull del fons de la mina per on ha sortit. Darrere seu, les galeries de la mina tornen a estar il·luminats i el transformador brunz com nou. I l\'epíleg: a un costat del llac s\'hi construeix un dic de contenció, perquè l\'aigua no torni a entrar mai més a la mina. La mina torna a ser dels miners… i dels visitants que cada dia fan la seva ruta circular.':
    'La barra de vida d\'en Bernat ha arribat a zero i ha hagut de retrocedir cap a la boca de la mina. La pròxima vegada: vigila la barra de dalt a l\'esquerra, beu i menja pel camí, i espanta les criatures amb el sònic abans que t\'arribin. La mina continua a les fosques… però el camí ja el coneixes: els cables, el tap i les galeries t\'esperen per a una nova baixada.';
  document.getElementById('endScore').textContent=G.score;
  document.getElementById('endCables').textContent=cablePoints.filter(function(c){return c.done;}).length+'/9';
  document.getElementById('endKills').textContent=G.kills;
  document.getElementById('endTreasures').textContent=G.treasures+'/8';
  if(win)sFixed(); else sHurt();
}
function resetGame(){
  enemies.slice().forEach(function(e){ dyn.remove(e.g); }); enemies.length=0;
  fallRocks.slice().forEach(function(r){ dyn.remove(r.m); }); fallRocks.length=0;
  warnings.slice().forEach(function(w){ dyn.remove(w.ring); }); warnings.length=0;
  particles.slice().forEach(function(p){ dyn.remove(p.m); }); particles.length=0;
  tracers.slice().forEach(function(t){ scene.remove(t.m); }); tracers.length=0;
  if(liveDyn){ dyn.remove(liveDyn.g); liveDyn=null; }
  for(var i=pickups.length-1;i>=0;i--){ if(pickups[i].fromElevator){ dyn.remove(pickups[i].g); pickups.splice(i,1); } else { pickups[i].taken=false; pickups[i].g.visible=true; } }
  treasures.forEach(function(t){ t.taken=false; t.g.visible=true; });
  boomCrystals.forEach(function(b){ if(b.dead){ b.dead=false; dyn.add(b.g); } });
  barricades.forEach(function(b){ b.hp=2; if(b.dead){ b.dead=false; dyn.add(b.g); } });
  if(!rockWall.alive){ rockWall.alive=true; dyn.add(rockWall.g); }
  cablePoints.forEach(function(cp){ cp.done=false; cp.sparkT=0; cp.bulbMat.color.setHex(0xff4444); cp.bulbMat.emissive.setHex(0xff2222); if(cp.panelMat){cp.panelMat.color.setHex(0xb03024); cp.panelMat.emissive.setHex(0x661108);} });
  zoneLights.forEach(function(z){ z.on=false; }); zonePool.forEach(function(p2){ p2.intensity=0; });
  gates.forEach(function(g){ g.open=false; g.d1.position.x=-2.3; g.d2.position.x=2.3; });
  tapPoint.done=false; pool5.position.y=-12+0.14; pool5.material.opacity=0.6;
  transfLampMat.color.setHex(0xff4444); transfLampMat.emissive.setHex(0xff2222);
  lightPoints.forEach(function(lp){ lp.done=false; lp.light.intensity=0; lp.lampMat.emissiveIntensity=0.08; });
  elevator.repaired=false; elevator.cd=0; elevator.bulbMat.color.setHex(0xff4444); elevator.bulbMat.emissive.setHex(0xff2222);
  fireflies.active=false; fireflies.pts.visible=false; fireflies.light.intensity=0; if(fireflies.jar)fireflies.jar.visible=true;
  nests.forEach(function(n){ n.found=false; n.spawned=false; });
  baguls.forEach(function(b){ b.opened=false; b.lid.rotation.x=0; });
  cart.z=cart.zA; cart.at='A'; cart.g.position.set(0,FY(cart.zA)+0.22,cart.zA);
  wave.state='idle'; wave.t=22; wave.mesh.visible=false;
  spawnMarks.forEach(function(m){ m.done=false; });
  rockTraps.forEach(function(r){ r.done=false; });
  for(var k in BEATS)BEATS[k]=false;
  storyQ.length=0; storyEl.style.display='none'; storyTimer=0;
  G.health=100; G.score=0; G.kills=0; G.treasures=0; G.cablesTotal=0;
  G.thirst=100; G.hunger=100; G.oxygen=100; G.diving=false; G.dynamite=0;
  G.flowers=0; G.minerals=0; G.lightPoints=0; G.nestsFound=0; G.keys={}; G.maps={};
  G.warnT=false; G.warnH=false; G.px=0; G.pz=3; G.py=0; G.vy=0; G.yaw=0; G.grounded=true;
  G.fireCd=0; G.hurtCd=0; G.shake=0; G.anim=null; G.pendingWin=0; G.endShown=false; G.tapDone=false;
  interactProg=0; ambientRockT=5;
  document.getElementById('dynCount').textContent='0';
  document.getElementById('flowerCount').textContent='0/5';
  document.getElementById('mineralCount').textContent='0/4';
  document.getElementById('lpCount').textContent='0/3';
  updateHUD();
}
document.getElementById('btnStart').addEventListener('click',startGame);
document.getElementById('btnAgain').addEventListener('click',function(){
  resetGame();
  document.getElementById('endScreen').style.display='none';
  document.getElementById('hud').style.display='block';
  document.getElementById('controls').style.display='flex';
  G.mode='playing'; G.endShown=false;
  camPos.set(0,3.1,10);
  story('Ràdio · Marta','Una altra baixada','Som-hi, Bernat. Els galeries, els cables i el tap, com abans. Aquesta vegada ho aconseguirem.',5);
});

/* ================= MAIN LOOP ================= */
var lastT=performance.now();
function frame(){
  try{
    var now=performance.now();
    var dt=Math.min(0.05,(now-lastT)/1000); lastT=now;
    if(G.mode==='playing'){
      if(G.anim)updateAnim(dt); else movePlayer(dt);
      if((keys.KeyF||touch.shoot)&&G.fireCd<=0)tryShoot();
      updateWorld(dt);
    } else {
      elapsed+=dt; updateParticles(dt); updateStory(dt);
      cablePoints.forEach(function(cp){ cp.bulbMat.emissiveIntensity=1.3+Math.sin(elapsed*7+cp.z)*0.8; });
    }
    updateCamera(dt);
    renderer.render(scene,camera);
  }catch(err){
    errBox.style.display='block'; errBox.textContent='Error: '+(err&&err.message);
  }finally{
    requestAnimationFrame(frame);
  }
}
player.position.set(0,0,3);
updateHUD();
requestAnimationFrame(frame);

window.addEventListener('resize',function(){
  camera.aspect=window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth,window.innerHeight);
});

/* ================= ENTRADA, ruta circular i final al llac ================= */
G.finaleStage=0; G.routeFloor=0;
var _FY=FY;
FY=function(z){ if(z>6)return 0; return _FY(z); };
function inLake(x,z){ return x>=106&&x<=136&&z<=-166&&z>=-202; }
var _groundY=groundY;
groundY=function(x,z){ if(inLake(x,z))return 0; return _groundY(x,z); };
WALK.push({x0:-4.6,x1:4.6,z0:112,z1:6});
WALK.push({x0:4.6,x1:10.5,z0:2,z1:-4});
WALK.push({x0:-10.5,x1:-4.6,z0:-8,z1:-14});
WALK.push({x0:106,x1:136,z0:-166,z1:-202});

/* Signs with cached canvas textures */
var signTexCache={}, signGeoBig=new THREE.PlaneGeometry(2.6,0.62), signGeoSmall=new THREE.PlaneGeometry(1.7,0.42);
function signTexture(text){
  if(signTexCache[text])return signTexCache[text];
  var c=document.createElement('canvas'); c.width=512; c.height=128; var g=c.getContext('2d');
  g.fillStyle='#2b1d10'; g.fillRect(0,0,512,128);
  g.strokeStyle='#c9a86a'; g.lineWidth=6; g.strokeRect(8,8,496,112);
  g.fillStyle='#f3e9d2'; g.font='bold 44px Trebuchet MS, sans-serif'; g.textAlign='center'; g.textBaseline='middle';
  var words=text.split(' '), lines=[], line='';
  words.forEach(function(w){ if((line+' '+w).length>19){ lines.push(line); line=w; } else line=line?line+' '+w:w; });
  lines.push(line);
  var fs=44; g.font='bold '+fs+'px Trebuchet MS, sans-serif';
  while(fs>20&&lines.some(function(l){return g.measureText(l).width>468;})){ fs-=2; g.font='bold '+fs+'px Trebuchet MS, sans-serif'; }
  lines.slice(0,2).forEach(function(l,i){ g.fillText(l,256,lines.length===1?64:42+i*44); });
  var t=new THREE.CanvasTexture(c); signTexCache[text]=t; return t;
}
var signGroups=[];
function makeSign(text,x,y,z,big,rotY){
  /* Que la placa no quedi tallada per la paret del passadís principal */
  if(!rotY&&Math.abs(x)>3&&Math.abs(x)<5.3){ var half=big?1.3:0.85; x=(x>0?1:-1)*Math.min(Math.abs(x),4.65-half); }
  var grp=new THREE.Group(); grp.position.set(x,y,z); if(rotY)grp.rotation.y=rotY; scene.add(grp);
  /* tros de fusta penjat de la roca amb dues cadenes, sense pal */
  var amplada=big?2.9:1.9;
  var fusta=box(amplada,big?1.05:0.72,0.09,MAT.wood,0,big?1.75:1.55,-0.06,grp);
  fusta.castShadow=true;
  [-1,1].forEach(function(cd){
    var cadena=new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.022,1.5,5),MAT.darkMetal);
    cadena.position.set(cd*amplada*0.38,(big?1.75:1.55)+0.95,-0.06);
    cadena.rotation.z=cd*0.22; grp.add(cadena);
  });
  var plate=new THREE.Mesh(big?signGeoBig:signGeoSmall,new THREE.MeshBasicMaterial({map:signTexture(text)}));
  plate.position.y=big?1.75:1.55; grp.add(plate);
  signGroups.push({grp:grp,x:x,y:y,z:z,text:text});
  return grp;
}

/* ---- L'entrada real (z 6..66, superfície adaptada) ---- */
(function entryZone(){
  box(11,0.4,106,MAT.floor,0,-0.2,59).castShadow=false;
  wallSeg(5.3,0,112,6); wallSeg(-5.3,0,112,69.5); wallSeg(-5.3,0,61.5,6); /* obertura del mirador-balco */
  var skyMat=new THREE.MeshBasicMaterial({color:0x9db9d4});
  /* Cel just per sobre de les parets (5,8) i més ample que el passadís:
     abans flotava a 7,6 i es veien falques negres als costats */
  var sky1=box(12.4,0.15,68,skyMat,0,5.95,78); sky1.castShadow=false;
  var sky2=box(12.4,0.15,15,skyMat,0,5.95,18.5); sky2.castShadow=false;
  var dl=new THREE.PointLight(0xd6e6ff,1.55,80,1.2); dl.position.set(0,5,82); scene.add(dl);
  // Llum dins el túnel d'entrada i a la boca de la mina: que es vegi bé el camí
  var tl=new THREE.PointLight(0xffd9a0,1.25,42,1.2); tl.position.set(0,4.2,35); scene.add(tl);
  var ml=new THREE.PointLight(0xffd9a0,1.1,38,1.2); ml.position.set(0,4.2,0); scene.add(ml);
  // rails from the parking to the mine mouth
  box(0.12,0.08,104,MAT.metal,-0.8,0.05,58).castShadow=false;
  box(0.12,0.08,104,MAT.metal,0.8,0.05,58).castShadow=false;
  for(var sz=109;sz>7;sz-=2.4) box(2.2,0.05,0.5,MAT.woodDark,0,0.02,sz).castShadow=false;
  // Aparcament: low car-like blocks
  var carM=new THREE.MeshStandardMaterial({color:0x5a6b7a,roughness:0.5,metalness:0.4});
  var carM2=new THREE.MeshStandardMaterial({color:0x7a4a3a,roughness:0.5,metalness:0.4});
  box(1.7,0.55,0.85,carM,3.6,0.3,99.5); box(1.7,0.55,0.85,carM2,3.6,0.3,102);
  box(0.85,0.55,1.7,carM,1.9,0.3,103.3);
  staticBlockers.push({x0:1.1,x1:4.6,z0:104.5,z1:98});
  makeSign('Aparcament d\'accés',-4.35,0,100,true);
  /* Centre d'interpretació (casa-botiga travessable) i mirador de la vall
     (balcó amb vistes): es construeixen a 75_centre_mirador.js */
  makeSign('Centre d\'interpretació',0.1,0,88.6,true);
  makeSign('Mirador de la vall',-3.3,0,64.4,true);
  // Túnel d'entrada: ~20 m of narrowed rock passage with the rails
  box(1.7,5.8,18,MAT.rock,-3.55,2.9,35).castShadow=false;
  box(1.7,5.8,18,MAT.rock,3.55,2.9,35).castShadow=false;
  box(11,0.4,18,MAT.rock,0,5.8,35).castShadow=false;
  /* Les parets del túnel també bloquegen: sense això en Bernat hi entrava
     i la càmera quedava dins la roca, amb un pla marró tapant la vista */
  staticBlockers.push({x0:2.55,x1:4.6,z0:44,z1:26});
  staticBlockers.push({x0:-4.6,x1:-2.55,z0:44,z1:26});
  [44.6,25.4].forEach(function(az){
    box(0.35,5.4,0.35,MAT.wood,-2.6,2.7,az); box(0.35,5.4,0.35,MAT.wood,2.6,2.7,az);
    box(5.6,0.35,0.35,MAT.wood,0,5.25,az);
  });
  makeSign("Túnel d'entrada · per les vies",0,0,46.2,true);
  // Zona de la mina a cel obert: old carts by the rails
  function miniCart(x,z,rot){
    var g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=rot; scene.add(g);
    var rust=new THREE.MeshStandardMaterial({color:0x6e4a2f,roughness:0.7,metalness:0.5});
    box(1.5,0.55,2.1,rust,0,0.42,0,g); box(1.65,0.15,2.25,MAT.darkMetal,0,0.75,0,g);
    [[-0.65,-0.7],[0.65,-0.7],[-0.65,0.7],[0.65,0.7]].forEach(function(w){
      var wh=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.09,12),MAT.darkMetal);
      wh.rotation.z=Math.PI/2; wh.position.set(w[0],0.05,w[1]); g.add(wh); });
  }
  miniCart(3.3,19,0.25); miniCart(-3.4,10,-0.15);
  staticBlockers.push({x0:2.4,x1:4.3,z0:20.5,z1:17.5});
  staticBlockers.push({x0:-4.3,x1:-2.4,z0:11.5,z1:8.5});
  makeSign('Pati de vagonetes',4.35,0,22,true);
  makeSign('Baixada al la galeria de la boca',0,0,6.8,true);
})();

/* ---- Els llacs dins la galeria: llac de l\'est, mirador entre llacs, llac de l\'oest ---- */
(function lakes(){
  function alcove(cx,cz,backX,rotY,name){
    /* Llac gran, com el del mirador: s'allunya i s'enfosqueix a poc a poc */
    var dir=backX>0?1:-1, llarg=30;
    box(llarg,0.4,16,MAT.rock,cx+dir*llarg/2,-0.25,cz).castShadow=false;
    /* aigua amb degradat: clara a prop, fosca al fons */
    var cv=document.createElement('canvas'); cv.width=256; cv.height=8;
    var g2=cv.getContext('2d'), gr=g2.createLinearGradient(0,0,256,0);
    gr.addColorStop(0,'#57b7dd'); gr.addColorStop(0.35,'#2e7bab');
    gr.addColorStop(0.7,'#173d5c'); gr.addColorStop(1,'#081826');
    g2.fillStyle=gr; g2.fillRect(0,0,256,8);
    var tex=new THREE.CanvasTexture(cv);
    if(dir<0){ tex.wrapS=THREE.RepeatWrapping; tex.repeat.x=-1; }
    var water=new THREE.Mesh(new THREE.PlaneGeometry(llarg,15),
      new THREE.MeshStandardMaterial({map:tex,emissive:0x0d3350,emissiveIntensity:0.55,roughness:0.18}));
    water.rotation.x=-Math.PI/2; /* sense gir z: l'aigua no envaeix la galeria */
    water.position.set(cx+dir*llarg/2,0.1,cz); water.castShadow=false; scene.add(water);
    /* riba llunyana fosca i muntanyes en silueta, com al mirador */
    var darkM=new THREE.MeshStandardMaterial({color:0x14202c,roughness:1});
    box(1.4,7,17,darkM,backX+dir*19,3.2,cz).castShadow=false;
    for(var m=0;m<4;m++){
      var peak=new THREE.Mesh(new THREE.ConeGeometry(3.4+m,6+m*1.6,5),darkM);
      peak.position.set(backX+dir*(15+m*1.5),2.6+m*0.7,cz-6+m*4);
      peak.castShadow=false; scene.add(peak);
    }
    box(llarg,0.4,16,MAT.rock,cx+dir*llarg/2,7.4,cz).castShadow=false;
    box(llarg,7.6,1.2,MAT.rock,cx+dir*llarg/2,3.4,cz+8.2).castShadow=false;
    box(llarg,7.6,1.2,MAT.rock,cx+dir*llarg/2,3.4,cz-8.2).castShadow=false;
    for(var i=0;i<5;i++){ var rk=new THREE.Mesh(rockGeo,MAT.rock);
      rk.position.set(cx+dir*(1+i*2.2),0.15,cz+(Math.random()*9-4.5));
      rk.scale.setScalar(0.35+Math.random()*0.4); rk.castShadow=true; scene.add(rk); }
    makeSign(name,cx-dir*0.4,0,cz,false,rotY);
  }
  alcove(5.2,-1,11.1,-Math.PI/2,'Llac de l\'est');
  alcove(-5.2,-11,-11.1,Math.PI/2,'Llac de l\'oest');
  box(0.08,0.08,2.6,MAT.woodDark,-4.85,1.0,-6);
  makeSign("Mirador entre llacs",-4.35,0,-6,false);
})();

/* ---- Cada galeria reprodueix la ruta circular de la superfície, sota terra ---- */
var ROUTE_STOPS=['Entrada de la mina','Centre d\'interpretació','Mirador de la vall',"Túnel d'entrada",'Pati de vagonetes','Llac de l\'est',"Mirador entre llacs",'Llac de l\'oest','Tornada · baixada'];
(function floorStations(){
  var lakePanelM=new THREE.MeshStandardMaterial({color:0x2e7bab,emissive:0x1a5a80,emissiveIntensity:1.1,roughness:0.2});
  FLOOR_INFO.forEach(function(fi){
    var len=fi.z0-fi.z1;
    for(var i=0;i<9;i++){
      var z=fi.z0-(i+0.5)*(len/9), x=(i%2===0)?-4.45:4.45, y=FY(z);
      makeSign(ROUTE_STOPS[i],x,y,z,false);
      if(i===5||i===7) box(0.14,1.15,1.7,lakePanelM,x*1.09,y+1.5,z).castShadow=false;
      if(i===2||i===6){ box(0.07,0.07,1.8,MAT.woodDark,x*0.92,y+1.0,z); }
    }
  });
})();

/* ---- El llac final: sortida, barca de rescat i dic de contenció ---- */
var boatGroup=new THREE.Group();
(function lakeScene(){
  var cx=120,cz=-184;
  var grad=document.createElement('canvas'); grad.width=32; grad.height=256;
  var gg=grad.getContext('2d'); var gr=gg.createLinearGradient(0,0,0,256);
  gr.addColorStop(0,'#33506e'); gr.addColorStop(0.55,'#7d97ad'); gr.addColorStop(0.8,'#d9a05a'); gr.addColorStop(1,'#e8c88a');
  gg.fillStyle=gr; gg.fillRect(0,0,32,256);
  var sky=new THREE.Mesh(new THREE.SphereGeometry(78,18,12),
    new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(grad),side:THREE.BackSide,fog:false}));
  sky.position.set(cx,0,cz); scene.add(sky);
  var ground=new THREE.Mesh(new THREE.CircleGeometry(48,26),new THREE.MeshStandardMaterial({color:0x77684e,roughness:1}));
  ground.rotation.x=-Math.PI/2; ground.position.set(cx,-0.08,cz); ground.receiveShadow=true; scene.add(ground);
  var water=new THREE.Mesh(new THREE.CircleGeometry(30,26),
    new THREE.MeshStandardMaterial({color:0x2e6b8a,transparent:true,opacity:0.88,roughness:0.15,emissive:0x0d2f42,emissiveIntensity:0.4}));
  water.rotation.x=-Math.PI/2; water.position.set(cx,0.1,cz); scene.add(water);
  var mountM=new THREE.MeshBasicMaterial({color:0x51606e,fog:false});
  [[86,-214,26],[150,-216,32],[160,-160,22],[84,-156,20],[120,-224,36]].forEach(function(m){
    var cone=new THREE.Mesh(new THREE.ConeGeometry(m[2]*0.7,m[2],5),mountM);
    cone.position.set(m[0],m[2]*0.32,m[1]); scene.add(cone); });
  var sun=new THREE.PointLight(0xffe0b0,0.85,110,1.2); sun.position.set(cx,17,cz); scene.add(sun);
  // Barca de rescat
  boatGroup.position.set(124,0.05,-188); scene.add(boatGroup);
  var hullM=new THREE.MeshStandardMaterial({color:0x9a3b2a,roughness:0.6});
  box(1.9,0.55,4.6,hullM,0,0.3,0,boatGroup);
  var prow=new THREE.Mesh(new THREE.ConeGeometry(0.95,1.6,4),hullM);
  prow.rotation.x=Math.PI/2; prow.rotation.y=Math.PI/4; prow.position.set(0,0.3,-3.0); boatGroup.add(prow);
  box(1.7,0.12,0.5,MAT.wood,0,0.62,-0.8,boatGroup); box(1.7,0.12,0.5,MAT.wood,0,0.62,0.9,boatGroup);
  var mast=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,2.6,8),MAT.woodDark);
  mast.position.set(0,1.8,0.4); boatGroup.add(mast);
  var ring=new THREE.Mesh(new THREE.TorusGeometry(0.32,0.09,8,18),new THREE.MeshStandardMaterial({color:0xff7a2a,roughness:0.5}));
  ring.position.set(0.7,0.85,-1.4); boatGroup.add(ring);
  boatGroup.traverse(function(o){ if(o.isMesh)o.castShadow=true; });
  makeSign('Barca de rescat',121.5,0,-183.5,false);
  // Dic de contenció (epíleg), a un costat del llac
  var conc=new THREE.MeshStandardMaterial({color:0x9aa0a4,roughness:0.9});
  box(2.6,4.6,26,conc,105.5,2.3,cz);
  box(3.4,0.4,26,MAT.darkMetal,105.5,4.8,cz);
  for(var pz2=-196;pz2<=-172;pz2+=4){ box(0.12,3.4,0.12,MAT.metal,107.2,1.7,pz2); }
  box(4.2,0.15,0.15,MAT.wood,107.2,3.3,-184);
  var crane=new THREE.Group(); crane.position.set(108,0,-197); scene.add(crane);
  var cpole=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.14,9.5,8),MAT.metal); cpole.position.y=4.75; crane.add(cpole);
  var carm=box(5.5,0.22,0.22,MAT.metal,2.2,9.3,0,crane);
  makeSign('Dic de contenció',108.6,0,-178,true);
  makeSign("Perquè la mina no es torni a inundar",108.6,0,-190.5,false);
  // Conducte de sortida a la galeria (vora el transformador)
  var ductM=new THREE.MeshStandardMaterial({color:0x14100c,roughness:1});
  box(0.4,2.8,0.4,ductM,4.8,-12+1.4,-199.2); box(0.4,2.8,0.4,ductM,4.8,-12+1.4,-202.8);
  box(0.4,0.4,4,ductM,4.8,-12+2.9,-201);
  var ductW=box(0.25,2.2,3.2,MAT.water,4.85,-12+1.15,-201); ductW.castShadow=false;
  makeSign('Conducte de sortida · al llac',3.4,-12,-198.6,false);
})();

/* ---- Flux del final: del transformador al llac ---- */
var fadeEl=document.createElement('div');
fadeEl.style.cssText='position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .65s;z-index:8';
document.body.appendChild(fadeEl);
var _currentInteract2=currentInteract;
currentInteract=function(){
  var best=_currentInteract2(), cand=[];
  if(G.finaleStage===1)cand.push({x:3.4,z:-201,btn:'AL LLAC',dur:1.4,label:'Busseja pel conducte inundat: desemboca al llac',act:'exitLake'});
  if(G.finaleStage===2)cand.push({x:124,z:-188,btn:'BARCA',dur:0.8,label:'Puja a la barca de rescat',act:'boat'});
  for(var i=0;i<cand.length;i++){ var d=Math.hypot(G.px-cand[i].x,G.pz-cand[i].z);
    if(d<2.8&&(!best||d<Math.hypot(G.px-best.x,G.pz-best.z)))best=cand[i]; }
  return best;
};
var _doInteract2=doInteract;
doInteract=function(it){
  if(it.act==='exitLake'){
    fadeEl.style.opacity='1'; sDrain();
    setTimeout(function(){
      G.px=118; G.pz=-184; G.py=0; G.yaw=0; G.vy=0; G.diving=false;
      camPos.set(118,3.4,-176);
      G.finaleStage=2;
      story('En Bernat','AIRE! EL LLAC!','He sortit nedant al mig del llac! Allà hi ha la barca de la Marta esperant-me. Nedant cap allà!',7);
      fadeEl.style.opacity='0';
    },750);
    return;
  }
  if(it.act==='boat'){ endGame(true); return; }
  _doInteract2(it);
  if(it.act==='cable'&&it.cp&&it.cp.floor===5&&it.cp.done){
    G.pendingWin=0; G.finaleStage=1;
    story('En Bernat','EL GENERADOR FUNCIONA!','El generador ha arrencat i tota la mina s\'ha encès! Però l\'aigua puja: he de sortir nedant pel conducte de la paret est, fins al mig del llac, on m\'espera la barca de la Marta. Segueix el GPS!',9);
  }
};
var _updateWorld2=updateWorld;
updateWorld=function(dt){
  _updateWorld2(dt);
  if(G.mode==='playing'&&G.finaleStage===2){
    G.thirst=100; G.hunger=100; G.oxygen=100;
    boatGroup.position.y=0.05+Math.sin(elapsed*1.4)*0.05;
    boatGroup.rotation.z=Math.sin(elapsed*0.9)*0.02;
  }
  if(G.mode==='playing'&&G.finaleStage===0&&G.pz<6&&G.pz>-40){
    if(G.routeFloor!==1){ G.routeFloor=1;
      story('En Bernat','La ruta, sota terra','Aquest galeria reprodueix la ruta circular de la superfície, galeria a galeria: entrada, centre d\'interpretació, mirador de la vall, túnel, pati de vagonetes, llac de l\'est, mirador entre llacs, llac de l\'oest i tornada. Els cartells de les parets la van marcant.',7); }
  }
};
var _updateCamera2=updateCamera;
updateCamera=function(dt){
  if(G.mode==='intro'){
    player.position.set(G.px,G.py,G.pz); player.rotation.y=G.yaw;
    var t=elapsed*0.1;
    camera.position.set(G.px+Math.sin(t)*3.2,2.2,G.pz+5.6+Math.cos(t)*1.1);
    camera.lookAt(G.px,1.1,G.pz-5);
    return;
  }
  _updateCamera2(dt);
};
var _resetGame2=resetGame;
resetGame=function(){
  _resetGame2();
  G.finaleStage=0; G.routeFloor=0; G.px=0; G.pz=108; G.py=0; G.yaw=0;
  fadeEl.style.opacity='0';
  player.position.set(0,0,108);
};
/* Start at the access parking */
G.px=0; G.pz=108; G.py=0;
player.position.set(0,0,108);
