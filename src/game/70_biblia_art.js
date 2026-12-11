/* =====================================================================
   BÍBLIA D'ART APLICADA (2026-12-11, referències de Marçal)
   Paleta: roca pissarra freda, focus àmbar càlid, bioluminescència
   cian, interactius grocs. Fotos reals: teulada vermella del centre
   centre d\'interpretació, tanques de fusta, herba, marcs de fusta al túnel,
   vagonetes rovellades amb pedres, murs de pedra seca.
   Resum escrit a REFERENCIES.md. Només visual.
   ===================================================================== */
(function bibliaArt(){
  /* Paleta per rols */
  if(!/[?&]estetica=/.test(location.search)){
    scene.background=new THREE.Color(0x16202b);
    if(scene.fog){ scene.fog.color.set(0x1b2836); }
    renderer.toneMappingExposure=1.42;
    scene.traverse(function(o){
      if(o.isAmbientLight){ o.color.set(0xbdd2e8); o.intensity=1.25; }
      else if(o.isHemisphereLight){ o.color.set(0xa8c4de); o.groundColor.set(0x3a4656); o.intensity=1.0; }
    });
    if(typeof headLamp!=='undefined'&&headLamp)headLamp.intensity=3.1;
    MAT.rock.color.set(0x93a9bc);       /* calcària pissarra freda */
    MAT.floor.color.set(0x8494a2);
    MAT.wood.color.set(0x8a5a30);       /* fusta càlida */
    MAT.water.color.set(0x1e7f9e);      /* aigua cian */
    MAT.water.emissive.set(0x0a4a5e); MAT.water.emissiveIntensity=0.85;
  }
  var grass=new THREE.MeshStandardMaterial({color:0x5d8a3c,roughness:1,flatShading:true});
  var grass2=new THREE.MeshStandardMaterial({color:0x6f9c46,roughness:1,flatShading:true});
  var gravel=new THREE.MeshStandardMaterial({color:0x9a938a,roughness:1,flatShading:true});
  var fenceM=new THREE.MeshStandardMaterial({color:0x6e4a2a,roughness:0.9,flatShading:true});
  var stoneM=new THREE.MeshStandardMaterial({color:0x8d9299,roughness:1,flatShading:true});
  var tileM=new THREE.MeshStandardMaterial({color:0xc7502e,roughness:0.8,flatShading:true});
  var rustM=new THREE.MeshStandardMaterial({color:0x9a4a26,roughness:0.75,metalness:0.35,flatShading:true});

  /* Ruta d'entrada com a les fotos: herba als costats, grava al centre */
  box(3.4,0.06,104,grass,-3.6,0.03,59).castShadow=false;
  box(3.4,0.06,104,grass2,3.6,0.03,59).castShadow=false;
  box(3.6,0.05,104,gravel,0,0.025,59).castShadow=false;
  /* Tanques de fusta marró a banda i banda (fora del túnel) */
  [-4.55,4.55].forEach(function(x){
    [[108,48],[24,8]].forEach(function(seg){
      for(var z=seg[0];z>=seg[1];z-=4)box(0.12,1.05,0.12,fenceM,x,0.52,z);
      [0.55,0.95].forEach(function(y){
        box(0.07,0.09,seg[0]-seg[1],fenceM,x,y,(seg[0]+seg[1])/2).castShadow=false;
      });
    });
  });
  /* Murs de pedra seca en trams de la ruta */
  [[-4.7,92,14],[4.7,72,12],[-4.7,56,10],[4.7,16,8]].forEach(function(w){
    box(0.55,0.85,w[2],stoneM,w[0],0.42,w[1]);
    for(var z=w[1]-w[2]/2+1;z<w[1]+w[2]/2;z+=1.6){
      var st=new THREE.Mesh(new THREE.DodecahedronGeometry(0.3,0),stoneM);
      st.position.set(w[0],0.95,z); st.rotation.set(z,z*2,0); scene.add(st);
    }
  });
  /* Centre d\'interpretació: pedra i teulada de teula vermella */
  box(3.35,2.45,4.35,stoneM,3.3,1.22,82);
  var roof=box(3.1,3.1,4.7,tileM,3.3,3.2,82); roof.rotation.z=0.785; roof.scale.y=0.42;
  box(0.14,1.7,1.0,MAT.woodDark,1.6,0.85,82);
  /* Marcs de fusta del túnel d'entrada, com a les fotos */
  function timberFrame(z,y,w){
    box(0.34,5.2,0.34,MAT.woodDark,-w/2,y+2.6,z);
    box(0.34,5.2,0.34,MAT.woodDark,w/2,y+2.6,z);
    box(w+0.5,0.38,0.38,MAT.woodDark,0,y+5.15,z);
    box(w+0.2,0.22,0.24,MAT.wood,0,y+4.75,z);
  }
  for(var tz=43;tz>=27;tz-=3.2)timberFrame(tz,0,5.1);
  /* Marcs i llums càlides alternes (zebra) a les galeries dels 5 pisos */
  var lampM=new THREE.MeshStandardMaterial({color:0xffd98a,emissive:0xffb84d,emissiveIntensity:2.2});
  var n=0;
  FLOOR_INFO.forEach(function(f){
    for(var z=f.z0-8;z>f.z1+4;z-=13){
      timberFrame(z,FY(z),9.6);
      if(n%2===0){
        var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.14,8,6),lampM);
        lamp.position.set(4.55,FY(z)+4.3,z); scene.add(lamp);
        var pl=new THREE.PointLight(0xffb84d,0.85,17,1.6);
        pl.position.copy(lamp.position); scene.add(pl);
      }
      n++;
    }
  });
  /* Vagonetes rovellades carregades de pedres a la zona de la mina */
  function rustyCart(x,z,rot){
    var g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=rot; scene.add(g);
    box(1.6,0.7,2.2,rustM,0,0.62,0,g);
    box(1.75,0.14,2.35,rustM,0,1.0,0,g);
    for(var i=0;i<9;i++){
      var r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.2+Math.random()*0.14,0),stoneM);
      r.position.set((Math.random()-0.5)*1.1,1.08+Math.random()*0.15,(Math.random()-0.5)*1.7);
      r.rotation.set(i,i*2,i*3); g.add(r);
    }
    [[-0.68,-0.72],[0.68,-0.72],[-0.68,0.72],[0.68,0.72]].forEach(function(w){
      var wh=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.27,0.1,12),MAT.darkMetal);
      wh.rotation.z=Math.PI/2; wh.position.set(w[0],0.27,w[1]); g.add(wh);
    });
  }
  rustyCart(-3.5,17.5,0.12); rustyCart(3.55,12.5,-0.08);
  /* Bioluminescència cian: flors i cristalls a les parets dels pisos */
  var flowerM=new THREE.MeshStandardMaterial({color:0x39f2d8,emissive:0x14c8b0,emissiveIntensity:1.9,flatShading:true});
  var crystalM=new THREE.MeshStandardMaterial({color:0x54e0ff,emissive:0x1899c8,emissiveIntensity:1.6,flatShading:true});
  var flowers=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.13,0),flowerM,260);
  var crystals=new THREE.InstancedMesh(new THREE.ConeGeometry(0.16,0.65,5),crystalM,140);
  var m4=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler(), v=new THREE.Vector3(), sc=new THREE.Vector3();
  function place(inst,i){
    var z=4-Math.random()*208, side=Math.random()<0.5?-1:1;
    var x=side*(4.95+Math.random()*0.2), y=FY(z)+0.3+Math.random()*1.9;
    e.set(Math.random()*3,Math.random()*3,Math.random()*3); q.setFromEuler(e);
    var s=0.7+Math.random()*1.1; sc.set(s,s,s); v.set(x,y,z);
    m4.compose(v,q,sc); inst.setMatrixAt(i,m4);
  }
  for(var i=0;i<260;i++)place(flowers,i);
  for(var j=0;j<140;j++)place(crystals,j);
  scene.add(flowers); scene.add(crystals);
})();

