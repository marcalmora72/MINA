
/* =====================================================================
   HUD net (v4.4, a petició de Marçal):
   - Veu, subtítols i llum viuen a CONFIGURACIÓ (⚙️), no al HUD.
   - Vida redissenyada: una barra clara i prou, menys icones.
   - El GPS és un MÒBIL: s'obre i a dins hi ha el mapa i el quadern.
   ===================================================================== */
(function hudMobil(){
  var css=document.createElement('style');
  css.textContent=
   /* fora del HUD: veu, subtítols, quadern i fila de llum */
   '#btnVeu,#btnSubtitols,#btnQuadern,#tuto,#tutoBtn{display:none!important}'+
   /* vida neta: barra gran, número, nom de galeria petit */
   '#hudPill{padding:7px 10px;border-radius:14px;min-width:140px;max-width:calc(100vw - 205px)}'+
   '#hudPill #levelName{font-size:11px;opacity:.85}'+
   '#vidaRow{display:flex;align-items:center;gap:7px;margin-top:3px}'+
   '#vidaRow .vidaLbl{font-size:11px;font-weight:900;letter-spacing:.08em}'+
   '#survHud{font-size:11px;margin-top:2px}'+
   '#llumRow{display:none!important}'+
   /* botó de configuració */
   '#btnConfig{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:8px;z-index:22;'+
   'width:44px;height:44px;border-radius:14px;font-size:21px;background:rgba(10,14,10,.72);'+
   'color:#ffe9b0;border:1px solid rgba(255,210,90,.4);pointer-events:auto}'+
   '#hudPill{margin-left:52px}'+
   '#panellConfig{position:fixed;inset:0;z-index:40;display:none;align-items:center;justify-content:center;'+
   'background:rgba(4,8,10,.72);padding:18px}'+
   '#panellConfig .card{width:min(92vw,360px);background:#12202e;border:2px solid rgba(110,220,255,.55);'+
   'border-radius:20px;padding:18px;color:#eaf6ff;box-shadow:0 18px 50px rgba(0,0,0,.6)}'+
   '#panellConfig h2{margin:0 0 14px;font-size:19px;color:#ffd23f}'+
   '#panellConfig .fila{display:flex;align-items:center;justify-content:space-between;gap:12px;'+
   'padding:11px 2px;border-top:1px solid rgba(255,255,255,.12);font-size:15.5px}'+
   '#panellConfig .fila button{min-height:42px;padding:6px 16px;border-radius:12px;font-weight:800;'+
   'background:#1d3a52;color:#eaf6ff;border:1px solid rgba(110,220,255,.5)}'+
   '#panellConfig #llumRow2{border-top:1px solid rgba(255,255,255,.12);padding:13px 2px 4px;font-size:15.5px}'+
   '#panellConfig .tanca{width:100%;margin-top:16px;min-height:48px;border-radius:14px;font-weight:900;'+
   'font-size:16px;background:#ffd23f;color:#23160a;border:none}'+
   /* el GPS és un mòbil */
   '#gpsBox{border:3px solid #2b2f36;border-radius:24px;background:#0a0f14;'+
   'box-shadow:0 10px 26px rgba(0,0,0,.55),inset 0 0 0 2px rgba(255,255,255,.08);padding:9px 7px 7px}'+
   '#gpsBox:before{content:"";display:block;width:44px;height:5px;border-radius:3px;'+
   'background:#2b2f36;margin:0 auto 6px}'+
   '#gps{border-radius:14px}'+
   '#gpsObj{font-size:11.5px}'+
   /* mapa i quadern dins el mòbil: marc de telèfon */
   '#bigMap{inset:14px;border:4px solid #2b2f36;border-radius:34px;overflow:hidden;'+
   'box-shadow:0 24px 60px rgba(0,0,0,.7)}'+
   '#journal .book{border:4px solid #2b2f36;border-radius:34px}'+
   '#bigMapHead .tab{opacity:.65}#bigMapHead .tab.actiu{opacity:1;background:rgba(255,210,90,.28)}'+
   /* mòbil minimitzat: icona petita que no molesta */
   '#gpsBox.minimitzat{width:50px;height:50px;padding:0;border-radius:16px;display:flex;'+
   'align-items:center;justify-content:center;cursor:pointer}'+
   '#gpsBox.minimitzat:before{display:none}'+
   '#gpsBox.minimitzat #gps,#gpsBox.minimitzat #gpsObj,#gpsBox.minimitzat #gpsMin{display:none}'+
   '#gpsIcona{display:none;font-size:25px;line-height:1}'+
   '#gpsBox.minimitzat #gpsIcona{display:block}'+
   '#gpsMin{position:absolute;top:-9px;right:-9px;width:30px;height:30px;min-height:30px;'+
   'border-radius:50%;background:#ffd23f;color:#23160a;border:2px solid #2b2f36;'+
   'font-size:17px;font-weight:900;line-height:1;z-index:3;pointer-events:auto}';
  document.head.appendChild(css);

  /* --- Configuració --- */
  var hud=document.getElementById('hud')||document.body;
  var bCfg=document.createElement('button'); bCfg.id='btnConfig'; bCfg.textContent='⚙️';
  bCfg.setAttribute('aria-label','Configuració'); hud.appendChild(bCfg);
  var panell=document.createElement('div'); panell.id='panellConfig';
  panell.innerHTML='<div class="card"><h2>⚙️ Configuració</h2>'+
    '<div class="fila"><span>Sons</span><button id="cfgVeu"></button></div>'+
    '<div class="fila"><span>Intercomunicador (veu)</span><button id="cfgInter"></button></div>'+
    '<div class="fila"><span>Subtítols</span><button id="cfgSub"></button></div>'+
    '<div id="cfgLlum"></div>'+
    '<button class="tanca" id="cfgTanca">Fet</button></div>';
  document.body.appendChild(panell);
  /* la llum, dins la configuració */
  var llumRow2=document.getElementById('llumRow2');
  if(llumRow2)document.getElementById('cfgLlum').appendChild(llumRow2);
  function syncCfg(){
    document.getElementById('cfgInter').textContent=veuOn?'Encès':'Apagat';
    var bv=document.getElementById('btnVeu'), bs=document.getElementById('btnSubtitols');
    document.getElementById('cfgVeu').textContent=
      (bv&&bv.textContent.indexOf('🔇')>=0)?'Silenciats':'Activats';
    document.getElementById('cfgSub').textContent=
      (bs&&bs.classList.contains('actiu'))?'Activats':'Desactivats';
  }
  bCfg.addEventListener('click',function(){ syncCfg(); panell.style.display='flex'; });
  document.getElementById('cfgTanca').addEventListener('click',function(){ panell.style.display='none'; });
  panell.addEventListener('click',function(e){ if(e.target===panell)panell.style.display='none'; });
  document.getElementById('cfgVeu').addEventListener('click',function(){
    var bv=document.getElementById('btnVeu'); if(bv)bv.click(); syncCfg(); });
  document.getElementById('cfgInter').addEventListener('click',function(){ alternaVeu(); syncCfg(); });
  document.getElementById('cfgSub').addEventListener('click',function(){
    var bs=document.getElementById('btnSubtitols'); if(bs)bs.click(); syncCfg(); });

  /* --- Mòbil desplegable: icona petita -> GPS -> mapa gran --- */
  var gpsBox=document.getElementById('gpsBox');
  if(gpsBox){
    var icona=document.createElement('span'); icona.id='gpsIcona'; icona.textContent='📱';
    gpsBox.appendChild(icona);
    var bMin=document.createElement('button'); bMin.id='gpsMin'; bMin.textContent='–';
    bMin.setAttribute('aria-label','Minimitza el mòbil');
    gpsBox.appendChild(bMin);
    gpsBox.classList.add('minimitzat');
    gpsBox.addEventListener('click',function(e){
      if(gpsBox.classList.contains('minimitzat')){
        e.stopPropagation(); e.preventDefault();
        gpsBox.classList.remove('minimitzat');
      }
    },true);
    bMin.addEventListener('click',function(e){
      e.stopPropagation(); e.preventDefault();
      gpsBox.classList.add('minimitzat');
    });
  }

  /* --- Quadern dins el mòbil: pestanya al mapa --- */
  var head=document.getElementById('bigMapHead');
  if(head){
    var tabQ=document.createElement('button'); tabQ.className='tab'; tabQ.textContent='📓 Quadern';
    head.insertBefore(tabQ,head.children[1]||null);
    tabQ.addEventListener('click',function(){
      closeBigMap();
      if(typeof toggleJournal==='function'&&G.mode==='playing')toggleJournal();
    });
  }
  /* en tancar el quadern, torna al mòbil (mapa) si venia d'allà: botó clar */
  var jObs=new MutationObserver(function(){
    var jc=document.getElementById('jClose');
    if(jc&&!jc.dataset.mobil){ jc.dataset.mobil='1'; jc.textContent='📱 Torna al mòbil'; }
  });
  var journal=document.getElementById('journal');
  if(journal)jObs.observe(journal,{childList:true});
})();

