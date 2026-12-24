/* ================= EL MISTERI DELS CABLES (v11) =================
   Els cables no s'han espatllat: els ha tallat l'Ermínia, padrina de la Marta,
   que va treballar a la mina i sap que la vibració de les màquines obre la
   paret del llac. No ho diu ningú d'entrada: es veu, rastre a rastre. */
var RASTRES=[
  {id:'foto',x:3.6,z:80.6,y:1.62,titol:'Una foto a la botiga',diari:'Una noia amb una gàbia a la mà. Al darrere: «Ermínia i Espurna, torn de nit».',
   diu:[['En Bernat','Una foto vella','Una noia amb una gàbia. Al darrere hi diu: «Ermínia i Espurna, torn de nit».',5]]},
  {id:'gabia',x:-3.9,z:-2.6,titol:'Un canari amb aigua neta',diari:'La gàbia tenia aigua fresca. Algú havia passat per aquí feia poc.',btn:'OBRE',
   diu:[['En Bernat','Hola, menuda','Un canari. I té aigua neta. Aquí ha vingut algú avui.',4.5],['Ràdio · Marta','Un canari?','Un canari, dius? No hi baixa ningú, aquí, des de fa anys.',4.5]]},
  {id:'tall',x:-3.9,z:-26.6,titol:'Un tall net',diari:'El cable no està cremat. L\'han tallat amb una tenalla, i han deixat els caps ben lligats.',
   diu:[['En Bernat','Això no s\'ha cremat','És un tall net, de tenalla. I els caps, ben lligats perquè no facin mal a ningú.',5.5],['Ràdio · Marta','Tallat?','Qui voldria deixar la mina a les fosques?',4]]},
  {id:'campament',x:3.7,z:-69.2,titol:'Un termo tebi',diari:'Una manta plegada i un termo encara tebi, amagats a les trinxeres.',
   diu:[['En Bernat','Algú dorm aquí','Una manta ben plegada. I el termo encara és tebi.',5]]},
  {id:'ratlles',x:-4.0,z:-117.4,titol:'Ratlles de guix',diari:'Dates i ratlles a la paret. Cada setmana, l\'aigua un pam més amunt.',
   diu:[['En Bernat','Ratlles de guix','Hi ha dates. Cada setmana, l\'aigua un pam més amunt.',5],['Ràdio · Marta','La lletra','Bernat… com és, la lletra?',3.5],['En Bernat','Les as','Inclinada. Les as semblen oques.',3.5],['Ràdio · Marta','…','Continua baixant.',3]]},
  {id:'carta',x:3.8,z:-161.2,titol:'Una carta per a la Marta',diari:'«Si les màquines callen, la paret aguanta. Ho he dit a tothom. Perdona\'m els cables.»',
   diu:[['En Bernat','Hi ha el teu nom','Marta, hi ha un sobre. Hi diu el teu nom.',4],['Ràdio · Marta','Llegeix-lo','Llegeix-me\'l. Si us plau.',3.5],['En Bernat','La carta','«Si les màquines callen, la paret aguanta. Ho he dit a tothom. Perdona\'m els cables.»',6.5],['Ràdio · Marta','La padrina','A mi també m\'ho va dir. I li vaig contestar que descansés.',5]]},
  {id:'paret',x:3.6,z:-191.6,titol:'La paret de l\'est',diari:'Esquerdada de dalt a baix. Algú hi ha clavat falques de fusta, una per una.',
   diu:[['En Bernat','Tenia raó','La paret està esquerdada de dalt a baix. Hi ha falques clavades, una per una. Això són setmanes de feina.',6.5],['Ràdio · Marta','L\'Ermínia','La meva padrina té setanta-vuit anys, Bernat.',4.5],
        ['En Bernat','I ara què','Sense corrent les bombes no treuen l\'aigua. Amb corrent, la paret tremola.',5.5],['Ràdio · Marta','El tap primer','Obre el tap. Amb menys aigua aguantarà prou perquè en surtis. Després, engega-ho tot. Que ho vegi tothom.',6.5]]}
];
/* Ràdio: una frase que ha perdut el moment no es diu */
story=(function(_s){ return function(who,title,text,dur){ if(storyQ.length>7)storyQ.splice(0,storyQ.length-7); _s(who,title,text,dur); storyQ[storyQ.length-1].t=elapsed; }; })(story);

