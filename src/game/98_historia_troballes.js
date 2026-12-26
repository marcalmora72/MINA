/* ================= COSES A TROBAR PELS CIRCUITS (v12) =================
   Cada sala nova es presenta un cop. A dotze hi ha una fitxa de llauna d'un
   miner: el número del llum que li tocava. Cada quatre, en Bernat es refà del tot.
   També hi ha aigua, conserves i criatures que hi viuen. */
var FITXES=[
  {s:'quadra',n:'14',qui:'Tomàs, muler',t:'Coneixia les mules pel nom. Elles a ell, pel xiulet.'},{s:'menjador',n:'31',qui:'Pilar, cuina',t:'Feia sopa per a seixanta. Mai no en va sobrar.'},
  {s:'bastides',n:'8',qui:'Jan, fuster',t:'Deia que una bastida s\'ha de fer com si hi hagués de pujar la mare.'},{s:'polvori',n:'52',qui:'Quim, barrinador',t:'Comptava fins a deu en veu alta. Sempre fins a deu.'},
  {s:'geoda',n:'19',qui:'Nora, peonatge',t:'Va trobar la geoda i no ho va dir a ningú. Només hi portava qui li queia bé.'},{s:'pintures',n:'40',qui:'Biel, aprenent',t:'Tretze anys. Va posar la mà a sobre de la mà pintada: feien el mateix.'},
  {s:'gerres',n:'3',qui:'Manel, llumeria',t:'Omplia els llums d\'oli. Olorava el perill abans que els canaris.'},{s:'canal',n:'66',qui:'Rosa, bombes',t:'Sabia l\'alçada de l\'aigua pel soroll que feia.'},
  {s:'arrels',n:'25',qui:'Pere, picador',t:'Va demanar que no tallessin les arrels. «Aguanten més que nosaltres.»'},{s:'taller',n:'11',qui:'Lola, ferrera',t:'Va pintar la silueta de cada eina. Encara hi són totes.'},
  {s:'arxiu',n:'48',qui:'Andreu, escrivent',t:'Apuntava qui entrava i qui sortia. Els dos números sempre havien de fer igual.'},{s:'campana',n:'27',qui:'Ermínia, torn de nit',t:'La fitxa que faltava al tauler. La va deixar aquí, sota la campana.'}
];
JCATS.splice(1,0,{id:'fitxa',nom:'🏷 Fitxes de miner',total:FITXES.length});
(function posaFitxes(){
  var llauna=new THREE.MeshLambertMaterial({color:0xe8b84a,emissive:0x6a4410}), fosc=new THREE.MeshBasicMaterial({color:0x4a2e10}), halo=new THREE.MeshBasicMaterial({color:0xffd873,transparent:true,opacity:0.28,depthWrite:false});
  FITXES.forEach(function(f){ var s=sala(f.s), C=CIRCUITS[s.ci], best=-9;
    for(var d=s.r-1.15;d>s.r*0.45;d-=0.5)for(var k=0;k<60;k++){ var a=k*0.1047, x=s.x+Math.cos(a)*d, z=s.z+Math.sin(a)*d; if(!inWalk(x,z)||Math.abs(x)<6)continue; var m=9; C.S.forEach(function(q){m=Math.min(m,Math.hypot(q.x-x,q.z-z));}); cablePoints.concat(RASTRES).forEach(function(q){m=Math.min(m,Math.hypot(q.x-x,q.z-z)*0.9);}); if(m>best+0.05){best=m;f.x=x;f.z=z;} }
    f.y=solY(f.x,f.z); var g=new THREE.Group(); g.position.set(f.x,f.y+0.85,f.z); g.userData.mobil=true; var d2=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.04,18),llauna); d2.rotation.x=Math.PI/2; g.add(d2); var o=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.014,6,18),fosc); o.position.z=0.022; g.add(o); var o2=o.clone(); o2.position.z=-0.022; g.add(o2); [-0.045,0.045].forEach(function(x){ [-1,1].forEach(function(e){ var b=new THREE.Mesh(new THREE.BoxGeometry(0.03,0.12,0.01),fosc); b.position.set(x,-0.01,e*0.024); g.add(b); }); }); var h=new THREE.Mesh(new THREE.SphereGeometry(0.34,12,9),halo); g.add(h); scene.add(g); f.g=g; f.fet=false; });
  /* provisions: una volta demana aigua i menjar */
  [['water','llumeria'],['can','menjador'],['water','bastides'],['can','refugi'],['water','vagonetes'],['water','arcs'],['can','bosc'],['water','gerres'],['dynamite','polvori'],['can','sifo'],['water','arrels'],['can','taller'],['water','comandament'],['can','arxiu'],['water','canal']].forEach(function(p,i){ var s=sala(p[1]); for(var k=0;k<40;k++){ var a=i*1.7+k*0.4, d=s.r*0.62, x=s.x+Math.cos(a)*d, z=s.z+Math.sin(a)*d; if(inWalk(x,z)&&!FITXES.some(function(f){return Math.hypot(f.x-x,f.z-z)<1.6;})){ addPickup(p[0],x,z); return; } } });
})();
function agafaFitxa(f){
  f.fet=true; f.g.visible=false; sPickup(); addScore(150); addJournal('fitxa',f.n,'Número '+f.n+' · '+f.qui,f.t); burst(f.x,f.y+1,f.z,0xffd873,14,2.4,0.7,3);
  story('En Bernat','Número '+f.n,f.qui+'. '+f.t,5); var n=FITXES.filter(function(q){return q.fet;}).length;
  if(n%4===0){ G.health=G.thirst=G.hunger=100; updateHUD(); toast('🏷 <b>'+n+' fitxes de '+FITXES.length+'</b> · agafes forces: vida, aigua i menjar plens',4,1); } else toast('🏷 <b>Fitxa '+n+' de '+FITXES.length+'</b>',2.4,1);
}
var QUI_HI_VIU={bastides:['spider'],tall:['bat','bat'],polvori:['spider'],vagonetes:['beetle'],arcs:['bat'],bosc:['lizard','bat'],forn:['beetle'],gerres:['spider'],mirall:['lizard'],canal:['lizard'],llac:['bat','bat'],sifo:['spider'],jardi:['beetle','lizard'],bombes:['bat'],taller:['spider'],arxiu:['spider'],pou:['bat','bat'],campana:['beetle']};
var salaOn=null;
function entraSala(s){
  if(!s.vista){ s.vista=true; addScore(50); toast('📍 <b>'+s.nom+'</b>',2.6,1); story('En Bernat',s.nom,s.diu,4.2); }
  for(var i=enemies.length-1;i>=0;i--){ var e=enemies[i]; if(enemies.length>4&&Math.hypot(e.x-G.px,e.z-G.pz)>48){ dyn.remove(e.g); enemies.splice(i,1); } }
  if(!s.viu){ s.viu=true; (QUI_HI_VIU[s.id]||[]).forEach(function(k,i){ if(enemies.length>6)return; for(var t=0;t<30;t++){ var a=Math.random()*6.28, d=s.r*(0.3+Math.random()*0.5), x=s.x+Math.cos(a)*d, z=s.z+Math.sin(a)*d; if(inWalk(x,z)&&Math.hypot(x-G.px,z-G.pz)>4){ (k==='bat'?makeBat:k==='spider'?makeSpider:k==='beetle'?makeBeetle:makeLizard)(x,z); break; } } }); }
}
updateWorld=(function(_u){ return function(dt){ _u(dt); if(G.mode!=='playing')return;
  FITXES.forEach(function(f){ if(f.fet)return; f.g.rotation.y=elapsed*1.6; f.g.position.y=f.y+0.85+Math.sin(elapsed*2.2+f.x)*0.07; if(Math.hypot(G.px-f.x,G.pz-f.z)<(f.abast||1.25)&&!G.anim)agafaFitxa(f); });
  var ara=null; if(G.pz<6&&G.px<60)SALES.forEach(function(s){ if(Math.hypot(G.px-s.x,G.pz-s.z)<s.r*0.95)ara=s; }); if(ara&&ara!==salaOn)entraSala(ara); salaOn=ara;
}; })(updateWorld);
currentInteract=(function(_c){ return function(){ var b=_c(); if(b)return b; if(Math.hypot(G.px-CAMPANA.x,G.pz-CAMPANA.z)<2.6)return {x:CAMPANA.x,z:CAMPANA.z,btn:'TOCA',dur:0.4,label:'Toca la campana',act:'campana'}; return null; }; })(currentInteract);
doInteract=(function(_d){ return function(it){ if(it.act!=='campana'){ _d(it); return; } [0,0.7,1.4].forEach(function(t){ beep(523,519,1.6,'sine',0.13,t); beep(1318,1310,0.9,'sine',0.05,t); beep(1975,1960,0.5,'triangle',0.03,t); }); if(!G.campana){ G.campana=true; addScore(100); story('En Bernat','Tres tocs','Tres tocs. Tot bé.',3.5); story('Ràdio · Marta','S\'ha sentit','Bernat… s\'ha sentit des del poble.',4); } }; })(doInteract);
resetGame=(function(_r){ return function(){ _r(); FITXES.forEach(function(f){f.fet=false;f.g.visible=true;}); SALES.forEach(function(s){s.vista=s.viu=false;}); salaOn=null; G.campana=false; }; })(resetGame);
