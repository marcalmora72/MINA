/* =====================================================================
   MAPA GRAN DE LA MINA (2026-12-11)
   - S'obre tocant el GPS (o amb la tecla G): tota la mina i els seus
     passadissos, galeria a galeria, amb noms, cables, portes, llacs i tresors.
   - Toca el mapa per posar una marca 📌; toca una marca per treure-la.
     Les marques es guarden i també es veuen al GPS petit.
   - Zoom amb +/− o la roda; arrossega per moure't pel mapa.
   ===================================================================== */
var mapMarks=[];
try{ mapMarks=JSON.parse(localStorage.getItem('mina.marques')||'[]'); }catch(e){ mapMarks=[]; }
function saveMarks(){ try{ localStorage.setItem('mina.marques',JSON.stringify(mapMarks)); }catch(e){} }
var bigMapOpen=false;
function openBigMap(){ bigMapOpen=true; if(window.resetBigMapView)window.resetBigMapView(); document.getElementById('bigMap').style.display='flex'; drawBigMap(); }
function closeBigMap(){ bigMapOpen=false; document.getElementById('bigMap').style.display='none'; }
(function mapaGran(){
  var css=document.createElement('style');
  css.textContent=
   '#bigMap{position:fixed;inset:0;z-index:30;display:none;flex-direction:column;background:rgba(8,10,8,.94);padding:calc(10px + env(safe-area-inset-top,0px)) 10px calc(10px + env(safe-area-inset-bottom,0px))}'+
   '#bigMapHead{display:flex;align-items:center;gap:8px;color:#ffe9b0;font-weight:800;font-size:16px;margin-bottom:6px;background:#0b100b;padding:6px 8px;border-radius:12px;position:relative;z-index:2}'+
   '#bigMapHead .sp{flex:1}'+
   '#bigMapHead button{pointer-events:auto;min-height:38px;padding:4px 12px;font-size:14px;border-radius:11px;background:rgba(24,17,10,.9);color:#ffe9b0;border:1px solid rgba(255,190,90,.45)}'+
   '#bigMapCanvas{flex:1;width:100%;min-height:0;border-radius:14px;border:1px solid rgba(160,255,190,.35);touch-action:none}'+
   '#bigMapPeu{color:#cfe8b8;font-size:12.5px;text-align:center;margin-top:6px;line-height:1.45}';
  document.head.appendChild(css);
  var div=document.createElement('div'); div.id='bigMap';
  div.innerHTML='<div id="bigMapHead"><span>🗺️ Mapa de la mina</span><span class="sp"></span>'+
    '<button id="bmMenys">−</button><button id="bmMes">+</button>'+
    '<button id="bmNeteja">🧹 Marques</button><button id="bmTanca">✕ Tanca</button></div>'+
    '<canvas id="bigMapCanvas"></canvas>'+
    '<div id="bigMapPeu">Toca el mapa per posar una marca 📌 · toca una marca per treure-la · arrossega per moure\'t · ⚡ cable · 🚪 porta · 💧 llac · ▲ en Bernat</div>';
  document.body.appendChild(div);
  var cv=document.getElementById('bigMapCanvas');
  /* el dibuix, el zoom i el pas de punt tocat a lloc de la mina són a 96_z_mapa.js */
  /* Tocar: marca nova o treure la tocada; arrossegar: moure el mapa */
  var drag=null;
  cv.addEventListener('pointerdown',function(e){ drag={x:e.clientX,y:e.clientY,moved:false}; });
  cv.addEventListener('pointermove',function(e){
    if(!drag)return;
    var dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if(Math.abs(dx)+Math.abs(dy)>7)drag.moved=true;
    if(drag.moved){ VISTA_MAPA.x+=dx*2; VISTA_MAPA.y+=dy*2; drag.x=e.clientX; drag.y=e.clientY; drawBigMap(); }
  });
  cv.addEventListener('pointerup',function(e){
    if(drag&&!drag.moved){
      var r=cv.getBoundingClientRect(), q=puntDelMapa((e.clientX-r.left)*2,(e.clientY-r.top)*2); drag=null; if(!q)return; var mx=q.x, mz=q.z;
      var idx=-1;
      mapMarks.forEach(function(m,i){ if(Math.hypot(m.x-mx,m.z-mz)<3.2)idx=i; });
      if(idx>=0){ mapMarks.splice(idx,1); toast('📌 Marca treta',1.4); }
      else { mapMarks.push({x:Math.round(mx*10)/10,z:Math.round(mz*10)/10});
        toast('📌 Marca '+mapMarks.length+' posada al mapa',1.6); }
      saveMarks(); drawBigMap();
    }
    drag=null;
  });
  cv.addEventListener('wheel',function(e){ e.preventDefault(); zoomMapa(e.deltaY<0?1.15:0.87); },{passive:false});
  document.getElementById('bmMes').addEventListener('click',function(){ zoomMapa(1.4); });
  document.getElementById('bmMenys').addEventListener('click',function(){ zoomMapa(1/1.4); });
  document.getElementById('bmNeteja').addEventListener('click',function(){ mapMarks=[]; saveMarks(); drawBigMap(); });
  document.getElementById('bmTanca').addEventListener('click',closeBigMap);
  window.addEventListener('keydown',function(e){
    if(e.code==='KeyG'&&G.mode==='playing'){ bigMapOpen?closeBigMap():openBigMap(); }
    if(e.code==='Escape'&&bigMapOpen)closeBigMap();
  });
  window.addEventListener('resize',function(){ if(bigMapOpen)drawBigMap(); });
})();
