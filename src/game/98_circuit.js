
/* Circuit en S + fanals (v5.6, Marçal, com el mapa d'exemple):
   cada galeria serpenteja amb corbes —entres per un cantó i surts per
   l'altre— i en reparar l'electricitat s'encenen els 4 fanals. */
(function circuitS(){
  var GALERIES=[[6,-38],[-38,-80],[-80,-122],[-122,-164],[-164,-206]];
  var fanals=[];
  GALERIES.forEach(function(gal,gi){
    var z0=gal[0], z1=gal[1];
    /* Corbes: esperons de roca alterns que obliguen a serpentejar */
    for(var i=1;i<=3;i++){
      var z=z0+(z1-z0)*i/4, y=FY(z), dir=(i+gi)%2===0?1:-1;
      /* esperó des d'un cantó fins passat el centre; pas lliure a l'altre */
      var cx=dir*-1.6;
      for(var r=0;r<5;r++){
        var rk=new THREE.Mesh(rockGeo,MAT.rock);
        rk.position.set(cx+dir*(r*0.9-1.8),y+0.9+((r%2)*0.7),z+((r%3)-1)*0.7);
        rk.scale.set(1.5,2.2,1.3); rk.rotation.y=r*1.3; rk.castShadow=true; scene.add(rk);
      }
      box(4.6,4.6,1.1,MAT.rock,cx-dir*1.2,y+2.3,z).castShadow=false;
      if(typeof staticBlockers!=='undefined')
        staticBlockers.push({x0:Math.min(cx-dir*3.5,cx+dir*1.1),x1:Math.max(cx-dir*3.5,cx+dir*1.1),z0:z+0.9,z1:z-0.9});
    }
    /* 4 fanals apagats per galeria */
    for(var f=0;f<4;f++){
      var fz=z0+(z1-z0)*(f+0.5)/4, fy=FY(fz), fx=(f%2===0?-4.1:4.1);
      box(0.16,2.7,0.16,MAT.darkMetal,fx,fy+1.35,fz);
      var bulbM=new THREE.MeshStandardMaterial({color:0x3a3f45,emissive:0x000000,roughness:0.4});
      var bulb=new THREE.Mesh(new THREE.SphereGeometry(0.24,10,10),bulbM);
      bulb.position.set(fx,fy+2.85,fz); scene.add(bulb);
      var llum=new THREE.PointLight(0xffc46b,0,17,1.4);
      llum.position.set(fx,fy+2.9,fz); scene.add(llum);
      fanals.push({galeria:gi+1,bulbM:bulbM,llum:llum,ences:false});
    }
  });
  setInterval(function(){
    fanals.forEach(function(f){
      if(f.ences)return;
      var cables=cablePoints.filter(function(c){return c.floor===f.galeria;});
      if(cables.length&&cables.every(function(c){return c.done;})){
        f.ences=true;
        f.bulbM.color.setHex(0xffd98a); f.bulbM.emissive.setHex(0xffaa22);
        f.bulbM.emissiveIntensity=2.2; f.llum.intensity=1.5;
      }
    });
  },700);
})();
