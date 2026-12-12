
/* Col·lisió i quadres (v7.1, Marçal): quadres fora de les pedres,
   esquerda en forma de llamp ben visible per a la dinamita (amb
   dinamita de recanvi si es gasta), parets amb col·lisió i càmera
   a prop d'en Bernat per poder girar. */
(function colisio(){
  /* Quadres elèctrics fora de les pedres: cap al centre del túnel */
  cablePoints.forEach(function(c){
    if(Math.abs(c.x)<6){
      var dir=c.x>0?-1:1;
      c.x+=dir*0.85;
      if(c.group)c.group.position.x=c.x;
    }
  });

  /* Esquerda en forma de llamp, ben visible, a la paret de dinamita */
  var llamp=[[0.7,4.4],[0.1,3.4],[0.75,3.3],[0.0,2.2],[0.65,2.1],[-0.1,0.8]];
  var punts=llamp.map(function(p){return new THREE.Vector3(p[0],FY(-112)+p[1],-111.35);});
  var tub=new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(punts),32,0.09,6,false),
    new THREE.MeshStandardMaterial({color:0x201404,emissive:0xffd24a,emissiveIntensity:2.6}));
  scene.add(tub);
  makeSign('⚡ Posa la dinamita a l\u2019esquerda',0,FY(-112),-109.6,false,0);

  /* Dinamita de recanvi: si la gastes i la paret segueix, en surt una altra */
  var recanviT=0;
  setInterval(function(){
    if(!G.started)return;
    if(Math.abs(G.pz+112)<9&&G.dynamite<=0&&Date.now()-recanviT>9000){
      var hiHa=typeof pickups!=='undefined'&&pickups.some(function(p){
        return !p.taken&&p.kind==='dynamite'&&Math.abs(p.z+106)<4;});
      if(!hiHa&&typeof addPickup==='function'){
        recanviT=Date.now();
        addPickup('dynamite',2.8,-106,{y:FY(-106)});
        if(typeof toast==='function')toast('🧨 Una altra dinamita ha aparegut a la via',3,1);
      }
    }
  },1200);

  /* Parets amb col·lisió: en Bernat no travessa les pedres laterals */
  var RAMALLS=[-20,-64,-104,-146,-184];
  setInterval(function(){
    if(!G.started||G.over)return;
    if(G.pz<6&&G.pz>-210){
      var enRamall=RAMALLS.some(function(z){return Math.abs(G.pz-z)<3.2;});
      if(!enRamall&&Math.abs(G.px)>4.7)G.px=Math.sign(G.px)*4.7;
    }
    /* Càmera a prop d'en Bernat per poder girar, mai dins les pedres */
    if(typeof camera!=='undefined'&&G.pz<10){
      var dx=camera.position.x-G.px, dz=camera.position.z-G.pz;
      var d=Math.hypot(dx,dz);
      if(d>7.5){
        camera.position.x=G.px+dx/d*7.5;
        camera.position.z=G.pz+dz/d*7.5;
      }
      if(Math.abs(camera.position.x)>4.3)camera.position.x=Math.sign(camera.position.x)*4.3;
    }
  },50);
  /* Rètols de la ruta només a la superfície: fora de les galeries */
  var RUTA=['Entrada de la mina','Centre d\'interpretació','Mirador de la vall',
    "Túnel d'entrada",'Pati de vagonetes','Llac de l\'est','Mirador entre llacs',
    'Llac de l\'oest','Tornada · baixada'];
  if(typeof signGroups!=='undefined')signGroups.forEach(function(sg){
    if(sg.z<6&&RUTA.indexOf(sg.text)>=0)sg.grp.visible=false;
  });
  /* Títol de cada nivell en fusta gran penjada, ben visible */
  [[1,'Nivell 1 · La galeria de la boca',2],[2,'Nivell 2 · Les trinxeres',-44],
   [3,'Nivell 3 · Els túnels dels antics',-86],[4,'Nivell 4 · La galeria inundada',-128],
   [5,'Nivell 5 · Cambra del transformador',-170]].forEach(function(t){
    makeSign(t[1],0,FY(t[2])+1.4,t[2],true,0);
  });
  /* Zones dels plans de Marçal, estrictes per a aquest joc */
  [['Galeria de Manganès',-18],['Trinxera a Cel Obert',-58],
   ['Galeria de Ferro',-98],['Fossa de l\'Explotació',-108],
   ['Pou de Ventilació',-138],['Polvorí',-150],
   ['Taller de Ferreria',-178],['Cargador de Mineral',-196]].forEach(function(t){
    makeSign(t[0],-3.6,FY(t[1])+0.6,t[1],false,0);
  });
})();
