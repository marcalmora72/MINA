/* ================= EL MAPA DE DEBÒ (v12) =================
   Planta de cada nivell, amb les voltes tal com són, les sales que ja s'han
   trepitjat i el camí a peu fins al que toca. Un nivell no visitat no surt. */
function pintaCircuits(g,X,Y,k,color,n){
  g.lineCap='round'; g.lineJoin='round'; g.strokeStyle=color;
  CIRCUITS.forEach(function(C){ if(n&&C.n!==n)return; for(var i=0;i<C.S.length-1;i+=2){ var a=C.S[i],b=C.S[Math.min(C.S.length-1,i+2)]; g.lineWidth=Math.max(2,(a.r+b.r)*k*0.92); g.beginPath(); g.moveTo(X(a.x),Y(a.z)); g.lineTo(X(b.x),Y(b.z)); g.stroke(); } });
}
var _ruta={t:-9,r:null,x:0,z:0};
function rutaViva(x,z){ if(elapsed-_ruta.t>0.35||elapsed<_ruta.t||Math.hypot(x-_ruta.x,z-_ruta.z)>0.5){ _ruta={t:elapsed,r:rutaCap(x,z),x:x,z:z}; } return _ruta.r; }
var CURT={quadra:'Quadra',llumeria:'Llumeria',menjador:'Menjador',bastides:'Bastides',tall:'Gran tall',refugi:'Refugi',polvori:'Polvorí',vagonetes:'Vagonetes',geoda:'Geoda',arcs:'Arcs',bosc:'Bosc de pedra',pintures:'Pintures',forn:'Forn',mirall:'Mirall',gerres:'Gerres',canal:'Canal',llac:'Llac cec',cascada:'Cascada',sifo:'Canonades',jardi:'Jardí de llum',arrels:'Arrels',bombes:'Bombes',taller:'Taller',comandament:'Comandament',arxiu:'Arxiu',pou:'Pou mestre',campana:'Campana'};
/* vista: z ampliació, x i y desplaçament en píxels del llenç */
var VISTA_MAPA={z:1,x:0,y:0}, CASELLES=[];
window.resetBigMapView=function(){ VISTA_MAPA.z=1; VISTA_MAPA.x=0; VISTA_MAPA.y=0; };
function zoomMapa(q){ var cv=document.getElementById('bigMapCanvas'), V=VISTA_MAPA, z=Math.max(1,Math.min(5,V.z*q)), r=z/V.z; V.x=cv.width/2-(cv.width/2-V.x)*r; V.y=cv.height/2-(cv.height/2-V.y)*r; V.z=z; drawBigMap(); }
function puntDelMapa(px,py){ var V=VISTA_MAPA, x=(px-V.x)/V.z, y=(py-V.y)/V.z, r=null; CASELLES.forEach(function(c){ if(c.vist&&x>=c.x0&&x<=c.x0+c.w&&y>=c.top&&y<=c.top+c.h)r={x:(x-c.cx)/c.k,z:c.z0-(y-c.cy)/c.k}; }); return r; }
function rodo(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); }
window.drawBigMap=function(){
  var cv=document.getElementById('bigMapCanvas'), r=cv.getBoundingClientRect(); if(cv.width!==Math.round(r.width*2)||cv.height!==Math.round(r.height*2)){ cv.width=Math.round(r.width*2); cv.height=Math.round(r.height*2); }
  var W=cv.width,H=cv.height,g=cv.getContext('2d'), actual=G.pz>6?0:floorAt(G.pz).n, maxPis=Math.max(actual,gates.filter(function(q){return q.open;}).length+1);
  var NOMS=['','La galeria de la boca','Les trinxeres','Els túnels dels antics','La galeria inundada','Cambra del transformador'], Z0=[0,6,-42,-84,-126,-167], Z1=[0,-40,-82,-124,-166,-210];
  var V=VISTA_MAPA; V.x=Math.min(0,Math.max(W-W*V.z,V.x)); V.y=Math.min(0,Math.max(H-H*V.z,V.y)); g.setTransform(1,0,0,1,0,0); g.fillStyle='#1c1209'; g.fillRect(0,0,W,H); g.setTransform(V.z,0,0,V.z,V.x,V.y);
  /* en vertical, un nivell sota l'altre; en apaïsat, tres i dos */
  var cols=W/H>1.25?3:1, fila=(H-6)/Math.ceil(5/cols), cw=(W-6)/cols, k=Math.min(cw*0.94/122,(fila-48)/46), f=Math.round(Math.max(20,Math.min(30,fila*0.13))); CASELLES=[];
  var ob=G.px<60&&window.objectiveTarget?window.objectiveTarget():null, ru=ob&&G.pz<=6?rutaCap(ob.x,ob.z):null;
  for(var n=1;n<=5;n++){
    var ci=(n-1)%cols, x0=6+ci*cw+(cols===3&&n>3?cw/2:0), w=cw-6, mig=x0+w/2, top=Math.floor((n-1)/cols)*fila+6, cy=top+36+((fila-48)-46*k)/2, vist=n<=maxPis; CASELLES.push({x0:x0,w:w,top:top,h:fila-6,cx:mig,cy:cy,k:k,z0:Z0[n],vist:vist}); function X(x){return mig+x*k;} function Y(z){return cy+(Z0[n]-z)*k;}
    g.save(); rodo(g,x0+2,top+2,w-4,fila-10,22); g.fillStyle=n===actual?'#4a3418':'#33230f'; g.fill(); g.lineWidth=n===actual?4:2; g.strokeStyle=n===actual?'#ffc85a':'rgba(255,190,90,.4)'; g.stroke(); g.clip();
    if(vist){ g.save(); g.beginPath(); g.rect(x0,top+32,w,fila-42); g.clip();
      pintaCircuits(g,X,Y,k,n===actual?'#ffd98a':'#b08a50',n);
      g.fillStyle=n===actual?'#ffd98a':'#b08a50'; g.fillRect(X(-4.6),Y(Z0[n]),9.2*k,(Z0[n]-Z1[n])*k);
      ESFONDRES.forEach(function(z){ if(z<Z0[n]&&z>Z1[n]){ g.fillStyle='#4a3a2c'; g.fillRect(X(-4.6),Y(z+1.6),9.2*k,3.2*k); } });
      if(ru&&n===actual){ g.strokeStyle='#2f8f4a'; g.lineWidth=Math.max(4,k*0.8); g.setLineDash([k*1.6,k*1.6]); g.beginPath(); ru.pts.forEach(function(p,i){ g[i?'lineTo':'moveTo'](X(p.x),Y(p.z)); }); g.stroke(); g.setLineDash([]); }
      g.textAlign='center'; g.font='bold '+Math.round(f*0.72)+'px sans-serif';
      SALES.forEach(function(s){ if(s.n!==n)return; var am=cablePoints.some(function(c){return Math.hypot(c.x-s.x,c.z-s.z)<9;}), ty=Y(s.z)+f*(am?1.35:0.28), mx=Math.max(x0+70,Math.min(x0+w-70,X(s.x))); if(s.vista){ g.lineWidth=6; g.strokeStyle='rgba(20,14,8,.9)'; g.strokeText(CURT[s.id],mx,ty); g.fillStyle='#fff1cf'; g.fillText(CURT[s.id],mx,ty); } else { g.fillStyle='#5a4628'; g.fillText('?',X(s.x),ty); } });
      gates.forEach(function(q){ if(q.z<=Z0[n]&&q.z>Z1[n]){ g.fillStyle=q.open?'#51ff7a':'#ff5540'; g.fillRect(X(-4.6),Y(q.z)-4,9.2*k,8); } });
      cablePoints.forEach(function(c){ if(c.floor!==n)return; g.fillStyle=c.done?'#51ff7a':'#ff5540'; g.beginPath(); g.arc(X(c.x),Y(c.z),f*0.5,0,7); g.fill(); g.fillStyle='#23160a'; g.font='bold '+Math.round(f*0.7)+'px sans-serif'; g.fillText('⚡',X(c.x),Y(c.z)+f*0.25); });
      g.font=f+'px sans-serif'; mapMarks.forEach(function(q){ if(q.z<=Z0[n]&&q.z>Z1[n])g.fillText('📌',X(q.x),Y(q.z)); }); if(n===1)g.fillText('🛗',X(-9),Y(-6));
      if(n===actual){ g.save(); g.translate(X(G.px),Y(G.pz)); g.rotate(-G.yaw); g.fillStyle='#fff'; g.strokeStyle='#23160a'; g.lineWidth=4; g.beginPath(); g.moveTo(0,-f*0.75); g.lineTo(f*0.5,f*0.55); g.lineTo(0,f*0.25); g.lineTo(-f*0.5,f*0.55); g.closePath(); g.stroke(); g.fill(); g.restore(); }
      g.restore(); }
    else { g.fillStyle='#8a6a3c'; g.textAlign='center'; g.font='bold '+f+'px sans-serif'; g.fillText('? ? ?',mig,top+fila*0.55); }
    g.textAlign='left'; g.fillStyle=vist?'#ffe9b0':'#a08458'; g.font='bold '+Math.round(f*0.85)+'px sans-serif'; g.fillText(n+' · '+NOMS[n],x0+20,top+f+8); g.restore();
  }
  g.setTransform(1,0,0,1,0,0);
  document.getElementById('bigMapPeu').innerHTML='<b>Quadres '+cablePoints.filter(function(c){return c.done;}).length+' de '+cablePoints.length+'</b><b>Sales '+SALES.filter(function(s){return s.vista;}).length+' de '+SALES.length+'</b><span>Toca un túnel per posar una marca 📌</span>';
};
