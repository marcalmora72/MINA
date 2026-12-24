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
window.drawBigMap=function(){
  var cv=document.getElementById('bigMapCanvas'), r=cv.getBoundingClientRect(); if(cv.width!==Math.round(r.width*2)||cv.height!==Math.round(r.height*2)){ cv.width=Math.round(r.width*2); cv.height=Math.round(r.height*2); }
  var W=cv.width,H=cv.height,g=cv.getContext('2d'), actual=G.pz>6?0:floorAt(G.pz).n, maxPis=Math.max(actual,gates.filter(function(q){return q.open;}).length+1);
  var NOMS=['','La galeria de la boca','Les trinxeres','Els túnels dels antics','La galeria inundada','Cambra del transformador'], Z0=[0,6,-42,-84,-126,-167], Z1=[0,-40,-82,-124,-166,-210];
  g.fillStyle='#17130f'; g.fillRect(0,0,W,H); var fila=(H-46)/5, k=Math.min(W*0.96/122,(fila-34)/46), f=Math.round(Math.max(20,Math.min(30,fila*0.13)));
  var ob=G.px<60&&window.objectiveTarget?window.objectiveTarget():null, ru=ob&&G.pz<=6?rutaCap(ob.x,ob.z):null;
  for(var n=1;n<=5;n++){
    var top=(n-1)*fila+6, cy=top+32+((fila-34)-46*k)/2, vist=n<=maxPis; function X(x){return W/2+x*k;} function Y(z){return cy+(Z0[n]-z)*k;}
    g.save(); g.beginPath(); g.rect(0,top,W,fila-4); g.clip(); g.fillStyle=n===actual?'#2e251a':'#211b15'; g.fillRect(6,top,W-12,fila-8);
    if(vist){ g.save(); g.beginPath(); g.rect(0,top+30,W,fila-38); g.clip();
      pintaCircuits(g,X,Y,k,n===actual?'#d9b777':'#9a8560',n);
      g.fillStyle=n===actual?'#d9b777':'#9a8560'; g.fillRect(X(-4.6),Y(Z0[n]),9.2*k,(Z0[n]-Z1[n])*k);
      ESFONDRES.forEach(function(z){ if(z<Z0[n]&&z>Z1[n]){ g.fillStyle='#4a3a2c'; g.fillRect(X(-4.6),Y(z+1.6),9.2*k,3.2*k); } });
      if(ru&&n===actual){ g.strokeStyle='#2f8f4a'; g.lineWidth=Math.max(4,k*0.8); g.setLineDash([k*1.6,k*1.6]); g.beginPath(); ru.pts.forEach(function(p,i){ g[i?'lineTo':'moveTo'](X(p.x),Y(p.z)); }); g.stroke(); g.setLineDash([]); }
      g.textAlign='center'; g.font='bold '+Math.round(f*0.72)+'px sans-serif';
      SALES.forEach(function(s){ if(s.n!==n)return; var am=cablePoints.some(function(c){return Math.hypot(c.x-s.x,c.z-s.z)<9;}), ty=Y(s.z)+f*(am?1.35:0.28), mx=Math.max(70,Math.min(W-70,X(s.x))); if(s.vista){ g.lineWidth=6; g.strokeStyle='rgba(20,14,8,.9)'; g.strokeText(CURT[s.id],mx,ty); g.fillStyle='#fff1cf'; g.fillText(CURT[s.id],mx,ty); } else { g.fillStyle='#5a4628'; g.fillText('?',X(s.x),ty); } });
      gates.forEach(function(q){ if(q.z<=Z0[n]&&q.z>Z1[n]){ g.fillStyle=q.open?'#51ff7a':'#ff5540'; g.fillRect(X(-4.6),Y(q.z)-4,9.2*k,8); } });
      cablePoints.forEach(function(c){ if(c.floor!==n)return; g.fillStyle=c.done?'#51ff7a':'#ff5540'; g.beginPath(); g.arc(X(c.x),Y(c.z),f*0.5,0,7); g.fill(); g.fillStyle='#23160a'; g.font='bold '+Math.round(f*0.7)+'px sans-serif'; g.fillText('⚡',X(c.x),Y(c.z)+f*0.25); });
      g.font=f+'px sans-serif'; mapMarks.forEach(function(q){ if(q.z<=Z0[n]&&q.z>Z1[n])g.fillText('📌',X(q.x),Y(q.z)); }); if(n===1)g.fillText('🛗',X(-9),Y(-6));
      if(n===actual){ g.save(); g.translate(X(G.px),Y(G.pz)); g.rotate(-G.yaw); g.fillStyle='#fff'; g.strokeStyle='#23160a'; g.lineWidth=4; g.beginPath(); g.moveTo(0,-f*0.75); g.lineTo(f*0.5,f*0.55); g.lineTo(0,f*0.25); g.lineTo(-f*0.5,f*0.55); g.closePath(); g.stroke(); g.fill(); g.restore(); }
      g.restore(); }
    else { g.fillStyle='#5a4c3a'; g.textAlign='center'; g.font='bold '+f+'px sans-serif'; g.fillText('? ? ?',W/2,top+fila*0.55); }
    g.textAlign='left'; g.fillStyle=vist?'#ffe9b0':'#6e6252'; g.font='bold '+Math.round(f*0.85)+'px sans-serif'; g.fillText(n+' · '+NOMS[n],16,top+f+2); g.restore();
  }
  g.fillStyle='#ffe9b0'; g.textAlign='center'; g.font='bold '+f+'px sans-serif'; g.fillText('Quadres '+cablePoints.filter(function(c){return c.done;}).length+' de '+cablePoints.length+' · Sales '+SALES.filter(function(s){return s.vista;}).length+' de '+SALES.length,W/2,H-12);
};