/* HUD v11: res no tapa res, i cada botó surt quan fa falta */
(function hudNet(){
  var s=document.createElement('style');
  s.textContent='#objective{bottom:calc(236px + env(safe-area-inset-bottom,0px))!important;max-width:52vw!important}#toast{bottom:calc(292px + env(safe-area-inset-bottom,0px))!important;max-width:60vw!important}'+
  '#hudPill #levelName{white-space:nowrap}#bigMapHead{flex-wrap:wrap;font-size:14px!important}#bigMapHead>span:first-child{flex:1 0 100%}#bigMapHead .sp{display:none}#bigMapHead button{white-space:nowrap;padding:4px 10px!important;font-size:13px!important}'+
  'body.escena #hudTop,body.escena #hudPill,body.escena #btnCorre,body.escena #btnConfig,body.escena #gpsBox,body.escena #toast,.actBtn.amagat{display:none!important}@media (max-height:520px){#objective{bottom:calc(20px + env(safe-area-inset-bottom,0px))!important}#toast{bottom:calc(74px + env(safe-area-inset-bottom,0px))!important}#btnCorre{bottom:calc(158px + env(safe-area-inset-bottom,0px))!important}}'+
  '#introScreen{align-items:flex-end;padding-bottom:calc(20px + env(safe-area-inset-bottom,0px))}#introScreen .card{max-height:72vh;overflow:auto}';
  document.head.appendChild(s);
  function b(id,v){ var e=document.getElementById(id); if(e)e.classList.toggle('amagat',!v); }
  setInterval(function(){ if(G.mode!=='playing')return; var llac=G.px>60, n=G.pz>6?0:floorAt(G.pz).n;
    b('btnSonic',!llac&&n>1); b('btnDyn',!llac&&n>0); b('btnJump',!llac); },250);
})();
