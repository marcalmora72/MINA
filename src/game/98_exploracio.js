
/* Joc més llarg i menys lineal + córrer (v5.5, Marçal, idees Robo Miner):
   galeries laterals opcionals amb minerals i queviures a cada galeria,
   escàner al mòbil, i córrer mantenint premut CORRE o Shift. */
(function exploracio(){
  /* --- Córrer --- */
  window.__corre=false;
  window.addEventListener('keydown',function(e){ if(e.code==='ShiftLeft'||e.code==='ShiftRight')window.__corre=true; });
  window.addEventListener('keyup',function(e){ if(e.code==='ShiftLeft'||e.code==='ShiftRight')window.__corre=false; });
  var css=document.createElement('style');
  css.textContent='#btnCorre{position:absolute;right:calc(14px + env(safe-area-inset-right,0px));'+
   'bottom:calc(150px + env(safe-area-inset-bottom,0px));z-index:21;width:74px;height:74px;'+
   'border-radius:50%;font-weight:900;font-size:14px;background:rgba(255,210,90,.88);'+
   'color:#23160a;border:2px solid rgba(255,255,255,.6);pointer-events:auto;touch-action:none}'+
   '#btnCorre.premut{background:#ff9d2e;transform:scale(.94)}';
  document.head.appendChild(css);
  var hud=document.getElementById('hud')||document.body;
  var b=document.createElement('button'); b.id='btnCorre'; b.textContent='CORRE';
  hud.appendChild(b);
  function prem(e){ e.preventDefault(); window.__corre=true; b.classList.add('premut'); }
  function deixa(){ window.__corre=false; b.classList.remove('premut'); }
  b.addEventListener('pointerdown',prem);
  b.addEventListener('pointerup',deixa);
  b.addEventListener('pointercancel',deixa);
  b.addEventListener('pointerleave',deixa);

  /* Zones dels plans de Marçal */
  [['Galeria de Manganès',-18],['Trinxera a Cel Obert',-48],['Galeria de Ferro',-98],['Fossa de l\'Explotació',-114.5],['Pou de Ventilació',-131.5],['Polvorí',-149],['Taller de Ferreria',-178],['Cargador de Mineral',-196]].forEach(function(t){ makeSign(t[0],-3.7,FY(t[1])+0.6,t[1],false,0); });

  /* --- Escàner al mòbil --- */
  var head=document.getElementById('bigMapHead');
  if(head){
    var esc=document.createElement('button'); esc.className='tab'; esc.textContent='📡 Escàner';
    esc.addEventListener('click',function(){
      var pend=cablePoints.filter(function(c){return !c.done;})
        .sort(function(a,b2){return Math.hypot(a.x-G.px,a.z-G.pz)-Math.hypot(b2.x-G.px,b2.z-G.pz);})[0];
      var mins=(typeof pickups!=='undefined'?pickups:[]).filter(function(p){return !p.taken&&p.kind==='mineral';})
        .sort(function(a,b2){return Math.hypot(a.x-G.px,a.z-G.pz)-Math.hypot(b2.x-G.px,b2.z-G.pz);})[0];
      var txt='📡 Escàner: ';
      txt+=pend?'interruptor pendent cap a '+(pend.z<G.pz?'endavant':'enrere'):'cap interruptor pendent';
      txt+=mins?' · mineral cap a '+(mins.x>G.px?'la dreta':'l\u2019esquerra'):'';
      if(typeof toast==='function')toast(txt,4.5,1);
    });
    head.appendChild(esc);
  }
})();
