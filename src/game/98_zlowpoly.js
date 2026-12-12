
/* v10.0: refet low-poly — roques octaedres, col·lisions, sense parets rectes,
   cap roca trepitja la via. Sense desplaçar objectes (això desmuntava el joc). */
(function lowpoly(){
  /* estil low-poly a tot: facetes planes */
  scene.traverse(function(o){
    if(o.isMesh&&o.material&&'flatShading' in o.material){
      o.material.flatShading=false; o.material.needsUpdate=true;
    }
  });
  /* parets de roques octaedres als dos costats, mai sobre la via (|x|>=3.4) */
  var geo=new THREE.OctahedronGeometry(1.25,2);
  var mats=[0x46586a,0x52657a,0x3d4c5e,0x5d7186].map(function(c){
    return new THREE.MeshStandardMaterial({color:c,roughness:.95,flatShading:false});
  });
  var rng=function(seed){ var x=Math.sin(seed*127.1)*43758.5453; return x-Math.floor(x); };
  for(var z=0;z>=-212;z-=3.2){
    [-1,1].forEach(function(dir){
      for(var niv=0;niv<3;niv++){
        var s=0.9+rng(z*3+niv+dir)*0.9;
        var r=new THREE.Mesh(geo,mats[Math.abs(Math.round(z+niv))%4]);
        r.position.set(dir*(4.6+rng(z+niv*7)*0.9),FY(z)+0.8+niv*1.7,z+(rng(z*5+niv)-0.5)*1.6);
        r.scale.set(s,s*1.25,s);
        r.rotation.set(rng(z+niv)*3,rng(z*2+niv)*3,rng(z*3+niv)*3);
        scene.add(r);
      }
      /* col·lisió real de la paret de roques */
      if(typeof staticBlockers!=='undefined')
        staticBlockers.push({x0:dir>0?3.9:-7.5,x1:dir>0?7.5:-3.9,z0:z-1.7,z1:z+1.7});
    });
  }
  /* sostre de roques octaedres (res de sostre recte) */
  for(var z2=-4;z2>=-208;z2-=6.4){
    [-2.6,0,2.6].forEach(function(dx,i){
      var r=new THREE.Mesh(geo,mats[i%4]);
      r.position.set(dx,FY(z2)+5.6,z2);
      r.scale.set(1.7,1.1,1.7); r.rotation.y=z2*0.3+i;
      scene.add(r);
    });
  }
  /* remesh smooth: normals suaus a totes les geometries */
  var vistes=new Set();
  scene.traverse(function(o){
    if(o.isMesh&&o.geometry&&!vistes.has(o.geometry)){
      vistes.add(o.geometry);
      if(o.geometry.attributes&&o.geometry.attributes.position)
        o.geometry.computeVertexNormals();
    }
  });
})();