/* Configuració de lluminositat: gradua la foscor al gust (es guarda) */
(function lluminositat(){
  var css=document.createElement('style');
  css.textContent='#llumRow2{display:flex;align-items:center;gap:6px;margin-top:4px;font-size:11px;color:#ffe9b0}'+
    '#llumSlider{flex:1;pointer-events:auto;accent-color:#ffd23f;min-width:70px}'+
    '#llumVal{font-variant-numeric:tabular-nums;min-width:38px;text-align:right}';
  document.head.appendChild(css);
  var pill=document.getElementById('hudPill'); if(!pill)return;
  var row=document.createElement('div'); row.id='llumRow2';
  row.innerHTML='<span>☀️ Llum</span>';
  var slider=document.createElement('input');
  slider.id='llumSlider'; slider.type='range'; slider.min=50; slider.max=210; slider.step=5;
  slider.setAttribute('aria-label','Lluminositat');
  var val=document.createElement('span'); val.id='llumVal';
  row.appendChild(slider); row.appendChild(val); pill.appendChild(row);
  var bases=[];
  scene.traverse(function(o){
    if(o.isAmbientLight||o.isHemisphereLight)bases.push({o:o,i:o.intensity});
  });
  var lampBase=(typeof headLamp!=='undefined'&&headLamp)?headLamp.intensity:0;
  function aplica(pct){
    var k=pct/100;
    renderer.toneMappingExposure=1.42*k;
    bases.forEach(function(b){ b.o.intensity=b.i*(0.45+0.55*k); });
    if(lampBase)headLamp.intensity=lampBase*(0.7+0.3*k);
    val.textContent=pct+'%';
    try{ localStorage.setItem('mina.llum',String(pct)); }catch(e){}
  }
  var inicial=parseInt(localStorage.getItem('mina.llum')||'120',10);
  if(!(inicial>=50&&inicial<=210))inicial=120;
  slider.value=inicial; aplica(inicial);
  slider.addEventListener('input',function(){ aplica(parseInt(slider.value,10)); });
  slider.addEventListener('pointerdown',function(e){ e.stopPropagation(); });
})();
