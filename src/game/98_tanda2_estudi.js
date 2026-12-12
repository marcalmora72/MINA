
/* Segona tanda d'estudi (v5.9): botó contextual únic i mecànica pròpia
   per galeria —tauló mòbil a les trinxeres, paret esquerdada amb dinamita
   als túnels dels antics, bombolles d'aire a la inundada. */
(function tanda2(){
  /* --- Paret esquerdada als túnels dels antics: cal dinamita --- */
  var pz=-112, py=FY(pz);
  var paret=box(9.6,5.2,1.0,new THREE.MeshStandardMaterial({color:0x6e5a44,roughness:1}),0,py+2.6,pz);
  for(var i=0;i<7;i++){
    var rk=new THREE.Mesh(rockGeo,MAT.rock);
    rk.position.set(-4+i*1.35,py+1+(i%3)*1.4,pz+0.6); rk.scale.set(1.2,1.4,0.8); scene.add(rk);
    paret.userData['rk'+i]=rk;
  }
  makeSign('Paret esquerdada · cal dinamita 🧨',0,py,pz+2.2,false,0);
  if(typeof addPickup==='function')addPickup('dynamite',2.8,pz+6,{y:FY(pz+6)});
  var bloqueig=null;
  if(typeof staticBlockers!=='undefined')
    bloqueig={x0:-5,x1:5,z0:pz+0.8,z1:pz-0.8}, staticBlockers.push(bloqueig);
  var paretOberta=false;
  function obreParet(){
    if(paretOberta)return;
    if(G.dynamite<=0){ if(typeof toast==='function')toast('🧨 Et cal dinamita: busca-la als ramalls laterals',4,1); return; }
    paretOberta=true; G.dynamite--;
    var dc=document.getElementById('dynCount'); if(dc)dc.textContent=G.dynamite;
    if(typeof beep==='function'){beep(45,0.9,'sawtooth',0.22);beep(120,0.5,'square',0.12);}
    if(typeof burst==='function')burst(0,py+2.4,pz,0xc9a86a,60,5,1.6,-3,0.2);
    paret.visible=false;
    for(var j=0;j<7;j++)if(paret.userData['rk'+j])paret.userData['rk'+j].visible=false;
    if(bloqueig){bloqueig.x0=bloqueig.x1=9999;}
    G.score+=200;
    if(typeof toast==='function')toast('💥 Paret oberta amb dinamita! +200',4,1);
    if(typeof speak==='function')speak('Això és dinamita, Bernat. Pas obert.','marta');
  }

  /* --- Tauló mòbil a les trinxeres --- */
  var tz=-66, ty=FY(tz);
  var taulo=box(3.2,0.22,2.2,MAT.wood,0,ty+0.35,tz);
  box(3.2,0.1,0.3,MAT.woodDark,0,ty+0.5,tz-1);
  makeSign('Tauló mòbil · puja-hi i deixa\u2019t portar',-3.6,ty,tz+2.4,false,Math.PI/2);
  var t0=Date.now();
  setInterval(function(){
    var x=Math.sin((Date.now()-t0)/2600)*2.6;
    var dx=x-taulo.position.x; taulo.position.x=x;
    if(G.started&&Math.abs(G.pz-tz)<1.3&&Math.abs(G.px-x)<1.8)G.px+=dx;
  },50);

  /* --- Bombolles d'aire a la galeria inundada --- */
  var bombolles=[{x:2,z:-136},{x:-2,z:-152}];
  bombolles.forEach(function(b){
    var m=new THREE.Mesh(new THREE.SphereGeometry(0.55,12,12),
      new THREE.MeshStandardMaterial({color:0xbfefff,transparent:true,opacity:0.55,emissive:0x3aa8c8,emissiveIntensity:0.6}));
    m.position.set(b.x,FY(b.z)+1.6,b.z); scene.add(m); b.m=m; b.t=0;
  });
  setInterval(function(){
    bombolles.forEach(function(b){
      b.m.position.y=FY(b.z)+1.6+Math.sin(Date.now()/500+b.z)*0.25;
      if(G.started&&Math.hypot(b.x-G.px,b.z-G.pz)<1.8&&Date.now()-b.t>4000){
        b.t=Date.now(); G.oxygen=100;
        if(typeof toast==='function')toast('🫧 Aire recuperat!',2.5,1);
      }
    });
  },300);

  /* --- Botó contextual únic --- */
  var css=document.createElement('style');
  css.textContent='#btnContext{position:absolute;right:calc(14px + env(safe-area-inset-right,0px));'+
   'bottom:calc(238px + env(safe-area-inset-bottom,0px));z-index:22;min-width:118px;height:56px;'+
   'border-radius:28px;font-weight:900;font-size:16px;background:rgba(255,157,46,.94);color:#23160a;'+
   'border:2px solid rgba(255,255,255,.7);pointer-events:auto;display:none}';
  document.head.appendChild(css);
  var hud=document.getElementById('hud')||document.body;
  var b=document.createElement('button'); b.id='btnContext'; hud.appendChild(b);
  var accio=null;
  b.addEventListener('click',function(){ if(accio)accio(); });
  setInterval(function(){
    if(!G.started||G.over){ b.style.display='none'; return; }
    var cable=cablePoints.find(function(c){return !c.done&&Math.hypot(c.x-G.px,c.z-G.pz)<3.4;});
    if(!paretOberta&&Math.abs(G.pz-pz)<4.5){
      b.textContent='🧨 DINAMITA'; b.style.display='block'; accio=obreParet;
    }else if(cable){
      b.textContent='🔧 REPARA'; b.style.display='block';
      accio=function(){ var r=document.getElementById('btnRepair'); if(r)r.dispatchEvent(new PointerEvent('pointerdown')); };
    }else{
      b.style.display='none'; accio=null;
    }
  },350);
})();
