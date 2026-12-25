/* ================= QUADERN, MAPA I INTERCOMUNICADOR (v16) =================
   Demanat per l'usuari: el quadern i el mapa amb el mateix estil que els
   botons i la vida (fusta fosca, vora daurada, or per al que està actiu), i
   la veu apagada fins que s'encén l'intercomunicador del HUD. */
(function quadernMapa(){
  var FUSTA='radial-gradient(circle at 50% 40%,rgba(60,42,22,.96),rgba(30,20,12,.97))', VORA='2px solid rgba(255,190,90,.6)', OR='radial-gradient(circle at 35% 30%,#ffd98a,#b97e2e)', MARC='background:linear-gradient(180deg,#3a2814,#22160b);border:3px solid #c99542;border-radius:28px;box-shadow:0 0 0 100vmax rgba(8,5,2,.74),0 18px 50px rgba(0,0,0,.6);box-sizing:border-box;';
  var BOTO='pointer-events:auto;min-height:44px;min-width:44px;box-sizing:border-box;padding:4px 14px!important;border-radius:22px;background:'+FUSTA+';border:'+VORA+';color:#ffe9b0;font-weight:800;font-size:14px!important;font-family:inherit;white-space:nowrap;opacity:1;cursor:pointer';
  var css=document.createElement('style');
  css.textContent='.qmCap{display:flex;gap:8px;align-items:center;flex:none}.qmCap i{flex:1}.qmCap button,#bigMapHead button,#panellConfig .fila button{'+BOTO+'}.qmCap .actiu,#panellConfig .tanca{background:'+OR+'!important;color:#2a1608!important;border:2px solid rgba(255,233,176,.85)!important}.qmCap .x{padding:0!important;width:44px;font-size:18px!important}'+
  '#bigMap{inset:calc(14px + env(safe-area-inset-top,0px)) max(14px,calc(50vw - 450px)) calc(14px + env(safe-area-inset-bottom,0px));padding:12px;gap:8px;overflow:visible;'+MARC+'}'+
  '#bigMapHead{margin:0;padding:0;background:none;gap:6px;flex:none;flex-wrap:wrap}#bigMapHead .tab{opacity:1}@media (orientation:portrait){#hud:has(#gpsBox:not(.minimitzat)) #story{left:8px!important;transform:none!important;width:calc(100vw - 150px)!important}}#bigMapHead>span,#bigMapHead #bmTanca,#bigMapHead .aQuadern{display:none!important}#bigMapHead #bmMes,#bigMapHead #bmMenys{padding:0!important;font-size:20px!important}'+
  '#bigMapCanvas{border:'+VORA+';border-radius:18px;box-sizing:border-box}#bigMapPeu{margin:0;display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;color:#ffe9b0;font-size:13px;flex:none}#bigMapPeu b{color:#ffd98a}'+
  '#journal{z-index:30;background:none;padding:calc(14px + env(safe-area-inset-top,0px)) 14px calc(14px + env(safe-area-inset-bottom,0px));box-sizing:border-box}#journal .book{width:min(900px,100%);height:100%;max-height:none;padding:0 14px 16px;color:#f4e3bd;font-family:inherit;scrollbar-color:#c99542 transparent;'+MARC+'}'+
  '#journal .qmCap{position:sticky;top:0;z-index:2;margin:0 -14px;padding:12px 12px 10px;background:#3a2814}#journal h2,#journal .close{display:none}#journal .sub{margin:4px 2px 0;color:#d9bd86;font-size:13px}'+
  '#journal h3{margin:18px 0 8px;border:0;color:#ffd98a;font-size:16px}#journal .clue,#journal .e{background:rgba(20,12,5,.6);border:1px solid rgba(255,190,90,.4);border-radius:16px;padding:11px 14px;color:#f4e3bd;font-size:14.5px;line-height:1.45}#journal .clue{border:'+VORA+'}#journal .e b{color:#ffd98a}#journal .clue b{color:#ffd98a}'+
  '#journal .buits{display:flex;flex-wrap:wrap;gap:7px;grid-column:1/-1}#journal .buits span{width:34px;height:34px;box-sizing:border-box;border-radius:50%;border:2px dashed rgba(255,190,90,.45);color:#c9a566;display:flex;align-items:center;justify-content:center;font-weight:800}'+
  '#gpsBox:not(.minimitzat){top:calc(66px + env(safe-area-inset-top,0px));background:'+FUSTA+';border:'+VORA+';border-radius:22px;box-shadow:0 6px 18px rgba(0,0,0,.5);padding:8px 7px 7px}#gpsBox:before{display:none!important}#gpsBox #gpsObj{color:#ffe9b0}#gpsBox #gpsMin{width:36px;height:36px;top:-14px;right:-4px;background:'+OR+';border:2px solid rgba(255,233,176,.85)}'+
  '#panellConfig .card{'+MARC+'color:#ffe9b0}#panellConfig h2{color:#ffd98a}#panellConfig .fila,#panellConfig #llumRow2{border-top:1px solid rgba(255,190,90,.25)}#panellConfig .tanca{border-radius:24px}#panellConfig input[type=range]{accent-color:#ffc84a}'+
  '#btnInter{position:absolute;left:8px;top:calc(62px + env(safe-area-inset-top,0px));z-index:22;width:48px;height:48px;padding:0;border-radius:50%;background:'+FUSTA+';border:'+VORA+';color:#ffe9b0;pointer-events:auto;display:flex;align-items:center;justify-content:center}#btnInter svg{width:28px;height:28px}#btnInter .ones{display:none}#btnInter.ences{background:'+OR+';color:#2a1608;border-color:rgba(255,233,176,.85)}#btnInter.ences .ones{display:inline}#btnInter.ences .ratlla{display:none}body.escena #btnInter{display:none}'+
  '@media (max-height:520px){#gpsBox:not(.minimitzat){top:calc(8px + env(safe-area-inset-top,0px));right:98px}#bigMap{gap:6px;padding:8px 10px}#bigMap .qmCap{position:absolute;left:10px;right:10px;top:8px}#bigMapHead{justify-content:center;flex-wrap:nowrap;margin:0 54px 0 246px;overflow-x:auto;justify-content:flex-start}#bigMapHead button{flex:none}}';
  document.head.appendChild(css);

  /* capçalera igual a tots dos: dues pestanyes i tancar */
  function cap(actiu,mapa,quadern,tanca){
    var c=document.createElement('div'); c.className='qmCap';
    [['🗺️ Mapa',mapa,actiu==='mapa'],['📓 Quadern',quadern,actiu==='quadern']].forEach(function(q){ var b=document.createElement('button'); b.textContent=q[0]; if(q[2]){ b.className='actiu'; b.setAttribute('aria-current','page'); } else b.addEventListener('click',q[1]); c.appendChild(b); });
    c.appendChild(document.createElement('i')); var x=document.createElement('button'); x.className='x'; x.textContent='✕'; x.setAttribute('aria-label','Tanca'); x.addEventListener('click',tanca); c.appendChild(x); return c;
  }
  var bm=document.getElementById('bigMap'), head=document.getElementById('bigMapHead');
  [].forEach.call(head.querySelectorAll('button'),function(b){ if(b.textContent.indexOf('Quadern')>=0)b.classList.add('aQuadern'); });
  document.getElementById('bmMes').setAttribute('aria-label','Amplia'); document.getElementById('bmMenys').setAttribute('aria-label','Allunya'); document.getElementById('bmNeteja').setAttribute('aria-label','Treu totes les marques');
  bm.insertBefore(cap('mapa',null,function(){ closeBigMap(); if(G.mode==='playing')toggleJournal(); },closeBigMap),head);
  toggleJournal=(function(_t){ return function(){ _t(); if(G.mode!=='quadern')return;
    var book=document.querySelector('#journal .book'); book.insertBefore(cap('quadern',function(){ toggleJournal(); openBigMap(); },null,function(){ toggleJournal(); }),book.firstChild);
    /* el que falta: una moneda buida per peça, no una llista de línies iguals */
    [].forEach.call(book.querySelectorAll('.grid'),function(g){ var off=g.querySelectorAll('.off'), n=off.length; if(!n)return; [].forEach.call(off,function(o){o.remove();}); var d=document.createElement('div'); d.className='buits'; d.setAttribute('role','img'); d.setAttribute('aria-label',n+' per descobrir'); for(var i=0;i<n;i++)d.innerHTML+='<span>?</span>'; g.appendChild(d); });
  }; })(toggleJournal);

  /* intercomunicador */
  var b=document.createElement('button'); b.id='btnInter';
  b.innerHTML='<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 9V3"/><rect x="7" y="9" width="11" height="16" rx="3"/><path d="M10.500 13h4M10.500 16h4"/><circle cx="12.500" cy="20.500" r="1.200" fill="currentColor"/><g class="ones"><path d="M21 11.500a4 4 0 0 1 0 5M24 9a8 8 0 0 1 0 10"/></g><path class="ratlla" d="M4 4L24 25" stroke="#ff6a4a" stroke-width="2.800"/></svg>';
  document.getElementById('hud').appendChild(b);
  function pinta(){ b.classList.toggle('ences',veuOn); b.setAttribute('aria-pressed',veuOn?'true':'false'); b.setAttribute('aria-label',veuOn?'Intercomunicador encès: apaga la veu':'Intercomunicador apagat: encén la veu'); }
  alternaVeu=function(){ posaVeu(!veuOn); pinta();
    /* en encendre'l, es llegeix la frase que hi ha a la pantalla */
    if(veuOn&&storyTimer>0&&storyEl.style.display!=='none')bernatParla(document.getElementById('storyWho').textContent,document.getElementById('storyText').textContent);
    toast(veuOn?'Intercomunicador encès':'Intercomunicador apagat',1.6); };
  b.addEventListener('click',function(e){ e.stopPropagation(); alternaVeu(); b.blur(); });
  window.addEventListener('keydown',function(e){ if(e.code==='KeyV'&&!e.repeat&&G.mode==='playing')alternaVeu(); });
  pinta();
})();
var alternaVeu;
