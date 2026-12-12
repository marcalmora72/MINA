
/* Mapa d'abans (v8.3, Marçal: «torna al mapa d'abans»): el mapa
   lateral de sempre, sense l'isomètric. Només queda el botó MAPA. */
(function botoMapa(){
  var b=document.createElement('button'); b.id='btnMapa'; b.textContent='🗺️ MAPA';
  b.style.cssText='position:fixed;left:10px;bottom:calc(150px + env(safe-area-inset-bottom,0px));z-index:25;'+
    'padding:10px 14px;border-radius:14px;border:2px solid #ffe9b0;background:rgba(20,30,18,.92);'+
    'color:#ffe9b0;font-weight:800;font-size:15px';
  b.addEventListener('click',function(){ if(typeof openBigMap==='function')openBigMap(); });
  document.body.appendChild(b);
  setInterval(function(){ b.style.display=(typeof G!=='undefined'&&G.started)?'block':'none'; },400);
})();
