/* ================= L'ESPURNA (v11) =================
   El canari segueix en Bernat, vola cap al que encara no s'ha trobat i avisa
   abans que ell del perill. Al final torna amb qui li posava l'aigua. */
var canari={g:new THREE.Group(),lliure:false,p:new THREE.Vector3(-3.9,1.3,-2.6),t:0,piu:3};
(function fesCanari(){
  var groc=new THREE.MeshBasicMaterial({color:0xffd638}), fosc=new THREE.MeshBasicMaterial({color:0xe0a21c}), bec=new THREE.MeshBasicMaterial({color:0xff7a2c}), ull=new THREE.MeshBasicMaterial({color:0x101010}), g=canari.g;
  function m(geo,mt,x,y,z){ var q=new THREE.Mesh(geo,mt); q.position.set(x,y,z); g.add(q); return q; }
  var cos=m(new THREE.IcosahedronGeometry(0.13,1),groc,0,0,0); cos.scale.set(0.85,0.85,1.25); m(new THREE.IcosahedronGeometry(0.09,1),groc,0,0.11,-0.12); var b=m(new THREE.ConeGeometry(0.03,0.09,4),bec,0,0.1,-0.23); b.rotation.x=-Math.PI/2;
  [-0.06,0.06].forEach(function(x){ m(new THREE.SphereGeometry(0.017,5,4),ull,x,0.14,-0.18); }); var cua=m(new THREE.BoxGeometry(0.08,0.02,0.22),fosc,0,0.02,0.22); cua.rotation.x=0.3;
  canari.ales=[-1,1].map(function(s){ var p=new THREE.Group(); p.position.set(s*0.08,0.04,0); var a=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.02,0.15),fosc); a.position.x=s*0.11; p.add(a); g.add(p); p.s=s; return p; });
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
  RASTRES.forEach(function(r){ if(!r.fet&&r.z<6)mira(r.x,r.z); }); floorCables(n).forEach(function(c){ if(!c.done&&!(n===5&&!G.tapDone))mira(c.x,c.z); }); return m;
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
