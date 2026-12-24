/* =====================================================================
   HUD NOU + GPS (2026-12-11)
   - Barra de vida sempre visible i amb número (si arriba a zero, perds)
   - HUD mínim: una pastilla a dalt a l'esquerra; la resta només quan cal
   - Mapa GPS a dalt a la dreta (toca'l per veure tota la ruta)
   - Rètols que apareixen quan ets a punt d'arribar-hi
   ===================================================================== */
(function hudGps(){
  var css=document.createElement('style');
  css.textContent=
   '#hudTop,#depth{display:none !important}'+
   '#hudPill{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:8px;padding:7px 10px;max-width:56vw;background:rgba(14,10,6,.72);border:1px solid rgba(255,190,90,.35);border-radius:14px;backdrop-filter:blur(4px)}'+
   '#hudPill #levelName{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
   '#vidaRow{display:flex;align-items:center;gap:6px;margin:3px 0 2px;font-size:11px;font-weight:800;color:#ffb0a0;letter-spacing:.06em}'+
   '#hudPill #healthWrap{flex:1;width:auto;max-width:none;height:13px;margin:0;border-radius:7px}'+
   '#vidaNum{color:#fff;font-variant-numeric:tabular-nums;min-width:34px;text-align:right}'+
   '#hudPill.vidaBaixa{border-color:#ff5540;animation:vidaPulse .8s infinite alternate}'+
   '@keyframes vidaPulse{from{box-shadow:0 0 0 rgba(255,60,40,0)}to{box-shadow:0 0 16px rgba(255,60,40,.75)}}'+
   '#cableRow{font-size:12px;color:#e8dcc0}#cableRow b{color:#ffd98a}'+
   '#llumRow{font-size:11.5px;color:#cfe8b8;margin-top:1px}#llumRow b{color:#eaffc9}'+
   '#survHud{display:none;font-size:11px;margin-top:3px}'+
   '#gpsBox{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));right:8px;width:118px;padding:5px;background:rgba(10,14,10,.72);border:1px solid rgba(160,255,190,.35);border-radius:14px;pointer-events:auto;backdrop-filter:blur(4px)}'+
   '#gps{display:block;width:108px;height:138px;border-radius:10px}'+
   '#gpsObj{font-size:11px;line-height:1.3;color:#dff5d8;padding:4px 2px 1px;text-align:center}'+
   '#gpsObj b{color:#ffe27a}#gpsFletxa{display:inline-block;font-size:14px;color:#7dff8a}'+
   '#gpsBox.gran{width:min(78vw,340px)}#gpsBox.gran #gps{width:100%;height:min(62vh,480px)}'+
   '#story{top:calc(122px + env(safe-area-inset-top,0px)) !important;width:min(430px,58vw);padding:7px 11px;background:rgba(14,10,6,.78)}'+
   '#story h3{font-size:13px}#story p{font-size:12.5px;line-height:1.35}'+
   '#toast{top:auto !important;bottom:calc(150px + env(safe-area-inset-bottom,0px));max-width:92vw;text-align:center;background:rgba(14,10,6,.85)}'+
   '#objective{bottom:calc(118px + env(safe-area-inset-bottom,0px));font-size:13px;padding:6px 12px;background:rgba(14,10,6,.82)}'+
   '#tuto{left:8px !important;top:auto !important;bottom:calc(128px + env(safe-area-inset-bottom,0px)) !important;width:min(235px,62vw) !important;font-size:11.5px !important;background:rgba(14,10,6,.72)}'+
   '#tutoBtn{left:8px !important;top:auto !important;bottom:calc(128px + env(safe-area-inset-bottom,0px)) !important;min-height:30px !important;background:rgba(14,10,6,.72)}'+
   '#btnQuadern{top:auto !important;right:auto !important;left:8px;bottom:calc(264px + env(safe-area-inset-bottom,0px));min-width:40px;min-height:40px;padding:4px 8px !important;border-radius:12px;background:rgba(14,10,6,.72)}'+
   '.pad{grid-template-columns:repeat(3,46px) !important;grid-template-rows:repeat(2,46px) !important;gap:5px !important}'+
   '.pad button{background:rgba(24,17,10,.78) !important;backdrop-filter:blur(3px)}'+
   '.acts{gap:7px !important;max-width:52vw;flex-wrap:wrap;justify-content:flex-end}'+
   '.actBtn{width:54px !important;height:54px !important;font-size:10.5px !important;background:rgba(24,17,10,.8);backdrop-filter:blur(3px)}'+
   '#btnShoot{width:72px !important;height:72px !important;font-size:13px !important;background:rgba(90,62,30,.92) !important}'+
   '#btnJump{width:62px !important;height:62px !important}'+
   '#btnRepair{width:76px !important;height:76px !important;font-size:12px !important;background:rgba(20,110,70,.95) !important;animation:repPulse .7s infinite alternate}'+
   '@keyframes repPulse{from{box-shadow:0 0 0 rgba(80,255,170,0)}to{box-shadow:0 0 18px rgba(80,255,170,.85)}}'+
   '@media (min-width:700px){#gpsBox{width:138px}#gps{width:128px;height:162px}#story{width:min(480px,44vw)}}';
  document.head.appendChild(css);

  /* Pastilla principal: galeria, VIDA, cables, llum/sònic */
  var hud=document.getElementById('hud');
  var pill=document.createElement('div'); pill.id='hudPill'; hud.appendChild(pill);
  pill.appendChild(document.getElementById('levelName'));
  var vidaRow=document.createElement('div'); vidaRow.id='vidaRow';
  vidaRow.innerHTML='<span>❤️ VIDA</span>';
  vidaRow.appendChild(document.getElementById('healthWrap'));
  var vidaNum=document.createElement('span'); vidaNum.id='vidaNum'; vidaNum.textContent='100';
  vidaRow.appendChild(vidaNum); pill.appendChild(vidaRow);
  var cableRow=document.getElementById('cablePips').parentNode; cableRow.id='cableRow';
  cableRow.firstChild.textContent='⚡ Cables ';
  pill.appendChild(cableRow);
  var llumRow=document.getElementById('llumCount').parentNode; llumRow.id='llumRow';
  pill.appendChild(llumRow);
  survDiv.id='survHud'; pill.appendChild(survDiv);

  /* GPS */
  var gpsBox=document.createElement('div'); gpsBox.id='gpsBox'; hud.appendChild(gpsBox);
  var gps=document.createElement('canvas'); gps.id='gps'; gps.width=256; gps.height=324;
  gpsBox.appendChild(gps);
  var gpsObj=document.createElement('div'); gpsObj.id='gpsObj'; gpsBox.appendChild(gpsObj);
  gpsBox.addEventListener('click',function(){ if(typeof openBigMap==='function')openBigMap(); else { gpsBox.classList.toggle('gran'); drawGps(true); } });

  var STOPS=[
    {nom:'Aparcament d\'accés',x:-3.35,z:100},{nom:'Centre d\'interpretació',x:0.9,z:82},
    {nom:'Mirador de la vall',x:-3.3,z:64.4},{nom:"Túnel d'entrada",x:0,z:46.2},
    {nom:'Pati de vagonetes',x:3.35,z:22},{nom:'Baixada a la mina',x:0,z:6.8}
  ];
  window.objectiveTarget=objectiveTarget;
  function objectiveTarget(){
    if(G.finaleStage===1)return {nom:'Conducte al llac · nedant!',x:3.4,z:-201,icon:'🌊'};
    if(G.finaleStage===2)return {nom:'La barca de la Marta',x:124,z:-188,icon:'⛵'};
    if(G.pz>6){
      for(var i=0;i<STOPS.length;i++) if(STOPS[i].z<G.pz+3) return {nom:STOPS[i].nom,x:STOPS[i].x,z:STOPS[i].z,icon:'📍'};
      return {nom:'Baixada a la mina',x:0,z:6.8,icon:'📍'};
    }
    var fi=floorAt(G.pz);
    if(fi.n===5&&!tapPoint.done) return {nom:'EL TAP',x:tapPoint.x,z:tapPoint.z,icon:'🔴'};
    var fc=floorCables(fi.n).filter(function(c){return !c.done;});
    if(fc.length){
      fc.sort(function(a,b){return Math.hypot(a.x-G.px,a.z-G.pz)-Math.hypot(b.x-G.px,b.z-G.pz);});
      return {nom:'Interruptor pendent',x:fc[0].x,z:fc[0].z,icon:'🔴'};
    }
    var gate=gates[fi.n-1];
    if(gate&&!gate.open) return {nom:'Porta següent',x:0,z:gate.z,icon:'🚪'};
    if(fi.n<5) return {nom:'Continua baixant',x:0,z:fi.z1-6,icon:'⬇️'};
    return {nom:'Transformador',x:0,z:-203,icon:'🔌'};
  }

  var gpsT=0;
  function drawGps(force){
    var gran=gpsBox.classList.contains('gran');
    var W=gps.width,H=gps.height,g=gps.getContext('2d');
    g.clearRect(0,0,W,H);
    g.fillStyle='rgba(16,24,16,0.92)'; g.fillRect(0,0,W,H);
    var scale,cx,cy;
    if(gran){ scale=Math.min(W/38,H/338); cx=W/2; cy=14+ (112)*scale; }
    else { scale=10; cx=W/2-G.px*scale; cy=H/2+G.pz*scale; }
    function X(x){ return cx+x*scale; } function Y(z){ return cy-z*scale; }
    /* Passadís i cambres */
    g.fillStyle='rgba(214,190,140,0.28)';
    g.fillRect(X(-4.6),Y(112),9.2*scale,(112+208)*scale);
    pintaCircuits(g,X,Y,scale,'rgba(150,134,98,0.75)');
    ESFONDRES.forEach(function(z){ g.fillStyle='#5a4632'; g.fillRect(X(-4.6),Y(z+1.6),9.2*scale,3.2*scale); });
    g.fillStyle='rgba(90,180,230,0.55)';
    g.fillRect(X(4.6),Y(2.5),6*scale,7*scale);
    g.fillRect(X(-10.6),Y(-7.5),6*scale,7*scale);
    /* Parades de la ruta */
    g.font='bold 17px sans-serif'; g.textAlign='center';
    STOPS.forEach(function(s){
      g.fillStyle='#9fd8ff'; g.beginPath(); g.arc(X(s.x),Y(s.z),5,0,7); g.fill();
      if(gran){ g.fillStyle='#dff2ff'; g.fillText(s.nom.split('·')[0],X(s.x),Y(s.z)-10); }
    });
    /* Portes, cables, tresors, tap */
    gates.forEach(function(gt){
      g.fillStyle=gt.open?'#51ff7a':'#ff5540';
      g.fillRect(X(-4.6),Y(gt.z)-3,9.2*scale,6);
    });
    cablePoints.forEach(function(c){
      g.fillStyle=c.done?'#51ff7a':'#ffd23f';
      g.beginPath(); g.arc(X(c.x),Y(c.z),c.done?5:7,0,7); g.fill();
      if(!c.done){ g.strokeStyle='rgba(255,210,63,.65)'; g.lineWidth=3;
        g.beginPath(); g.arc(X(c.x),Y(c.z),11+Math.sin(elapsed*5)*3,0,7); g.stroke(); }
    });
    treasures.forEach(function(t){ if(t.taken)return;
      g.fillStyle='#ffe27a'; g.fillRect(X(t.x)-4,Y(t.z)-4,8,8); });
    g.fillStyle='#ff3322'; g.beginPath(); g.arc(X(tapPoint.x),Y(tapPoint.z),8,0,7); g.fill();
    if(typeof mapMarks!=='undefined'&&mapMarks){ g.font='bold 20px sans-serif'; g.textAlign='center';
      mapMarks.forEach(function(m){ g.fillText('📌',X(m.x),Y(m.z)+7); }); }
    /* Objectiu */
    var ob=objectiveTarget(), ru=G.pz<=6?rutaViva(ob.x,ob.z):null;
    if(ru){ g.strokeStyle='rgba(125,255,138,.9)'; g.lineWidth=5; g.setLineDash([9,9]); g.beginPath(); g.moveTo(X(G.px),Y(G.pz)); ru.pts.slice(1).forEach(function(p){g.lineTo(X(p.x),Y(p.z));}); g.stroke(); g.setLineDash([]); }
    g.strokeStyle='#7dff8a'; g.lineWidth=4;
    g.beginPath(); g.arc(X(ob.x),Y(ob.z),15+Math.sin(elapsed*6)*4,0,7); g.stroke();
    /* En Bernat, amb la direcció on mira */
    var fx=-Math.sin(G.yaw),fz=-Math.cos(G.yaw);
    g.save(); g.translate(X(G.px),Y(G.pz)); g.rotate(Math.atan2(fx,-fz));
    g.fillStyle='#ffffff'; g.strokeStyle='#23160a'; g.lineWidth=3;
    g.beginPath(); g.moveTo(0,-15); g.lineTo(10,11); g.lineTo(0,5); g.lineTo(-10,11); g.closePath();
    g.fill(); g.stroke(); g.restore();
    g.fillStyle='rgba(255,255,255,.85)'; g.font='bold 16px sans-serif'; g.textAlign='left';
    g.fillText('GPS',10,22);
    /* Text d'objectiu amb fletxa relativa, sense distàncies */
    var mi=ru||ob, dx=mi.x-G.px,dz=mi.z-G.pz,dist=Math.hypot(dx,dz);
    var rel=Math.atan2(dx* -fz - dz*fx, dx*fx+dz*fz);
    gpsObj.innerHTML=ob.icon+' <b>'+ob.nom+'</b><br><span id="gpsFletxa" style="transform:rotate('+
      Math.round(rel*180/Math.PI)+'deg)">⬆</span> ⭐ '+G.score;
  }

  /* Rètols: apareixen en acostar-s'hi, amb un petit salt */
  var signSeen={};
  function updateSigns(){
    signGroups.forEach(function(s){
      var d=Math.hypot(G.px-s.x,G.pz-s.z);
      if(Math.abs(solY(G.px,G.pz)-(s.y||0))>4)d=999;
      if(d>11){ s.shownAt=null; s.gone=false; signSeen[s.text]=false; }
      if(d<9&&!s.shownAt&&!s.gone)s.shownAt=elapsed;
      var age=s.shownAt?elapsed-s.shownAt:0;
      if(age>3)s.gone=true;
      var k=Math.max(0,Math.min(1,(13-d)/4));
      if(s.gone)k=Math.max(0,1-(age-3)/0.5);
      var e=k*k*(3-2*k);
      s.grp.visible=e>0.02;
      s.grp.scale.setScalar(Math.max(0.001,e));
      if(s.z>6&&d<10&&!signSeen[s.text]&&STOPS.some(function(st){return s.text.indexOf(st.nom.split('·')[0].trim())===0;})){
        signSeen[s.text]=true; toast('📍 <b>'+s.text+'</b>',2.6,0);
      }
    });
  }

  var _uwHud=updateWorld;
  updateWorld=function(dt){
    _uwHud(dt);
    if(G.mode!=='playing')return;
    vidaNum.textContent=Math.ceil(Math.max(0,G.health));
    pill.classList.toggle('vidaBaixa',G.health<=30);
    survDiv.style.display=(G.thirst<40||G.hunger<40||document.getElementById('oxyWrap').style.display==='block')?'block':'none';
    btnDyn.style.display=G.dynamite>0?'block':'none';
    updateSigns();
    gpsT-=dt; if(gpsT<=0){ gpsT=0.12; drawGps(); }
  };
  drawGps(true);
})();
