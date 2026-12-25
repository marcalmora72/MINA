/* ================= LA TIROLINA (v13) =================
   Demanada per l'usuari: un nivell llarg, vist de costat, com el de la
   vagoneta. En Bernat baixa penjat per un túnel, puja les cames per no topar
   i salta d'un cable al següent fins al final. Caure no fa mal: es torna a
   agafar al cable següent i es perden cristalls.
   TIR.reach creix amb el ganxo (millora del nivell 2). */
var TUNING_TIR={vel:10.2, accel:3.2, salt:9.4, gravetat:19, llarg:470, marge:0.55, margeGanxo:0.95, gracia:0.16, z:460, penja:2.2, amunt:1.32, avis:7.5};
var tiro=null, TIROLINES=[
  {id:'t1',x0:400,niv:2,zp:zip,nom:'La tirolina del gran tall'},
  {id:'t2',x0:1000,niv:4,zp:zip2,nom:'La tirolina del llac cec'}
];
function camiTir(T,x){ var u=x-T.x0; return 6-u*0.045+Math.sin(u*0.031+T.niv)*2.1; } /* alçada mitjana del cable */
function cableY(c,x){ var t=(x-c.a)/(c.b-c.a); return c.ya+(c.yb-c.ya)*t-4*t*(1-t)*c.panxa; }

