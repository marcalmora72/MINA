/* ================= PANTALLA D'INICI I ESTIL BÍBLIA D'ART (v2.9) =================
   - Sense títol «Cinc galeries cap avall»: presentació curta.
   - Ajustaments desplegables a l'inici: brillantor, so i instruccions.
   - Estil de les làmines: Bernat amb barba grisa, ulleres al casc,
     genolleres i guants marrons; arc de roca, cristalls vermells,
     flors cian en espiral, cuques de llum i cofre, com al kit de props. */

/* ---------- Pantalla d'inici ---------- */
(function pantallaInici(){
  var card=document.querySelector('#introScreen .card'); if(!card)return;
  var st=document.createElement('style');
  st.textContent=
   '#introScreen .card{background:linear-gradient(160deg,rgba(22,34,48,.94),rgba(10,18,28,.96));'
   +'border:1.5px solid rgba(120,200,230,.45);border-radius:18px;box-shadow:0 18px 50px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,190,90,.15)}'
   +'#introScreen .sub{color:#7fd8e8;letter-spacing:.22em}'
   +'#introScreen p{font-size:16px;line-height:1.5;color:#e8f2f8}'
   +'.fold{margin-top:10px;border:1px solid rgba(120,200,230,.35);border-radius:13px;background:rgba(14,26,38,.75);overflow:hidden}'
   +'.fold>button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:8px;'
   +'padding:12px 14px;background:none;border:none;color:#ffe9b0;font-size:15px;font-weight:800;letter-spacing:.06em;text-align:left;cursor:pointer}'
   +'.fold>button .chev{color:#7fd8e8;transition:transform .25s}'
   +'.fold.open>button .chev{transform:rotate(180deg)}'
   +'.fold .foldBody{display:none;padding:2px 14px 14px;color:#d8e8f2;font-size:14px;line-height:1.55}'
   +'.fold.open .foldBody{display:block}'
   +'.fold .row{display:flex;align-items:center;gap:10px;margin-top:10px}'
   +'.fold .row label{flex:none;font-weight:700;color:#ffe9b0}'
   +'.fold input[type=range]{flex:1;accent-color:#ffd23f;min-width:80px}'
   +'.fold .val{font-variant-numeric:tabular-nums;min-width:44px;text-align:right;color:#7fd8e8;font-weight:700}'
   +'.fold .tog{pointer-events:auto;padding:7px 14px;border-radius:10px;border:1px solid rgba(255,190,90,.5);'
   +'background:rgba(24,17,10,.85);color:#ffe9b0;font-weight:800;font-size:14px;cursor:pointer}'
   +'.fold ul{margin:6px 0 0;padding-left:19px}.fold li{margin:4px 0}'
   +'.fold b{color:#ffd98a}';
  document.head.appendChild(st);

  var sub=card.querySelector('.sub');
  var ver=sub?sub.textContent.split('·').pop().trim():'';
  card.innerHTML=
    '<div class="sub">Una mina de muntanya entre dos llacs · '+ver+'</div>'
    +'<p>La mina s\'ha quedat sense llum. Baixa amb en Bernat, repara els '
    +'<b>cables</b> de cada galeria i <b>investiga què ha pogut passar</b>.</p>'
    +'<p><b>Un joc que combina 3D amb plataforma 2D</b>: cada nivell canvia de càmera.</p>'
    +'<button class="bigBtn" id="btnStart">JUGA ▶</button>'
    +'<div class="fold" id="foldAjust"><button type="button">⚙️ AJUSTAMENTS <span class="chev">▾</span></button>'
    +'<div class="foldBody">'
    +'<div class="row"><label for="iniLlum">☀️ Brillantor</label>'
    +'<input id="iniLlum" type="range" min="50" max="210" step="5"><span class="val" id="iniLlumVal"></span></div>'
    +'<div class="row"><label>🔊 So i veu</label><button type="button" class="tog" id="iniSo"></button></div>'
    +'<div class="row"><label>💬 Subtítols</label><button type="button" class="tog" id="iniSub"></button></div>'
    +'</div></div>'
    +'<div class="fold" id="foldCom"><button type="button">🎮 COM ES JUGA <span class="chev">▾</span></button>'
    +'<div class="foldBody"><ul>'
    +'<li><b>◯ Joystick circular:</b> arrossega per caminar i girar.</li>'
    +'<li><b>🪨 FONA, dues premudes:</b> primera surt el punt de mira i l\'arc; apunta arrossegant; segona, tires la pedra.</li>'
    +'<li><b>REPARA:</b> acosta\'t al cable i mantén premut fins que la barra s\'ompli.</li>'
    +'<li><b>GPS:</b> toca\'l per veure el mapa gran i posar marques 📌.</li>'
    +'<li>Per <b>beure</b>, passa per sobre de les ampolles blaves 💧; per <b>menjar</b>, per sobre de les llaunes 🥫. Sense botons, només camina-hi a sobre.</li>'
    +'<li>Les criatures <b>fugen i s\'amagen</b>: espanta-les amb el sònic, sense fer-los mal.</li>'
    +'<li>Vigila <b>vida, set i gana</b>; beu i menja pel camí.</li>'
    +'</ul></div></div>';

  card.querySelectorAll('.fold>button').forEach(function(b){
    b.addEventListener('click',function(){ b.parentNode.classList.toggle('open'); });
  });

  /* Brillantor: mateix ajust que el lliscador del HUD, guardat */
  var iniLlum=document.getElementById('iniLlum'), iniVal=document.getElementById('iniLlumVal');
  var hudSlider=document.getElementById('llumSlider');
  var inicial=parseInt(localStorage.getItem('mina.llum')||'55',10);
  if(!(inicial>=50&&inicial<=210))inicial=55;
  iniLlum.value=inicial; iniVal.textContent=inicial+'%';
  iniLlum.addEventListener('input',function(){
    iniVal.textContent=iniLlum.value+'%';
    if(hudSlider){ hudSlider.value=iniLlum.value;
      hudSlider.dispatchEvent(new Event('input',{bubbles:true})); }
  });

  /* So i veu: mateix interruptor que el botó 🔊 del HUD */
  var iniSo=document.getElementById('iniSo');
  function pintaSo(){ iniSo.textContent=(typeof veuOn!=='undefined'&&veuOn)?'Activat 🔊':'Silenciat 🔇'; }
  pintaSo();
  iniSo.addEventListener('click',function(){
    if(typeof veuOn!=='undefined'){
      veuOn=!veuOn; soOn=veuOn;
      try{ localStorage.setItem('mina.veu',veuOn?'1':'0'); }catch(e){}
      if(!veuOn&&window.speechSynthesis)speechSynthesis.cancel();
      if(typeof ambGain!=='undefined'&&ambGain)ambGain.gain.value=soOn?0.5:0;
      if(typeof pintaBotons==='function')pintaBotons();
    }
    pintaSo();
  });

  /* Subtítols: mateix interruptor que a Configuració */
  var iniSub=document.getElementById('iniSub');
  function pintaSub(){ iniSub.textContent=(typeof subOn!=='undefined'&&subOn)?'Activats 💬':'Desactivats'; }
  pintaSub();
  iniSub.addEventListener('click',function(){
    var bs=document.getElementById('btnSubtitols'); if(bs)bs.click();
    pintaSub();
  });

  /* El botó JUGA nou ha de fer el mateix que l'antic */
  document.getElementById('btnStart').addEventListener('click',function(){ startGame(); });
})();

