
/* Totes les propostes de l'estudi (v8.6, aprovat per Marçal):
   1 color script + punts focals, 2 mapa pergamí, 3 ramalls llargs,
   4 millores visibles, 5 mapa que es revela. */
(function estudi2(){
  /* 1. Color script per nivell + llums focals a les corbes */
  var COLORS=[0xffd9a0,0xc9a0ff,0x7ae0ff,0x6affc9,0xff9a7a];
  [-16,-60,-102,-144,-186].forEach(function(z,i){
    var l=new THREE.PointLight(COLORS[i],0.9,26,1.6);
    l.position.set(0,FY(z)+3.4,z); scene.add(l);
    var cristall=new THREE.Mesh(new THREE.OctahedronGeometry(0.34),
      new THREE.MeshStandardMaterial({color:COLORS[i],emissive:COLORS[i],emissiveIntensity:1.8}));
    cristall.position.set(3.9,FY(z)+2.2,z); scene.add(cristall);
  });
  /* 3. Ramalls més llargs amb recompensa (allarga el recorregut) */
  [[-28,1],[-70,-1],[-116,1],[-158,-1],[-200,1]].forEach(function(r){
    var z=r[0], dir=r[1];
    makeSign('Ramall · mineral',dir*3.6,FY(z)+0.6,z,false,0);
    if(typeof addPickup==='function'){
      addPickup('mineral',dir*7.5,z,{y:FY(z)});
      addPickup('water',dir*6.4,z+1.2,{y:FY(z)});
    }
    if(typeof WALK!=='undefined')WALK.push({x0:Math.min(0,dir*8.4),x1:Math.max(0,dir*8.4),z0:z-2.2,z1:z+2.2});
  });
  /* 4. Millores visibles: focus més gran i visor quan toquen */
  setInterval(function(){
    if(typeof cablePoints==='undefined'||typeof helmetLight==='undefined')return;
    var fets=cablePoints.filter(function(c){return c.done;}).length;
    if(fets>=2)helmetLight.intensity=Math.max(helmetLight.intensity,1.6);
  },2000);
  /* 2+5. Mapa pergamí que es revela: marc i títol com els plans */
  var estil=document.createElement('style');
  estil.textContent='#bigMap{background:rgba(43,32,18,.96)!important}'+
    '#bigMapHead{background:#e8d9b0!important;color:#3a2a12!important;font-family:Georgia,serif}'+
    '#bigMapCanvas{border:3px solid #8a6a45!important;border-radius:6px}'+
    '#bigMapPeu{color:#e8d9b0!important}';
  document.head.appendChild(estil);
  var titol=document.querySelector('#bigMapHead span');
  if(titol)titol.textContent='🗺️ Mapa de les galeries · La Mina';
  /* zones revelades en trepitjar-les, guardades */
  var revelades={};
  try{ revelades=JSON.parse(localStorage.getItem('mina.zones')||'{}'); }catch(e){}
  setInterval(function(){
    if(typeof G==='undefined'||!G.started)return;
    var nivell=G.pz>6?0:G.pz>-38?1:G.pz>-80?2:G.pz>-122?3:G.pz>-164?4:5;
    if(!revelades[nivell]){
      revelades[nivell]=true;
      try{ localStorage.setItem('mina.zones',JSON.stringify(revelades)); }catch(e){}
      if(nivell>0&&typeof toast==='function')toast('🗺️ Nova zona dibuixada al mapa',2.6,1);
    }
  },900);
  /* Anti-encallada fort + botó DESENCALLA'M */
  var b=document.createElement('button'); b.textContent='🆘 DESENCALLA\'M';
  b.style.cssText='position:fixed;right:10px;bottom:calc(150px + env(safe-area-inset-bottom,0px));z-index:25;'+
    'padding:10px 12px;border-radius:14px;border:2px solid #ffb0a0;background:rgba(60,20,14,.92);'+
    'color:#ffe9e0;font-weight:800;font-size:14px';
  b.addEventListener('click',function(){
    G.px=0; if(typeof toast==='function')toast('🆘 En Bernat torna a la via',2.6,1);
  });
  document.body.appendChild(b);
  setInterval(function(){
    b.style.display=(typeof G!=='undefined'&&G.started)?'block':'none';
    if(typeof G==='undefined'||!G.started)return;
    /* si en Bernat és dins un bloquejador, surt cap a la via */
    if(typeof staticBlockers!=='undefined'){
      staticBlockers.forEach(function(r){
        if(G.px>r.x0&&G.px<r.x1&&G.pz>r.z0&&G.pz<r.z1)G.px=0;
      });
    }
    /* càmera mai enganxada a una paret: a prop d'en Bernat */
    if(typeof camera!=='undefined'&&G.pz<10){
      var dx=camera.position.x-G.px, dz=camera.position.z-G.pz;
      var d=Math.hypot(dx,dz);
      if(d>6){ camera.position.x=G.px+dx/d*6; camera.position.z=G.pz+dz/d*6; }
      if(Math.abs(camera.position.x)>3.8)camera.position.x=Math.sign(camera.position.x)*3.8;
    }
  },120);
})();