(function prepara(){
  TIROLINES.forEach(function(T){
    var P=TUNING_TIR, Z=P.z, N=NIVELLS[T.niv], roca=new THREE.Color(N.roca), clar=new THREE.Color(N.clar), terra=new THREE.Color(N.terra), accent=new THREE.Color(N.accent), fusta=0x7a5230, fosc=0x2a2c30, x=T.x0-4, k=0;
    T.cables=[]; T.ob=[]; T.gemmes=[];
    /* 1. els cables: cada cop més curts i amb el buit més gran */
    while(x<T.x0+P.llarg){
      var d=(x-T.x0)/P.llarg, ll=k===0?40:atzar(34,42)-d*7, a=x, b=x+ll;
      if(b>T.x0+P.llarg-14)b=T.x0+P.llarg+10;
      T.cables.push({a:a,b:b,ya:camiTir(T,a)+0.35,yb:camiTir(T,b)-0.15,panxa:0.5});
      if(b>T.x0+P.llarg)break;
      x=b+3+Math.min(1.8,d*2.6); k++;
    }
    /* 2. obstacles: sempre lluny dels salts, amb temps de reaccionar */
    var tipus=['agulla','biga','caixes'], ant='';
    T.cables.forEach(function(c,i){ var fi=i===T.cables.length-1, u=c.a+(i===0?17:11), lim=c.b-(fi?22:13), n=0;
      while(u<lim){ var t; do{t=tipus[atzar()*3|0];}while(t===ant); ant=t; T.ob.push({t:t,x:u,m:t==='biga'?0.4:t==='caixes'?1.5:0.65,dalt:cableY(c,u)-1.72}); u+=atzar(11,14); n++; }
    });
    function terraY(x){ return camiTir(T,x)-6.2; }
    /* 3. la cova: mig tub obert cap a la càmera */
    var pf=null, M=15;
    for(var j=0;j<=(P.llarg+90)/1.7;j++){ var px=T.x0-42+j*1.7, y=camiTir(T,px), fila=[];
      for(var i=0;i<=M;i++){ var an=Math.PI*(0.36+1.22*i/M), n=(sorollSuau(px*0.11+20,i*0.42+9,T.niv)-0.5)*3.4+(sorollSuau(px*0.33+20,i*0.9+9,T.niv+5)-0.5)*1.1;
        fila.push([px,y-1+Math.sin(an)*(5.9+n*0.55),Z-0.6+Math.cos(an)*(5.6+n)]); }
      /* la roca tallada, per damunt i per sota: en vertical omple la pantalla */
      fila.unshift([px,y+19,Z+3.2]); fila.push([px,y-24,Z+3.2]);
      if(pf)for(i=0;i<M+2;i++){ if(i===0||i===M+1){ _col.copy(roca).multiplyScalar(0.3); tri(pf[i],fila[i],pf[i+1],_col); tri(pf[i+1],fila[i],fila[i+1],_col); continue; } var h=Math.sin(Math.PI*(0.36+1.22*(i-0.5)/M));
        _col.copy(roca).lerp(clar,sorollSuau(px*0.2+9,i*0.5,T.niv+9)*0.7).lerp(terra,Math.max(0,-h-0.45)*1.3).multiplyScalar(h>0.55?0.42:h>-0.5?0.78-h*0.2:0.8);
        tri(pf[i],fila[i],pf[i+1],_col); tri(pf[i+1],fila[i],fila[i+1],_col); }
      pf=fila;
      if(j%5===2){ var l=atzar(0.8,2.4); posa(GEO.con,clar.clone().multiplyScalar(0.6),px,y+5.3-l*0.4,Z-atzar(1.5,3.5),{sx:l*0.26,sy:l,sz:l*0.26,rx:Math.PI,varia:0.2}); }
      if(j%4===0){ var r=atzar(0.4,1.1); posa(GEO.roc,roca.clone().multiplyScalar(0.8),px,terraY(px)+r*0.2,Z+atzar(-3.4,-1.6),{sx:r*1.3,sy:r,sz:r,ry:j,varia:0.25}); }
      if(j%9===4)for(var q=0;q<4;q++){ var hc=atzar(0.5,1.4); posa(GEO.cristall,accent.clone().multiplyScalar(atzar(0.45,0.95)),px+q*0.3-0.4,terraY(px)+hc*0.45,Z-2.9,{sx:hc*0.18,sy:hc,sz:hc*0.18,rz:(q-1.5)*-0.3,brilla:true,varia:0.4}); }
      if(j%14===7){ /* marc de fusta contra la paret, amb un llum */
        caixaF(0.36,11.4,0.36,fusta,px,y-2.4,Z-3.6,{varia:0.25}); caixaF(0.36,0.36,3.4,fusta,px,y+3.2,Z-2.2,{varia:0.25}); caixaF(0.04,0.9,0.04,fosc,px,y+2.6,Z-1.2); posa(GEO.bola,0xffd890,px,y+2.05,Z-1.2,{s:0.19,brilla:true,varia:0}); posa(GEO.con,fosc,px,y+2.3,Z-1.2,{sx:0.36,sy:0.22,sz:0.36}); }
    }
    /* 4. cables, ancoratges i el tram final pintat: «ara, salta» */
    T.cables.forEach(function(c,i){
      var S=Math.ceil((c.b-c.a)/2.4), pr=null, fi=i===T.cables.length-1;
      for(var j=0;j<=S;j++){ var x=c.a+(c.b-c.a)*j/S, y=cableY(c,x);
        if(pr){ var L=Math.hypot(x-pr[0],y-pr[1]), av=!fi&&pr[0]>c.b-TUNING_TIR.avis; caixaF(L+0.02,av?0.12:0.075,av?0.12:0.075,av?0xffb52e:0xc9ced4,(x+pr[0])/2,(y+pr[1])/2,Z,{rz:Math.atan2(y-pr[1],x-pr[0]),brilla:true,varia:0}); } pr=[x,y]; }
      [[c.a,c.ya,-1],[c.b,c.yb,1]].forEach(function(e){ var yt=camiTir(T,e[0])+5.2;
        caixaF(0.2,yt-e[1]+0.5,0.2,fosc,e[0]+e[2]*0.12,(yt+e[1])/2-0.1,Z,{varia:0}); posa(GEO.cil,e[2]>0&&!fi?0xffb52e:0x8d8a86,e[0]+e[2]*0.12,e[1],Z,{sx:0.24,sy:0.16,sz:0.24,rx:Math.PI/2,varia:0}); });
      if(!fi)for(var q=0;q<3;q++){ var fx=c.b-1.2-q*1.5, fy=cableY(c,fx)+0.75; [-1,1].forEach(function(s){ caixaF(0.62,0.13,0.06,0xffd23f,fx,fy+s*0.19,Z,{rz:-s*0.75,brilla:true,varia:0}); }); }
    });
    /* 5. obstacles que pugen del terra fins on arriben les cames */
    T.ob.forEach(function(o,n){ var y0=terraY(o.x)-0.6, h=o.dalt-y0;
      if(o.t==='agulla'){ posa(GEO.con,clar,o.x,y0+h/2,Z,{sx:0.95,sy:h*1.02,sz:0.95,varia:0.2}); posa(GEO.con,clar.clone().multiplyScalar(0.85),o.x+0.85,y0+h*0.3,Z-0.3,{sx:0.7,sy:h*0.62,sz:0.7,varia:0.2}); posa(GEO.roc,roca,o.x-0.5,y0+0.7,Z+0.3,{s:0.9,ry:n,varia:0.2}); }
      if(o.t==='biga'){ caixaF(0.4,0.4,4.6,fusta,o.x,o.dalt-0.2,Z,{varia:0.2}); [-1.9,1.9].forEach(function(d){caixaF(0.34,h,0.34,fusta,o.x,y0+h/2,Z+d-0.4,{varia:0.25});}); }
      if(o.t==='caixes'){ for(var yy=o.dalt-0.5,f=0;yy>y0;yy-=1.02,f++)for(var e=-1;e<=1;e+=2)caixaF(1.3,1,1.3,f%2?0x6a4426:fusta,o.x+e*0.68,yy,Z-0.1,{ry:0.08*((f+e)%2),varia:0.3}); }
      caixaF(o.t==='caixes'?2.7:0.6,0.08,0.5,0xff8a3a,o.x,o.dalt+(o.t==='agulla'?-0.25:0.05),Z+0.1,{brilla:true,varia:0});
    });
    /* 6. cristalls: a l'alçada del pit, i en arc a cada salt */
    T.cables.forEach(function(c,i){
      for(var x=c.a+(i?6:9);x<c.b-9;x+=2.6)if(!T.ob.some(function(o){return Math.abs(o.x-x)<o.m+1;}))T.gemmes.push({x:x,y:cableY(c,x)-1.35});
      var s=T.cables[i+1]; if(s)for(var q=0;q<4;q++){ var t=(q+0.5)/4; T.gemmes.push({x:c.b-1+(s.a-c.b+2.5)*t,y:c.yb+(s.ya-c.yb)*t-0.1+Math.sin(t*Math.PI)*1.1}); } });
    var im=new THREE.InstancedMesh(new THREE.OctahedronGeometry(0.22),new THREE.MeshBasicMaterial({color:N.accent}),T.gemmes.length); im.userData.sempre=true; im.userData.mobil=true; im.frustumCulled=false; im.visible=false; scene.add(im); T.im=im;
  });
})();

