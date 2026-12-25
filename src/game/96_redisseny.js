/* ================= REDISSENY v3.8 =================
   Peticions de Marçal: tutorial i indicadors als quadres;
   esvorancs clars amb punt de control i pampallugues; vies desallotjades;
   menjar i beure junts en prestatge; avís als quadres com al mirador;
   vagoneta estilitzada i buida. */
(function redisseny(){
  /* 2. Indicadors als quadres elèctrics: anella polsant + ⚡ flotant */
  function textSprite(txt,color){
    var c=document.createElement('canvas'); c.width=c.height=128;
    var g=c.getContext('2d'); g.font='92px sans-serif';
    g.textAlign='center'; g.textBaseline='middle';
    g.shadowColor=color||'#ffd23f'; g.shadowBlur=18;
    g.fillText(txt,64,68);
    var sp=new THREE.Sprite(new THREE.SpriteMaterial({
      map:new THREE.CanvasTexture(c),transparent:true,depthTest:false}));
    sp.scale.set(0.85,0.85,1); return sp;
  }
  var cableMarks=[];
  cablePoints.forEach(function(cp){
    var ring=new THREE.Mesh(new THREE.RingGeometry(0.55,0.72,28),
      new THREE.MeshBasicMaterial({color:0xffd23f,transparent:true,opacity:0.85,side:THREE.DoubleSide}));
    ring.rotation.x=-Math.PI/2;
    ring.position.set(cp.x,cp.y+0.06,cp.z); scene.add(ring);
    var bolt=textSprite('⚡'); bolt.position.set(cp.x,cp.y+2.9,cp.z); scene.add(bolt);
    cableMarks.push({cp:cp,ring:ring,bolt:bolt});
  });
  /* Avís com el del mirador quan ets a prop d'un quadre */
  var avis=document.createElement('div');
  avis.style.cssText='position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top,0px));'
    +'transform:translateX(-50%);z-index:8;display:none;padding:6px 14px;font-size:12.5px;font-weight:800;'
    +'color:rgba(28,20,8,.92);background:rgba(255,210,90,.8);border:1px solid rgba(255,242,176,.8);border-radius:999px;'
    +'box-shadow:0 4px 12px rgba(0,0,0,.35);pointer-events:none;white-space:nowrap;max-width:92vw';
  avis.textContent='⚡ QUADRE ELÈCTRIC · prem REPARA';
  document.body.appendChild(avis);

  /* 3. Esvorancs redissenyats: vora clara ratllada, interior més clar, ⚠ */
  pits.forEach(function(p){
    var y=FY((p.z0+p.z1)/2), w=p.x1-p.x0, d=p.z0-p.z1;
    var inner=box(w-0.15,0.05,d-0.15,
      new THREE.MeshStandardMaterial({color:0x4a3a28,roughness:1,emissive:0x2a1c0c,emissiveIntensity:0.7}),
      (p.x0+p.x1)/2,y-0.55,(p.z0+p.z1)/2);
    inner.castShadow=false;
    var stripeM=new THREE.MeshBasicMaterial({color:0xffd23f});
    var darkM=new THREE.MeshBasicMaterial({color:0x1c1408});
    for(var i=0;i<Math.floor(w/0.45);i++){
      box(0.42,0.07,0.3,i%2?darkM:stripeM,p.x0+0.25+i*0.45,y+0.05,p.z0+0.12);
      box(0.42,0.07,0.3,i%2?stripeM:darkM,p.x0+0.25+i*0.45,y+0.05,p.z1-0.12);
    }
    var warn=textSprite('⚠️','#ff9a2e');
    warn.position.set((p.x0+p.x1)/2,y+1.5,p.z0+0.4); scene.add(warn);
  });

  /* 4. Menjar i beure junts, sobre un tauló-prestatge en una roca;
        i les vies desallotjades: res no les ocupa. */
  var shelfSpots=[[-3.9,-14],[-3.9,-33.4],[-3.9,-52],[3.9,-74],[-3.9,-96],[3.9,-128],[-3.9,-160],[3.9,-188]];
  var pairs=[];
  pickups.forEach(function(p){
    if(p.kind==='water'||p.kind==='can')pairs.push(p);
  });
  shelfSpots.forEach(function(sp,i){
    var y=FY(sp[1]);
    var rock=new THREE.Mesh(new THREE.DodecahedronGeometry(0.85,0),
      new THREE.MeshStandardMaterial({color:0x5a6a72,roughness:1,flatShading:true}));
    rock.position.set(sp[0],y+0.35,sp[1]); rock.scale.y=0.85; rock.castShadow=true; scene.add(rock);
    box(1.9,0.09,0.75,MAT.wood,sp[0],y+0.95,sp[1]); /* tauló-prestatge */
    var water=pairs.filter(function(p){return p.kind==='water'&&!p._shelf;})[0];
    var can=pairs.filter(function(p){return p.kind==='can'&&!p._shelf;})[0];
    if(water){ water._shelf=true; water.x=sp[0]-0.42; water.z=sp[1];
      water.g.position.set(water.x,y+1.0,water.z); }
    if(can){ can._shelf=true; can.x=sp[0]+0.42; can.z=sp[1];
      can.g.position.set(can.x,y+1.0,can.z); }
  });
  /* Cap element sobre les vies */
  pickups.forEach(function(p){
    if(Math.abs(p.x)<1.8&&p.z<6){ p.x=p.x<0?-2.6:2.6; p.g.position.x=p.x; }
  });

  /* 5. Vagoneta estilitzada i buida per dins */
  (function rebuildCart(){
    cart.g.children.slice().forEach(function(o){ cart.g.remove(o); });
    var rust=new THREE.MeshStandardMaterial({color:0x8a4a2c,roughness:0.75,metalness:0.35,flatShading:true});
    var rustD=new THREE.MeshStandardMaterial({color:0x5e3220,roughness:0.85,metalness:0.3,flatShading:true});
    var innerM=new THREE.MeshStandardMaterial({color:0x2c2018,roughness:1,side:THREE.DoubleSide});
    function panel(w,h,d,mat,x,y,z,rx,rz){
      var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
      m.position.set(x,y,z); if(rx)m.rotation.x=rx; if(rz)m.rotation.z=rz;
      m.castShadow=true; cart.g.add(m); return m;
    }
    panel(1.35,0.1,2.0,rustD,0,0.32,0);                    /* fons */
    panel(1.3,0.05,1.9,innerM,0,0.39,0);                   /* interior buit */
    panel(0.08,0.72,2.15,rust,-0.78,0.68,0,0,0.22);        /* laterals inclinats */
    panel(0.08,0.72,2.15,rust,0.78,0.68,0,0,-0.22);
    panel(1.62,0.72,0.08,rust,0,0.68,-1.08,-0.22,0);       /* testers inclinats */
    panel(1.62,0.72,0.08,rust,0,0.68,1.08,0.22,0);
    panel(1.78,0.09,0.12,rustD,0,1.06,-1.16);              /* vora */
    panel(1.78,0.09,0.12,rustD,0,1.06,1.16);
    panel(0.12,0.09,2.4,rustD,-0.88,1.06,0);
    panel(0.12,0.09,2.4,rustD,0.88,1.06,0);
    [[-0.62,-0.78],[0.62,-0.78],[-0.62,0.78],[0.62,0.78]].forEach(function(w){
      var wh=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.07,8,18),MAT.darkMetal);
      wh.rotation.y=Math.PI/2; wh.position.set(w[0],0.05,w[1]); wh.castShadow=true; cart.g.add(wh);
      var hub=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.12,10),MAT.metal);
      hub.rotation.z=Math.PI/2; hub.position.set(w[0],0.05,w[1]); cart.g.add(hub);
    });
    var lamp=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),
      new THREE.MeshStandardMaterial({color:0xffc46b,emissive:0xff9a2e,emissiveIntensity:2.2}));
    lamp.position.set(0,0.95,-1.28); cart.g.add(lamp);
  })();

  /* 7. Tutorial del principi + punt de control i pampallugues */
  var checkpoint=null, blinkT=0, tutoDone=false;
  var _start96=startGame;
  startGame=function(){
    _start96(); checkpoint={x:G.px,z:G.pz,yaw:G.yaw}; tutoDone=false;
    if(window.__senseTutorial)return;
    setTimeout(function(){ if(G.mode==='playing')
      toast('🎓 Tutorial · 1/3 · Mou-te amb el joystick circular',4,1); },600);
    setTimeout(function(){ if(G.mode==='playing')
      toast('🎓 Tutorial · 2/3 · Segueix el ⚡ del GPS fins al quadre elèctric',4.5,1); },5200);
    setTimeout(function(){ if(G.mode==='playing')
      toast('🎓 Tutorial · 3/3 · Acosta-t\'hi, prem REPARA i arregla els fils',4.5,1); },10200);
  };
  var _updateWorld96=updateWorld;
  updateWorld=function(dt){
    /* Caiguda a un esvoranc: torna al punt de control, fent pampallugues */
    if(G.mode==='playing'&&G.grounded&&!G.anim&&!inPool(G.px,G.pz)){
      for(var i=0;i<pits.length;i++){ var p=pits[i];
        var onPlank=p.plank&&G.px>=p.plank.x0&&G.px<=p.plank.x1;
        if(!onPlank&&G.px>p.x0&&G.px<p.x1&&G.pz<p.z0&&G.pz>p.z1){
          if(checkpoint){ G.px=checkpoint.x; G.pz=checkpoint.z; G.yaw=checkpoint.yaw; }
          else { G.pz=p.z0+2; }
          G.py=groundY(G.px,G.pz); G.vy=0; blinkT=2.2;
          burst(G.px,G.py+0.4,G.pz,0xffd23f,12,2.5,0.4,5);
          if(typeof story==='function')
            story('En Bernat','Compte amb els esvorancs!',
              'He caigut… torno a l\'últim punt segur. Cal evitar els esvorancs: vora groga i negra, i creuar pels taulons.',4.5);
          break;
        }
      }
    }
    _updateWorld96(dt);
    /* Punt de control: l'últim lloc segur trepitjat */
    if(G.mode==='playing'&&G.grounded&&!G.anim&&Math.abs(G.px)>0.01){
      var safe=true;
      for(var j=0;j<pits.length;j++){ var q=pits[j];
        if(G.px>q.x0-0.6&&G.px<q.x1+0.6&&G.pz<q.z0+0.6&&G.pz>q.z1-0.6)safe=false;
      }
      if(safe&&(!checkpoint||G.pz<checkpoint.z-3))
        checkpoint={x:G.px,z:G.pz,yaw:G.yaw};
    }
    /* Pampallugues en reaparèixer */
    if(blinkT>0){ blinkT-=dt;
      player.visible=Math.floor(blinkT*8)%2===0;
      if(blinkT<=0)player.visible=true;
    }
    /* Indicadors de quadre: polsen i s'apaguen en reparar */
    var t=performance.now()*0.004, nearPanel=false;
    cableMarks.forEach(function(m){
      var on=!m.cp.done;
      m.ring.visible=on; m.bolt.visible=on;
      if(on){
        var s=1+Math.sin(t)*0.18; m.ring.scale.set(s,s,1);
        m.bolt.position.y=m.cp.y+2.9+Math.sin(t*1.4)*0.12;
        if(Math.hypot(G.px-m.cp.x,G.pz-m.cp.z)<3.2)nearPanel=true;
      }
    });
    /* Avís de menjar i beure al primer galeria, com als quadres i al mirador */
    var nearFood=false;
    if(floorAt(G.pz).n===1){
      shelfSpots.forEach(function(sp){
        if(sp[1]>-38&&Math.hypot(G.px-sp[0],G.pz-sp[1])<3.4)nearFood=true;
      });
    }
    if(nearPanel&&G.mode==='playing'){
      avis.textContent='⚡ QUADRE ELÈCTRIC · prem REPARA';
      avis.style.display='block';
    }else if(nearFood&&G.mode==='playing'){
      avis.textContent='💧🥫 MENJAR I BEURE · passa-hi a sobre';
      avis.style.display='block';
    }else avis.style.display='none';
    /* En Bernat assegut dins la vagoneta durant el recorregut */
    if(G.anim&&G.anim.type==='cart'){
      legL.rotation.x=-1.45; legR.rotation.x=-1.45;
      if(BERNAT.armL)BERNAT.armL.rotation.x=-0.7;
      if(BERNAT.armR)BERNAT.armR.rotation.x=-0.7;
      player.position.y=G.py-0.28;
    }
  };
})();

