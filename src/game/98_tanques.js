/* ================= TANQUES DELS LLACS (v18) =================
   Demanat per l'usuari: una tanca davant de cada llac, perquè en Bernat no hi
   entri ni camini sobre l'aigua. Dos llacs a la galeria de la boca i tres a les
   sales (BASSES). La tanca para de debò: ho fa 98_z_solids.js amb el que es veu.
   El tram inundat del nivell 4, el que es busseja, queda obert: és camí. */
(function tanques(){
  /* abans es podia trepitjar un tros de cada llac */
  for(var i=WALK.length-1;i>=0;i--){ var w=WALK[i]; if((w.x0===4.6&&w.z0===2&&w.z1===-4)||(w.x1===-4.6&&w.z0===-8&&w.z1===-14))WALK.splice(i,1); }
  var ALT=1.12;
  function pal(x,y,z){ box(0.17,ALT+0.16,0.17,MAT.wood,x,y+(ALT+0.16)/2-0.06,z).castShadow=true; box(0.22,0.07,0.22,MAT.woodDark,x,y+ALT+0.12,z); }
  function tram(x0,y0,z0,x1,y1,z1){
    var L=Math.hypot(x1-x0,z1-z0), g=Math.atan2(x1-x0,z1-z0);
    [0.42,0.72,1.02].forEach(function(h){ box(0.07,0.13,L+0.1,h===0.72?MAT.woodDark:MAT.wood,(x0+x1)/2,(y0+y1)/2+h,(z0+z1)/2).rotation.set(0,g,0); });
  }
  function rengle(P,tancat){ P.forEach(function(p,i){ if(p.pal!==false)pal(p.x,p.y,p.z); var q=P[i+1]||(tancat?P[0]:null); if(q&&Math.hypot(q.x-p.x,q.z-p.z)<2.2)tram(p.x,p.y,p.z,q.x,q.y,q.z); }); }
  /* boca de la mina: llac de l'est i llac de l'oest */
  [[4.3,-1],[-4.3,-11]].forEach(function(L){ var P=[]; for(var k=0;k<=5;k++){ var z=L[1]+3.9-k*1.56; P.push({x:L[0],y:FY(z),z:z}); } rengle(P); });
  /* llac cec, el mirall i la bassa de la cascada: tot el vorell on hi ha terra */
  BASSES.forEach(function(b){
    var r=b[2]+0.4, n=Math.round(r*2*Math.PI/1.5), P=[], o={};
    for(var k=0;k<n;k++){ var a=k/n*Math.PI*2, x=b[0]+Math.cos(a)*r, z=b[1]+Math.sin(a)*r; campCova(x,z,o); if(o.d<-0.35)P.push({x:x,y:o.y,z:z}); }
    rengle(P,true);
  });
})();