(function vol(){
  var css=document.createElement('style');
  css.textContent='#tirHud{position:fixed;inset:0;z-index:12;display:none;touch-action:none;user-select:none;-webkit-user-select:none}#tirHud .dalt{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:12px;right:12px;display:flex;align-items:center;gap:10px}'+
  '#tirHud .n,#tirHud .s{background:rgba(16,11,7,.78);border:1px solid rgba(255,190,90,.4);border-radius:12px;padding:8px 14px;color:#ffe9b0;font-weight:800;font-size:16px;white-space:nowrap}#tirHud .s{font-size:14px;min-height:44px}'+
  '#tirHud .p{flex:1;height:10px;border-radius:6px;background:rgba(16,11,7,.7);overflow:hidden}#tirHud .p i{display:block;height:100%;width:0;background:#ffc84a}'+
  '#tirHud .t{position:absolute;left:50%;top:calc(76px + env(safe-area-inset-top,0px));transform:translateX(-50%);width:max-content;max-width:86vw;text-align:center;background:rgba(16,11,7,.86);border:2px solid #ffc84a;border-radius:14px;padding:9px 16px;color:#fff1cf;font-size:16px;font-weight:700;opacity:0;transition:opacity .2s;pointer-events:none}'+
  '#tirHud .b{position:absolute;bottom:calc(34px + env(safe-area-inset-bottom,0px));width:42vw;max-width:240px;height:92px;border-radius:24px;font-size:19px;font-weight:900;border:2px solid rgba(255,255,255,.6);color:#1d1408;background:rgba(255,200,80,.92);touch-action:none}#tirHud .b.on{transform:scale(.95);filter:brightness(1.2)}#tirHud .b.ara{box-shadow:0 0 0 7px rgba(255,215,90,.55);background:#ffe45a}#tirHud .ca{left:14px;background:rgba(120,220,235,.92)}#tirHud .sa{right:14px}';
  document.head.appendChild(css);
  var hv=document.createElement('div'); hv.id='tirHud'; hv.innerHTML='<div class="dalt"><div class="n"></div><div class="p"><i></i></div><button class="s">Passa-ho</button></div><div class="t" role="status"></div><button class="b ca">PUJA LES CAMES</button><button class="b sa">SALTA</button>'; document.body.appendChild(hv);
  var num=hv.querySelector('.n'), barra=hv.querySelector('.p i'), txt=hv.querySelector('.t'), bc=hv.querySelector('.ca'), bs=hv.querySelector('.sa'), cames=false, vist={}, m4=new THREE.Matrix4(), q4=new THREE.Quaternion(), v4=new THREE.Vector3(), e4=new THREE.Vector3(1,1,1), eul=new THREE.Euler();
  /* politja amb manillar */
  var politja=new THREE.Group(), pm=motlle(); pm.p(FORMA.cil,0x8d939c,0,0.02,0,[0.13,0.1,0.13],[1.57,0,0]).p(FORMA.dau,0xc8402c,0,-0.14,0,[0.07,0.32,0.09]).p(FORMA.cil,0xffc81e,0,-0.3,0,[0.045,0.86,0.045],[1.57,0,0]).fes(politja,0.015); politja.userData.mobil=true; politja.userData.sempre=true; politja.visible=false; scene.add(politja);

  function salta(){ var v=tiro; if(!v||v.torna>0)return; if(v.c>=0||v.gr>0){ v.vy=TUNING_TIR.salt; v.y+=0.05; v.de=v.c>=0?v.c:v.de; v.c=-1; v.gr=0; v.lliure=0; sJump(); } else v.vol=0.16; }
  bs.addEventListener('pointerdown',function(e){ e.preventDefault(); bs.classList.add('on'); salta(); }); ['pointerup','pointercancel','pointerleave'].forEach(function(n){ bs.addEventListener(n,function(){ bs.classList.remove('on'); }); bc.addEventListener(n,function(){ posaCames(false); }); });
  bc.addEventListener('pointerdown',function(e){ e.preventDefault(); posaCames(true); }); hv.addEventListener('contextmenu',function(e){e.preventDefault();});
  function posaCames(v){ cames=v; bc.classList.toggle('on',v); }
  hv.querySelector('.s').addEventListener('click',function(){ acaba(); });
  var TC=['ArrowDown','KeyS','ArrowUp','KeyW','ShiftLeft'];
  window.addEventListener('keydown',function(e){ if(!tiro)return; if(e.code==='Space'){ e.preventDefault(); if(!e.repeat)salta(); } if(TC.indexOf(e.code)>=0){ e.preventDefault(); posaCames(true); } if(e.code==='Escape')acaba(); });
  window.addEventListener('keyup',function(e){ if(tiro&&TC.indexOf(e.code)>=0)posaCames(false); });
  function avis(q,s){ txt.textContent=q; txt.style.opacity=1; tiro.at=s; }

  iniciaTirolina=function(T){
    if(G.mode!=='playing')return; fadeEl.style.opacity='1'; G.mode='via-espera'; for(var k in keys)keys[k]=false;
    setTimeout(function(){
      var c=T.cables[0], x=T.x0; document.getElementById('toast').style.display='none';
      tiro={T:T,x:x,y:cableY(c,x),vy:0,vel:4,c:0,de:0,cam:0,n:0,t:0,cop:0,gr:0,vol:0,torna:0,caigudes:0,at:0,camX:x,camY:cableY(c,x),gir:0}; posaCames(false); G.mode='tirolina';
      T.gemmes.forEach(function(g){g.fet=false;}); T.ob.forEach(function(o){o.fet=false;}); T.im.visible=true; politja.visible=true;
      document.getElementById('hud').style.display='none'; document.getElementById('controls').style.display='none'; hv.style.display='block'; fadeEl.style.opacity='0'; storyQ.length=0; storyTimer=0.01;
    },650);
  };
  function acaba(){
    if(!tiro)return; var v=tiro, T=v.T; tiro=null; posaCames(false); fadeEl.style.opacity='1'; G.mode='via-espera'; addScore(30+v.n*10);
    setTimeout(function(){
      T.im.visible=false; politja.visible=false; hv.style.display='none'; txt.style.opacity=0; document.getElementById('hud').style.display='block'; document.getElementById('controls').style.display='flex';
      G.px=T.zp.x; G.pz=T.zp.z1; G.py=groundY(G.px,G.pz); G.vy=0; G.anim=null; player.rotation.set(0,0,0); player.scale.set(1,1,1); legL.rotation.x=legR.rotation.x=0; BERNAT.armL.rotation.set(0,0,0); BERNAT.armR.rotation.set(0,0,0); BERNAT.armL.scale.y=BERNAT.armR.scale.y=1; BERNAT.tool.visible=true; camSmooth=null; visT=0; ambientNivell(0,true); G.mode='playing'; lastT=performance.now(); fadeEl.style.opacity='0';
      toast('💎 '+v.n+' de '+T.gemmes.length+' cristalls · +'+(30+v.n*10),3.5,1); updateHUD();
    },600);
  }
  window.__tirAcaba=acaba; window.__tir=function(){return tiro;};
  function espurnes(x,y,c,n){ burst(x,y,TUNING_TIR.z+0.3,c,n,2.6,0.5,5); }

  dibuixaTirolina=function(dt){
    var v=tiro, T=v.T, K=TUNING_TIR, Z=K.z, C=T.cables, c, i; v.t+=dt; elapsed+=dt;
    v.vel+=((K.vel+(v.x-T.x0)/K.llarg*K.accel)*(camera.aspect<1?0.82:1)-v.vel)*Math.min(1,dt*0.9); if(v.torna<=0)v.x+=v.vel*dt;
    v.cam+=((cames?1:0)-v.cam)*Math.min(1,dt*15); if(v.cop>0)v.cop-=dt; if(v.vol>0)v.vol-=dt;
    if(v.torna>0){ /* després d'una caiguda: es torna a agafar al cable on anava */
      v.torna-=dt; c=C[v.va]; var kx=c.a+2.2; v.x+=(kx-v.x)*Math.min(1,dt*7); v.y+=(cableY(c,kx)-v.y)*Math.min(1,dt*7);
      if(v.torna<=0){ v.x=kx; v.c=v.va; v.y=cableY(c,kx); v.vy=0; v.vel=5; }
    } else if(v.c>=0){
      c=C[v.c]; if(v.x>c.b){ v.de=v.c; v.c=-1; v.gr=K.gracia; v.vy=-1; v.lliure=0; } else v.y=cableY(c,v.x);
    } else {
      var abans=v.y; v.lliure+=dt; if(v.gr>0)v.gr-=dt; v.vy-=K.gravetat*dt; v.y+=v.vy*dt; var m=G.upg&&G.upg.hook?K.margeGanxo:K.marge;
      if(v.vy<=0&&v.lliure>0.12)for(i=v.de;i<=v.de+1&&i<C.length;i++){ c=C[i]; if(i===v.de&&v.gr>-0.5&&v.x>c.b)continue; if(v.x<c.a-0.25||v.x>c.b)continue; var y=cableY(c,Math.max(c.a,v.x));
        if(v.y<=y+0.08&&Math.max(abans,v.y)>=y-m){ if(i>v.de)espurnes(v.x,y,0xffe08a,14); v.c=i; v.vy=0; v.y=y; v.gir=0.5; beep(320,520,0.1,'triangle',0.08); break; } }
      if(v.c<0&&v.y<camiTir(T,v.x)-5.4){ v.caigudes++; v.n=Math.max(0,v.n-5); v.va=Math.min(C.length-1,v.x>C[v.de].b-1?v.de+1:v.de); if(v.va===v.de&&v.x>C[v.de].a+4)C[v.de]&&(v.va=v.de+1<C.length?v.de+1:v.de); v.torna=0.75; sHit(); espurnes(v.x,v.y+1,0xffb52e,16); avis('Uf! Salta quan el cable es torna groc',2.2); }
      if(v.c>=0&&v.vol>0){ v.vol=0; salta(); }
    }
    /* topades: peus contra obstacle */
    var peu=v.y-(K.penja-v.cam*(K.penja-K.amunt));
    if(v.torna<=0)T.ob.forEach(function(o){ if(o.fet)return; var d=o.x-v.x; if(d<-o.m-0.6){ o.fet=true; return; }
      if(Math.abs(d)<o.m+0.2&&peu<o.dalt-0.08){ o.fet=true; v.cop=0.7; v.vel*=0.42; v.gir=1.2; v.n=Math.max(0,v.n-3); sHit(); espurnes(o.x,o.dalt,0xffb52e,16); avis('Puja les cames abans de l\'obstacle',1.8); } });
    T.gemmes.forEach(function(g,i){ if(!g.fet&&Math.abs(g.x-v.x)<0.85&&g.y<v.y+0.6&&g.y>v.y-2.5){ g.fet=true; v.n++; beep(900+(v.n%8)*90,1300+(v.n%8)*90,0.08,'sine',0.07); espurnes(g.x,g.y,NIVELLS[T.niv].accent,4); }
      eul.set(0,v.t*2.4+i,0); m4.compose(v4.set(g.x,g.fet?-99:g.y+Math.sin(v.t*3+i)*0.07,Z),q4.setFromEuler(eul),e4); T.im.setMatrixAt(i,m4); }); T.im.instanceMatrix.needsUpdate=true;
    if(v.c>=0){ if(v.t%0.09<dt)beep(620+v.vel*22,560+v.vel*22,0.05,'triangle',0.012); if(Math.random()<dt*16)espurnes(v.x-0.2,v.y+0.05,0xffd27a,1); }
    /* textos: es mostren la primera vegada que calen */
    var ob=T.ob.filter(function(o){return !o.fet&&o.x>v.x;})[0], ara=v.c>=0&&v.c<C.length-1&&C[v.c].b-v.x<K.avis-1.5&&C[v.c].b>v.x;
    if(ob&&ob.x-v.x<11&&!vist.c){ vist.c=1; avis(isTouch?'Mantén premut PUJA LES CAMES':'Mantén premuda la fletxa amunt: puja les cames',2.6); } if(v.c>=0&&v.c<C.length-1&&C[v.c].b-v.x<13&&!vist.s){ vist.s=1; avis(isTouch?'Al tros groc, prem SALTA':'Al tros groc, prem ESPAI per saltar',2.4); }
    if(v.at>0){ v.at-=dt; if(v.at<=0)txt.style.opacity=0; } bs.classList.toggle('ara',!!ara); bc.classList.toggle('ara',!!(ob&&ob.x-v.x<6.5&&v.c>=0));
    num.textContent='💎 '+v.n; barra.style.width=Math.min(100,(v.x-T.x0)/K.llarg*100)+'%';
    if(v.x>T.x0+K.llarg&&v.c>=0){ acaba(); }
    /* en Bernat penjat de la politja */
    v.gir*=Math.exp(-dt*2.2); var pend=v.c>=0?Math.atan2(cableY(C[v.c],v.x+0.5)-cableY(C[v.c],v.x-0.5),1):Math.max(-0.35,Math.min(0.35,v.vy*0.03)), bal=Math.sin(v.t*2.3)*0.05+Math.sin(v.t*9)*0.22*v.gir-0.1-v.cam*0.12;
    politja.visible=true; politja.position.set(v.x,v.y,Z); politja.rotation.set(0,0,pend); capes(politja,true);
    /* penja de les mans: braços amunt i endavant, perquè no els tapi el casc */
    player.visible=v.torna<=0||Math.sin(v.t*40)>0; player.scale.set(1,1,1); player.rotation.set(0,-Math.PI/2,0); player.rotateX(-bal); v4.set(0,1.86,-0.5).applyQuaternion(player.quaternion); player.position.set(v.x-v4.x,v.y-0.3-v4.y,Z);
    BERNAT.armL.rotation.set(2.52,0,0); BERNAT.armR.rotation.set(2.52,0,0); BERNAT.armL.scale.y=BERNAT.armR.scale.y=1.42; BERNAT.tool.visible=false; BERNAT.head.rotation.x=0.05;
    var pas=Math.sin(v.t*5)*0.12*(1-v.cam); legL.rotation.x=0.12+pas+v.cam*1.75; legR.rotation.x=0.12-pas+v.cam*1.6;
    if(typeof armR!=='undefined'&&armR)armR.rotation.x=0;
    canari.p.lerp(v4.set(v.x+2.6,v.y+0.9+Math.sin(v.t*5)*0.25,Z),Math.min(1,dt*7)); canari.g.position.copy(canari.p); canari.g.visible=canari.lliure; canari.g.rotation.y=-Math.PI/2; canari.ales.forEach(function(p){p.rotation.z=p.s*Math.sin(v.t*34);});
    updateParticles(dt); updateStory(dt);
    /* càmera de costat */
    var ver=camera.aspect<1, dist=ver?17:9.6, fov=ver?66:50, dav=ver?3.3:4.4; if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix();}
    v.camY+=((v.torna>0||v.c<0?camiTir(T,v.x):v.y)-v.camY)*Math.min(1,dt*4); var sac=v.cop>0?Math.random()*0.12:0, cy=v.camY-(ver?1.9:1.0);
    camera.position.set(v.x+dav,cy+0.7+sac,Z+dist); camera.lookAt(v.x+dav,cy,Z);
    var N=NIVELLS[T.niv]; scene.fog.color.setHex(N.boira).multiplyScalar(1.4); scene.fog.density=0.02; scene.background.copy(scene.fog.color); llumAmb.color.setHex(N.cel); llumAmb.intensity=0.8*NIVELL_LLUM; llumHemi.color.setHex(N.cel); llumHemi.groundColor.copy(scene.fog.color); llumHemi.intensity=1.3*NIVELL_LLUM;
    headLamp.position.set(v.x+0.5,v.y-0.4,Z+0.6); headLamp.target.position.set(v.x+12,v.y-2.2,Z-1.5); headLamp.target.updateMatrixWorld(); headLamp.intensity=120; headLamp.distance=42; headLamp.angle=0.75;
    llumsReals.forEach(function(r,i){ r.qui=null; r.l.intensity=i<2?28:0; r.l.distance=17; r.l.color.setHex(i?N.accent:0xffc27a); r.l.position.set(v.x+(i?9:-1),v.y+(i?-1.5:0.6),Z+(i?-0.5:3)); });
    ombra.visible=false; llunyans.forEach(function(m){m.visible=true;}); trossos.forEach(function(t){t.m.visible=false;}); muntanyes.forEach(function(m){m.visible=false;}); renderer.render(scene,camera); canari.g.visible=true;
  };
  currentInteract=(function(_c){ return function(){ var b=_c(); if(b&&b.act==='zip'){ b.btn='TIROLINA'; b.label=(b.zp?'La tirolina del llac cec':'La tirolina del gran tall')+'. A peu també s\'hi arriba.'; } return b; }; })(currentInteract);
  doInteract=(function(_d){ return function(it){ if(it.act==='zip'){ iniciaTirolina(TIROLINES[it.zp===zip2?1:0]); return; } _d(it); }; })(doInteract);
  resetGame=(function(_r){ return function(){ if(tiro){ tiro.T.im.visible=false; tiro=null; } BERNAT.armL.scale.y=BERNAT.armR.scale.y=1; BERNAT.tool.visible=true; politja.visible=false; hv.style.display='none'; vist={}; _r(); }; })(resetGame);
})();
var iniciaTirolina, dibuixaTirolina;
