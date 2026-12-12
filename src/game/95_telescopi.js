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
  vista.innerHTML='<span>🏔️ El pic de la muntanya, de ben a prop</span>';
  document.body.appendChild(vista);

  var mirant=0, fovNormal=null;
  btn.addEventListener('click',function(){
    if(mirant>0)return;
    mirant=4;
    vista.style.display='block';
    btn.style.display='none';
    if(typeof story==='function')
      story('En Bernat','El pic, de ben a prop','Quina vista… el pic nevat omple tot el telescopi.',3.5);
  });

  var _updateCameraT=updateCamera;
  updateCamera=function(dt){
    _updateCameraT(dt);
    if(fovNormal===null)fovNormal=camera.fov;
    var aProp=G.mode==='playing'&&Math.hypot(G.px-(-7.15),G.pz-65.5)<2.8;
    if(mirant>0){
      mirant-=dt;
      /* Vista pel telescopi: càmera a l'ocular, zoom al pic nevat */
      camera.position.set(-7.0,1.45,65.5);
      camera.lookAt(-48,17,66);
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