/* ---------- Bernat com a la làmina: barba, ulleres, genolleres ---------- */
(function bernatBiblia(){
  if(typeof BERNAT==='undefined'||!BERNAT.head)return;
  function std(c,o){ return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:0.85,flatShading:true},o||{})); }
  function mesh(geo,mat,x,y,z,parent){
    var m=new THREE.Mesh(geo,mat); m.position.set(x,y,z); m.castShadow=true;
    (parent||player).add(m); return m;
  }
  var grey=std(0x9fb4b8,{roughness:1}), brown=std(0x6b4423), dark=std(0x2a2118);
  /* Barba grisa plena, com el personatge de la bíblia */
  var beard=mesh(new THREE.SphereGeometry(0.16,10,8),grey,0,-0.13,-0.1,BERNAT.head);
  beard.scale.set(1.05,1.25,0.85);
  mesh(new THREE.ConeGeometry(0.11,0.24,8),grey,0,-0.3,-0.12,BERNAT.head).rotation.x=0.25;
  /* Ulleres de protecció sobre el casc */
  [-0.075,0.075].forEach(function(x){
    var lens=mesh(new THREE.CylinderGeometry(0.055,0.055,0.035,12),
      std(0x3a4a52,{roughness:0.25,metalness:0.5}),x,0.2,-0.2,BERNAT.head);
    lens.rotation.x=Math.PI/2;
    var glass=mesh(new THREE.CircleGeometry(0.045,12),
      new THREE.MeshStandardMaterial({color:0xbfe8ff,emissive:0x4a90b8,emissiveIntensity:0.7}),
      x,0.2,-0.222,BERNAT.head);
    glass.rotation.y=Math.PI;
  });
  mesh(new THREE.BoxGeometry(0.24,0.035,0.03),dark,0,0.2,-0.19,BERNAT.head);
  /* Genolleres i cinturó d'eines amb bossa */
  if(typeof legL!=='undefined'){
    [legL,legR].forEach(function(leg){
      var pad=mesh(new THREE.SphereGeometry(0.1,8,6),std(0x4a5560,{roughness:0.6}),0,-0.38,-0.1,leg);
      pad.scale.set(1,1.15,0.55);
    });
  }
  mesh(new THREE.BoxGeometry(0.16,0.2,0.09),brown,-0.3,0.62,0.05,player);
  mesh(new THREE.BoxGeometry(0.05,0.18,0.05),std(0xb8c4cc,{metalness:0.7,roughness:0.35}),-0.3,0.78,0.05,player);
  /* Llanterna càlida a l'eina, com la de la làmina */
  if(BERNAT.tool){
    mesh(new THREE.BoxGeometry(0.1,0.12,0.1),
      new THREE.MeshStandardMaterial({color:0xffc46b,emissive:0xff9a2e,emissiveIntensity:2.2}),
      0,0.1,-0.3,BERNAT.tool);
  }
})();

