/* ================= FANALETS QUE DIUEN SI POTS PASSAR (v19) =================
   Demanat per l'usuari: els fanalets dels passadissos s'encenen en arreglar un
   quadre elèctric. El camí és encès fins al primer quadre que falta; el tros que
   ve després és fosc fins que s'arregla. Els de cada porta, quan la porta s'obre.
   L'estat surt sempre de cablePoints: no cal desar res a part. */
var TUNING_FANALET={apagat:0x2b2721, brillant:1, halo:2.8, haloLluny:42, ona:15, maxim:2.4};
(function fanalets(){
  /* a cada porta, dos fanalets penjats de la biga */
  gates.forEach(function(g,i){ var y=FY(g.z);
    [-2.4,2.4].forEach(function(x){ var z=g.z+0.75, ly=y+3.35;
      caixaF(0.06,0.06,0.8,0x2a2c30,x,y+4.85,g.z+0.45); posa(GEO.cil,0x2a2c30,x,y+4.3,z,{sx:0.02,sy:1.1,sz:0.02}); posa(GEO.con,0x2f4038,x,ly+0.36,z,{sx:0.3,sy:0.2,sz:0.3}); posa(GEO.cil,0x2a2c30,x,ly-0.29,z,{sx:0.18,sy:0.07,sz:0.18});
      var f=nouFanalet(x,ly,z,0xffa63c,null,0,1.75); f.porta=i+1;
      zonesLlum.push({x:x*0.8,y:ly-0.2,z:z+0.5,color:f.color,i:11,d:12,flama:true,fan:f}); }); });

  /* de quin quadre depèn cada un: el que es troba just abans fent camí */
  CIRCUITS.forEach(function(C){
    var qi=-1, ql=0; cablePoints.forEach(function(cp,i){ if(cirDe(cp.x,cp.z)!==C.i)return; qi=i; var d=1e9; C.S.forEach(function(q){ var e=Math.hypot(q.x-cp.x,q.z-cp.z); if(e<d){d=e;ql=q.l;} }); });
    var abans=qi>0&&cablePoints[qi-1].floor===cablePoints[qi].floor?cablePoints[qi-1]:null;
    FANALETS.forEach(function(f){ if(f.C===C)f.cp=qi<0?null:f.l>ql+1?cablePoints[qi]:abans; });
  });
  function toca(f){ return f.porta?floorCables(f.porta).every(function(c){return c.done;}):!f.cp||f.cp.done; }

  var geo=new THREE.CylinderGeometry(1,1,1,8), fosc=new THREE.Color(TUNING_FANALET.apagat);
  function pinta(f,p){ f.p=p; f.m.material.color.copy(fosc).lerp(f.viu,p); }
  /* el resplendor de tots, en un sol dibuix; de lluny s'esvaeix perquè no es vegi a través de la roca que no es dibuixa */
  var c=document.createElement('canvas'); c.width=c.height=64; var g=c.getContext('2d'), r=g.createRadialGradient(32,32,1,32,32,32); r.addColorStop(0,'rgba(255,255,255,.95)'); r.addColorStop(0.25,'rgba(255,255,255,.42)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64);
  var hg=new THREE.BufferGeometry(), P=new Float32Array(FANALETS.length*3), K=new Float32Array(FANALETS.length*3), ultim=-1;
  FANALETS.forEach(function(f,i){ var q=zonesLlum.filter(function(z){return z.fan===f;})[0]||f; P[i*3]=(q.x+f.x)/2; P[i*3+1]=f.y; P[i*3+2]=(q.z+f.z)/2; });   /* una mica cap al passadís: la paret no el talla */ hg.setAttribute('position',new THREE.BufferAttribute(P,3)); hg.setAttribute('color',new THREE.BufferAttribute(K,3));
  var halo=new THREE.Points(hg,new THREE.PointsMaterial({size:TUNING_FANALET.halo,map:new THREE.CanvasTexture(c),vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false})); halo.frustumCulled=false; halo.userData.mobil=true; scene.add(halo);
  function resplendor(){
    var cb=cirDe(G.px,G.pz); FANALETS.forEach(function(f,i){ var d=Math.hypot(f.x-G.px,f.z-G.pz), ci=f.C?f.C.i:-1, a=f.p*Math.max(0,Math.min(1,(TUNING_FANALET.haloLluny-d)/16))*(ci===cb||d<22?0.6:0);
      K[i*3]=f.viu.r*a; K[i*3+1]=f.viu.g*a; K[i*3+2]=f.viu.b*a; }); hg.attributes.color.needsUpdate=true;
  }
  FANALETS.forEach(function(f){
    f.viu=new THREE.Color(f.color).multiplyScalar(TUNING_FANALET.brillant);
    f.m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:TUNING_FANALET.apagat})); f.m.position.set(f.x,f.y,f.z); f.m.scale.set(0.09*f.mida,0.28*f.mida,0.09*f.mida); f.m.userData.mobil=true; scene.add(f.m);
    f.ences=toca(f); f.t=f.ences?1:0; pinta(f,f.t);
  });
  updateWorld=(function(_u){ return function(dt){ _u(dt);
    zoneLights[0].on=true;   /* el de l'entrada no depèn de cap quadre */
    FANALETS.forEach(function(f){
      var e=toca(f); if(e!==f.ences){ f.ences=e; f.espera=e?Math.min(TUNING_FANALET.maxim,Math.hypot(f.x-G.px,f.z-G.pz)/TUNING_FANALET.ona):0; }   /* s'encenen un darrere l'altre, del quadre enllà */
      if(f.espera>0){ f.espera-=dt; return; }
      var o=e?1:0; if(f.t===o)return;
      f.t+=(o-f.t)*Math.min(1,dt*7); if(Math.abs(f.t-o)<0.01)f.t=o; pinta(f,f.t*(e&&f.t<0.9&&Math.random()<0.35?0.3:1));
    });
    if(elapsed-ultim>0.05||elapsed<ultim){ ultim=elapsed; resplendor(); }
  }; })(updateWorld);
})();
