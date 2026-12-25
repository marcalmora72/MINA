/* ================= LA PORTADA (v14) =================
   Demanada per l'usuari: amb l'estil d'ara. No és una imatge: és el joc
   mateix. En Bernat saluda davant de la boca de la mina, amb l'Espurna, i el
   títol són tubs de coure i llum dibuixats aquí (cap tipografia externa). */
(function portada(){
  var scr=document.getElementById('introScreen'), card=scr.querySelector('.card');
  var css=document.createElement('style');
  css.textContent='#introScreen{background:linear-gradient(180deg,rgba(10,30,52,.42) 0,rgba(10,30,52,0) 30%,rgba(10,16,24,0) 55%,rgba(10,14,20,.78) 100%);padding:0;display:flex;flex-direction:column;justify-content:space-between;align-items:center}'+
  '#titolMina{width:min(88vw,520px);margin-top:calc(26px + env(safe-area-inset-top,0px));flex:none;pointer-events:none}#titolMina svg{display:block;width:100%;height:auto;overflow:visible}'+
  '#introScreen .card{background:none!important;border:0!important;box-shadow:none!important;border-radius:0;width:min(440px,100vw);box-sizing:border-box;padding:0 20px calc(18px + env(safe-area-inset-bottom,0px));max-height:62vh;overflow:auto;text-align:center}'+
  '#introScreen .card .sub{display:none}#introScreen .card p{margin:0 0 12px;font-size:17px;line-height:1.4;color:#fff;font-weight:600;text-shadow:0 2px 0 #1a130c,0 0 12px rgba(10,14,20,.9)}#introScreen .card p b{color:#ffe07a}'+
  '#introScreen .bigBtn{border:4px solid #2a1a10;border-radius:20px;background:linear-gradient(180deg,#ffdf4e,#ffb52e);color:#2a1a10;font-weight:900;font-size:23px;min-height:62px;box-shadow:0 6px 0 #2a1a10;margin:0 0 14px}#introScreen .bigBtn:active{transform:translateY(5px);box-shadow:0 1px 0 #2a1a10}'+
  '#introScreen .fold{background:rgba(28,40,62,.92);border:3px solid #2a1a10;border-radius:16px;margin-top:8px;text-align:left}#introScreen .fold>button{min-height:46px}'+
  '#introScreen .peu{color:#dfe9f2;font-size:12px;margin-top:10px;text-shadow:0 1px 3px #000}'+
  '@media (orientation:landscape){#introScreen{align-items:flex-start;justify-content:center;padding-left:max(4vw,env(safe-area-inset-left,0px));background:linear-gradient(90deg,rgba(10,20,34,.72) 0,rgba(10,20,34,.35) 40%,rgba(10,20,34,0) 60%)}#titolMina{width:min(42vw,520px);margin:0 0 2.5vh}#introScreen .card{width:min(42vw,520px);padding:0 6px 8px 0;text-align:left;max-height:64vh}}'+
  '@media (orientation:landscape) and (max-height:480px){#titolMina{width:34vw}#introScreen .card p{font-size:14px;margin-bottom:8px}#introScreen .bigBtn{min-height:46px;font-size:18px;margin-bottom:9px}#introScreen .fold{margin-top:5px}#introScreen .fold>button{padding:8px 12px;font-size:13px;min-height:44px}#introScreen .peu{display:none}}';
  document.head.appendChild(css);
  /* títol: cada lletra és un traç rodó; la I fa de llum */
  var L='M20 20V120H78 M104 120L142 20L180 120 M118 88H166 M238 120V20L280 82L322 20V120 M362 62V120 M402 120V20L468 120V20 M498 120L536 20L574 120 M512 88H560';
  function tr(c,w,dy,o){ return '<path d="'+L+'" transform="translate(0 '+dy+')" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(o||'')+'/>'; }
  var t=document.createElement('div'); t.id='titolMina'; t.setAttribute('role','img'); t.setAttribute('aria-label','La Mina');
  t.innerHTML='<svg viewBox="-6 -10 606 162"><defs><linearGradient id="gMina" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe868"/><stop offset=".55" stop-color="#ffc21e"/><stop offset="1" stop-color="#f08a1e"/></linearGradient><radialGradient id="gLlum"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffe88a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd860" stop-opacity="0"/></radialGradient></defs>'+
    tr('#2a1a10',44,8)+'<circle cx="362" cy="20" r="23" fill="#2a1a10"/>'+tr('#b4501a',28,7)+tr('url(#gMina)',28,0)+tr('#fff6c0',5,-7,' opacity=".75"')+
    '<circle cx="362" cy="20" r="48" fill="url(#gLlum)"><animate attributeName="r" values="44;54;44" dur="2.6s" repeatCount="indefinite"/></circle><circle cx="362" cy="20" r="15" fill="#fffbe0"/></svg>';
  scr.insertBefore(t,card);
  var ver=card.querySelector('.sub').textContent.split('·').pop().trim(), peu=document.createElement('div'); peu.className='peu'; peu.textContent='Una mina de muntanya entre dos llacs · '+ver; card.appendChild(peu);

  /* l'escena: es juga amb la posició d'en Bernat només mentre dura la portada */
  var LLOC={x:0,z:13.5}, casa=null, tapa=[];
  /* el rètol «Mina» penja just darrere el cap: durant la portada no hi és */
  scene.traverse(function(o){ if(o.isMesh&&o.material.map&&Math.abs(o.getWorldPosition(new THREE.Vector3()).z-6.8)<0.6&&Math.abs(o.position.x)<2){ var p=o; while(p.parent!==scene&&p.parent)p=p.parent; if(tapa.indexOf(p)<0)tapa.push(p); } });
  function surt(){ if(!casa)return; tapa.forEach(function(o){o.visible=true;}); G.px=casa[0]; G.pz=casa[1]; G.py=casa[2]; G.yaw=casa[3]; casa=null; BERNAT.armL.rotation.set(0,0,0); BERNAT.armR.rotation.set(0,0,0); BERNAT.head.rotation.set(0,0,0); player.rotation.set(0,G.yaw,0); canari.g.position.copy(canari.p); camSmooth=null; }
  startGame=(function(_s){ return function(){ surt(); _s(); }; })(startGame);
  updateCamera=(function(_u){ return function(dt){
    if(G.mode!=='intro'){ surt(); _u(dt); return; }
    if(!casa){ casa=[G.px,G.pz,G.py,G.yaw]; G.px=LLOC.x; G.pz=LLOC.z; G.py=groundY(LLOC.x,LLOC.z); G.yaw=Math.PI; }
    tapa.forEach(function(o){o.visible=false;});
    var t=elapsed, ver=camera.aspect<1, fov=ver?46:38;
    if(camera.fov!==fov){ camera.fov=fov; camera.updateProjectionMatrix(); }
    player.visible=true; player.position.set(G.px,G.py+Math.abs(Math.sin(t*1.6))*0.025,G.pz); player.rotation.set(0,Math.PI+0.16+Math.sin(t*0.7)*0.06,0);
    legL.rotation.x=legR.rotation.x=0;
    /* saluda cada pocs segons */
    var c=t%7, s=c<2.6?Math.sin(Math.min(1,c/0.35)*Math.PI/2)*Math.min(1,(2.6-c)/0.35):0;
    BERNAT.armL.rotation.set(0.1+s*0.25,0,-0.12-s*(2.35+Math.sin(t*9)*0.24)); BERNAT.armR.rotation.set(0.95+Math.sin(t*1.3)*0.05,0,0.1); BERNAT.tool.rotation.x=-0.95;
    BERNAT.head.rotation.set(0.02+Math.sin(t*1.1)*0.03,Math.sin(t*0.6)*0.16,s*0.08);
    /* l'Espurna hi vola al voltant */
    var a=t*0.8, g=canari.g; g.visible=true; g.position.set(G.px+Math.cos(a)*(ver?0.95:1.25),G.py+2.35+Math.sin(t*1.9)*0.16,G.pz+0.5+Math.sin(a)*0.7); g.rotation.y=-a+Math.PI; canari.ales.forEach(function(p){p.rotation.z=p.s*Math.sin(t*30)*0.9;});
    var w=Math.sin(t*0.23), x=G.px, y=G.py;
    if(ver){ camera.position.set(x+0.5+w*0.35,y+1.25,G.pz+8.2); camera.lookAt(x+0.05,y+0.42,G.pz); }
    else { camera.position.set(x-0.6+w*0.35,y+1.35,G.pz+6.6); camera.lookAt(x-1.25,y+1.45,G.pz); }
  }; })(updateCamera);
  /* llum càlida de cara i fanals encesos dins la boca */
  preparaRender=(function(_p){ return function(dt){ _p(dt); if(G.mode!=='intro')return; tapa.forEach(function(o){o.visible=false;});
    headLamp.position.set(-2.6,G.py+3.4,G.pz+4.6); headLamp.target.position.set(0,G.py+1.1,G.pz); headLamp.target.updateMatrixWorld(); headLamp.intensity=17; headLamp.distance=22; headLamp.angle=0.5;
    [[-2.2,3.1,4.5,46],[2.4,3,-1,60],[-1.5,3,-9,60]].forEach(function(q,i){ var r=llumsReals[i]; if(!r)return; r.l.position.set(q[0]+corba(q[2],q[0]),q[1],q[2]); r.l.color.setHex(0xffa040); r.l.intensity=q[3]*(0.94+Math.sin(elapsed*5+i*2)*0.06); r.l.distance=20; });
  }; })(preparaRender);
})();
