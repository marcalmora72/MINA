
/* Sense esvorancs (v6.0, Marçal: es va encallar dins una roca).
   Els forats es tapen amb terra i deixen d'existir; i un vigilant
   treu en Bernat de dins de qualsevol roca si hi queda encallat. */
(function senseEsvorancs(){
  if(typeof pits!=='undefined'){
    pits.forEach(function(p){
      var y=FY((p.z0+p.z1)/2);
      box(p.x1-p.x0+0.4,0.14,p.z0-p.z1+0.4,MAT.floor||MAT.rock,
          (p.x0+p.x1)/2,y+0.05,(p.z0+p.z1)/2).castShadow=false;
    });
    pits.length=0;
  }
  /* Vigilant anti-encallada: si en Bernat és dins un bloqueig, surt-ne */
  setInterval(function(){
    if(!G.started||G.over||typeof staticBlockers==='undefined')return;
    staticBlockers.forEach(function(b){
      if(G.px>b.x0&&G.px<b.x1&&G.pz<b.z0&&G.pz>b.z1){
        var sortides=[
          {d:G.px-b.x0,x:b.x0-0.4,z:G.pz},{d:b.x1-G.px,x:b.x1+0.4,z:G.pz},
          {d:b.z0-G.pz,x:G.px,z:b.z0+0.4},{d:G.pz-b.z1,x:G.px,z:b.z1-0.4}];
        sortides.sort(function(a,c){return a.d-c.d;});
        G.px=sortides[0].x; G.pz=sortides[0].z;
      }
    });
  },250);
})();
