/* ================= RES NO ES TRAVESSA (v18) =================
   Demanat per l'usuari: en Bernat no pot travessar roques ni objectes.
   En lloc d'apuntar a mà la mida de cada cosa, es llegeix la geometria que es
   veu: tot triangle entre el genoll i el casc d'en Bernat marca la seva casella
   en una graella, i de cada casella en surt la distància al sòlid més proper.
   Va després de fondre el decorat (98_z_llums.js). Es calcula a estones durant
   la portada; si algú comença abans, s'acaba de cop.
   També para les criatures, que a més es posen damunt del terra que es veu.
   La càmera segueix amb blockedAt(). */
var TUNING_SOLID={cel:0.15, radi:0.38, baix:0.28, alt:1.95, maxim:1.2, xilla:9, cos:{lizard:1.15,beetle:0.95,spider:0.9,bat:0.95}};
var solids={llest:false, dist:null, cap:null, acaba:null};
(function fesSolids(){
  var K=TUNING_SOLID, X0=-63, X1=63, Z0=-210, Z1=113, NX=Math.ceil((X1-X0)/K.cel), NZ=Math.ceil((Z1-Z0)/K.cel);
  var D=new Uint8Array(NX*NZ).fill(255), marca=new Uint8Array(NX*NZ), llista=[], relleu=new Uint8Array(NX*NZ);   /* D: distància en passos de mig centímetre; relleu: cm que sobresurt el terra */
  var U=0.5, PAS=0.5, GX=Math.ceil((X1-X0)/PAS)+1, GZ=Math.ceil((Z1-Z0)/PAS)+1, terra=new Float32Array(GX*GZ).fill(NaN);
  var graons=PLATFORMS.concat(PASSERES);
  function alca(x,z){
    var i, y; if(Math.abs(x)<4.9||z>6)y=FY(z); else { i=Math.round((x-X0)/PAS)+GX*Math.round((z-Z0)/PAS); y=terra[i]; if(y!==y)y=terra[i]=solY(x,z); }
    for(i=0;i<graons.length;i++){ var p=graons[i]; if(x>p.x0-0.3&&x<p.x1+0.3&&z<p.z0+0.3&&z>p.z1-0.3)y=Math.max(y,p.y); }
    return y;
  }
  /* ---------- Quines malles compten ---------- */
  var feina=[], fora=new Set([player,cart.g,boatGroup,wheel,wave.mesh,water4,pool5,dyn]);
  gates.forEach(function(g){fora.add(g.group);}); zoneLights.forEach(function(z){fora.add(z.mesh);}); signGroups.forEach(function(s){fora.add(s.grp);});
  if(window.__mobils)window.__mobils.forEach(function(o){fora.add(o);});
  var esTros=new Set(trossos.map(function(t){return t.m;}));
  scene.updateMatrixWorld(true);
  function passa(o){
    if(fora.has(o)||o.userData.mobil||(!o.visible&&!esTros.has(o)))return;
    if(o.isMesh&&!o.isInstancedMesh&&o.geometry.attributes.position&&!o.material.transparent&&o.material.side!==THREE.BackSide)feina.push(o);
    o.children.forEach(passa);
  }
  passa(scene); baguls.forEach(function(b){passa(b.g);}); llunyans.forEach(function(o){ var i=feina.indexOf(o); if(i>=0)feina.splice(i,1); });
  /* ---------- Triangles a caselles ---------- */
  var a=new THREE.Vector3(), b=new THREE.Vector3(), c=new THREE.Vector3(), n=0, i=0, pla=0, ab=new THREE.Vector3(), ac=new THREE.Vector3(), cr=new THREE.Vector3();
  function punt(x,y,z){
    var u=(x-X0)/K.cel|0, v=(z-Z0)/K.cel|0; if(u<0||v<0||u>=NX||v>=NZ)return; var k=u+NX*v; if(marca[k])return;
    var h=y-alca(x,z), t=Math.max(K.baix,pla); if(h>t&&h<K.alt){ marca[k]=1; llista.push(k); } else if(h>0&&h<=t&&h*100>relleu[k])relleu[k]=h*100;
  }
  function triangle(){
    var ymin=Math.min(a.y,b.y,c.y), ymax=Math.max(a.y,b.y,c.y), xm=(a.x+b.x+c.x)/3, zm=(a.z+b.z+c.z)/3;
    var L=Math.max(a.distanceTo(b),b.distanceTo(c),c.distanceTo(a));
    if(xm<X0-L||xm>X1+L||zm<Z0-L||zm>Z1+L)return;
    if(L<3){ var t=alca(Math.max(X0,Math.min(X1,xm)),Math.max(Z0,Math.min(Z1,zm))); if(ymax<t+K.baix-0.5||ymin>t+K.alt+0.5)return; }
    /* el terra que fa pujada o un llindar baix no és cap obstacle */
    pla=Math.abs((b.z-a.z)*(c.x-a.x)-(b.x-a.x)*(c.z-a.z))>0.75*cr.crossVectors(ab.subVectors(b,a),ac.subVectors(c,a)).length()?0.5:0;
    var N=Math.min(400,Math.ceil(L/(K.cel*0.8)));
    for(var p=0;p<=N;p++)for(var q=0;q<=N-p;q++){ var s=p/N,r=q/N,w=1-s-r; punt(a.x*w+b.x*s+c.x*r,a.y*w+b.y*s+c.y*r,a.z*w+b.z*s+c.z*r); }
  }
  function avanca(ms){
    var fi=performance.now()+ms;
    while(n<feina.length){
      var o=feina[n], P=o.geometry.attributes.position, I=o.geometry.index, T=I?I.count:P.count;
      for(;i<T;i+=3){
        a.fromBufferAttribute(P,I?I.getX(i):i).applyMatrix4(o.matrixWorld); b.fromBufferAttribute(P,I?I.getX(i+1):i+1).applyMatrix4(o.matrixWorld); c.fromBufferAttribute(P,I?I.getX(i+2):i+2).applyMatrix4(o.matrixWorld);
        triangle(); if((i&255)===0&&performance.now()>fi){ i+=3; return false; }
      }
      i=0; n++;
    }
    distancies(); solids.llest=true; abasts(); cami(); return true;
  }
  /* ---------- Distància al sòlid més proper, fins a 1,2 m ---------- */
  function distancies(){
    var R=Math.ceil(K.maxim/K.cel), disc=[]; for(var v=-R;v<=R;v++)for(var u=-R;u<=R;u++){ var d=Math.hypot(u,v)*K.cel; if(d<=K.maxim)disc.push([u,v,Math.round(d*100/U)]); }
    llista.forEach(function(k){ var x=k%NX, z=k/NX|0; for(var j=0;j<disc.length;j++){ var q=disc[j], X=x+q[0], Z=z+q[1]; if(X<0||Z<0||X>=NX||Z>=NZ)continue; var m=X+NX*Z; if(q[2]<D[m])D[m]=q[2]; } });
  }
  /* Alçada del terra que es veu, amb pedretes, vies i graons */
  function sol(x,z){ var u=(x-X0)/K.cel|0, v=(z-Z0)/K.cel|0; return alca(x,z)+(u<0||v<0||u>=NX||v>=NZ?0:relleu[u+NX*v]/100); }
  function dist(x,z){
    var u=(x-X0)/K.cel-0.5, v=(z-Z0)/K.cel-0.5, i=Math.floor(u), j=Math.floor(v); if(i<0||j<0||i>=NX-1||j>=NZ-1)return K.maxim; u-=i; v-=j; var k=i+NX*j;
    return ((D[k]*(1-u)+D[k+1]*u)*(1-v)+(D[k+NX]*(1-u)+D[k+NX+1]*u)*v)*U/100;
  }
  solids.dist=function(x,z){ return solids.llest?dist(x,z):K.maxim; };
  /* On hi cap en Bernat dret */
  solids.cap=function(x,z){ return inWalk(x,z)&&!blockedAt(x,z)&&!vagoneta(x,z)&&dist(x,z)>=K.radi; };
  /* El que és damunt d'un prestatge o arrambat a la roca s'agafa des d'on hi cap en Bernat */
  function abasts(){
    pickups.concat(treasures,FITXES).forEach(function(p){
      if(p.x>X1)return; var m=9; for(var r=0;r<=3&&m===9;r+=0.15)for(var g=0;g<16;g++)if(solids.cap(p.x+Math.cos(g*Math.PI/8)*r,p.z+Math.sin(g*Math.PI/8)*r)){ m=r; break; }
      if(m<9)p.abast=Math.max(1.25,m+0.5);
    });
  }
  /* El camí que ensenyen el GPS i el canari també volta els obstacles, sempre pel mateix costat */
  function cami(){
    if(!nodeLlest)fesNodes();
    CIRCUITS.forEach(function(C){ var ant=null; C.nodes.forEach(function(q){
      if(!solids.cap(q.x,q.z)){ var m=null, me=1e9; for(var r=0.3;r<=6;r+=0.3)for(var g=0;g<24;g++){ var x=q.x+Math.cos(g*Math.PI/12)*r, z=q.z+Math.sin(g*Math.PI/12)*r; if(!solids.cap(x,z))continue; var e=r+(ant?Math.hypot(x-ant.x,z-ant.z)*1.5:0); if(e<me){me=e;m=[x,z];} } if(m){q.x=m[0];q.z=m[1];} }
      ant=q; }); });
  }
  solids.acaba=function(){ while(!solids.llest)avanca(1e9); };
  (function estona(){ if(!solids.llest&&!avanca(K.xilla))setTimeout(estona,24); })();

  /* ---------- En Bernat hi topa ---------- */
  var caminant=false, _bl=blockedAt, _mp=movePlayer;
  function vagoneta(x,z){ return !G.anim&&Math.abs(x)<1.15&&VIATGES.some(function(V){ return V.g.visible&&Math.abs(z-V.g.position.z)<1.5; }); }
  blockedAt=function(x,z){
    if(_bl(x,z))return true; if(!caminant||(G.py>LEDGE.y-0.6&&x>LEDGE.x0&&x<LEDGE.x1&&z<LEDGE.z0&&z>LEDGE.z1))return false;
    if(vagoneta(x,z)&&!vagoneta(G.px,G.pz))return true;
    var d=dist(x,z); return d<K.radi&&d<=dist(G.px,G.pz);   /* si ja hi és massa a prop, sempre se'n pot apartar */
  };
  movePlayer=function(dt){ if(!solids.llest)solids.acaba(); caminant=true; try{ _mp(dt); }finally{ caminant=false; } };

  /* ---------- Les criatures: senceres, damunt del terra i fora de la roca ---------- */
  function hiCap(e,x,z){ return inWalk(x,z)&&!blockedAt(x,z)&&dist(x,z)>=K.cos[e.kind]; }
  /* neix a tocar d'una paret: es posa al lloc lliure més proper, o al més ample que hi hagi */
  function recol(e){
    e.posada=true; if(hiCap(e,e.x,e.z))return; var m=null, md=-1;
    for(var r=0;r<=6;r+=0.3)for(var g=0;g<16;g++){ var x=e.x+Math.cos(g*Math.PI/8)*r, z=e.z+Math.sin(g*Math.PI/8)*r; if(!inWalk(x,z)||blockedAt(x,z))continue; var d=Math.min(dist(x,z),K.cos[e.kind]); if(d>md+0.02){ md=d; m=[x,z]; } }
    if(m){ e.x=m[0]; e.z=m[1]; }
  }
  /* el punt més alt del terra que té sota el cos, de cap a cua */
  function terraSota(e){
    var c=Math.cos(e.g.rotation.y), s=Math.sin(e.g.rotation.y), y=-1e9, cua=e.kind==='lizard'?1.1:0.6;
    for(var l=-0.65;l<=cua;l+=0.16)for(var w=-0.36;w<=0.37;w+=0.18)y=Math.max(y,sol(e.x+w*c+l*s,e.z-w*s+l*c));
    [water4,pool5].forEach(function(a){ var q=a.geometry.parameters; if(q&&Math.abs(e.x)<5.2&&Math.abs(e.z-a.position.z)<(q.depth||q.height)/2&&Math.abs(a.position.y-y)<0.6)y=Math.max(y,a.position.y); });
    return y;
  }
  updateWorld=(function(_u){ return function(dt){
    if(!solids.llest)solids.acaba();
    enemies.forEach(function(e){ if(!e.posada)recol(e); e.ax=e.x; e.az=e.z; });
    _u(dt);
    enemies.forEach(function(e){
      if(!e.posada){ recol(e); e.ax=e.x; e.az=e.z; }
      var x=e.x, z=e.z, d=dist(e.ax,e.az), pot=function(x,z){ return hiCap(e,x,z)||(inWalk(x,z)&&!blockedAt(x,z)&&dist(x,z)>d); };
      if(!pot(x,z)){ if(pot(x,e.az))e.z=e.az; else if(pot(e.ax,z))e.x=e.ax; else { e.x=e.ax; e.z=e.az; } }
      e.g.position.x=e.x; e.g.position.z=e.z; if(e.kind==='bat')return;
      var y=terraSota(e); e.y=e.y===undefined||y>e.y?y:e.y+(y-e.y)*Math.min(1,dt*8);
      e.g.position.y=e.y+(e.kind==='lizard'&&!(e.flee>0)?Math.abs(Math.sin(e.flap*1.6))*0.05:0);
    });
  }; })(updateWorld);
})();
