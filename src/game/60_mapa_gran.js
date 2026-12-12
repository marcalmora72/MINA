/* =====================================================================
   MAPA GRAN DE LA MINA (2026-12-11)
   - S'obre tocant el GPS (o amb la tecla G): tota la mina i els seus
     passadissos, pis a pis, amb noms, cables, portes, llacs i tresors.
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
  var zoom=1, panX=0, panY=0, fitted=false;
  window.resetBigMapView=function(){ zoom=1; panX=0; panY=0; };
  function transform(){
    var W=cv.width,H=cv.height;
    /* Escala horitzontal més ampla que la vertical: la mina no és una
       franja estreta i les etiquetes tenen lloc */
    var sy=(H/338)*zoom, sx=Math.min(W/40,sy*2.6);
    return {scale:sy,scaleX:sx,cx:W/2+panX,cy:20+112*sy+panY,W:W,H:H};
  }
  window.drawBigMap=function(){
    var r=cv.getBoundingClientRect();
    if(cv.width!==Math.round(r.width*2)){ cv.width=Math.round(r.width*2); cv.height=Math.round(r.height*2); }
    var g=cv.getContext('2d'), t=transform(), s=t.scale;
    function X(x){ return t.cx+x*t.scaleX; } function Y(z){ return t.cy-z*s; }
    g.clearRect(0,0,t.W,t.H);
    g.fillStyle='#10160f'; g.fillRect(0,0,t.W,t.H);
    /* Bandes de pis amb nom */
    var bandes=[{nom:'SUPERFÍCIE · ruta de la superfície',z0:112,z1:6,c:'rgba(120,180,110,.13)'},
      {nom:'PIS 1 · La galeria de la boca',z0:6,z1:-38,c:'rgba(214,190,140,.10)'},
      {nom:'PIS 2 · Les trinxeres',z0:-38,z1:-80,c:'rgba(200,160,110,.13)'},
      {nom:'PIS 3 · Els túnels dels antics',z0:-80,z1:-122,c:'rgba(180,140,100,.10)'},
      {nom:'PIS 4 · La galeria inundada',z0:-122,z1:-164,c:'rgba(90,150,200,.14)'},
      {nom:'PIS 5 · Cambra del transformador',z0:-164,z1:-208,c:'rgba(220,120,80,.13)'}];
    g.textAlign='left';
    bandes.forEach(function(b){
      g.fillStyle=b.c; g.fillRect(0,Y(b.z0),t.W,(b.z0-b.z1)*s);
      g.fillStyle='rgba(255,233,176,.85)'; g.font='bold '+Math.max(21,4.2*s)+'px sans-serif';
      g.fillText(b.nom,14,Y(b.z0)+Math.max(22,4.4*s));
    });
    /* Passadís principal i cambres laterals */
    g.fillStyle='rgba(232,214,170,.34)';
    g.fillRect(X(-4.6),Y(112),9.2*t.scaleX,320*s);
    g.fillRect(X(4.6),Y(-97),9.4*t.scaleX,11*s);   /* cambra est pis 3 */
    g.fillRect(X(-14),Y(-105),9.4*t.scaleX,11*s);  /* cambra oest pis 3 */
    g.strokeStyle='rgba(255,233,176,.5)'; g.lineWidth=2;
    g.strokeRect(X(-4.6),Y(112),9.2*t.scaleX,320*s);
    /* Llacs del pis 1 */
    g.fillStyle='rgba(90,180,230,.65)';
    g.fillRect(X(4.6),Y(2.5),6*t.scaleX,7*s); g.fillRect(X(-10.6),Y(-7.5),6*t.scaleX,7*s);
    g.fillStyle='#dff2ff'; g.font='bold '+Math.max(19,3.6*s)+'px sans-serif'; g.textAlign='center';
    g.fillText('Llac de l\'est',X(7.6),Y(4.2)); g.fillText('Llac de l\'oest',X(-7.6),Y(-13.5));
    /* Parades de la ruta */
    var parades=[[100,'Aparcament'],[82,'Centre d\'interpretació'],[64.4,'Mirador de la vall'],
      [46.2,"Túnel d'entrada"],[22,'Pati de vagonetes'],[6.8,'Baixada al Pis 1']];
    parades.forEach(function(p,i){
      g.fillStyle='#9fd8ff'; g.beginPath(); g.arc(X(0),Y(p[0]),Math.max(6,0.7*s),0,7); g.fill();
      g.fillStyle='#dff2ff'; g.font='bold '+Math.max(19,3.6*s)+'px sans-serif';
      if(i%2===0){ g.textAlign='left'; g.fillText(p[1],X(5.6),Y(p[0])+6); }
      else { g.textAlign='right'; g.fillText(p[1],X(-5.6),Y(p[0])+6); }
    });
    /* Portes, cables, tresors, tap */
    gates.forEach(function(gt){
      g.fillStyle=gt.open?'#51ff7a':'#ff5540';
      g.fillRect(X(-4.6),Y(gt.z)-4,9.2*t.scaleX,8);
      g.fillStyle='#fff'; g.textAlign='right';
      g.fillText(gt.open?'porta oberta':'porta tancada',X(-5.4),Y(gt.z)+5);
    });
    cablePoints.forEach(function(c){
      g.fillStyle=c.done?'#51ff7a':'#ffd23f';
      g.beginPath(); g.arc(X(c.x),Y(c.z),Math.max(6,0.7*s),0,7); g.fill();
      g.fillStyle='#23160a'; g.textAlign='center';
      g.fillText('⚡',X(c.x),Y(c.z)+5);
    });
    treasures.forEach(function(tr){ if(tr.taken)return;
      g.fillStyle='#ffe27a'; g.fillRect(X(tr.x)-6,Y(tr.z)-6,12,12); });
    g.fillStyle='#ff3322'; g.beginPath(); g.arc(X(tapPoint.x),Y(tapPoint.z),Math.max(8,0.9*s),0,7); g.fill();
    g.fillStyle='#ffb0a0'; g.textAlign='left'; g.fillText('EL TAP',X(tapPoint.x)+14,Y(tapPoint.z)+5);
    /* Marques de l'usuari */
    g.font='bold '+Math.max(24,4.6*s)+'px sans-serif'; g.textAlign='center';
    mapMarks.forEach(function(m,i){
      g.fillText('📌',X(m.x),Y(m.z));
      g.fillStyle='#fff'; g.font='bold '+Math.max(15,3*s)+'px sans-serif';
      g.fillText(String(i+1),X(m.x),Y(m.z)+Math.max(20,4*s));
      g.font='bold '+Math.max(24,4.6*s)+'px sans-serif';
    });
    /* En Bernat */
    var fx=-Math.sin(G.yaw),fz=-Math.cos(G.yaw);
    g.save(); g.translate(X(G.px),Y(G.pz)); g.rotate(Math.atan2(fx,-fz));
    g.fillStyle='#ffffff'; g.strokeStyle='#23160a'; g.lineWidth=3;
    var r2=Math.max(13,1.5*s);
    g.beginPath(); g.moveTo(0,-r2); g.lineTo(r2*0.7,r2*0.75); g.lineTo(0,r2*0.35); g.lineTo(-r2*0.7,r2*0.75);
    g.closePath(); g.fill(); g.stroke(); g.restore();
    g.fillStyle='#fff'; g.textAlign='left'; g.font='bold '+Math.max(16,3.2*s)+'px sans-serif';
    g.fillText('En Bernat · Pis '+floorAt(G.pz).n,14,t.H-16);
  };
  /* Tocar: marca nova o treure la tocada; arrossegar: moure el mapa */
  var drag=null;
  cv.addEventListener('pointerdown',function(e){ drag={x:e.clientX,y:e.clientY,moved:false}; });
  cv.addEventListener('pointermove',function(e){
    if(!drag)return;
    var dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if(Math.abs(dx)+Math.abs(dy)>7)drag.moved=true;
    if(drag.moved){ panX+=dx*2; panY+=dy*2; drag.x=e.clientX; drag.y=e.clientY; drawBigMap(); }
  });
  cv.addEventListener('pointerup',function(e){
    if(drag&&!drag.moved){
      var r=cv.getBoundingClientRect(), t=transform();
      var mx=((e.clientX-r.left)*2-t.cx)/t.scaleX, mz=(t.cy-(e.clientY-r.top)*2)/t.scale;
      var idx=-1;
      mapMarks.forEach(function(m,i){ if(Math.hypot(m.x-mx,m.z-mz)<3.2)idx=i; });
      if(idx>=0){ mapMarks.splice(idx,1); toast('📌 Marca treta',1.4); }
      else { mapMarks.push({x:Math.round(mx*10)/10,z:Math.round(mz*10)/10});
        toast('📌 Marca '+mapMarks.length+' posada al mapa',1.6); }
      saveMarks(); drawBigMap();
    }
    drag=null;
  });
  cv.addEventListener('wheel',function(e){ e.preventDefault();
    zoom=Math.max(0.7,Math.min(6,zoom*(e.deltaY<0?1.15:0.87))); drawBigMap(); },{passive:false});
  document.getElementById('bmMes').addEventListener('click',function(){ zoom=Math.min(6,zoom*1.3); drawBigMap(); });
  document.getElementById('bmMenys').addEventListener('click',function(){ zoom=Math.max(0.7,zoom/1.3); drawBigMap(); });
  document.getElementById('bmNeteja').addEventListener('click',function(){ mapMarks=[]; saveMarks(); drawBigMap(); });
  document.getElementById('bmTanca').addEventListener('click',closeBigMap);
  window.addEventListener('keydown',function(e){
    if(e.code==='KeyG'&&G.mode==='playing'){ bigMapOpen?closeBigMap():openBigMap(); }
    if(e.code==='Escape'&&bigMapOpen)closeBigMap();
  });
  window.addEventListener('resize',function(){ if(bigMapOpen)drawBigMap(); });
})();
