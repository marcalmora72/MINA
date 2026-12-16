/* ================= CONTROLS CIRCULARS, CÀMERA DE CASA I FONA (v2.5) =================
   Peticions de Marçal després de provar la v2.4:
   1. Fora els 4 botons: joystick circular analògic.
   2. Primer pla no subjectiu: càmera darrere del casc, a un costat de
      l'espatlla, amb el miner sempre de referència a la imatge. Dins la
      casa-botiga i quan s'atura davant d'un rètol; en sortir/allunyar-se,
      torna a tercera persona.
   3. Punt de mira en dues premudes, com el golf: primera premuda surt el
      punt i la trajectòria, apuntes suau, segona premuda tires i desapareix.
   4. Pedra com una fona: arc semicircular tipus tir de bàsquet, amb
      trajectòria prevista en punts mentre apuntes. */

/* ---------- 1. Joystick circular ---------- */
var joy={x:0,y:0,id:null};
(function buildJoystick(){
  var pad=document.querySelector('.pad'); if(pad)pad.remove();
  var st=document.createElement('style');
  st.textContent='#joyBase{position:relative;width:132px;height:132px;border-radius:50%;'
    +'background:radial-gradient(circle,rgba(60,42,22,.55),rgba(30,20,12,.85));'
    +'border:2px solid rgba(255,190,90,.55);pointer-events:auto;touch-action:none;flex:none}'
    +'#joyBase:before{content:"";position:absolute;inset:31px;border-radius:50%;border:1px dashed rgba(255,217,138,.4)}'
    +'#joyKnob{position:absolute;left:50%;top:50%;width:56px;height:56px;border-radius:50%;'
    +'background:radial-gradient(circle at 35% 30%,#ffd98a,#b97e2e);border:2px solid rgba(255,233,176,.8);'
    +'transform:translate(-50%,-50%);box-shadow:0 4px 14px rgba(0,0,0,.55)}'
    +'#joyBase .joyDir{position:absolute;color:rgba(255,217,138,.75);font-size:13px;pointer-events:none}';
  document.head.appendChild(st);
  var base=document.createElement('div'); base.id='joyBase'; base.setAttribute('aria-label','Joystick circular de moviment');
  base.innerHTML='<span class="joyDir" style="left:50%;top:5px;transform:translateX(-50%)">▲</span>'
    +'<span class="joyDir" style="left:50%;bottom:5px;transform:translateX(-50%)">▼</span>'
    +'<span class="joyDir" style="left:7px;top:50%;transform:translateY(-50%)">◀</span>'
    +'<span class="joyDir" style="right:7px;top:50%;transform:translateY(-50%)">▶</span>'
    +'<div id="joyKnob"></div>';
  var controls=document.getElementById('controls');
  controls.insertBefore(base,controls.firstChild);
  var knob=base.querySelector('#joyKnob');
  function setKnob(){ knob.style.transform='translate(calc(-50% + '+(joy.x*38)+'px),calc(-50% + '+(joy.y*38)+'px))'; }
  function fromEvent(e){
    var r=base.getBoundingClientRect();
    var dx=(e.clientX-(r.left+r.width/2))/(r.width/2);
    var dy=(e.clientY-(r.top+r.height/2))/(r.height/2);
    var m=Math.hypot(dx,dy); if(m>1){ dx/=m; dy/=m; }
    if(m<0.12){ dx=0; dy=0; }
    joy.x=dx; joy.y=dy; setKnob();
  }
  base.addEventListener('pointerdown',function(e){ e.preventDefault(); audio(); joy.id=e.pointerId; base.setPointerCapture(e.pointerId); fromEvent(e); });
  base.addEventListener('pointermove',function(e){ if(joy.id===e.pointerId)fromEvent(e); });
  function end(e){ if(joy.id===e.pointerId){ joy.id=null; joy.x=0; joy.y=0; setKnob(); } }
  base.addEventListener('pointerup',end); base.addEventListener('pointercancel',end);
})();

