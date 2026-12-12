/* ================= REDISSENY v3.8 =================
   Peticions de Marçal: fora dianes; tutorial i indicadors als quadres;
   esvorancs clars amb punt de control i pampallugues; vies desallotjades;
   menjar i beure junts en prestatge; avís als quadres com al mirador;
   vagoneta estilitzada i buida; tir amb arc només a partir de la galeria. */
(function redisseny(){
  /* 1. Fora les dianes de pràctica: no feien res */
  if(typeof practiceTargets!=='undefined')
    practiceTargets.forEach(function(t){ scene.remove(t.g); });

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
    ring.position.set(cp.x,FY(cp.z)+0.06,cp.z); scene.add(ring);
    var bolt=textSprite('⚡'); bolt.position.set(cp.x,FY(cp.z)+2.9,cp.z); scene.add(bolt);
    cableMarks.push({cp:cp,ring:ring,bolt:bolt});
  });
  /* Avís com el del mirador quan ets a prop d'un quadre */
  var avis=document.createElement('div');
  avis.style.cssText='position:fixed;left:50%;top:calc(8px + env(safe-area-inset-top,0px));'
    +'transform:translateX(-50%);z-index:8;display:none;padding:6px 14px;font-size:12.5px;font-weight:800;'
    +'color:rgba(28,20,8,.92);background:rgba(255,210,90,.8);border:1px solid rgba(255,242,176,.8);border-radius:999px;'
    +'box-shadow:0 4px 12px rgba(0,0,0,.35);pointer-events:none;white-space:nowrap;max-width:92vw';
  avis.textContent='⚡ QUADRE ELÈCTRIC · mantén premut REPARA';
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
  var shelfSpots=[[-3.9,-14],[3.9,-31],[-3.9,-52],[3.9,-74],[-3.9,-96],[3.9,-128],[-3.9,-160],[3.9,-188]];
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

  /* 6. Tir amb arc: de moment fora de la galeria; torna a partir de la galeria */
  var btnShoot=document.getElementById('btnShoot');
  var _tryShoot96=tryShoot;
  tryShoot=function(){
    if(floorAt(G.pz).n<2){
      if(typeof story==='function'&&!G._arcHint){ G._arcHint=true;
        story('En Bernat','Encara no','La fona la faré servir més avall. Aquí, primer, els cables.',3.5); }
      return;
    }
    _tryShoot96();
  };

  /* 7. Tutorial del principi + punt de control i pampallugues */
  var checkpoint=null, blinkT=0, tutoDone=false;
  var _start96=startGame;
  startGame=function(){
    _start96(); checkpoint={x:G.px,z:G.pz,yaw:G.yaw}; tutoDone=false;
    setTimeout(function(){ if(G.mode==='playing')
      toast('🎓 Tutorial · 1/3 · Mou-te amb el joystick circular',4,1); },600);
    setTimeout(function(){ if(G.mode==='playing')
      toast('🎓 Tutorial · 2/3 · Segueix el ⚡ del GPS fins al quadre elèctric',4.5,1); },5200);
    setTimeout(function(){ if(G.mode==='playing')
      toast('🎓 Tutorial · 3/3 · Acosta-t\'hi i mantén premut REPARA fins al final',4.5,1); },10200);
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
        m.bolt.position.y=FY(m.cp.z)+2.9+Math.sin(t*1.4)*0.12;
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
      avis.textContent='⚡ QUADRE ELÈCTRIC · mantén premut REPARA';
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
    /* Botó de fona amagat a la galeria */
    if(btnShoot)btnShoot.style.display=(floorAt(G.pz).n<2)?'none':'';
  };
})();

/* Mapa global com a planta de galeries en vista lateral 2D:
   superfície a dalt, les galeries apilats a sota com un tall de la muntanya.
   El galeria actual brilla, els visitats es veuen, els no començats foscos. */
