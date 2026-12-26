/* ================= LLUM, AIGUA I RENDIMENT (v11) =================
   1. Tot el decorat fix es cou en pocs trossos (de 2.900 a uns 200 dibuixos).
   2. Els llums del joc són una llista; només els 5 que més compten prop
      d'en Bernat fan servir un llum de debò.
   3. Boira, llum general i color canvien de mica en mica amb el nivell.
   Va després de tots els mòduls que construeixen decorat. */
var TUNING_LLUM={reals:5, fanal:{i:26,d:19,color:0xffb866}, casc:{i:95,d:42}, exposicio:1.32, boost:9};

/* ---------- 1. Fusió del decorat estàtic ---------- */
(function fusiona(){
  scene.updateMatrixWorld(true);
  var fora=new Set([dyn,player,cart.g,boatGroup,wheel,wave.mesh,water4,pool5]);
  gates.forEach(function(g){fora.add(g.group);}); cablePoints.forEach(function(c){fora.add(c.group);});
  signGroups.forEach(function(s){fora.add(s.grp);}); zoneLights.forEach(function(z){fora.add(z.mesh);});
  if(window.__mobils)window.__mobils.forEach(function(o){fora.add(o);});
  var gast=[], tmp=new THREE.Matrix4();
  (function passa(o){
    if(fora.has(o)||o.userData.mobil)return;
    if(o.isMesh&&o.visible){
      var m=o.material;
      if(m&&(m.isMeshStandardMaterial||m.isMeshLambertMaterial)&&!m.vertexColors&&!m.transparent&&(!m.map||m===MAT.rock||m===MAT.floor)&&
         (!m.emissive||m.emissive.getHex()===0||m.emissiveIntensity===0)&&m!==transfLampMat){
        var c=m===MAT.rock?new THREE.Color(0x7d8790):m===MAT.floor?new THREE.Color(0x857a68):m.color.clone();
        if(m.metalness>0.5)c.multiplyScalar(0.85);
        var g=o.geometry;
        /* el que ve de fora (bancals, pics) no s'ha de barrejar amb les voltes, que hi passen per sota */
        if(!o.geometry.boundingBox)o.geometry.computeBoundingBox(); var bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld), mig=(bb.min.x+bb.max.x)/2;
        fornOn=mig<58&&bb.max.z>2&&bb.max.z-bb.min.z<200&&(bb.max.x-bb.min.x>8||Math.abs(mig)>14)?'vall':null;
        if(o.isInstancedMesh)for(var i=0;i<o.count;i++){ o.getMatrixAt(i,tmp); tmp.premultiply(o.matrixWorld); cou(g,tmp,c,false,0.22); }
        else cou(g,o.matrixWorld,c,false,m===MAT.rock||m===MAT.floor?0.25:0.1);
        fornOn=null; gast.push(o);
      }
    }
    o.children.slice().forEach(passa);
  })(scene);
  /* no s'esborren fins al final perquè els fills encara es puguin recórrer */
  gast.forEach(function(o){ if(o.children.length){ o.geometry=new THREE.BufferGeometry(); } else if(o.parent)o.parent.remove(o); });
  fornMalles();
  /* el que no es cou (portes, vagonetes, interactius) també deixa de tenir cares planes */
  scene.traverse(function(o){ if(!o.isMesh)return; var m=o.material, t=o.geometry.type, p=o.geometry.parameters;
    if(m&&m.flatShading){ m.flatShading=false; m.needsUpdate=true; }
    if((t==='DodecahedronGeometry'||t==='IcosahedronGeometry')&&p.detail===0)o.geometry=rocaGeo(p.radius,o.id%4); });
})();

