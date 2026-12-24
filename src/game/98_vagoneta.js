/* ================= LA BAIXADA EN VAGONETA (v11) =================
   Tram horitzontal, vist de costat: la vagoneta va sola i en Bernat salta o
   s'ajup. No fa mal ni es pot perdre: es perden minerals. És opcional, a peu
   també s'hi arriba. L'escena viu lluny de la mina (x>400), sense corba. */
var TUNING_VIA={vel:11.5, accel:0.10, salt:9.6, gravetat:25, llarg:400, x0:400, z:300};
var via=null, VIATGES=[
  {id:'v1',x0:400,niv:2,de:-34.6,a:-46.5,nom:'La baixada de les trinxeres'},
  {id:'v2',x0:900,niv:4,de:-117.6,a:-131.5,nom:'La baixada de l\'aigua'}
];
(function preparaVies(){
  /* La vagoneta de sempre, al final del primer nivell; una altra al final del tercer */
  cart.zA=VIATGES[0].de; cart.zB=VIATGES[0].a; cart.z=cart.zA; cart.at='A'; cart.g.position.set(0,FY(cart.zA)+0.22,cart.zA);
  var c2=cart.g.clone(); c2.position.set(0,FY(VIATGES[1].de)+0.22,VIATGES[1].de); c2.userData.mobil=true; scene.add(c2); VIATGES[0].g=cart.g; VIATGES[1].g=c2;
  VIATGES.forEach(function(V){
    var X=V.x0, Z=TUNING_VIA.z, N=NIVELLS[V.niv], roca=new THREE.Color(N.roca), clar=new THREE.Color(N.clar), fusta=0x7a5230, ob=[], x=X+34, tipus=['roca','biga','forat'], ant='';
    /* recorregut amb llavor: sempre igual, cada cop més atapeït */
    while(x<X+TUNING_VIA.llarg-34){ var t; do{t=tipus[atzar()*3|0];}while(t===ant&&atzar()<0.7); ant=t; ob.push({t:t,x:x}); x+=atzar(15,21)-(x-X)/TUNING_VIA.llarg*4; }
    V.ob=ob; V.gemmes=[];
    function forat(px){ return ob.some(function(o){return o.t==='forat'&&Math.abs(o.x-px)<2.1;}); }
    /* paret del fons, terra i sostre, a facetes */
    var pf=null;
    for(var j=0;j<=(TUNING_VIA.llarg+70)/3;j++){ var px=X-35+j*3, pro=[[9,1.5],[4.5,0.6],[0,-1.6],[-3,-4],[-5.5,-5.5],[-9,-7]].map(function(q,i){ return [px+(soroll(i,j,2)-0.5),q[0]+(soroll(i,j,X)-0.5)*1.6,Z+q[1]-3+(soroll(j,i,X)-0.5)*1.8]; });
      if(pf)for(var i=0;i<5;i++){ _col.copy(roca).lerp(clar,soroll(i,j,5)*0.6).multiplyScalar([0.4,0.9,0.75,0.5,0.35][i]*(0.8+soroll(j,i,8)*0.35)); tri(pf[i],pf[i+1],pro[i],_col); _col.multiplyScalar(0.9); tri(pf[i+1],pro[i+1],pro[i],_col); }
      pf=pro;
      var h=6.6+soroll(j,3,X)*1.8; posa(GEO.con,clar.clone().multiplyScalar(0.55),px,h,Z-1.4,{sx:0.5,sy:1+soroll(j,1,X)*2.6,sz:0.5,rx:Math.PI,varia:0.3});
      if(j%3===0){ caixaF(0.3,7.4,0.3,fusta,px,1.6,Z-1.7,{varia:0.3}); caixaF(0.5,0.35,3.4,fusta,px,5.4,Z-0.2,{varia:0.3}); }
      if(j%4===1)for(var k=0;k<4;k++){ var hc=0.5+soroll(j,k)*0.9; posa(GEO.cristall,new THREE.Color(N.accent).multiplyScalar(0.5+soroll(k,j)*0.5),px+k*0.3-0.4,0.2+hc/2+soroll(k,j,3)*0.2,Z-2.6,{sx:hc*0.18,sy:hc,sz:hc*0.18,rz:(k-1.5)*-0.3,brilla:true}); }
    }
    for(px=X-34;px<X+TUNING_VIA.llarg+34;px+=1.5){
      if(!forat(px)){ caixaF(0.3,0.1,2.5,0x5a3f28,px,-0.1,Z,{varia:0.4}); [-0.8,0.8].forEach(function(d){caixaF(1.52,0.13,0.11,0xa09a92,px,0,Z+d);}); posa(GEO.roc,roca.clone().multiplyScalar(0.8),px,-1.0,Z+0.4,{sx:1.1,sy:0.85,sz:1.8,ry:px,varia:0.4}); }
      if(soroll(px,1)<0.16)caixaF(0.35,9,0.35,fusta,px,-5.2,Z-1,{varia:0.3});
    }
    if(V.niv===4)for(px=X-34;px<X+TUNING_VIA.llarg+34;px+=6)caixaF(6,0.1,9,0x1c8fa0,px,-3.4,Z+0.5,{brilla:true,varia:0.35});
    ob.forEach(function(o,n){
      if(o.t==='roca'){ posa(GEO.roc,clar,o.x,0.42,Z,{s:0.62,ry:n,varia:0.35}); posa(GEO.roc,roca,o.x+0.5,0.25,Z+0.4,{s:0.4,ry:n,varia:0.3}); posa(GEO.roc,0xffd23f,o.x,0.98,Z+0.1,{s:0.14,brilla:true}); }
      if(o.t==='biga'){ caixaF(0.5,0.5,4,fusta,o.x,2.35,Z,{varia:0.3}); caixaF(0.52,0.16,4.02,0xffb52e,o.x,2.08,Z,{brilla:true,varia:0}); [-0.15,0.18].forEach(function(d){caixaF(0.08,4,0.08,0x2a2c30,o.x+d,4.6,Z+d*4);}); }
      if(o.t==='forat')[-2.2,2.2].forEach(function(d){caixaF(0.2,0.5,2.6,0xffb52e,o.x+d,0.05,Z,{brilla:true,varia:0});});
      for(var k=0;k<3;k++)V.gemmes.push({x:o.x+(k-1)*1.7,y:o.t==='biga'?0.75:2.5-Math.abs(k-1)*0.35});
      if(n<ob.length-1){ var m=(o.x+ob[n+1].x)/2; V.gemmes.push({x:m-0.8,y:1.3},{x:m+0.8,y:1.3}); }
    });
    var im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.24),new THREE.MeshBasicMaterial({color:N.accent}),V.gemmes.length); im.userData.sempre=true; im.userData.mobil=true; im.frustumCulled=false; im.visible=false; scene.add(im); V.im=im;
  });
})();