(function rastres(){
  var paper=new THREE.MeshBasicMaterial({color:0xf2e6c8}), guix=new THREE.MeshBasicMaterial({color:0xe9efe9}), manta=new THREE.MeshLambertMaterial({color:0x9c4338}), acer=new THREE.MeshLambertMaterial({color:0xb7bec4}), fusta=new THREE.MeshLambertMaterial({color:0x9a6a3c}), negre=new THREE.MeshBasicMaterial({color:0x101418}), daurat=new THREE.MeshLambertMaterial({color:0xd8a640});
  function peca(g,geo,m,x,y,z,o){ var q=new THREE.Mesh(geo,m); q.position.set(x,y,z); if(o){ q.rotation.set(o[0]||0,o[1]||0,o[2]||0); } g.add(q); return q; }
  var B=function(w,h,d){return new THREE.BoxGeometry(w,h,d);}, C=function(r,h){return new THREE.CylinderGeometry(r,r,h,8);};
  var FES={
    foto:function(g){ peca(g,B(0.05,0.5,0.62),fusta,0.18,0,0); peca(g,B(0.04,0.38,0.5),paper,0.14,0,0); peca(g,new THREE.SphereGeometry(0.06,6,5),negre,0.11,0.08,-0.05); peca(g,B(0.03,0.16,0.12),negre,0.11,-0.07,-0.05); peca(g,B(0.03,0.1,0.09),daurat,0.11,-0.05,0.1); },
    gabia:function(g){ peca(g,C(0.42,0.06),daurat,0,1.0,0); peca(g,C(0.42,0.05),daurat,0,1.75,0); for(var i=0;i<12;i++){ var a=i/12*Math.PI*2; peca(g,C(0.013,0.75),daurat,Math.cos(a)*0.4,1.37,Math.sin(a)*0.4); } peca(g,new THREE.ConeGeometry(0.42,0.28,12,1,true),daurat,0,1.9,0); peca(g,B(0.7,1.0,0.7),fusta,0,0.5,0); peca(g,C(0.09,0.07),new THREE.MeshBasicMaterial({color:0x7fd8ff}),0.15,1.06,0.1); },
    tall:function(g){ [0,1].forEach(function(k){ var t=new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.5,3.4,k?0.7:-0.7),new THREE.Vector3(-0.35,2.3,k?0.55:-0.5),new THREE.Vector3(-0.1,1.5,k?0.22:-0.2)]),10,0.055,6); peca(g,t,negre,0,0,0); peca(g,C(0.035,0.14),new THREE.MeshBasicMaterial({color:0xff9a4a}),-0.08,1.43,k?0.2:-0.18); peca(g,C(0.075,0.1),paper,-0.15,1.62,k?0.27:-0.25); }); },
    campament:function(g){ peca(g,B(0.9,0.22,1.7),manta,0.2,0.12,0); peca(g,B(0.8,0.16,0.5),paper,0.2,0.3,-0.55); peca(g,C(0.1,0.42),acer,-0.45,0.21,0.4); peca(g,C(0.07,0.1),negre,-0.45,0.47,0.4); peca(g,C(0.09,0.12),daurat,-0.5,0.06,0.72); },
    ratlles:function(g){ for(var i=0;i<7;i++){ peca(g,B(0.03,0.045,0.95),guix,-0.42,0.45+i*0.27,0.1); peca(g,B(0.03,0.1,0.05),guix,-0.42,0.5+i*0.27,0.72); peca(g,B(0.03,0.09,0.18),guix,-0.42,0.5+i*0.27,0.88); } },
    carta:function(g){ peca(g,B(0.7,1.0,0.7),fusta,0.2,0.5,0); peca(g,B(0.42,0.03,0.3),paper,0.15,1.03,0,[0,0.3,0]); },
    paret:function(g){ var p=[[0,0.1],[0.35,0.9],[0.05,1.6],[0.5,2.4],[0.15,3.2],[0.55,4.1]]; for(var i=0;i<5;i++){ var a=p[i],b=p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]); peca(g,B(0.12,L+0.1,0.13),negre,0.85,(a[1]+b[1])/2,(a[0]+b[0])/2-0.2,[Math.atan2(b[0]-a[0],b[1]-a[1]),0,0]); peca(g,B(0.7,0.13,0.2),fusta,0.7,(a[1]+b[1])/2,(a[0]+b[0])/2-0.2,[0,0,0.14]); } peca(g,B(0.05,3.8,0.05),new THREE.MeshBasicMaterial({color:0x7fe4ff}),0.8,1.9,-0.1); }
  };
  RASTRES.forEach(function(r){ var g=new THREE.Group(); g.position.set(r.x,(r.z>6?0:FY(r.z))+(r.y||0),r.z); g.userData.mobil=true; FES[r.id](g); scene.add(g); r.g=g; r.fet=false;
    if(r.z<6)zonesLlum.push({x:r.x*0.9,y:FY(r.z)+1.9,z:r.z,color:0xffe0b0,i:4,d:6}); });
})();
function troba(r,callat){
  if(r.fet)return; r.fet=true;
  if(!callat){ r.diu.forEach(function(d){ story(d[0],d[1],d[2],d[3]); }); addJournal('rastre',r.id,r.titol,r.diari); addScore(100); sPickup(); }
  else { G.jSeen['rastre:'+r.id]=true; G.journal.push({cat:'rastre',id:r.id,title:r.titol,text:r.diari}); }
  if(r.id==='gabia'&&typeof alliberaCanari==='function')alliberaCanari();
}
JCATS.unshift({id:'rastre',nom:'🔎 Rastres',total:RASTRES.length});
/* Els fets de la mina, sense noms de llocs reals */
JTEXTS.mineral=[['Mineral violeta','La mina es va obrir cap al 1879, a pic i pala.'],['Mineral negre','El mineral baixava a la vall amb ases, i d\'allà en tren i en vaixell.'],['Mineral vermellós','Hi ha torns de nit apuntats fins al 1973. Després, només pols.'],['Mineral translúcid','El 1979 van tancar la porta. El llac no la va tancar mai.']];
JTEXTS.mapa[3]=['Mapa dels túnels vells','A la cantonada: «el desguàs del fons, sempre a punt d\'obrir».']; JTEXTS.mapa[5]=['Mapa del fons','El desguàs es tanca amb una vàlvula vermella, a la cambra del transformador.'];
JTEXTS.flor=[['Flor 1','Només creixen on la roca sempre és humida.'],['Flor 2','Les arrels miren cap a l\'est.'],['Flor 3','Aigua freda i neta. No és de pluja, és de llac.'],['Flor 4','Calç a la paret de l\'est. Cada cop n\'hi ha més.'],['Flor 5','Aquí l\'aigua no goteja: raja.']];
preguntaQuadern=function(){
  var n=RASTRES.filter(function(r){return r.fet;}).length;
  return ['💡 Què ha passat?', n===0?'La mina és a les fosques. Encara no sé per què.':!RASTRES[2].fet?'Algú ha estat aquí fa poc.':!RASTRES[4].fet?'Els cables els han tallat, i amb cura. Qui ho ha fet no volia fer mal.':!RASTRES[6].fet?'Qui va tallar els cables fa temps que vigila l\'aigua.':'L\'Ermínia va parar les màquines perquè la paret del llac no cedís. Ningú no se l\'havia cregut.'];
};