(function mapaLateral(){
  var galeries=[
    {n:0,nom:'SUPERFÍCIE',z0:112,z1:6,icon:'🏔️'},
    {n:1,nom:'La galeria de la boca',z0:6,z1:-38,icon:'⚡'},
    {n:2,nom:'Les trinxeres',z0:-38,z1:-80,icon:'⚠️'},
    {n:3,nom:'Els túnels dels antics',z0:-80,z1:-122,icon:'🗝️'},
    {n:4,nom:'La galeria inundada',z0:-122,z1:-164,icon:'💧'},
    {n:5,nom:'Cambra del transformador',z0:-164,z1:-208,icon:'🔌'}
  ];
  window.drawBigMap=function(){
    var cv=document.getElementById('bigMapCanvas');
    var r=cv.getBoundingClientRect();
    if(cv.width!==Math.round(r.width*2)){ cv.width=Math.round(r.width*2); cv.height=Math.round(r.height*2); }
    var W=cv.width,H=cv.height,g=cv.getContext('2d');
    var actual=floorAt(G.pz).n;
    var maxPis=parseInt(localStorage.getItem('mina.zonaMax')||'0',10);
    if(actual>maxPis){ maxPis=actual; localStorage.setItem('mina.zonaMax',String(maxPis)); }
    g.clearRect(0,0,W,H);
    /* Cel i muntanya en tall lateral */
    var sky=g.createLinearGradient(0,0,0,H*0.3);
    sky.addColorStop(0,'#7db8dd'); sky.addColorStop(1,'#dceefb');
    g.fillStyle=sky; g.fillRect(0,0,W,H*0.24);
    g.fillStyle='#3d4a55';
    g.beginPath(); g.moveTo(0,H); g.lineTo(0,H*0.24);
    g.lineTo(W*0.22,H*0.10); g.lineTo(W*0.42,H*0.20); g.lineTo(W*0.62,H*0.08);
    g.lineTo(W*0.82,H*0.19); g.lineTo(W,H*0.24); g.lineTo(W,H); g.closePath(); g.fill();
    g.fillStyle='#f4f8fb';
    g.beginPath(); g.moveTo(W*0.17,H*0.145); g.lineTo(W*0.22,H*0.10); g.lineTo(W*0.27,H*0.145);
    g.lineTo(W*0.235,H*0.13); g.lineTo(W*0.22,H*0.155); g.lineTo(W*0.205,H*0.13); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(W*0.57,H*0.125); g.lineTo(W*0.62,H*0.08); g.lineTo(W*0.67,H*0.125);
    g.lineTo(W*0.635,H*0.11); g.lineTo(W*0.62,H*0.135); g.lineTo(W*0.605,H*0.11); g.closePath(); g.fill();
    var x0=W*0.07,x1=W*0.93,top=H*0.26,rowH=(H*0.68)/6;
    galeries.forEach(function(p,i){
      var y=top+i*rowH, visitat=p.n<=maxPis, esActual=p.n===actual;
      /* Galeria de la galeria */
      g.fillStyle=esActual?'rgba(255,210,90,.92)':(visitat?'rgba(232,214,170,.55)':'rgba(20,24,30,.82)');
      var gy=y+rowH*0.34, gh=rowH*0.4;
      /* Circuit en S: el túnel serpenteja, entra per un cantó i surt per l'altre */
      g.strokeStyle=g.fillStyle; g.lineWidth=gh; g.lineCap='round'; g.lineJoin='round';
      g.beginPath();
      for(var sx=0;sx<=40;sx++){
        var t=sx/40, px=x0+(x1-x0)*t;
        var py=gy+gh/2+Math.sin(t*Math.PI*3+(i%2)*Math.PI)*gh*0.85;
        if(sx===0)g.moveTo(px,py); else g.lineTo(px,py);
      }
      g.stroke();
      if(esActual){ g.strokeStyle='rgba(255,242,176,.5)'; g.lineWidth=5; g.stroke(); }
      /* Pou que connecta amb el galeria de sota */
      if(i<5){ g.fillStyle=visitat?'rgba(232,214,170,.55)':'rgba(20,24,30,.82)';
        g.fillRect(x1-26,gy+gh,20,rowH*0.62); }
      /* Nom i estat */
      g.textAlign='left'; g.fillStyle=visitat?'#ffe9b0':'rgba(200,210,220,.45)';
      g.font='bold '+Math.max(24,rowH*0.3)+'px sans-serif';
      g.fillText(p.icon+' '+p.nom+(esActual?'  ← ETS AQUÍ':(visitat?'':'  · encara no')),x0,y+rowH*0.28);
      function ZX(z){ return x0+(p.z0-z)/(p.z0-p.z1)*(x1-x0); }
      {
        /* Interruptors de la galeria, sempre indicats: vermell pendent, verd fet */
        cablePoints.filter(function(c){return c.floor===p.n;}).forEach(function(c){
          g.fillStyle=c.done?'#51ff7a':'#ff5540';
          g.beginPath(); g.arc(ZX(c.z),gy+gh/2,Math.max(11,rowH*0.15),0,7); g.fill();
          g.fillStyle='#23160a'; g.textAlign='center';
          g.font='bold '+Math.max(17,rowH*0.22)+'px sans-serif';
          g.fillText('⚡',ZX(c.z),gy+gh/2+7);
        });
        /* Portes */
        gates.forEach(function(gt){
          if(gt.z<=p.z0&&gt.z>p.z1){
            g.fillStyle=gt.open?'#51ff7a':'#ff5540';
            g.fillRect(ZX(gt.z)-4,gy-4,8,gh+8);
          }
        });
        /* Marques 📌 */
        g.font='bold '+Math.max(22,rowH*0.3)+'px sans-serif'; g.textAlign='center';
        mapMarks.forEach(function(m){
          if(m.z<=p.z0&&m.z>p.z1)g.fillText('📌',ZX(m.z),gy-6);
        });
      }
      if(!visitat){
        g.fillStyle='rgba(200,210,220,.5)'; g.textAlign='center';
        g.font='bold '+Math.max(26,rowH*0.36)+'px sans-serif';
        g.fillText('? ? ?',W/2,gy+gh/2+10);
      }
      /* Ascensor de subministraments (galeria de la boca) */
      if(p.n===1&&typeof elevator!=='undefined'){
        var ex=ZX(elevator.z);
        g.font='bold '+Math.max(22,rowH*0.3)+'px sans-serif'; g.textAlign='center';
        g.fillText('🛗',ex,gy-8);
        g.fillStyle='#ffe9b0'; g.font='bold '+Math.max(15,rowH*0.17)+'px sans-serif';
        g.fillText(elevator.repaired?'Ascensor ✓':'Ascensor',ex,gy+gh+22);
      }
      /* En Bernat */
      if(esActual){
        var bx=ZX(Math.max(p.z1,Math.min(p.z0,G.pz)));
        g.fillStyle='#fff'; g.strokeStyle='#23160a'; g.lineWidth=3;
        g.beginPath(); g.arc(bx,gy+gh/2,Math.max(14,rowH*0.19),0,7); g.fill(); g.stroke();
        g.font='bold '+Math.max(20,rowH*0.27)+'px sans-serif'; g.textAlign='center';
        g.fillText('⛏️',bx,gy+gh/2+8);
      }
    });
    /* Progrés global */
    var fets=cablePoints.filter(function(c){return c.done;}).length;
    g.fillStyle='#ffe9b0'; g.textAlign='center';
    g.font='bold '+Math.max(24,H*0.03)+'px sans-serif';
    g.fillText('🔴 interruptor pendent · 🟢 reparat · 🛗 ascensor · Cables '+fets+'/'+cablePoints.length,W/2,H-18);
  };
})();