/* Moviment analògic: amunt/avall avança o recula amb la intensitat del dit,
   esquerra/dreta gira suaument en proporció. Teclat igual que abans. */
var _movePlayerBase=movePlayer;
movePlayer=function(dt){
  if(G.aiming){
    /* Amb la pedra activada, els controls mouen la punta de l'arc en
       totes direccions i en Bernat no es mou, fins que tires. */
    var ax=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+joy.x;
    var ay=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0)-joy.y;
    G.aimTX=Math.max(-0.9,Math.min(0.9,(G.aimTX||0)+ax*dt*1.5));
    G.aimTY=Math.max(-0.55,Math.min(0.75,(G.aimTY||0)+ay*dt*1.2));
    legL.rotation.x=0; legR.rotation.x=0;
    return;
  }
  var fwd=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)-joy.y;
  var rot=(keys.ArrowLeft||keys.KeyA?1:0)-(keys.ArrowRight||keys.KeyD?1:0)-joy.x*1.15; /* A/D giren com les fletxes */
  fwd=Math.max(-1,Math.min(1,fwd));
  G.yaw+=rot*1.9*dt;
  var speed=5.2*Math.abs(fwd);
  if(inPool(G.px,G.pz))speed*=0.6;
  if(G.thirst<15||G.hunger<15)speed*=0.55;
  if(window.__corre)speed*=1.75; /* córrer mantenint premut */
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw);
  var dir=fwd<0?-1:1, moving=Math.abs(fwd)>0.05;
  if(moving){
    G.walkT+=dt*9*Math.abs(fwd);
    var nx=G.px+fx*dir*speed*dt;
    if(inWalk(nx,G.pz)&&!blockedAt(nx,G.pz)&&stepOK(nx,G.pz))G.px=nx;
    var nz=G.pz+fz*dir*speed*dt;
    if(inWalk(G.px,nz)&&!blockedAt(G.px,nz)&&!gateBlock(G.pz,nz,G.px)&&stepOK(G.px,nz))G.pz=nz;
    if(inPool(G.px,G.pz)&&Math.random()<dt*6){ burst(G.px,G.py+0.35,G.pz,0x9fd8ff,2,1.2,0.3,3); if(Math.random()<0.3)sSplash(); }
  }
  legL.rotation.x=moving?Math.sin(G.walkT)*0.65:0;
  legR.rotation.x=moving?-Math.sin(G.walkT)*0.65:0;
  armR.rotation.x=moving?Math.sin(G.walkT)*0.2-0.5:-0.5;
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
};

