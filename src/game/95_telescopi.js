/* ================= TELESCOPI DEL MIRADOR (v3.5) =================
   A prop del telescopi surt el botó 🔭 MIRA: en prémer-lo, durant
   4 segons es veu el pic de la muntanya de ben a prop, com pel
   telescopi (cercle amb vinyeta), i després torna la vista normal. */
(function telescopi(){
  var st=document.createElement('style');
  st.textContent='#btnTelescopi{position:fixed;left:50%;bottom:calc(190px + env(safe-area-inset-bottom,0px));'
    +'transform:translateX(-50%);z-index:8;display:none;padding:12px 22px;font-size:17px;font-weight:800;'
    +'color:#1c1408;background:linear-gradient(#ffe27a,#f2a03d);border:2px solid #fff2b0;border-radius:999px;'
    +'box-shadow:0 6px 18px rgba(0,0,0,.5);pointer-events:auto}'
    +'#telescopiVista{position:fixed;inset:0;z-index:6;display:none;pointer-events:none;'
    +'background:radial-gradient(circle at 50% 50%,transparent 34vmin,rgba(0,0,0,.92) 36vmin)}'
    +'#telescopiVista span{position:absolute;left:50%;bottom:12%;transform:translateX(-50%);'
    +'color:#ffe9b0;font-size:15px;font-weight:700;text-shadow:0 2px 6px #000;white-space:nowrap}';
  document.head.appendChild(st);
  var btn=document.createElement('button');
  btn.id='btnTelescopi'; btn.textContent='🔭 MIRA PEL TELESCOPI';
  document.body.appendChild(btn);
  var vista=document.createElement('div');
  vista.id='telescopiVista';
  vista.innerHTML='';
  document.body.appendChild(vista);

  /* Silueta d'algú al cim: es veu pel telescopi, saludant */
  var silM=new THREE.MeshBasicMaterial({color:0x10151c,fog:false});
  var sil=new THREE.Group(); sil.position.set(-48,18.85,66); scene.add(sil);
  function silPart(geo,x,y,z,rz){
    var m=new THREE.Mesh(geo,silM); m.position.set(x,y,z);
    if(rz)m.rotation.z=rz; sil.add(m); return m;
  }
  silPart(new THREE.CapsuleGeometry(0.34,1.15,4,10),0,1.15,0);        /* cos */
  silPart(new THREE.SphereGeometry(0.34,12,9),0,2.25,0);              /* cap */
  silPart(new THREE.CapsuleGeometry(0.16,0.85,4,8),-0.28,0.35,0,0.16); /* cames */
  silPart(new THREE.CapsuleGeometry(0.16,0.85,4,8),0.28,0.35,0,-0.16);
  silPart(new THREE.CapsuleGeometry(0.13,0.8,4,8),-0.62,1.25,0,0.5);  /* braç baix */
  var silArm=new THREE.Group(); silArm.position.set(0.45,1.72,0); sil.add(silArm);
  var armMesh=new THREE.Mesh(new THREE.CapsuleGeometry(0.13,0.85,4,8),silM);
  armMesh.position.set(0.35,0.45,0); armMesh.rotation.z=-0.7; silArm.add(armMesh);
  /* Bandereta al costat */
  var pal=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,2.6,6),silM);
  pal.position.set(1.15,1.3,0); sil.add(pal);
  var flag=new THREE.Mesh(new THREE.ConeGeometry(0.42,1.15,3),
    new THREE.MeshBasicMaterial({color:0xd8342c,fog:false}));
  flag.rotation.z=-Math.PI/2; flag.position.set(1.72,2.35,0); sil.add(flag);

  var mirant=0, fovNormal=null;
  btn.addEventListener('click',function(){
    if(mirant>0)return;
    mirant=4;
    vista.style.display='block';
    btn.style.display='none';
    /* textos i veu DESPRÉS de mirar, mai sota el negre del telescopi */
    setTimeout(function(){
      if(typeof story!=='function')return;
      story('En Bernat','Hi ha algú al cim!','Mira… hi ha algú al cim, saludant amb el braç.',3.5);
      setTimeout(function(){ story('Ràdio · Marta','T\'he escoltat, Bernat','T\'he escoltat. Algú ha fet el cim avui, doncs. Quin dia més clar per ser-hi!',4.5); },3700);
    },4300);
  });

  var _updateCameraT=updateCamera;
  updateCamera=function(dt){
    _updateCameraT(dt);
    if(fovNormal===null)fovNormal=camera.fov;
    var aProp=G.mode==='playing'&&Math.hypot(G.px-(-7.15),G.pz-65.5)<2.8;
    silArm.rotation.z=Math.sin(performance.now()*0.006)*0.45; /* saluda */
    window.__telescopi=mirant>0;
    if(mirant>0){
      mirant-=dt;
      /* Vista pel telescopi: càmera a l'ocular, zoom al pic nevat */
      camera.position.set(-7.0,1.45,65.5);
      camera.lookAt(-48,19.6,66); /* la punta, amb la silueta al cim */
      camera.fov+=(16-camera.fov)*Math.min(1,dt*5);
      camera.updateProjectionMatrix();
      if(mirant<=0){
        vista.style.display='none';
        camera.fov=fovNormal; camera.updateProjectionMatrix();
        if(typeof camSmooth!=='undefined')camSmooth=null;
      }
    }else{
      btn.style.display=aProp?'block':'none';
    }
  };
})();
