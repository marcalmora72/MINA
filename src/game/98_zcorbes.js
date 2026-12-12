
/* v9.5: nivells com pistes amb corbes (circuit), no rectes */
(function corbes(){
  function centre(z){
    if(z>=2)return 0;
    /* Nivell 1 segons el dibuix de Marçal: puja, gira, baixa en U, torna a pujar */
    if(z>-46)return Math.sin(z*0.16)*5.2;
    return Math.sin(z*0.055)*3.2-1.6;
  }
  window.__centreCorba=centre;
  /* desplaça tot el món subterrani seguint la corba del circuit */
  scene.children.slice().forEach(function(o){
    if(!o.position)return;
    var z=o.position.z;
    if(z<2&&z>-230) o.position.x+=centre(z);
  });
  if(typeof cablePoints!=='undefined')cablePoints.forEach(function(c){ c.x+=centre(c.z); });
  if(typeof pickups!=='undefined')pickups.forEach(function(p){ p.x+=centre(p.z); });
  if(typeof staticBlockers!=='undefined')staticBlockers.forEach(function(r){
    var d=centre((r.z0+r.z1)/2); r.x0+=d; r.x1+=d;
  });
  /* en Bernat i la vagoneta segueixen la corba */
  setInterval(function(){
    if(typeof G==='undefined'||!G.started)return;
    if(G.pz<2){
      var c=centre(G.pz);
      if(G.anim&&G.anim.type==='cart')G.px=c;
      var rel=G.px-c;
      if(rel>4.7)G.px=c+4.7; if(rel<-4.7)G.px=c-4.7;
    }
    if(typeof cart!=='undefined'&&cart.g)cart.g.position.x=centre(cart.z);
  },60);
  /* rètols de corba com en un circuit */
  [[-30,'↩ Corba'],[-72,'↪ Corba'],[-114,'↩ Corba'],[-156,'↪ Corba'],[-198,'↩ Corba']].forEach(function(s){
    makeSign(s[1],centre(s[0])+3.4,FY(s[0])+0.6,s[0],false,0);
  });
})();
