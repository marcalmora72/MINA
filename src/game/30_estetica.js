/* =====================================================================
   PROVES D'ESTÈTICA (2026-12-11)
   Tres variants visuals per triar, sense canviar la jugabilitat:
     ?estetica=calida   A · Llanterna càlida (ambre, pols daurada)
     ?estetica=llac     B · Blau de llac (nit freda, cristalls que brillen)
     ?estetica=contrast C · Contrast low-poly (colors vius, boira mínima)
   Sense paràmetre, el joc es veu com sempre.
   ===================================================================== */
var ESTETICA=(function(){
  var m=/[?&]estetica=(calida|llac|contrast)/.exec(window.location.search||'');
  return m?m[1]:null;
})();
if(ESTETICA){
  var EST={
    calida:{nom:'A · Llanterna càlida',exposicio:1.52,fons:0x140b05,boira:0x1c1007,boiraD:0.011,
      ambient:0xc98d4e,ambientI:1.05,hemiCel:0x8a5f33,hemiTerra:0x241408,hemiI:0.85,
      roca:0xd8b58c,terra:0xc9a06e,fusta:0xa06a38,cel:0xf2c98a,pols:0xffd98a,filtre:'saturate(1.12)',
      vinyeta:'radial-gradient(ellipse at center,transparent 52%,rgba(20,8,0,.55) 100%)'},
    llac:{nom:'B · Blau de llac',exposicio:1.42,fons:0x04101a,boira:0x07202e,boiraD:0.013,
      ambient:0x5f86a8,ambientI:1.0,hemiCel:0x3d6a8a,hemiTerra:0x0a1620,hemiI:0.9,
      roca:0x9db4c4,terra:0x8aa4b4,fusta:0x7a5c40,cel:0x7fb6d9,pols:0xaee2ff,filtre:'saturate(1.05) hue-rotate(-6deg)',
      vinyeta:'radial-gradient(ellipse at center,transparent 52%,rgba(0,10,24,.6) 100%)'},
    contrast:{nom:'C · Contrast low-poly',exposicio:1.3,fons:0x0a0a12,boira:0x101018,boiraD:0.006,
      ambient:0xb8a888,ambientI:1.1,hemiCel:0x9a8a6a,hemiTerra:0x1c1610,hemiI:0.95,
      roca:0xe8d0a8,terra:0xd8b888,fusta:0xb87840,cel:0xaedcff,pols:0xffffff,filtre:'saturate(1.35) contrast(1.1)',
      vinyeta:'radial-gradient(ellipse at center,transparent 62%,rgba(0,0,0,.42) 100%)'}
  }[ESTETICA];

  renderer.toneMappingExposure=EST.exposicio;
  renderer.domElement.style.filter=EST.filtre;
  scene.background=new THREE.Color(EST.fons);
  scene.fog=new THREE.FogExp2(EST.boira,EST.boiraD);
  MAT.rock.color.setHex(EST.roca);
  MAT.floor.color.setHex(EST.terra);
  MAT.wood.color.setHex(EST.fusta);
  if(ESTETICA==='llac'){ crysMat.emissiveIntensity=1.7; MAT.water.emissiveIntensity=1.0; }

  scene.traverse(function(o){
    if(o.isAmbientLight){ o.color.setHex(EST.ambient); o.intensity=EST.ambientI; }
    else if(o.isHemisphereLight){ o.color.setHex(EST.hemiCel); o.groundColor.setHex(EST.hemiTerra); o.intensity=EST.hemiI; }
    else if(o.isMesh&&o.material&&o.material.isMeshBasicMaterial&&o.material.color.getHex()===0x9db9d4){
      o.material=o.material.clone(); o.material.color.setHex(EST.cel);
    }
  });
  if(headLamp)headLamp.color.setHex(ESTETICA==='llac'?0xcfe8ff:0xffe6b0);

  /* Vinyeta suau per sobre del 3D i per sota del HUD */
  var vin=document.createElement('div');
  vin.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:3;background:'+EST.vinyeta;
  document.body.appendChild(vin);

  /* Pols en suspensió a tot el recorregut: dona profunditat a la llum */
  var polsN=700, polsPos=new Float32Array(polsN*3), polsBase=[];
  for(var pi=0;pi<polsN;pi++){
    var pz=110-Math.random()*318, px=(Math.random()*2-1)*4.3, py=FY(Math.max(-208,Math.min(6,pz)))+0.3+Math.random()*4.2;
    polsBase.push({x:px,y:py,z:pz,f:0.4+Math.random()*0.9,p:Math.random()*6.28});
    polsPos[pi*3]=px; polsPos[pi*3+1]=py; polsPos[pi*3+2]=pz;
  }
  var polsGeo=new THREE.BufferGeometry();
  polsGeo.setAttribute('position',new THREE.BufferAttribute(polsPos,3));
  var pols=new THREE.Points(polsGeo,new THREE.PointsMaterial({
    color:EST.pols,size:0.07,transparent:true,opacity:0.55,
    blending:THREE.AdditiveBlending,depthWrite:false}));
  scene.add(pols);
  var _upEst=updateParticles;
  updateParticles=function(dt){
    _upEst(dt);
    var arr=polsGeo.attributes.position.array;
    for(var i=0;i<polsN;i++){ var b=polsBase[i];
      arr[i*3]=b.x+Math.sin(elapsed*b.f+b.p)*0.35;
      arr[i*3+1]=b.y+Math.sin(elapsed*b.f*0.7+b.p*2)*0.25;
    }
    polsGeo.attributes.position.needsUpdate=true;
  };

  /* Etiqueta de la prova, visible a la pantalla d'inici */
  var sub=document.querySelector('#introScreen .sub');
  if(sub)sub.textContent+=' · Prova estètica '+EST.nom;
  document.title='Les Mines de Buferrera — '+EST.nom;
}
