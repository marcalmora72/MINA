/* ================= L'ESPURNA (v11) =================
   El canari segueix en Bernat, vola cap al que encara no s'ha trobat i avisa
   abans que ell del perill. Al final torna amb qui li posava l'aigua. */
var canari={g:new THREE.Group(),lliure:false,p:new THREE.Vector3(-3.9,1.3,-2.6),t:0,piu:3};
(function fesCanari(){
  var g=canari.g, F=FORMA, GR=0xffd62e, CL=0xfff0a0, m=motlle();
  m.p(F.bola,GR,0,0,0,[0.14,0.135,0.17]).p(F.bola,CL,0,-0.035,-0.06,[0.1,0.09,0.11]).p(F.bola,GR,0,0.12,-0.11,[0.112,0.108,0.108]).p(F.con,0xff8a2a,0,0.105,-0.235,[0.036,0.09,0.03],[-1.57,0,0]);
  [-1,0,1].forEach(function(d){ m.p(F.con,0xffb81e,d*0.025,0.245,-0.09+Math.abs(d)*0.02,[0.018,0.09,0.018],[0.5,0,-d*0.45]).p(F.bola,0xf0a418,d*0.045,0.02,0.24,[0.032,0.014,0.12],[0.3,d*0.25,0]); });
  [-1,1].forEach(function(s){ m.p(F.bola,0xff9a7a,s*0.085,0.095,-0.165,[0.026,0.02,0.02],null,true).g(F.bola,0xffffff,s*0.066,0.145,-0.185,0.034).g(F.bola,0x17101a,s*0.064,0.145,-0.203,[0.022,0.026,0.018]).g(F.bola,0xffffff,s*0.058,0.155,-0.22,0.008).p(F.cil,0xff8a2a,s*0.05,-0.15,0,[0.01,0.07,0.01],null,true); });
  m.fes(g,0.012);
  canari.ales=[-1,1].map(function(s){ var p=new THREE.Group(); p.position.set(s*0.1,0.05,0.01); motlle().p(F.bola,0xf0a418,s*0.1,0,0.02,[0.13,0.018,0.085]).p(F.bola,CL,s*0.17,0,0.06,[0.09,0.012,0.05]).fes(p,0.01); g.add(p); p.s=s; return p; });
  g.userData.mobil=true; g.userData.sempre=true; g.scale.setScalar(0.95); g.position.copy(canari.p); scene.add(g);
})();
function alliberaCanari(){ canari.lliure=true; canari.piu=0.4; }
function guardaCanari(){ canari.lliure=false; canari.p.set(-3.9,1.3,-2.6); }
function piula(alarma){ if(!soOn)return; for(var i=0;i<(alarma?5:3);i++)beep(alarma?3300:2300+Math.random()*700,alarma?2500:3000+Math.random()*500,0.07,'sine',0.035,i*(alarma?0.08:0.13)); }
/* El que en Bernat encara té pendent en aquest nivell */
function objectiuCanari(){
  var n=floorAt(G.pz).n, m=null, md=17;
  function mira(x,z){ var d=Math.hypot(x-G.px,z-G.pz); if(d<md){ md=d; m={x:x,z:z}; } }
  if(G.finaleStage===1)return {x:3.4,z:-201}; if(n===5&&!G.tapDone)mira(tapPoint.x,tapPoint.z);
  RASTRES.concat(FITXES).forEach(function(r){ if(!r.fet&&r.z<6)mira(r.x,r.z); }); floorCables(n).forEach(function(c){ if(!c.done&&!(n===5&&!G.tapDone))mira(c.x,c.z); });
  if(m){ var ru=rutaCap(m.x,m.z); if(!ru||ru.dist>24)return null; m=ru; } return m;   /* per on s'hi va, no a través de la roca */
}
var _uwC=updateWorld, _objC=null, _objT=0;
updateWorld=function(dt){
  _uwC(dt); var c=canari, w=_pl2; c.t+=dt; _objT-=dt; if(_objT<=0){ _objT=0.6; _objC=objectiuCanari(); }
  var perill=enemies.some(function(e){return !e.flee&&Math.hypot(e.x-G.px,e.z-G.pz)<9;});
  if(!c.lliure){ w.copy(c.p); }
  else if(G.finaleStage===2){ boatGroup.erminia.localToWorld(w.set(0.27,1.1,0.55)); }
  else {
    var cos=Math.cos(G.yaw), sin=Math.sin(G.yaw), a=c.t*0.8, y=(G.pz>6?0:groundY(G.px,G.pz)); w.set(G.px+cos*0.95+Math.sin(a)*0.25,G.py+2.15+Math.sin(a*1.7)*0.12,G.pz-sin*0.95+Math.cos(a)*0.25);
    if(!perill&&_objC&&Math.sin(c.t*0.55)>-0.1){ var dx=_objC.x-G.px, dz=_objC.z-G.pz, d=Math.hypot(dx,dz)||1, k=Math.min(d,4.6); w.set(G.px+dx/d*k,G.py+1.9+Math.sin(a*2)*0.15,G.pz+dz/d*k); }
  }
  var v=w.clone().sub(c.p), l=v.length(); if(l>22)c.p.copy(w); else c.p.addScaledVector(v,1-Math.exp(-dt*(perill?6:3.2)));
  c.g.position.copy(c.p); if(l>0.3)c.g.rotation.y=Math.atan2(-v.x,-v.z); var bat=(l>0.12||c.lliure&&G.finaleStage!==2)?Math.sin(c.t*(perill?46:32))*0.95:0.1; c.ales.forEach(function(p){p.rotation.z=p.s*bat;});
  c.piu-=dt; if(c.piu<=0&&(c.lliure||Math.hypot(G.px-c.p.x,G.pz-c.p.z)<13)){ piula(perill&&c.lliure); c.piu=perill?1.6:5+Math.random()*7; }
};
var _pl2=new THREE.Vector3();