(function passeig(){
  var css=document.createElement('style');
  css.textContent='#viaHud{position:fixed;inset:0;z-index:12;display:none;touch-action:none}#viaHud .dalt{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:12px;right:12px;display:flex;justify-content:space-between;align-items:center;gap:8px}'+
  '#viaHud .n{background:rgba(16,11,7,.78);border:1px solid rgba(255,190,90,.4);border-radius:12px;padding:8px 14px;font-weight:800;font-size:16px}#viaHud .s{background:rgba(16,11,7,.78);color:#ffe9b0;border:1px solid rgba(255,190,90,.4);border-radius:12px;padding:8px 14px;font-weight:700}'+
  '#viaHud .b{position:absolute;bottom:calc(34px + env(safe-area-inset-bottom,0px));width:41vw;max-width:230px;height:88px;border-radius:24px;font-size:19px;font-weight:900;border:2px solid rgba(255,255,255,.6);color:#1d1408;background:rgba(255,200,80,.92)}#viaHud .b:active{transform:scale(.96)}#viaHud .aj{left:14px;background:rgba(120,220,235,.92)}#viaHud .sa{right:14px}';
  document.head.appendChild(css);
  var hv=document.createElement('div'); hv.id='viaHud'; hv.innerHTML='<div class="dalt"><div class="n"></div><button class="s">Passa-ho</button></div><button class="b aj">AJUP-TE</button><button class="b sa">SALTA</button>'; document.body.appendChild(hv);
  var num=hv.querySelector('.n'), aj=false, m4=new THREE.Matrix4(), q4=new THREE.Quaternion(), v4=new THREE.Vector3(), e4=new THREE.Vector3(1,1,1), eul=new THREE.Euler();
  function salta(){ if(via&&via.y<=0.01&&!via.cau){ via.vy=TUNING_VIA.salt; sJump(); } }
  hv.querySelector('.sa').addEventListener('pointerdown',function(e){e.preventDefault();salta();});
  var ba=hv.querySelector('.aj'); ba.addEventListener('pointerdown',function(e){e.preventDefault();aj=true;}); ['pointerup','pointercancel','pointerleave'].forEach(function(n){ba.addEventListener(n,function(){aj=false;});});
  hv.querySelector('.s').addEventListener('click',function(){ if(via)acaba(); });
  window.addEventListener('keydown',function(e){ if(!via)return; if(['Space','ArrowUp','KeyW'].indexOf(e.code)>=0){ e.preventDefault(); if(!e.repeat)salta(); } if(['ArrowDown','KeyS'].indexOf(e.code)>=0){ e.preventDefault(); aj=true; } if(e.code==='Escape')acaba(); });
  window.addEventListener('keyup',function(e){ if(['ArrowDown','KeyS'].indexOf(e.code)>=0)aj=false; });

  iniciaPasseig=function(V){
    fadeEl.style.opacity='1'; G.mode='via-espera'; for(var k in keys)keys[k]=false;
    setTimeout(function(){
      document.getElementById('toast').style.display='none'; via={V:V,x:V.x0,y:0,vy:0,vel:7,aj:0,cop:0,n:0,t:0,cau:0,tx:G.px,tz:G.pz}; aj=false; G.mode='via'; V.gemmes.forEach(function(g){g.fet=false;}); V.ob.forEach(function(o){o.fet=false;}); V.im.visible=true;
      document.getElementById('hud').style.display='none'; document.getElementById('controls').style.display='none'; hv.style.display='block'; V.g.visible=true; fadeEl.style.opacity='0';
      storyQ.length=0; storyTimer=0.01;
    },650);
  };
  function acaba(){
    if(!via)return; var v=via, V=v.V; via=null; fadeEl.style.opacity='1'; G.mode='via-espera'; addScore(v.n*10);
    setTimeout(function(){
      V.im.visible=false; hv.style.display='none'; document.getElementById('hud').style.display='block'; document.getElementById('controls').style.display='flex';
      V.g.position.set(0,FY(V.a)+0.22,V.a); V.g.rotation.set(0,0,0); if(V.g===cart.g){ cart.z=cart.zB; cart.at='B'; }
      V.fet=true; G.px=1.9; G.pz=V.a; G.py=groundY(1.9,V.a); G.yaw=0; G.vy=0; G.anim=null; player.rotation.set(0,0,0); player.scale.set(1,1,1); legL.rotation.x=0; legR.rotation.x=0; camSmooth=null; visT=0; ambientNivell(0,true); G.mode='playing'; lastT=performance.now(); fadeEl.style.opacity='0';
      toast('💎 '+v.n+' de '+V.gemmes.length+' cristalls · +'+v.n*10,3.5,1); updateHUD();
    },600);
  }
  window.__viaAcaba=acaba;

  dibuixaVia=function(dt){
    var v=via, V=v.V, T=TUNING_VIA, Z=T.z; v.t+=dt; elapsed+=dt;
    v.vel+=(T.vel+(v.x-V.x0)/T.llarg*3-v.vel)*Math.min(1,dt*0.9); v.x+=v.vel*dt;
    v.vy-=T.gravetat*dt; v.y+=v.vy*dt; if(v.y<=0){ if(v.vy<-6){ beep(120,60,0.12,'square',0.05); burstVia(v.x,0.1,Z+0.9,0xffc46b,8); } v.y=0; v.vy=0; }
    v.aj+=((aj?1:0)-v.aj)*Math.min(1,dt*16); if(v.cop>0)v.cop-=dt;
    V.ob.forEach(function(o){ if(o.fet)return; var d=o.x-v.x; if(d<-2.4){o.fet=true;return;}
      var xoc=o.t==='roca'?Math.abs(d)<0.85&&v.y<0.62:o.t==='biga'?Math.abs(d)<0.6&&(v.aj<0.55||v.y>0.5):Math.abs(d)<1.45&&v.y<0.12;
      if(xoc){ o.fet=true; v.cop=0.7; v.vel*=0.42; if(o.t==='forat'){v.vy=7.5;v.y=0.05;} v.n=Math.max(0,v.n-3); sHit(); burstVia(o.x,1,Z+0.5,0xffb52e,16); } });
    V.gemmes.forEach(function(g,i){ if(!g.fet&&Math.abs(g.x-v.x)<0.95&&Math.abs(g.y-(v.y+1.1-v.aj*0.45))<1.0){ g.fet=true; v.n++; beep(900+(v.n%8)*90,1300+(v.n%8)*90,0.08,'sine',0.07); burstVia(g.x,g.y,Z,NIVELLS[V.niv].accent,4); }
      eul.set(0,v.t*2.4+i,0); m4.compose(v4.set(g.x,g.fet?-99:g.y+Math.sin(v.t*3+i)*0.07,Z),q4.setFromEuler(eul),e4); V.im.setMatrixAt(i,m4); }); V.im.instanceMatrix.needsUpdate=true;
    if(v.t%0.16<dt)beep(70+Math.random()*25,50,0.05,'square',0.018); if(Math.random()<dt*18&&v.y<0.05)burstVia(v.x-0.8,0.12,Z+0.8,0xffd27a,1);
    num.textContent='💎 '+v.n; if(v.x>V.x0+T.llarg){ acaba(); return; }
    /* vagoneta i en Bernat, de costat */
    var sac=v.cop>0?Math.sin(v.t*50)*0.06*v.cop:0, incl=Math.max(-0.22,Math.min(0.25,v.vy*0.022))+Math.sin(v.t*13)*0.012+sac;
    V.g.position.set(v.x,v.y+0.22,Z); V.g.rotation.set(0,-Math.PI/2,0); V.g.rotateX(incl); capes(V.g,true);
    player.visible=true; player.position.set(v.x-0.1,v.y+0.42-v.aj*0.22,Z); player.rotation.set(0,-Math.PI/2,0); player.rotateX(incl-v.aj*0.55); player.scale.set(1,1-v.aj*0.32,1); legL.rotation.x=-1.4; legR.rotation.x=-1.4;
    canari.p.lerp(v4.set(v.x+2.1,v.y+2.9-v.aj*0.6+Math.sin(v.t*5)*0.2,Z),Math.min(1,dt*7)); canari.g.position.copy(canari.p); canari.g.visible=canari.lliure; canari.g.rotation.y=-Math.PI/2; canari.ales.forEach(function(p){p.rotation.z=p.s*Math.sin(v.t*34);});
    updateParticles(dt); updateStory(dt);
    var ver=camera.aspect<1, dist=ver?12.5:9.2, fov=ver?66:50; if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
    camera.position.set(v.x+(ver?2.3:4.6),2.5+v.y*0.22+(v.cop>0?Math.random()*0.12:0),Z+dist); camera.lookAt(v.x+(ver?2.3:4.6),1.7+v.y*0.12,Z);
    /* llum de l'escena */
    var N=NIVELLS[V.niv]; scene.fog.color.setHex(N.boira).multiplyScalar(1.4); scene.fog.density=0.022; scene.background.copy(scene.fog.color); llumAmb.color.setHex(N.cel); llumAmb.intensity=0.75*NIVELL_LLUM; llumHemi.intensity=1.25*NIVELL_LLUM;
    headLamp.position.set(v.x+0.5,v.y+2.2,Z+0.6); headLamp.target.position.set(v.x+12,1,Z-1); headLamp.target.updateMatrixWorld(); headLamp.intensity=120; headLamp.angle=0.7;
    llumsReals.forEach(function(r,i){ r.qui=null; r.l.intensity=i<2?28:0; r.l.distance=16; r.l.color.setHex(i?N.accent:0xffc27a); r.l.position.set(v.x+(i?8:-1),i?2.5:3.4,Z+(i?-0.5:2.6)); });
    ombra.visible=false; llunyans.forEach(function(m){m.visible=true;}); trossos.forEach(function(t){t.m.visible=false;}); muntanyes.forEach(function(m){m.visible=false;}); renderer.render(scene,camera); canari.g.visible=true;
  };
  function burstVia(x,y,z,c,n){ burst(x,y,z,c,n,2.6,0.5,5); }
  var _ciV=currentInteract;
  currentInteract=function(){ var b=_ciV(); if(b&&(b.act==='cart'||b.act==='cartLocked')){ if(cart.at==='B')b=null; else if(b.act==='cart'){ b.btn='BAIXA'; b.label='Baixa en vagoneta. A peu també s\'hi arriba.'; } }
    var V=VIATGES[1]; if(!V.fet&&!b&&Math.hypot(G.px,G.pz-V.de)<2.6)b=galeriaEncesa(3)?{x:0,z:V.de,btn:'BAIXA',dur:0.5,label:'Baixa en vagoneta. A peu també s\'hi arriba.',act:'cart2'}:{x:0,z:V.de,btn:'🔒 VAGONETA',dur:0.5,label:'Sense corrent no es mou',act:'cartLocked'}; return b; };
  var _diV=doInteract;
  doInteract=function(it){ if(it.act==='cart'){ iniciaPasseig(VIATGES[0]); return; } if(it.act==='cart2'){ iniciaPasseig(VIATGES[1]); return; } if(it.act==='cartLocked'){ beep(180,120,0.18,'square',0.09); story('En Bernat','Aturada','Sense corrent no es mou. Primer, els quadres.',3.5); return; } _diV(it); };
  resetGame=(function(_r){ return function(){ via=null; hv.style.display='none'; _r(); VIATGES.forEach(function(V){ V.fet=false; V.im.visible=false; V.g.position.set(0,FY(V.de)+0.22,V.de); V.g.rotation.set(0,0,0); }); }; })(resetGame);
})();
var iniciaPasseig, dibuixaVia;
