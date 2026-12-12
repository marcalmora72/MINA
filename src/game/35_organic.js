/* =====================================================================
   GRÀFICS ORGÀNICS (2026-12-11): menys quadrats
   Roques irregulars a les parets, estalactites al sostre, còdols a terra
   i pins a l'entrada. Tot amb InstancedMesh: un sol dibuix per tipus.
   És només visual: no canvia col·lisions ni el recorregut.
   ===================================================================== */
(function organic(){
  MAT.rock.flatShading=true; MAT.floor.flatShading=true;
  var dummy=new THREE.Object3D();
  function rand(a,b){ return a+Math.random()*(b-a); }
  function floorY(z){ return FY(Math.max(-208,Math.min(6,z))); }

  /* Bulbs de roca que trenquen les parets planes del passadís */
  var rockGeoO=new THREE.DodecahedronGeometry(1,0);
  var nRocks=850, rocks=new THREE.InstancedMesh(rockGeoO,MAT.rock,nRocks);
  for(var i=0;i<nRocks;i++){
    var z=rand(-208,6), side= /* només sota terra: a la superfície semblaven roques flotants */Math.random()<0.5?-1:1;
    var tunnel=(z>24&&z<46);
    var x=side*(tunnel?rand(2.7,3.2):rand(4.35,5.15));
    dummy.position.set(x,floorY(z)+rand(0.1,5.2),z);
    dummy.rotation.set(rand(0,3),rand(0,3),rand(0,3));
    var s=rand(0.35,1.15);
    dummy.scale.set(s*rand(0.55,0.9),s*rand(0.7,1.3),s*rand(0.8,1.5));
    dummy.updateMatrix(); rocks.setMatrixAt(i,dummy.matrix);
  }
  rocks.receiveShadow=true; scene.add(rocks);

  /* Estalactites i estalagmites */
  var coneGeo=new THREE.ConeGeometry(0.32,1.6,7);
  var nStal=420, stal=new THREE.InstancedMesh(coneGeo,MAT.rock,nStal);
  for(var j=0;j<nStal;j++){
    var z2=rand(-206,6), up=j%4===0;
    var sx=(Math.random()<0.5?-1:1)*rand(2.2,4.4); /* mai sobre les vies */
    dummy.position.set(sx,floorY(z2)+(up?0.55:5.25),z2);
    dummy.rotation.set(up?rand(-0.12,0.12):Math.PI+rand(-0.15,0.15),rand(0,3),rand(-0.12,0.12));
    var s2=rand(0.5,1.5);
    dummy.scale.set(s2*rand(0.7,1.2),s2,s2*rand(0.7,1.2));
    dummy.updateMatrix(); stal.setMatrixAt(j,dummy.matrix);
  }
  stal.receiveShadow=true; scene.add(stal);

  /* Còdols i pedres petites a les vores del terra */
  var nPeb=650, peb=new THREE.InstancedMesh(rockGeoO,MAT.floor,nPeb);
  for(var k=0;k<nPeb;k++){
    var z3=rand(-208,6), side3=Math.random()<0.5?-1:1;
    dummy.position.set(side3*rand(1.9,4.45),floorY(z3)+rand(0.02,0.12),z3);
    dummy.rotation.set(rand(0,3),rand(0,3),rand(0,3));
    var s3=rand(0.09,0.34);
    dummy.scale.set(s3,s3*0.65,s3*rand(0.8,1.4));
    dummy.updateMatrix(); peb.setMatrixAt(k,dummy.matrix);
  }
  peb.receiveShadow=true; scene.add(peb);

  /* Pins i arbustos a l'entrada real (superfície) */
  var trunkM=new THREE.MeshStandardMaterial({color:0x5a3d22,roughness:0.95,flatShading:true});
  var leafM=new THREE.MeshStandardMaterial({color:0x2e6b34,roughness:0.9,flatShading:true});
  var leafM2=new THREE.MeshStandardMaterial({color:0x3f8a3a,roughness:0.9,flatShading:true});
  function pine(x,z,s){
    var g=new THREE.Group(); g.position.set(x,0,z); g.scale.setScalar(s); scene.add(g);
    var tr=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.15,1.1,7),trunkM);
    tr.position.y=0.55; tr.castShadow=true; g.add(tr);
    [[0,1.75,0,0.95],[0.28,2.25,0.1,0.72],[-0.22,2.7,-0.08,0.52],[0,3.15,0,0.34]].forEach(function(b,bi){
      var m=new THREE.Mesh(new THREE.IcosahedronGeometry(b[3],0),bi%2?leafM2:leafM);
      m.position.set(b[0],b[1],b[2]); m.scale.y=1.25; m.castShadow=true; g.add(m);
    });
  }
  [[-4.55,106,1.15],[4.6,96,0.95],[-4.6,90,0.85],[4.55,76,1.1],[-4.55,70,0.9],
   [4.6,56,0.8],[-4.6,50,0.95],[4.55,20,0.85],[-4.5,110,0.75],[4.6,88,0.8],[-4.6,60,0.85]].forEach(function(t){ pine(t[0],t[1],t[2]); });
  for(var b2=0;b2<26;b2++){
    var bush=new THREE.Mesh(new THREE.IcosahedronGeometry(rand(0.22,0.45),0),Math.random()<0.5?leafM:leafM2);
    bush.position.set((Math.random()<0.5?-1:1)*rand(3.9,4.7),rand(0.15,0.3),rand(7,110));
    bush.scale.y=0.75; bush.castShadow=true; scene.add(bush);
  }

  /* Turons verds darrere les parets de l'entrada, perquè el cel no sigui un sostre pla */
  var hillM=new THREE.MeshStandardMaterial({color:0x3a6b3c,roughness:1,flatShading:true});
  [[-9,102,7],[9.5,88,8],[-10,72,6.5],[9,56,6],[-9.5,20,6],[10,10,7]].forEach(function(h){
    var hill=new THREE.Mesh(new THREE.SphereGeometry(h[2],10,7),hillM);
    hill.position.set(h[0],-h[2]*0.45,h[1]); hill.scale.y=0.75; scene.add(hill);
  });
})();