/* ---------- Kit de props de la làmina dins el joc ---------- */
(function propsBiblia(){
  function std(c,o){ return new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:0.95,flatShading:true},o||{})); }
  var rockM=std(0x7e8b94), mossM=std(0x5d8a4a);
  /* Arc de roca amb molsa a la boca del túnel d'entrada (z=46) */
  [-3.1,3.1].forEach(function(x){
    for(var i=0;i<4;i++){
      var r=new THREE.Mesh(new THREE.DodecahedronGeometry(0.85-i*0.1,0),rockM);
      r.position.set(x+(i%2?0.18:-0.18),0.7+i*1.15,46); r.rotation.set(i,i*2,i*3);
      r.castShadow=true; scene.add(r);
      var moss=new THREE.Mesh(new THREE.SphereGeometry(0.32,7,5),mossM);
      moss.position.set(x-0.4,1.1+i*1.15,45.6); moss.scale.set(1,0.5,1); scene.add(moss);
    }
  });
  for(var a=0;a<5;a++){
    var ang=Math.PI*(0.15+0.175*a);
    var top=new THREE.Mesh(new THREE.DodecahedronGeometry(0.8,0),rockM);
    top.position.set(Math.cos(ang)*3.1,4.4+Math.sin(ang)*1.1,46);
    top.rotation.set(a,a*2,0); top.castShadow=true; scene.add(top);
  }
  /* Cristalls vermells com els del kit, als galeries */
  var redM=new THREE.MeshStandardMaterial({color:0xe4572e,emissive:0xb83a12,emissiveIntensity:1.15,flatShading:true,roughness:0.35});
  [[4.3,-30],[-4.3,-58],[4.3,-92],[-4.3,-140],[4.3,-178]].forEach(function(p){
    var y=FY(p[1]);
    for(var i=0;i<4;i++){
      var cr=new THREE.Mesh(new THREE.ConeGeometry(0.16-i*0.02,0.75-i*0.11,5),redM);
      cr.position.set(p[0]+(i%2?0.22:-0.15),y+0.32,p[1]+(i-1.5)*0.3);
      cr.rotation.z=(i-1.5)*0.22; scene.add(cr);
    }
  });
  /* Flors cian en espiral a les parets, com les de la portada */
  var flowerM=new THREE.MeshStandardMaterial({color:0x35e0d0,emissive:0x12b8a8,emissiveIntensity:1.5,flatShading:true});
  [[-4.85,58],[4.85,52],[-4.85,-16],[4.85,-44],[-4.85,-104],[4.85,-150]].forEach(function(p){
    var y=(p[1]>6?0:FY(p[1]))+1.7, side=p[0]<0?1:-1;
    for(var i=0;i<5;i++){
      var petal=new THREE.Mesh(new THREE.SphereGeometry(0.17,7,5),flowerM);
      var ang=i/5*Math.PI*2;
      petal.position.set(p[0],y+Math.sin(ang)*0.24,p[1]+Math.cos(ang)*0.24);
      petal.scale.set(0.35,1,1); scene.add(petal);
    }
    var centre=new THREE.Mesh(new THREE.SphereGeometry(0.11,7,5),
      new THREE.MeshStandardMaterial({color:0xbffcf2,emissive:0x5fe8d8,emissiveIntensity:2}));
    centre.position.set(p[0]+side*0.08,y,p[1]); scene.add(centre);
  });
  /* Cofre de fusta amb tanca daurada prop del mirador */
  var chest=new THREE.Group(); chest.position.set(-5.6,0.12,68.6); chest.rotation.y=0.5; scene.add(chest);
  var woodM=std(0x7a4a26), goldM=std(0xc9a447,{metalness:0.8,roughness:0.3});
  var base=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.45,0.55),woodM); base.position.y=0.22; chest.add(base);
  var lid=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.85,10,1,false,0,Math.PI),woodM);
  lid.rotation.z=Math.PI/2; lid.position.y=0.45; chest.add(lid);
  [-0.28,0.28].forEach(function(x){
    var band=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.52,0.58),goldM);
    band.position.set(x,0.26,0); chest.add(band);
  });
  var lock=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.18,0.06),goldM);
  lock.position.set(0,0.38,-0.3); chest.add(lock);
  staticBlockers.push({x0:-6.15,x1:-5.05,z0:69.15,z1:68.05});
  /* Cuques de llum que volen per les galeries */
  var flies=[];
  var flyM=new THREE.MeshBasicMaterial({color:0xffe98a});
  for(var i=0;i<26;i++){
    var f=new THREE.Mesh(new THREE.SphereGeometry(0.045,6,5),flyM);
    var fz=40-i*9.5;
    f.userData={x:(Math.random()-0.5)*6,z:fz,y:(fz>6?0:FY(fz))+1.4+Math.random()*1.6,ph:Math.random()*7};
    scene.add(f); flies.push(f);
  }
  var _uwProps=updateWorld;
  updateWorld=function(dt){
    _uwProps(dt);
    flies.forEach(function(f){
      var u=f.userData;
      f.position.set(u.x+Math.sin(elapsed*0.7+u.ph)*0.8,
        u.y+Math.sin(elapsed*1.3+u.ph*2)*0.35,
        u.z+Math.cos(elapsed*0.5+u.ph)*0.8);
      f.visible=Math.sin(elapsed*2.2+u.ph*3)>-0.35;
    });
  };
})();
