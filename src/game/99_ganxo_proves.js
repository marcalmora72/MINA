/* Ganxo de proves: només s'activa amb ?proves a l'URL. Exposa l\'estat per a les proves automàtiques. */
if(/[?&]proves/.test(location.search)){
  window.__mina={
    G:G, get enemies(){return enemies;}, cablePoints:cablePoints, gates:gates, pickups:pickups,
    startGame:startGame, doInteract:function(it){doInteract(it);}, currentInteract:function(){return currentInteract();},
    tryShoot:tryShoot, inPool:inPool, FY:function(z){return FY(z);}, updateWorld:function(dt){updateWorld(dt);},
    tapPoint:tapPoint, keys:keys, touch:touch, barricades:barricades, boomCrystals:boomCrystals,
    setPos:function(x,z,y){ G.px=x; G.pz=z; G.py=(y===undefined?groundY(x,z):y); G.vy=0; G.anim=null; },
    ext:{ get flyLights(){return flyLights;}, AIR_POCKETS:AIR_POCKETS, CIRCUITS:CIRCUITS, SALES:SALES, FITXES:FITXES, RASTRES:RASTRES, ESFONDRES:ESFONDRES, rutaCap:function(x,z){return rutaCap(x,z);}, lliure:function(x,z){return inWalk(x,z)&&!blockedAt(x,z);}, zip2:zip2, headLamp:headLamp, TUNING:TUNING, throwLight:throwLight, sonicPulse:sonicPulse, toggleJournal:toggleJournal, makeSpider:function(x,z){return makeSpider(x,z);}, makeBat:function(x,z){return makeBat(x,z);}, makeBeetle:function(x,z){return makeBeetle(x,z);}, makeLizard:function(x,z){return makeLizard(x,z);}, practiceTargets:practiceTargets, camera:camera }
  };
}
if(/[?&]proves/.test(location.search)){
  // Càmera lliure per a captures de prop: window.__mina.cam={p:[x,y,z],t:[x,y,z]}
  var _ucP=updateCamera;
  updateCamera=function(dt){ _ucP(dt); var c=window.__mina.cam; if(c){ camera.position.set(c.p[0],c.p[1],c.p[2]); camera.lookAt(c.t[0],c.t[1],c.t[2]); } };
}