/* ---------- 2. Llums ---------- */
var llumsVirtuals=[], llumsReals=[];
(function recull(){
  var tots=[]; scene.traverse(function(o){ if(o.isPointLight)tots.push(o); });
  tots.forEach(function(l){ var p=l.parent; l.updateWorldMatrix(true,false); llumsVirtuals.push({l:l,pare:p===scene?null:p,off:l.position.clone()}); p.remove(l); });
  for(var i=0;i<TUNING_LLUM.reals;i++){ var r=new THREE.PointLight(0xffffff,0,20,1.5); scene.add(r); llumsReals.push({l:r,qui:null}); }
})();
player.remove(headLamp); player.remove(headLamp.target); scene.add(headLamp); scene.add(headLamp.target);
var _pl=new THREE.Vector3();
function triaLlums(dt){
  var cand=[];
  function afegeix(id,x,y,z,color,i,d){ var dist=Math.hypot(x-G.px,(z-G.pz),(y-G.py)); if(i<=0.01||dist>d+26)return; cand.push({id:id,x:x,y:y,z:z,color:color,i:i,d:d,s:i*d/(6+dist*dist*0.35)}); }
  zoneLights.forEach(function(zl,k){ if(zl.t>0)afegeix('f'+k,zl.x,zl.y-0.15,zl.z,TUNING_LLUM.fanal.color,TUNING_LLUM.fanal.i*zl.t,TUNING_LLUM.fanal.d); });
  zonesLlum.forEach(function(q,k){ afegeix('q'+k,q.x,q.y,q.z,q.color,q.i*(q.fan?q.fan.t:1)*(q.flama?0.85+0.15*Math.sin(elapsed*11+k)*Math.sin(elapsed*7.3):1),q.d); });
  llumsVirtuals.forEach(function(v,k){ if(v.l.intensity<=0.01||v.l.visible===false)return;
    if(v.pare){ if(!v.pare.visible)return; v.pare.localToWorld(_pl.copy(v.off)); } else _pl.copy(v.l.position);
    afegeix('v'+k,_pl.x,_pl.y,_pl.z,v.l.color.getHex(),v.l.intensity*TUNING_LLUM.boost,v.l.distance||20); });
  cand.sort(function(a,b){return b.s-a.s;}); cand.length=Math.min(cand.length,llumsReals.length);
  var perId={}; cand.forEach(function(c){perId[c.id]=c;});
  /* cada llum real conserva el seu fins que s'apaga: sense salts */
  llumsReals.forEach(function(r){ if(r.qui&&perId[r.qui]){ aplica(r,perId[r.qui]); perId[r.qui].fet=true; } else { r.l.intensity*=Math.exp(-dt*9); if(r.l.intensity<0.3){ r.qui=null; r.l.intensity=0; } } });
  cand.forEach(function(c){ if(c.fet)return; var r=llumsReals.filter(function(q){return !q.qui;})[0]; if(r){ r.qui=c.id; r.l.intensity=0; aplica(r,c); } });
  function aplica(r,c){ r.l.position.set(c.x+corba(c.z,c.x),c.y,c.z); r.l.color.setHex(c.color); r.l.distance=c.d; r.l.intensity+=(c.i-r.l.intensity)*Math.min(1,dt*6); }
}

/* ---------- 3. Ambient per nivell ---------- */
var llumAmb=null, llumHemi=null, NIVELL_LLUM=1;
scene.traverse(function(o){ if(o.isAmbientLight)llumAmb=o; if(o.isHemisphereLight)llumHemi=o; });
var cBoira=new THREE.Color(0x9db6c8), cCel=new THREE.Color(), densitat=0.006, ambI=1.5;
scene.fog=new THREE.FogExp2(0x9db6c8,0.006); scene.background=new THREE.Color(0x9db6c8);
renderer.toneMappingExposure=TUNING_LLUM.exposicio;
function galeriaEncesa(n){ var fc=floorCables(n); return fc.length>0&&fc.every(function(c){return c.done;}); }
function ambientNivell(dt,ja){
  var z=G.pz, lluny=G.px>CORBA_XMAX, k=ja?1:Math.min(1,dt*1.6);
  var m=lluny?{a:0,b:0,k:0}:nivellMescla(z), A=NIVELLS[m.a], B=NIVELLS[m.b];
  if(z>24&&z<46&&!lluny){ A=B=NIVELLS[1]; }
  var tb=colorBarreja('boira',A,B,m.k,_cA), tc=colorBarreja('cel',A,B,m.k,_cB);
  var enc=!lluny&&B.n>0&&galeriaEncesa(B.n)?1:0;
  if(enc)tb.multiplyScalar(1.5);
  cBoira.lerp(tb,k); cCel.lerp(tc,k);
  densitat+=((A.densitat+(B.densitat-A.densitat)*m.k)*(enc?0.72:1)-densitat)*k;
  ambI+=((A.ambient+(B.ambient-A.ambient)*m.k)*(enc?1.45:1)-ambI)*k;
  scene.fog.color.copy(cBoira); scene.fog.density=densitat; scene.background.copy(cBoira);
  llumAmb.color.copy(cCel); llumAmb.intensity=ambI*0.55*NIVELL_LLUM; llumHemi.color.copy(cCel); llumHemi.groundColor.copy(cBoira); llumHemi.intensity=ambI*1.1*NIVELL_LLUM;
}
function colorBarreja(c,A,B,k,out){ out.setHex(A[c]); return out.lerp(_col.setHex(B[c]),k); }

