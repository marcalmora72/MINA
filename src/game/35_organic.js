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
