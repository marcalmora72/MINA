/* ================= INDICADOR DE VIDA (v15) =================
   Demanat per l'usuari: el mateix estil gràfic que els botons. Fusta fosca
   rodona, vora daurada i la bola d'or del joystick, aquí amb un cor. Aigua,
   menjar i aire són botonets rodons que només surten quan cal mirar-los. */
var celebraQuadre=null;
(function vidaBotons(){
  var FUSTA='radial-gradient(circle at 50% 40%,rgba(60,42,22,.9),rgba(30,20,12,.92))', VORA='2px solid rgba(255,190,90,.6)', OR='radial-gradient(circle at 35% 30%,#ffd98a,#b97e2e)';
  var css=document.createElement('style');
  css.textContent='#hudPill,#hudPill.vidaBaixa{background:none;border:0;padding:0;margin-left:60px;min-width:0;max-width:calc(100vw - 136px);width:206px;backdrop-filter:none;animation:none;display:flex;flex-direction:column;gap:5px;align-items:flex-start}'+
  '#hudPill #vidaRow{order:1;position:relative;width:100%;height:48px;box-sizing:border-box;margin:0;padding:0 14px 0 54px;gap:9px;border-radius:24px;background:'+FUSTA+';border:'+VORA+'}'+
  '#hudPill #vidaCor{position:absolute;left:-2px;top:-2px;width:48px;height:48px;box-sizing:border-box;border-radius:50%;background:'+OR+';border:2px solid rgba(255,233,176,.85);box-shadow:0 3px 10px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center}#vidaCor svg{width:27px;height:27px;display:block}'+
  '#hudPill #healthWrap{height:16px;border-radius:8px;background:rgba(12,7,3,.8);border:1px solid rgba(255,190,90,.35);overflow:hidden}#hudPill #healthBar{border-radius:8px}'+
  '#hudPill #vidaNum{min-width:30px;font-size:17px;font-weight:900;letter-spacing:0;color:#ffe9b0}'+
  '#hudPill.vidaBaixa #vidaRow{border-color:#ff5540;animation:vidaPulse .8s infinite alternate}#hudPill.vidaBaixa #vidaCor{animation:corBat .5s infinite alternate}@keyframes corBat{to{transform:scale(1.12)}}'+
  '#hudPill #nivellXip{order:2;box-sizing:border-box;max-width:100%;padding:5px 14px 6px;border-radius:18px;background:'+FUSTA+';border:'+VORA+'}#hudPill #levelName{color:#ffe9b0;opacity:1;font-weight:800}#hudPill #cableRow{color:#ffe9b0;font-weight:700}'+
  '#hudPill #survHud,#hudPill #veuRow{display:none!important}#faltaRow{order:3;display:flex;gap:6px}'+
  '.falta{--p:100%;--c:#4db2ff;display:none;width:44px;height:44px;box-sizing:border-box;border-radius:50%;padding:5px;background:conic-gradient(var(--c) var(--p),rgba(12,7,3,.85) 0);border:'+VORA+'}.falta span{display:flex;width:100%;height:100%;border-radius:50%;background:#33230f;align-items:center;justify-content:center}.falta svg{width:19px;height:19px}.falta.poc{border-color:#ff5540;animation:vidaPulse .8s infinite alternate}'+
  '#btnConfig{width:48px;height:48px;border-radius:50%;background:'+FUSTA+';border:'+VORA+'}#gpsBox.minimitzat{width:48px;height:48px;box-sizing:border-box;border-radius:50%;background:'+FUSTA+';border:'+VORA+';box-shadow:none}'+
  'body.ambFalta #story{top:calc(160px + env(safe-area-inset-top,0px))!important}#btnDyn{width:56px!important;height:56px!important;font-size:9.5px!important;padding:0!important}';
  css.textContent+='#hudPill #nivellXip{position:relative;transform-origin:0 0}#nivellXip .fetBola{position:absolute;right:-17px;top:50%;width:34px;height:34px;margin-top:-17px;box-sizing:border-box;border-radius:50%;background:radial-gradient(circle at 35% 30%,#b6ffc4,#2fae4f);border:2px solid #eaffef;box-shadow:0 3px 10px rgba(0,0,0,.5);display:none;align-items:center;justify-content:center}#nivellXip .fetBola svg{width:20px;height:20px}'+
  '#hudPill #nivellXip.repte{z-index:3;border-color:#51ff7a;box-shadow:0 0 22px rgba(81,255,122,.75);animation:repteBat .56s 3 cubic-bezier(.3,0,.3,1)}#nivellXip.repte .fetBola{display:flex;animation:fetSurt .4s backwards}#nivellXip.repte #cableCount,#nivellXip.repte .pipOn{color:#6dff90}'+
  '@keyframes repteBat{0%,100%{transform:scale(1)}35%{transform:scale(1.34)}}@keyframes fetSurt{0%{transform:scale(0)}70%{transform:scale(1.25)}}@media (prefers-reduced-motion:reduce){#hudPill #nivellXip.repte,#nivellXip.repte .fetBola{animation:none}}';
  document.head.appendChild(css);
  function svg(d){ return '<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'; }
  var row=document.getElementById('vidaRow'), pill=document.getElementById('hudPill');
  row.firstChild.outerHTML='<span id="vidaCor" role="img" aria-label="Vida">'+svg('<path d="M12 21C5 15.5 2 12 2 8a5.3 5.3 0 0 1 10-2.6A5.3 5.3 0 0 1 22 8c0 4-3 7.5-10 13z" fill="#d8362a" stroke="#3a1a0c" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 8.2A2.3 2.3 0 0 1 8 6" fill="none" stroke="#ffc9b8" stroke-width="1.8" stroke-linecap="round"/>')+'</span>';
  var xip=document.createElement('div'); xip.id='nivellXip'; xip.appendChild(document.getElementById('levelName')); xip.appendChild(document.getElementById('cableRow')); pill.appendChild(xip);
  /* Quadre arreglat: la xapa batega tres cops amb la bola verda, i cada batec porta la seva nota.
     Es crida amb el tauler ja tancat, perquè el comptador es vegi. */
  var fetB=document.createElement('span'); fetB.className='fetBola'; fetB.innerHTML=svg('<path d="M4.500 12.500l5 5L19.500 7" fill="none" stroke="#0d3a18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'); xip.appendChild(fetB);
  var tRepte=0;
  celebraQuadre=function(cp){
    clearTimeout(tRepte); xip.classList.remove('repte'); void xip.offsetWidth; xip.classList.add('repte');
    tRepte=setTimeout(function(){ xip.classList.remove('repte'); },2800);
    if(soOn)sRepte(floorCables(cp.floor).every(function(c){return c.done;}));
  };
  /* tres notes amunt, una per batec; amb la galeria completa, un acord final més llarg */
  function sRepte(tot){
    [[523,659],[659,784],[784,1047]].forEach(function(n,i){ var q=0.1+i*0.56; beep(n[0],n[0],0.32,'triangle',0.17,q); beep(n[1],n[1],0.36,'sine',0.13,q+0.09); });
    if(tot)[1047,1319,1568,2093].forEach(function(f,i){ beep(f,f,0.9,'sine',0.09,1.62+i*0.08); });
  }
  var fr=document.createElement('div'); fr.id='faltaRow'; pill.appendChild(fr);
  function boto(nom,c,d){ var e=document.createElement('div'); e.className='falta'; e.setAttribute('role','img'); e.setAttribute('aria-label',nom); e.style.setProperty('--c',c); e.innerHTML='<span>'+svg(d)+'</span>'; fr.appendChild(e); return e; }
  var F=[
    [boto('Aigua','#4db2ff','<path d="M12 2.5C8 8 5.5 11.300 5.500 15a6.500 6.500 0 0 0 13 0C18.500 11.300 16 8 12 2.500z" fill="#6cc4ff"/>'),function(){return G.thirst;},function(){return G.thirst<40;}],
    [boto('Menjar','#f2a03d','<rect x="5" y="5" width="14" height="15" rx="2.500" fill="#ffb84d"/><path d="M5 9.500h14M5 15.500h14" stroke="#7a4210" stroke-width="2"/>'),function(){return G.hunger;},function(){return G.hunger<40;}],
    [boto('Aire','#7dffe0','<circle cx="9" cy="14" r="6" fill="none" stroke="#9affe8" stroke-width="2.400"/><circle cx="18" cy="6.500" r="3.200" fill="none" stroke="#9affe8" stroke-width="2.200"/>'),function(){return G.oxygen;},function(){return inPool(G.px,G.pz);}]
  ];
  var barra=document.getElementById('healthBar'), t=0;
  updateWorld=(function(_u){ return function(dt){ _u(dt); if(G.mode!=='playing')return;
    barra.style.background=G.health<=15?'#ff3322':G.health<=30?'#ff6a2a':G.health<=45?'#ff9d2e':'linear-gradient(180deg,#ffe08a,#f0a02e)';
    var n=document.getElementById('vidaNum'); n.style.color=G.health<=30?'#ff8a70':'';
    t-=dt; if(t>0)return; t=0.2; var algun=false;
    F.forEach(function(f){ var v=Math.max(0,Math.min(100,f[1]())), s=f[2](); algun=algun||s; f[0].style.display=s?'block':'none'; f[0].style.setProperty('--p',v+'%'); f[0].classList.toggle('poc',v<=20); });
    document.body.classList.toggle('ambFalta',algun); }; })(updateWorld);
})();