/* ---------- Aigua viva ---------- */
(function aigua(){
  var c=document.createElement('canvas'); c.width=c.height=256; var g=c.getContext('2d');
  g.fillStyle='#0c4a5c'; g.fillRect(0,0,256,256); g.lineWidth=2.2;
  for(var ox=-1;ox<=1;ox++)for(var oy=-1;oy<=1;oy++)for(var i=0;i<34;i++){
    var x=soroll(i,1)*256+ox*256,y=soroll(i,2)*256+oy*256,r=14+soroll(i,3)*20;
    g.strokeStyle='rgba('+(90+soroll(i,4)*90|0)+',235,235,'+(0.16+soroll(i,5)*0.3)+')'; g.beginPath();
    for(var a=0;a<=8;a++){ var t=a/8*Math.PI*2,q=r*(0.75+0.35*soroll(i,a%8,6)); g[a?'lineTo':'moveTo'](x+Math.cos(t)*q,y+Math.sin(t)*q); } g.stroke(); }
  var t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.colorSpace=THREE.SRGBColorSpace;
  function fulla(m,w,l,op){ var gg=new THREE.PlaneGeometry(w,l,4,Math.ceil(l/1.5)); gg.rotateX(-Math.PI/2); m.geometry=gg;
    var tt=t.clone(); tt.needsUpdate=true; tt.repeat.set(w/6,l/6); m.material=new THREE.MeshBasicMaterial({map:tt,transparent:true,opacity:op,depthWrite:false}); return tt; }
  var t1=fulla(water4,10.4,34,0.62), t2=fulla(pool5,10.4,21,0.7);
  water4.position.y=-9+0.16;
  AIGUES.forEach(function(m){ if(m.userData.cau===undefined){ var tt=t.clone(); tt.needsUpdate=true; tt.repeat.set(1.6,1.6); m.material.map=tt; m.material.color.multiplyScalar(1.5); m.material.needsUpdate=true; } });
  window.__aigua=function(){ AIGUES.forEach(function(m){ if(m.userData.cau!==undefined){ m.material.opacity=0.32+0.25*Math.abs(Math.sin(elapsed*5+m.userData.cau*1.7)); m.scale.x=0.8+0.3*Math.sin(elapsed*7+m.userData.cau); } }); t1.offset.set(Math.sin(elapsed*0.2)*0.12,elapsed*0.035); t2.offset.set(elapsed*0.02,Math.sin(elapsed*0.3)*0.1);
    var b=0.8+0.2*Math.sin(elapsed*0.9); water4.material.color.setRGB(b*0.75,b,b); pool5.material.color.setRGB(b,b*0.9,b*0.8); };
})();

/* ---------- Ombra tova sota en Bernat (sense mapes d'ombra) ---------- */
renderer.shadowMap.enabled=false;
var ombra=(function(){ var c=document.createElement('canvas'); c.width=c.height=64; var g=c.getContext('2d'), r=g.createRadialGradient(32,32,2,32,32,31);
  r.addColorStop(0,'rgba(0,0,0,.62)'); r.addColorStop(1,'rgba(0,0,0,0)'); g.fillStyle=r; g.fillRect(0,0,64,64);
  var m=new THREE.Mesh(new THREE.PlaneGeometry(1.7,1.7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));
  m.rotation.x=-Math.PI/2; m.renderOrder=1; scene.add(m); return m; })();