var _ciH=currentInteract;
currentInteract=function(){
  var best=_ciH(), bd=best?Math.hypot(G.px-best.x,G.pz-best.z):2.4;
  RASTRES.forEach(function(r){ if(r.fet)return; var d=Math.hypot(G.px-r.x,G.pz-r.z); if(d<bd){ bd=d; best={x:r.x,z:r.z,btn:r.btn||'MIRA',dur:0.35,label:r.btn?'Obre la gàbia':'Mira-ho de prop',act:'rastre',r:r}; } });
  return best;
};
var _diH=doInteract;
doInteract=function(it){ if(it.act==='rastre'){ troba(it.r); return; } _diH(it); };

/* ---------- El final: la paret cedeix i al llac hi ha qui havia de ser-hi ---------- */
var aiguaFinal=null, finalT=0;
(function finalitzacio(){
  aiguaFinal=new THREE.Mesh(new THREE.PlaneGeometry(10.4,46,4,30).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0x2e9bc0,transparent:true,opacity:0.72,depthWrite:false}));
  aiguaFinal.position.set(0,-12.4,-186); aiguaFinal.visible=false; aiguaFinal.userData.mobil=true; scene.add(aiguaFinal);
  /* La Marta i l'Ermínia a la barca */
  function persona(x,z,alt,roba,cabell,mocador){
    var g=new THREE.Group(); g.position.set(x,0.6,z); boatGroup.add(g); function L(c){return new THREE.MeshLambertMaterial({color:c,flatShading:true});}
    function m(geo,c,px,py,pz,o){ var q=new THREE.Mesh(geo,L(c)); q.position.set(px,py,pz); if(o)q.rotation.set(o[0],o[1],o[2]); g.add(q); return q; }
    m(new THREE.CapsuleGeometry(0.25,0.55*alt,4,8),roba,0,0.55*alt,0); m(new THREE.SphereGeometry(0.21,10,8),0xe0a987,0,1.18*alt,0); m(new THREE.SphereGeometry(0.235,10,8,0,6.3,0,1.75),cabell,0,1.22*alt,-0.03);
    if(mocador)m(new THREE.TorusGeometry(0.2,0.06,6,12),mocador,0,0.95*alt,0,[1.57,0,0]);
    g.bras=new THREE.Group(); g.bras.position.set(0.27,0.85*alt,0); g.add(g.bras); var b=new THREE.Mesh(new THREE.CapsuleGeometry(0.075,0.5,4,6),L(roba)); b.position.y=0.28; g.bras.add(b); m(new THREE.CapsuleGeometry(0.075,0.42,4,6),roba,-0.29,0.6*alt,0.05,[-0.4,0,0.15]); return g; }
  boatGroup.marta=persona(0.1,0.9,1.05,0xd9573a,0x3a2418,0xffd23f); boatGroup.erminia=persona(-0.05,-0.8,0.86,0x3f5f7a,0xe8ecef,0x9c4338);
})();
doInteract=(function(_d){ return function(it){
  var abans=G.finaleStage; _d(it);
  if(it.act==='cable'&&it.cp.done&&abans===0&&G.finaleStage===1){
    storyQ.length=0; storyTimer=0.01; finalT=0.01; aiguaFinal.visible=true; aiguaFinal.position.y=-12.4;
    zoneLights.forEach(function(z){z.on=true;}); beep(45,60,2.2,'sawtooth',0.14); beep(90,120,2.2,'triangle',0.12,0.5);
    story('Ràdio · Marta','S\'ha encès tot!','Bernat, es veu des de dalt! Tota la muntanya fa llum!',4); story('En Bernat','La paret','La paret canta. Ara sí que cedeix.',3.5); story('Ràdio · Marta','Surt pel conducte!','Surt pel conducte, nedant! T\'espero al mig del llac.',5);
  }
  if(it.act==='exitLake')setTimeout(function(){ storyQ.length=0; storyTimer=0.01; story('En Bernat','Aire!','Aire… El llac! Allà hi ha la barca.',4); story('Ràdio · Marta','Ja et veig','Ja et veig! No vinc sola.',4); aiguaFinal.visible=false; },800);
}; })(doInteract);
var _uwH=updateWorld;
updateWorld=function(dt){
  _uwH(dt);
  RASTRES[6].fet||G.finaleStage>0||(Math.hypot(G.px-RASTRES[6].x,G.pz-RASTRES[6].z)<5&&troba(RASTRES[6]));   /* la paret no es pot passar per alt */
  if(G.finaleStage===1){ finalT+=dt; aiguaFinal.position.y=Math.min(-10.7,-12.4+finalT*0.05); aiguaFinal.position.x=Math.sin(elapsed*2)*0.05;
    G.shake=Math.max(G.shake,0.12+0.12*Math.max(0,Math.sin(elapsed*1.7))); if(Math.random()<dt*9)burst(4.4,-12+Math.random()*4,-191.5+Math.random()*1.4,0x9fe8ff,5,4,0.7,6); if(Math.random()<dt*2.5)burst((Math.random()-0.5)*7,-6.5,G.pz-3+Math.random()*6,0x8a7a6a,4,1,1.1,7); }
  if(G.finaleStage===2){ boatGroup.marta.bras.rotation.z=-0.5+Math.sin(elapsed*5)*0.45; boatGroup.erminia.bras.rotation.x=-0.9; boatGroup.lookAt(G.px,boatGroup.position.y,G.pz); boatGroup.rotateY(Math.PI/2); player.position.y=-0.55+Math.sin(elapsed*2.4)*0.07; }
};
endGame=(function(_e){ return function(win){ _e(win); var n=RASTRES.filter(function(r){return r.fet;}).length;
  document.getElementById('endTitle').textContent=win?'La mina torna a fer llum':'La foscor ha pogut més';
  document.getElementById('endText').textContent=win?(n>=6?'L\'Ermínia no va dir res. Va obrir la mà i l\'Espurna s\'hi va posar. A la primavera van fer el dic, a l\'alçada que marcaven unes ratlles de guix.':'A la barca hi havia una dona gran amb la mà estesa. L\'Espurna s\'hi va posar com si la conegués de sempre. (Has trobat '+n+' rastres de '+RASTRES.length+'.)'):
    'En Bernat ha hagut de tornar enrere. El camí ja el coneix.';
}; })(endGame);
resetGame=(function(_r){ return function(){ _r(); RASTRES.forEach(function(r){r.fet=false;}); G.journal=[]; G.jSeen={}; jCount={mineral:0,flor:0,niu:0,llum:0}; aiguaFinal.visible=false; finalT=0; player.rotation.x=0; if(typeof guardaCanari==='function')guardaCanari(); }; })(resetGame);

