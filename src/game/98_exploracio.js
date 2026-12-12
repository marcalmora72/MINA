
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

  /* --- Galeries laterals: ramals opcionals a cada galeria --- */
  var RAMALS=[
    {z:-20,dir:1,nom:'Ramall del mineral'},{z:-64,dir:-1,nom:'Ramall de les trinxeres'},
    {z:-104,dir:1,nom:'Ramall dels antics'},{z:-146,dir:-1,nom:'Ramall inundat'},
    {z:-184,dir:1,nom:'Ramall del transformador'}
  ];
  RAMALS.forEach(function(r){
    var y=FY(r.z), x0=r.dir*4.6, x1=r.dir*13;
    if(typeof WALK!=='undefined')WALK.push({x0:Math.min(x0,x1),x1:Math.max(x0,x1),z0:r.z+2.6,z1:r.z-2.6});
    box(9,0.4,5.6,MAT.rock,r.dir*8.8,y-0.2,r.z).castShadow=false;
    box(9,0.4,5.6,MAT.rock,r.dir*8.8,y+5.4,r.z).castShadow=false;
    box(9,5.6,0.8,MAT.rock,r.dir*8.8,y+2.6,r.z+2.9).castShadow=false;
    box(9,5.6,0.8,MAT.rock,r.dir*8.8,y+2.6,r.z-2.9).castShadow=false;
    box(0.8,5.6,5.6,MAT.rock,r.dir*13.2,y+2.6,r.z).castShadow=false;
    /* marc de fusta a l'entrada del ramall */
    box(0.35,4.6,0.35,MAT.wood,r.dir*4.7,y+2.3,r.z+2.4);
    box(0.35,4.6,0.35,MAT.wood,r.dir*4.7,y+2.3,r.z-2.4);
    box(0.35,0.4,5.2,MAT.woodDark,r.dir*4.7,y+4.7,r.z);
    makeSign(r.nom,r.dir*4.4,y,r.z,false,r.dir>0?-Math.PI/2:Math.PI/2);
    if(typeof addPickup==='function'){
      addPickup('mineral',r.dir*11.5,r.z,{y:y});
      addPickup('water',r.dir*9.5,r.z+1.4,{y:y});
      addPickup('can',r.dir*9.5,r.z-1.4,{y:y});
      if(r.z<-90)addPickup('dynamite',r.dir*12,r.z-1.6,{y:y});
    }
  });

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