/* ---------- Visibilitat per fondària: el que és lluny no es dibuixa ---------- */
var arrelsVis=[];
(function(){
  function afegeix(o){ if(o.isLight||o===player||llunyans.indexOf(o)>=0||muntanyes.indexOf(o)>=0||trossos.some(function(t){return t.m===o;}))return; arrelsVis.push(o); }
  scene.children.forEach(function(o){ if(o!==dyn)afegeix(o); });
  scene.traverse(function(o){ if(o.isMesh||o.isPoints||o.isLine||o.isSprite)if(!trossos.some(function(t){return t.m===o;})&&llunyans.indexOf(o)<0)o.frustumCulled=false; });
})();
var visT=0;
function visibilitat(){
  var z=G.pz, lluny=G.px>CORBA_XMAX;
  llunyans.forEach(function(m){ m.visible=lluny; });
  muntanyes.forEach(function(m){ m.visible=z>2&&!lluny; });
  /* On és en Bernat: a la galeria principal o dins d'un circuit. Des d'un lloc només
     es dibuixa l'altre si és a prop d'una boca: la roca tapa la resta. */
  var x=G.px, cb=lluny?-1:cirDe(x,z);
  function esVeu(ox,oz,ci,abast){
    var d=Math.hypot(ox-x,oz-z);
    if(ci===cb)return d<abast;
    if(ci>=0&&cb>=0)return Math.abs(x)<16&&d<22;
    if(cb>=0)return Math.abs(x)<24&&d<44;
    return d<34&&CIRCUITS[ci].boques.some(function(q){return Math.abs(q.z-z)<24&&Math.abs(q.z-oz)<16;});
  }
  trossos.forEach(function(t){ t.m.visible=!lluny&&esVeu(t.x,t.z,t.ci,z>0?85:58); });
  dyn.children.forEach(function(o){ if(o.userData.zVis===undefined&&o.isGroup)o.traverse(function(q){q.frustumCulled=false;}); o.userData.zVis=1; capes(o,!lluny&&esVeu(o.position.x,o.position.z,cirDe(o.position.x,o.position.z),46)); });
  arrelsVis.forEach(function(o){ if(o.userData.sempre)return; var p=o.position; if(p.x===0&&p.z===0)return;
    capes(o,p.x>CORBA_XMAX?lluny:(!lluny&&esVeu(p.x,p.z,cirDe(p.x,p.z),z>0?95:52))); });
}
function capes(o,v){ if(o.userData.capa===v)return; o.userData.capa=v; o.traverse(function(q){ if(v)q.layers.enable(0); else q.layers.disable(0); }); }

/* ---------- Bucle: tot el que és llum passa després de moure el món ---------- */
var _uwLlum=updateWorld;
updateWorld=function(dt){
  _uwLlum(dt);
  zoneLights.forEach(function(zl){ var o=zl.on?1:0; zl.t+=(o-zl.t)*Math.min(1,dt*7); var p=zl.t*(zl.on&&zl.t<0.9&&Math.random()<0.4?0.3:1);
    zl.mat.color.setRGB(0.16+1.6*p,0.13+1.15*p,0.09+0.6*p); });
};
function preparaRender(dt){
  visT-=dt; if(visT<=0){ visT=0.18; visibilitat(); }
  ambientNivell(dt,false); triaLlums(dt); window.__aigua();
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw), b=corba(G.pz,G.px), hy=G.py+1.85;
  headLamp.position.set(G.px+b+fx*0.75,hy,G.pz+fz*0.75);
  var tx=G.px+fx*9, tz=G.pz+fz*9; headLamp.target.position.set(tx+corba(tz,tx),hy-1.5+G.aimY*3,tz); headLamp.target.updateMatrixWorld();
  headLamp.intensity=TUNING_LLUM.casc.i*(G.upg&&G.upg.lamp?1.5:1)*(G.pz>8||G.px>CORBA_XMAX?0:1); headLamp.distance=TUNING_LLUM.casc.d*(G.upg&&G.upg.lamp?1.4:1); headLamp.angle=0.62; headLamp.penumbra=0.75; headLamp.decay=1.25;
  ombra.position.set(G.px,(typeof groundY==='function'?groundY(G.px,G.pz):0)+0.06,G.pz); ombra.scale.setScalar(Math.max(0.4,1-(G.py-ombra.position.y)*0.25)); ombra.visible=player.visible&&!(G.anim);
}
ambientNivell(0,true); visibilitat();