/* ---------- Última escena: a la barca ---------- */
var barcaT=0;
(function(){
  var fusta=new THREE.MeshLambertMaterial({color:0x7a2d20,flatShading:true}); [-0.92,0.92].forEach(function(x){ var m=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.42,4.6),fusta); m.position.set(x,0.72,0); boatGroup.add(m); });
  doInteract=(function(_d){ return function(it){ if(it.act!=='boat'){ _d(it); return; }
    G.mode='barca'; barcaT=0; document.body.classList.add('escena'); storyQ.length=0; storyTimer=0.01; document.getElementById('controls').style.display='none'; fadeEl.style.opacity='0';
    story('Ràdio · Marta','A la barca','Bernat… et presento l\'Ermínia.',3.6); if(!canari.lliure){ canari.lliure=true; canari.p.set(128,4,-178); } }; })(doInteract);
  var _ucB=updateCamera;
  updateCamera=function(dt){ _ucB(dt); if(G.mode!=='barca')return; barcaT+=dt; var t=barcaT, b=boatGroup;
    b.rotation.set(0,0.5,Math.sin(t*0.9)*0.03); b.position.y=0.05+Math.sin(t*1.4)*0.05; b.updateMatrixWorld();
    b.marta.rotation.y=-2.2; b.marta.bras.rotation.set(0,0,-0.6+Math.sin(t*2)*0.12); b.erminia.rotation.y=2.6; b.erminia.bras.rotation.set(1.35,0,0);
    player.visible=true; b.localToWorld(player.position.set(0.05,0.32,-1.75)); player.rotation.set(0,0.5+Math.PI,0); legL.rotation.x=legR.rotation.x=-1.45;
    var ma=b.erminia.localToWorld(new THREE.Vector3(0.27,0.92,0.62)); canari.p.lerp(ma,1-Math.exp(-dt*(t<1.6?0.6:2.6))); var q=canari.p.distanceTo(ma); canari.g.position.copy(canari.p); canari.ales.forEach(function(p){p.rotation.z=p.s*(q>0.1?Math.sin(t*34):0.1);}); if(q<0.12&&!b.piu){ b.piu=true; piula(false); }
    var a=0.5+t*0.07, d=camera.aspect<1?7.4:5.6; camera.position.set(b.position.x+Math.cos(a)*d,2.5,b.position.z+Math.sin(a)*d*0.95-0.6); camera.lookAt(b.position.x,1.2,b.position.z);
    if(t>7.5){ b.piu=false; document.body.classList.remove('escena'); endGame(true); } };
})();
