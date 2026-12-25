/* ================= JOYSTICK I CÀMERA =================
   Joystick circular analògic, i càmera darrere l'espatlla que s'acosta
   quan no hi ha lloc o dins la botiga. */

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
    var ax0=G.px, az0=G.pz, pas=speed*dt;
    var nx=G.px+fx*dir*speed*dt;
    if(inWalk(nx,G.pz)&&!blockedAt(nx,G.pz)&&stepOK(nx,G.pz))G.px=nx;
    var nz=G.pz+fz*dir*speed*dt;
    if(inWalk(G.px,nz)&&!blockedAt(G.px,nz)&&!gateBlock(G.pz,nz,G.px)&&stepOK(G.px,nz))G.pz=nz;
    /* topa de cara amb una cantonada de roca: la ressegueix en lloc d'encallar-se */
    if(Math.hypot(G.px-ax0,G.pz-az0)<pas*0.35)for(var gi=0;gi<6;gi++){ var ga=[0.5,-0.5,0.95,-0.95,1.35,-1.35][gi], gc=Math.cos(ga), gs=Math.sin(ga), qx=ax0+(fx*gc-fz*gs)*dir*pas*0.8, qz=az0+(fx*gs+fz*gc)*dir*pas*0.8;
      if(inWalk(qx,qz)&&!blockedAt(qx,qz)&&!gateBlock(az0,qz,qx)&&stepOK(qx,qz)){ G.px=qx; G.pz=qz; break; } }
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

/* ---------- 2. Càmera d'espatlla ---------- */
var camK=1, camClose=0, prevPx=null, prevPz=null, playerSpeed=0, camSmooth=null;
updateCamera=function(dt){
  player.position.set(G.px,G.py,G.pz); player.rotation.y=G.yaw;
  if(G.mode!=='playing'){ camClose=0;
    if(G.mode==='intro'){ var ti=elapsed*0.1; camera.position.set(G.px+Math.sin(ti)*2.2,1.9,G.pz-4.6-Math.cos(ti)*0.6); camera.lookAt(G.px,1.35,G.pz); }
    return; }
  /* Una sola càmera: darrere l'espatlla, i s'acosta quan no hi ha lloc.
     Dins la botiga o molt a prop d'un rastre s'arrima més. */
  var fx=-Math.sin(G.yaw), fz=-Math.cos(G.yaw), rx=Math.cos(G.yaw), rz=-Math.sin(G.yaw);
  var dins=(G.px>0.2&&G.px<5.0&&G.pz>76.4&&G.pz<87.6), estret=G.pz>24&&G.pz<46;
  camClose+=((dins?1:0)-camClose)*(1-Math.exp(-dt*3));
  var C=TUNING.camera, dist=C.dist+(C.distPrim-C.dist)*camClose+(window.__corre?0.5:0), alt=C.alt+(C.altPrim-C.alt)*camClose, lat=(estret?0.2:0.55);
  function lliure(x,z){
    if(blockedAt(x,z)||(!G.anim&&gateBlock(G.pz,z,x)))return false;
    if(z>61&&z<70&&x>-7.5&&x<-4.4)return true;
    if(dins)return x>0.95&&x<4.4&&z>77.3&&z<86.7;
    if(estret&&Math.abs(x)>2.4)return false;
    /* marge perquè la càmera no entri a la roca, que fa panxa cap endins */
    if(Math.abs(x)>5.2&&x<60&&z<4&&cirDe(x,z)>=0)return campCova(x,z,_lat).d<-0.75&&!PILARS.some(function(q){return Math.hypot(x-q[0],z-q[1])<q[2]+0.5;});
    var m=z<6?0.75:0.1; return inWalk(x+m,z)&&inWalk(x-m,z)&&(Math.abs(x)<4||(inWalk(x,z+m)&&inWalk(x,z-m)));
  }
  var k2=1; for(var t=0.12;t<=1.001;t+=0.08){ if(!lliure(G.px+(rx*lat-fx*dist)*t,G.pz+(rz*lat-fz*dist)*t)){ k2=Math.max(0.16,t-0.1); break; } }
  camK+=(k2-camK)*(1-Math.exp(-dt*(k2<camK?14:3)));
  var want=new THREE.Vector3(G.px+(rx*lat-fx*dist)*camK,G.py+alt+(1-camK)*0.55,G.pz+(rz*lat-fz*dist)*camK);
  if(!camSmooth||camSmooth.distanceTo(want)>9)camSmooth=want.clone();
  camSmooth.lerp(want,1-Math.exp(-dt*10));
  camera.position.copy(camSmooth);
  if(G.shake>0){ camera.position.x+=(Math.random()-0.5)*G.shake*0.4; camera.position.y+=(Math.random()-0.5)*G.shake*0.3; }
  var vertical=camera.aspect<1, fov=vertical?C.fovVertical:C.fovApaisat;
  if(!(window.__telescopi)&&Math.abs(camera.fov-fov)>0.1){ camera.fov=fov; camera.updateProjectionMatrix(); }
  camera.lookAt(G.px+fx*8+rx*lat*0.4,G.py+C.mira+G.aimY*3*camClose,G.pz+fz*8+rz*lat*0.4);
};
