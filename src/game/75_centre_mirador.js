/* ================= CENTRE D'INTERPRETACIÓ I MIRADOR DE LA VALL (v2.4) =================
   Centre: casa gran travessable —entrar per la porta sud (z=87) i sortir per
   la nord (z=77)— amb botiga de records de la mina a dins.
   Mirador: balcó obert a l'oest amb barana, bancs, telescopi i vistes. */
(function centreMirador(){
  /* ---------- Centre d'interpretació / botiga de records ---------- */
  var wallM=new THREE.MeshStandardMaterial({color:0xcfc4ae,roughness:0.85});
  var stoneM=new THREE.MeshStandardMaterial({color:0x8d9299,roughness:1,flatShading:true});
  var tileM=new THREE.MeshStandardMaterial({color:0xc7502e,roughness:0.8,flatShading:true});
  var winM=new THREE.MeshStandardMaterial({color:0xffe9a8,emissive:0xffca55,emissiveIntensity:0.9});
  box(4.0,0.08,10.2,MAT.wood,2.6,0.04,82).castShadow=false;
  box(1.5,0.1,9.6,new THREE.MeshStandardMaterial({color:0x9a3a2e,roughness:1}),2.9,0.05,82).castShadow=false;
  box(0.25,3.1,10.2,wallM,0.7,1.55,82); box(0.25,3.1,10.2,stoneM,4.6,1.55,82);
  [79,82,85].forEach(function(wz){ box(0.1,0.9,1.1,winM,0.55,1.9,wz); });
  [87,77].forEach(function(wz){
    box(1.65,3.1,0.25,wallM,1.38,1.55,wz); box(1.15,3.1,0.25,wallM,4.18,1.55,wz);
    box(1.5,0.85,0.25,wallM,2.9,2.68,wz);
    box(0.14,2.3,0.3,MAT.woodDark,2.18,1.15,wz); box(0.14,2.3,0.3,MAT.woodDark,3.62,1.15,wz);
    box(1.6,0.16,0.34,MAT.woodDark,2.9,2.32,wz);
  });
  var roofL=box(2.25,0.16,10.8,tileM,1.72,3.72,82); roofL.rotation.z=0.5;
  var roofR=box(2.25,0.16,10.8,tileM,3.58,3.72,82); roofR.rotation.z=-0.5;
  box(0.3,0.22,10.8,MAT.woodDark,2.65,4.32,82);
  [79.5,82,84.5].forEach(function(lz){
    box(4.0,0.18,0.2,MAT.woodDark,2.65,3.05,lz);
    var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,6),winM);
    lamp.position.set(2.65,2.8,lz); scene.add(lamp);
  });
  var shopLight=new THREE.PointLight(0xffd9a0,1.15,14,1.4); shopLight.position.set(2.65,2.7,82); scene.add(shopLight);
  /* Prestatgeries de souvenirs: cascs, tasses i postals */
  var souvCols=[0xffd23f,0x3fa7d6,0xe4572e,0x7fb069,0xf2e8cf,0x9b5de5];
  [78.6,80.6,82.6,84.6,86].forEach(function(sz,si){
    box(0.5,2.0,1.7,MAT.woodDark,4.25,1.0,sz);
    for(var lvl=0;lvl<3;lvl++){
      box(0.62,0.07,1.8,MAT.wood,4.18,0.45+lvl*0.62,sz);
      for(var k=0;k<4;k++){
        var cm=new THREE.MeshStandardMaterial({color:souvCols[(si+lvl+k)%6],roughness:0.6});
        var ix=4.12, iy=0.68+lvl*0.62, iz=sz-0.62+k*0.42;
        if((si+lvl)%3===0){ var helm=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,6,0,Math.PI*2,0,Math.PI/2),cm); helm.position.set(ix,iy-0.05,iz); scene.add(helm); }
        else if((si+lvl)%3===1){ var mug=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.08,0.2,10),cm); mug.position.set(ix,iy,iz); scene.add(mug); }
        else box(0.05,0.34,0.26,cm,ix,iy+0.05,iz);
      }
    }
  });
  /* Taula central amb cristalls cian */
  box(0.9,0.12,2.6,MAT.wood,1.55,0.82,82);
  [[1.3,81.2],[1.8,81.2],[1.3,82.8],[1.8,82.8]].forEach(function(lg){ box(0.1,0.8,0.1,MAT.woodDark,lg[0],0.4,lg[1]); });
  var crysM=new THREE.MeshStandardMaterial({color:0x35d3e8,emissive:0x1599b5,emissiveIntensity:1.1,flatShading:true});
  for(var ci=0;ci<7;ci++){
    var cr=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.42,5),crysM);
    cr.position.set(1.35+(ci%3)*0.22,1.08,81.1+Math.floor(ci/3)*0.8); cr.rotation.z=(ci%3-1)*0.25; scene.add(cr);
  }
  /* Taulell de caixa prop de la sortida nord */
  box(1.5,1.0,0.7,MAT.woodDark,1.5,0.5,78.2);
  box(0.45,0.35,0.4,MAT.darkMetal,1.5,1.18,78.2);
  box(0.34,0.22,0.06,winM,1.5,1.42,78.05);
  makeSign('Botiga de records',2.65,0,84.8,true);
  /* Bloquejos: parets i mobles, les dues portes lliures */
  staticBlockers.push({x0:0.4,x1:0.95,z0:87.2,z1:76.8});
  staticBlockers.push({x0:3.9,x1:4.85,z0:87.2,z1:76.8});
  staticBlockers.push({x0:0.5,x1:2.15,z0:87.25,z1:86.75});
  staticBlockers.push({x0:3.65,x1:4.85,z0:87.25,z1:86.75});
  staticBlockers.push({x0:0.5,x1:2.15,z0:77.25,z1:76.75});
  staticBlockers.push({x0:3.65,x1:4.85,z0:77.25,z1:76.75});
  staticBlockers.push({x0:1.05,x1:2.05,z0:83.4,z1:80.6});
  staticBlockers.push({x0:0.7,x1:2.3,z0:78.6,z1:77.8});

  /* ---------- Mirador de la vall: balcó amb vistes ---------- */
  WALK.push({x0:-7.6,x1:-4.6,z0:69.3,z1:61.7});
  box(3.4,0.3,7.8,MAT.wood,-6.0,-0.05,65.5).castShadow=false;
  box(0.8,0.18,7.8,MAT.woodDark,-4.35,0.02,65.5).castShadow=false;
  for(var pz=62.2;pz<=69;pz+=1.7) box(3.3,0.05,0.12,MAT.woodDark,-6.0,0.12,pz).castShadow=false;
  box(0.1,0.1,7.8,MAT.woodDark,-7.62,1.1,65.5);
  box(0.1,0.08,7.8,MAT.wood,-7.62,0.62,65.5);
  for(var rz=61.8;rz<=69.3;rz+=1.25) box(0.09,1.1,0.09,MAT.woodDark,-7.62,0.55,rz);
  [61.75,69.25].forEach(function(ez){
    box(3.2,0.1,0.1,MAT.woodDark,-6.05,1.1,ez);
    box(3.2,0.08,0.08,MAT.wood,-6.05,0.62,ez);
    [-7.55,-6.5,-5.5].forEach(function(ex){ box(0.09,1.1,0.09,MAT.woodDark,ex,0.55,ez); });
  });
  staticBlockers.push({x0:-8.2,x1:-7.35,z0:69.6,z1:61.4});
  staticBlockers.push({x0:-7.7,x1:-4.4,z0:69.65,z1:69.05});
  staticBlockers.push({x0:-7.7,x1:-4.4,z0:62.0,z1:61.4});
  /* Vistes: vessant verd, llac, muntanyes amb neu, cel i pins */
  var slope=box(26,0.3,44,new THREE.MeshStandardMaterial({color:0x5d8a4a,roughness:1,flatShading:true}),-20,-3.4,65.5);
  slope.rotation.z=0.22; slope.castShadow=false;
  var lakeV=box(15,0.15,20,new THREE.MeshStandardMaterial({color:0x2e7bab,emissive:0x1a5a80,emissiveIntensity:0.7,roughness:0.2}),-27,-5.6,60);
  lakeV.castShadow=false;
  var mountM=new THREE.MeshStandardMaterial({color:0x6b7f8f,roughness:1,flatShading:true});
  var snowM=new THREE.MeshStandardMaterial({color:0xf4f7fa,roughness:0.9,flatShading:true});
  [[-36,52,9,13],[-40,66,12,17],[-35,79,8,11]].forEach(function(m){
    var cone=new THREE.Mesh(new THREE.ConeGeometry(m[2],m[3],6),mountM);
    cone.position.set(m[0],m[3]/2-6,m[1]); scene.add(cone);
    var cap=new THREE.Mesh(new THREE.ConeGeometry(m[2]*0.38,m[3]*0.36,6),snowM);
    cap.position.set(m[0],m[3]-6-m[3]*0.18,m[1]); scene.add(cap);
  });
  var skyV=box(0.2,26,70,new THREE.MeshBasicMaterial({color:0xa8c6e0}),-46,6,65.5); skyV.castShadow=false;
  var pineM=new THREE.MeshStandardMaterial({color:0x2e5d3a,roughness:1,flatShading:true});
  for(var pi=0;pi<14;pi++){
    var px=-11-(pi%5)*3.4, pzz=54+Math.floor(pi/5)*9+(pi%3)*2;
    var py=-1.2-(Math.abs(px)-8)*0.22;
    var pine=new THREE.Mesh(new THREE.ConeGeometry(0.85,2.6,7),pineM);
    pine.position.set(px,py+1.5,pzz); scene.add(pine);
    box(0.16,0.8,0.16,MAT.woodDark,px,py+0.3,pzz);
  }
  /* Bancs per mirar i telescopi */
  [63.2,67.8].forEach(function(bz){
    box(0.55,0.12,1.9,MAT.wood,-6.9,0.55,bz);
    box(0.12,0.55,0.12,MAT.woodDark,-6.9,0.27,bz-0.75); box(0.12,0.55,0.12,MAT.woodDark,-6.9,0.27,bz+0.75);
    box(0.1,0.6,1.9,MAT.wood,-6.58,0.95,bz);
  });
  staticBlockers.push({x0:-7.25,x1:-6.45,z0:64.3,z1:62.1});
  staticBlockers.push({x0:-7.25,x1:-6.45,z0:68.9,z1:66.7});
  var scope=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.14,0.95,10),MAT.metal);
  scope.rotation.z=1.05; scope.position.set(-7.15,1.35,65.5); scene.add(scope);
  box(0.14,1.05,0.14,MAT.darkMetal,-6.95,0.55,65.5);
  staticBlockers.push({x0:-7.4,x1:-6.7,z0:65.9,z1:65.1});
})();