/* ---------- 4. Fona: pedra amb arc de bàsquet i trajectòria prevista ---------- */
var slingStones=[], trajDots=[], trajTimer=0, slingTarget=null;
G.aiming=false; var pressLatch=false;
(function buildTraj(){
  var m=new THREE.MeshBasicMaterial({color:0xffe27a,transparent:true,opacity:0.85});
  for(var i=0;i<18;i++){
    var d=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,5),m);
    d.visible=false; scene.add(d); trajDots.push(d);
  }
})();
function slingAim(){
  raycaster.setFromCamera({x:0,y:0},camera);
  var targets=[];
  enemies.forEach(function(e){ e.g.traverse(function(o){ if(o.isMesh)targets.push(o); }); });
  boomCrystals.forEach(function(b){ if(!b.dead)b.g.traverse(function(o){ if(o.isMesh)targets.push(o); }); });
  barricades.forEach(function(b){ if(!b.dead)b.g.traverse(function(o){ if(o.isMesh)targets.push(o); }); });
  fallRocks.forEach(function(r){ targets.push(r.m); });
  var hits=raycaster.intersectObjects(targets,false);
  var from=new THREE.Vector3(G.px-Math.sin(G.yaw)*0.45,G.py+1.5,G.pz-Math.cos(G.yaw)*0.45);
  var to=camera.position.clone().add(raycaster.ray.direction.clone().multiplyScalar(26));
  if(hits.length)to.copy(hits[0].point);
  /* Que l'arc sigui de debò semicircular: com a mínim 7 m de vol */
  if(from.distanceTo(to)<4.5){
    var dir=to.clone().sub(from).normalize();
    to=from.clone().add(dir.multiplyScalar(4.5)); to.y=Math.max(to.y,G.py+0.4);
  }
  return {from:from,to:to,hit:hits.length?hits[0]:null};
}
function slingVelocity(from,to){
  var dist=from.distanceTo(to);
  var T=Math.max(0.45,Math.min(1.0,dist/16));
  var v=to.clone().sub(from).divideScalar(T);
  v.y+=0.5*8*T; /* arc suau, poc pronunciat */
  return {v:v,T:T};
}
function updateTraj(dt){
  trajTimer-=dt;
  if(G.mode!=='playing'||!G.aiming){ trajDots.forEach(function(d){d.visible=false;}); return; }
  if(trajTimer<=0){ trajTimer=0.09; slingTarget=slingAim(); }
  if(!slingTarget)return;
  var sv=slingVelocity(slingTarget.from,slingTarget.to);
  /* La creu va al mig de la curvatura (el cim de l'arc), no al final */
  var cross=document.getElementById('crosshair');
  if(cross){
    var ta=sv.T/2;
    var apex=new THREE.Vector3(
      slingTarget.from.x+sv.v.x*ta,
      slingTarget.from.y+sv.v.y*ta-4*ta*ta,
      slingTarget.from.z+sv.v.z*ta).project(camera);
    cross.style.left=((apex.x*0.5+0.5)*100)+'%';
    cross.style.top=((-apex.y*0.5+0.5)*100)+'%';
  }
  for(var i=0;i<trajDots.length;i++){
    var t=sv.T*(i+1)/(trajDots.length+1);
    var d=trajDots[i];
    d.position.set(
      slingTarget.from.x+sv.v.x*t,
      slingTarget.from.y+sv.v.y*t-4*t*t,
      slingTarget.from.z+sv.v.z*t);
    var s=1-i/trajDots.length*0.45; d.scale.set(s,s,s);
    d.visible=true;
  }
}
function applyStoneHit(hit){
  if(!hit)return;
  var ent=hit.object.userData.ent, pt=hit.point;
  if(!ent||ent.kind==='rock'){
    for(var i=0;i<fallRocks.length;i++)if(fallRocks[i].m===hit.object){ destroyFallRock(i,true); return; }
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
  ent.hp--; sHit(); ent.stun=TUNING.stun.shotS;
  ent.g.traverse(function(o){ if(o.isMesh&&o.material.emissive){ o.material=o.material.clone(); o.material.emissive=new THREE.Color(0xff2222); o.material.emissiveIntensity=0.9; } });
  setTimeout(function(){ ent.g.traverse(function(o){ if(o.isMesh&&o.material.emissiveIntensity!==undefined&&o.material.emissive)o.material.emissiveIntensity=0.15; }); },90);
  burst(pt.x,pt.y,pt.z,0xbfe86b,7,3,0.35,6);
  if(ent.hp<=0)killEnemy(ent);
}
tryShoot=function(){
  if(G.mode!=='playing'||pressLatch)return;
  pressLatch=true;
  var btn=document.getElementById('btnShoot');
  if(!G.aiming){
    /* Primera premuda, com el golf: surt el punt de mira i la trajectòria */
    G.aiming=true; G.aimTX=G.aimX; G.aimTY=G.aimY; trajTimer=0;
    if(btn)btn.textContent='🎯 TIRA!';
    if(typeof tutoMark==='function')tutoMark('aim');
    return;
  }
  /* Segona premuda: tires seguint l'arc i el punt desapareix */
  G.aiming=false;
  if(btn)btn.textContent='🪨 FONA';
  if(G.fireCd>0)return;
  G.fireCd=0.45; sShoot();
  var aim=slingAim(), sv=slingVelocity(aim.from,aim.to);
  var pedra=new THREE.Mesh(new THREE.DodecahedronGeometry(0.14,0),
    new THREE.MeshStandardMaterial({color:0x8a7a66,roughness:0.95,flatShading:true}));
  pedra.position.copy(aim.from); pedra.castShadow=true; scene.add(pedra);
  slingStones.push({m:pedra,from:aim.from.clone(),v:sv.v,T:sv.T,t:0,hit:aim.hit});
  if(typeof BERNAT!=='undefined'&&BERNAT.armR)BERNAT.armR.rotation.x=-2.4;
};
var _updateWorldSling=updateWorld;
updateWorld=function(dt){
  _updateWorldSling(dt);
  if(!touch.shoot&&!keys.KeyF)pressLatch=false;
  for(var i=slingStones.length-1;i>=0;i--){
    var s=slingStones[i]; var prev=s.m.position.clone(); s.t+=dt;
    s.m.position.set(s.from.x+s.v.x*s.t, s.from.y+s.v.y*s.t-4*s.t*s.t, s.from.z+s.v.z*s.t);
    /* Impacte a qualsevol punt de l'arc, no només al final: si la pedra
       passa per la diana, compta com a encert en aquell moment. */
    if(s.t>0.04){
      var seg=s.m.position.clone().sub(prev), segLen=seg.length();
      if(segLen>0.001){
        raycaster.set(prev,seg.normalize()); raycaster.far=segLen+0.35;
        var tgts=[];
        enemies.forEach(function(e){ e.g.traverse(function(o){ if(o.isMesh)tgts.push(o); }); });
        boomCrystals.forEach(function(b){ if(!b.dead)b.g.traverse(function(o){ if(o.isMesh)tgts.push(o); }); });
        barricades.forEach(function(b){ if(!b.dead)b.g.traverse(function(o){ if(o.isMesh)tgts.push(o); }); });
        fallRocks.forEach(function(r){ tgts.push(r.m); });
        var hh=raycaster.intersectObjects(tgts,false);
        raycaster.far=Infinity;
        if(hh.length){
          burst(hh[0].point.x,hh[0].point.y,hh[0].point.z,0xc9b18a,6,2.5,0.35,6);
          applyStoneHit(hh[0]);
          scene.remove(s.m); s.m.geometry.dispose(); slingStones.splice(i,1);
          continue;
        }
      }
    }
    s.m.rotation.x+=dt*11; s.m.rotation.z+=dt*7;
    if(s.t>=s.T){
      burst(s.m.position.x,s.m.position.y,s.m.position.z,0xc9b18a,5,2,0.35,5);
      scene.remove(s.m); s.m.geometry.dispose(); slingStones.splice(i,1);
      applyStoneHit(s.hit);
    }
  }
};

/* ---------- 2+3. Primer pla d'espatlla i mira suau en dues premudes ---------- */
var camClose=0, prevPx=null, prevPz=null, playerSpeed=0, camSmooth=null;
var _updateCameraSling=updateCamera;
updateCamera=function(dt){
  /* Mira suau: la mira persegueix l'objectiu amb inèrcia, mai es bloqueja */
  if(G.aimTX===undefined){ G.aimTX=G.aimX; G.aimTY=G.aimY; }
  var k=1-Math.exp(-dt*14);
  G.aimX+=(G.aimTX-G.aimX)*k; G.aimY+=(G.aimTY-G.aimY)*k;
  if(typeof placeCrosshair==='function')placeCrosshair();
  var cross=document.getElementById('crosshair'), dot=document.getElementById('crossDot');
  var showAim=G.mode==='playing'&&G.aiming;
  if(cross)cross.style.opacity=showAim?0.95:0;
  if(dot)dot.style.opacity=showAim?1:0;
  _updateCameraSling(dt);
  if(G.mode!=='playing'){ camClose=0; prevPx=null; updateTraj(dt); return; }
  /* Velocitat d'en Bernat, per saber quan s'atura davant d'un rètol */
  if(prevPx!==null&&dt>0){
    var v=Math.hypot(G.px-prevPx,G.pz-prevPz)/dt;
    playerSpeed+=(v-playerSpeed)*Math.min(1,dt*6);
  }
  prevPx=G.px; prevPz=G.pz;
  /* Primer pla no subjectiu: dins la casa-botiga, o aturat davant d'un rètol */
  var insideHouse=(G.px>0.2&&G.px<5.0&&G.pz>76.4&&G.pz<87.6);
  var atSign=false;
  if(playerSpeed<0.6&&typeof signGroups!=='undefined'){
    for(var i=0;i<signGroups.length;i++){
      var sg=signGroups[i];
      if(sg.grp.visible&&Math.abs(FY(G.pz)-(sg.y||0))<=4&&
         Math.hypot(G.px-sg.x,G.pz-sg.z)<8){ atSign=true; break; }
    }
  }
  var want=(insideHouse||atSign)?1:0;
  camClose+=(want-camClose)*(1-Math.exp(-dt*2.6));
  /* Posició desitjada única i suau: barreja tercera persona i primer pla
     d'espatlla, sense que dos sistemes es barallin fotograma a fotograma
     (això era el rebot constant). */
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw);
  var rx=Math.cos(G.yaw), rz=-Math.sin(G.yaw);
  var shoulder=new THREE.Vector3(
    G.px+rx*0.78-fx*1.75, G.py+2.02, G.pz+rz*0.78-fz*1.75);
  if(insideHouse){
    shoulder.x=Math.max(0.95,Math.min(4.4,shoulder.x));
    shoulder.z=Math.max(77.4,Math.min(86.6,shoulder.z));
  }
  var target=camera.position.clone().lerp(shoulder,camClose);
  /* La càmera no travessa parets mai: si l'objectiu cau dins una paret,
     un moble o fora de l'espai transitable (la paret del darrere del
     mirador en el primer pla del rètol), s'acosta a en Bernat. */
  var head=new THREE.Vector3(G.px,G.py+1.85,G.pz);
  function lliure(x,z){
    if(blockedAt(x,z))return false;
    if(inWalk(x,z))return true;
    if(z>61&&z<70&&x>-7.5&&x<-4.4)return true;
    if(x>0.85&&x<4.45&&z>77.2&&z<86.8)return true;
    return false;
  }
  if(!lliure(target.x,target.z)){
    var found=false;
    for(var t=0.94;t>=0.15;t-=0.04){
      var x=head.x+(target.x-head.x)*t;
      var z=head.z+(target.z-head.z)*t;
      if(lliure(x,z)){ target.x=x; target.z=z; found=true; break; }
    }
    if(!found){ target.x=head.x; target.z=head.z; }
  }
  if(!camSmooth)camSmooth=camera.position.clone();
  camSmooth.lerp(target,1-Math.exp(-dt*5.0));
  /* Si tot i així el punt suau cau dins una paret, correcció immediata */
  if(!lliure(camSmooth.x,camSmooth.z)){
    camSmooth.x=target.x; camSmooth.z=target.z;
  }
  camera.position.copy(camSmooth);
  var look=new THREE.Vector3(
    G.px+fx*6-rx*0.85, G.py+1.42+G.aimY*3.0, G.pz+fz*6-rz*0.85);
  var farLook=new THREE.Vector3(G.px+fx*7,G.py+1.3,G.pz+fz*7);
  camera.lookAt(farLook.lerp(look,camClose));
  updateTraj(dt);
};
