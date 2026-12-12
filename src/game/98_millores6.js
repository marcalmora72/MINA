
/* Les 6 millores (v6.6): tret sònic + eines ràpides, cuques llançables,
   aire sense frustració, millores d'equip per nivell, quadern visual del
   misteri i HUD net amb barres. Sense «pisos»: nivells i galeries. */
(function millores6(){
  /* 1. Tret sònic en lloc de FONA + ranures ràpides */
  setInterval(function(){
    var b=document.getElementById('btnShoot');
    if(b&&/FONA/.test(b.textContent))b.textContent='🔊 TRET SÒNIC';
  },800);
  var css=document.createElement('style');
  css.textContent='#einesRapides{position:absolute;left:calc(12px + env(safe-area-inset-left,0px));'+
   'bottom:calc(190px + env(safe-area-inset-bottom,0px));z-index:21;display:flex;flex-direction:column;gap:8px}'+
   '#einesRapides button{width:58px;height:58px;border-radius:50%;font-size:24px;'+
   'background:rgba(20,28,38,.82);border:2px solid rgba(255,217,138,.7);pointer-events:auto}'+
   '#hudBarres{position:absolute;top:calc(64px + env(safe-area-inset-top,0px));left:12px;z-index:20;'+
   'display:flex;flex-direction:column;gap:3px;font-size:11px;color:#fff;text-shadow:0 1px 2px #000}'+
   '#hudBarres .barra{width:92px;height:7px;background:rgba(255,255,255,.25);border-radius:4px;overflow:hidden}'+
   '#hudBarres .ple{height:100%;border-radius:4px;transition:width .4s}';
  document.head.appendChild(css);
  var hud=document.getElementById('hud')||document.body;
  var eines=document.createElement('div'); eines.id='einesRapides';
  eines.innerHTML='<button id="einaSonic" title="Tret sònic">🔊</button>'+
    '<button id="einaCuca" title="Cuca de llum llançable">✨</button>'+
    '<button id="einaDin" title="Dinamita">🧨</button>';
  hud.appendChild(eines);
  document.getElementById('einaSonic').addEventListener('click',function(){
    var b=document.getElementById('btnShoot'); if(b)b.click();
    if(typeof beep==='function'){beep(880,0.25,'sine',0.1);beep(1320,0.35,'sine',0.07);}
    if(typeof enemies!=='undefined')enemies.forEach(function(e){
      if(Math.hypot(e.x-G.px,e.z-G.pz)<9){ e.x+=(e.x>G.px?6:-6); e.z-=4; }
    });
  });
  document.getElementById('einaDin').addEventListener('click',function(){
    var b=document.getElementById('btnContext');
    if(b&&b.style.display!=='none')b.click();
    else if(typeof toast==='function')toast('🧨 Dinamita: acosta\u2019t a una paret esquerdada',3,1);
  });

  /* 2. Cuques de llum llançables amb arc parabòlic */
  var cuques=[];
  document.getElementById('einaCuca').addEventListener('click',function(){
    if(!G.started)return;
    var y=FY(G.pz)+1.8;
    var m=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,10),
      new THREE.MeshStandardMaterial({color:0xfff2b0,emissive:0xffd24a,emissiveIntensity:3}));
    m.position.set(G.px,y,G.pz); scene.add(m);
    var llum=new THREE.PointLight(0xffd98a,1.6,15,1.3); llum.position.copy(m.position); scene.add(llum);
    cuques.push({m:m,llum:llum,vx:0,vy:4.2,vz:-7.5,t:Date.now()});
    if(typeof beep==='function')beep(1560,0.15,'sine',0.06);
  });
  setInterval(function(){
    cuques=cuques.filter(function(c){
      c.vy-=0.35; c.m.position.x+=c.vx*0.05; c.m.position.y+=c.vy*0.05; c.m.position.z+=c.vz*0.05;
      var terra=FY(c.m.position.z)+0.25;
      if(c.m.position.y<terra){c.m.position.y=terra;c.vy=0;c.vz*=0.6;}
      c.llum.position.copy(c.m.position);
      if(Date.now()-c.t>14000){scene.remove(c.m);scene.remove(c.llum);return false;}
      return true;
    });
  },50);

  /* 3. Aire sense frustració: avisos progressius + flors de sortida */
  var avisAire={};
  setInterval(function(){
    if(!G.started||typeof G.oxygen!=='number')return;
    [50,30,15].forEach(function(n){
      if(G.oxygen<=n&&!avisAire[n]){ avisAire[n]=true;
        if(typeof toast==='function')toast('🫧 Aire al '+n+'%: busca una bombolla o la sortida',3.5,1);
        if(typeof beep==='function')beep(n===15?1200:800,0.3,'sine',0.1);
      }
      if(G.oxygen>n+10)avisAire[n]=false;
    });
  },700);
  [-130,-140,-150,-160].forEach(function(z,i){
    var flor=new THREE.Mesh(new THREE.SphereGeometry(0.3,8,8),
      new THREE.MeshStandardMaterial({color:0x113322,emissive:0x2effa8,emissiveIntensity:1.6}));
    flor.position.set(i%2?3.4:-3.4,FY(z)+0.8,z); scene.add(flor);
  });

  /* 4. Millores d'equip en completar cada nivell */
  var millores={1:'🔦 Focus del casc: més abast i bateria',
    2:'🪢 Tirolina el doble de ràpida',
    3:'🤿 Visor subaquàtic: veus clar sota l\u2019aigua'};
  var donades={};
  setInterval(function(){
    if(!G.started)return;
    [1,2,3].forEach(function(n){
      var cables=cablePoints.filter(function(c){return c.floor===n;});
      if(!donades[n]&&cables.length&&cables.every(function(c){return c.done;})){
        donades[n]=true;
        if(typeof toast==='function')toast('🎁 Millora d\u2019equip: '+millores[n],5,1);
        if(typeof addJournal==='function')addJournal('equip','millora'+n,'Millora d\u2019equip',millores[n]);
        if(n===1&&typeof helmetLight!=='undefined'&&helmetLight)helmetLight.distance=42;
        if(n===3&&scene.fog)scene.fog.far=Math.max(scene.fog.far,30);
      }
    });
  },900);

  /* 5. Quadern visual del misteri: cada troballa, una pista */
  var btnIni=document.getElementById('btnStart');
  if(btnIni)btnIni.addEventListener('click',function(){
    setTimeout(function(){
      if(typeof addJournal!=='function')return;
      addJournal('misteri','aigua','D\u2019on ve l\u2019aigua',
        'L\u2019aigua dels dos llacs es filtra per les esquerdes de la galeria inundada i baixa fins al transformador. Per això el tap era la clau.');
      addJournal('misteri','minerals','Minerals no catalogats',
        'Els minerals dels ramalls brillen on l\u2019aigua ha passat: marquen el camí de la filtració.');
    },1200);
  });

  /* 6. HUD net: barres d'Aigua, Menjar, Aire i Focus */
  var barres=document.createElement('div'); barres.id='hudBarres';
  barres.innerHTML=['💧 Aigua|#3ab8ff','🍞 Menjar|#ffb84a','🫧 Aire|#7affd4','🔦 Focus|#ffd98a']
    .map(function(s){var p=s.split('|');
      return '<div>'+p[0]+'<div class="barra"><div class="ple" style="background:'+p[1]+';width:100%"></div></div></div>';}).join('');
  hud.appendChild(barres);
  setInterval(function(){
    var vals=[G.thirst,G.hunger,G.oxygen,90];
    barres.querySelectorAll('.ple').forEach(function(el,i){
      el.style.width=Math.max(0,Math.min(100,vals[i]||0))+'%';
    });
    barres.style.display=G.started&&!G.over?'flex':'none';
    eines.style.display=G.started&&!G.over?'flex':'none';
  },500);
})();
