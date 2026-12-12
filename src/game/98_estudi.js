
/* Repàs d'estudi aplicat (v5.8): progrés guardat, identitat de color per
   galeria, sons d'accions, bateria del focus, pedres que cauen amb avís,
   terra tova excavable, misteri al quadern i Marta que perd la connexió. */
(function estudi(){
  /* Rendiment: sostre de píxels en mòbil */
  try{ if(typeof renderer!=='undefined')renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)); }catch(e){}

  /* --- Progrés guardat --- */
  var CLAU='mina.progres.v1', restaurat=false;
  function desa(){
    if(!G.started||G.over)return;
    try{ localStorage.setItem(CLAU,JSON.stringify({
      px:G.px,pz:G.pz,score:G.score,health:G.health,hunger:G.hunger,thirst:G.thirst,
      cables:cablePoints.map(function(c){return c.done?1:0;}),
      gates:(typeof gates!=='undefined'?gates:[]).map(function(g){return g.open?1:0;})
    })); }catch(e){}
  }
  setInterval(desa,4000);
  var btn=document.getElementById('btnStart');
  if(btn)btn.addEventListener('click',function(){
    if(restaurat)return; restaurat=true;
    try{
      var d=JSON.parse(localStorage.getItem(CLAU)||'null');
      if(!d||typeof d.pz!=='number'||d.pz>100)return;
      G.px=d.px; G.pz=d.pz; G.score=d.score||0;
      if(d.health)G.health=d.health;
      (d.cables||[]).forEach(function(v,i){ if(v&&cablePoints[i])cablePoints[i].done=true; });
      (d.gates||[]).forEach(function(v,i){ if(v&&typeof gates!=='undefined'&&gates[i])gates[i].open=true; });
      if(typeof toast==='function')toast('▶️ Progrés recuperat: continues on ho vas deixar',4,1);
    }catch(e){}
  });

  /* --- Identitat de color per galeria + bateria del focus --- */
  var TINTS=[0x0b1620,0x1a1408,0x120e1c,0x06201c,0x200a0a];
  var bateria=100, avisBat=false;
  setInterval(function(){
    if(!G.started)return;
    var f=floorAt(G.pz);
    if(scene.fog&&TINTS[f-1])scene.fog.color.setHex(TINTS[f-1]);
    bateria=Math.max(12,bateria-0.55);
    cablePoints.forEach(function(c){
      if(c.done&&Math.hypot(c.x-G.px,c.z-G.pz)<3)bateria=100;
    });
    if(typeof helmetLight!=='undefined'&&helmetLight)
      helmetLight.intensity=(typeof baseHelmet!=='undefined'?baseHelmet:1)*(0.45+bateria/130);
    if(bateria<25&&!avisBat){ avisBat=true;
      if(typeof toast==='function')toast('🔦 Bateria del focus baixa: acosta\u2019t a un interruptor reparat per recarregar',4.5,1);
    }
    if(bateria>60)avisBat=false;
  },1000);

  /* --- Sons d'accions: passos i cruixits --- */
  var darrer={x:0,z:0,dist:0};
  setInterval(function(){
    if(!G.started||G.over)return;
    var d=Math.hypot(G.px-darrer.x,G.pz-darrer.z);
    darrer.x=G.px; darrer.z=G.pz; darrer.dist+=d;
    if(darrer.dist>2.4){ darrer.dist=0;
      if(typeof beep==='function')beep(G.pz>10?150:95,0.05,'triangle',0.035);
      if(Math.random()<0.12&&typeof beep==='function')beep(420+Math.random()*200,0.12,'sawtooth',0.015);
    }
  },220);

  /* --- Portes que s'obren amb so i pols --- */
  var portesVistes={};
  setInterval(function(){
    if(typeof gates==='undefined')return;
    gates.forEach(function(gt,i){
      if(gt.open&&!portesVistes[i]){ portesVistes[i]=true;
        if(G.started){ if(typeof beep==='function'){beep(70,0.7,'sawtooth',0.12);beep(180,0.4,'triangle',0.08);}
          if(typeof burst==='function')burst(0,FY(gt.z)+1,gt.z,0xcbb27a,26,2.4,1.4,-1.2,0.16); }
      }
    });
  },600);

  /* --- Pedres que cauen amb avís a les corbes --- */
  var caigudes=[{z:-58,x:2.5},{z:-100,x:-2.5},{z:-142,x:2.5},{z:-182,x:-2.5}];
  caigudes.forEach(function(c){
    c.feta=false;
    var rk=new THREE.Mesh(rockGeo,MAT.rock);
    rk.position.set(c.x,FY(c.z)+5.2,c.z); rk.scale.set(1.2,1.1,1.2); scene.add(rk); c.m=rk;
  });
  setInterval(function(){
    if(!G.started)return;
    caigudes.forEach(function(c){
      if(c.feta)return;
      var d=Math.hypot(c.x-G.px,c.z-G.pz);
      if(d<7&&d>3.4){ c.m.position.x=c.x+(Math.random()-0.5)*0.08;
        if(Math.random()<0.4&&typeof burst==='function')burst(c.x,FY(c.z)+4.6,c.z,0x9a8a70,4,0.6,0.8,-2,0.07); }
      if(d<=3.4){ c.feta=true;
        var baixada=setInterval(function(){
          c.m.position.y-=0.55;
          if(c.m.position.y<=FY(c.z)+0.7){ clearInterval(baixada);
            if(typeof beep==='function')beep(55,0.5,'sawtooth',0.16);
            if(typeof burst==='function')burst(c.x,FY(c.z)+0.6,c.z,0xbfae8a,30,3,1.2,-2,0.15);
            if(typeof staticBlockers!=='undefined')
              staticBlockers.push({x0:c.x-1.1,x1:c.x+1.1,z0:c.z+1.1,z1:c.z-1.1});
            if(typeof toast==='function')toast('🪨 Ha caigut una pedra! La corba queda més estreta',3.5,1);
          }
        },40);
      }
    });
  },300);

  /* --- Terra tova excavable: dreceres amb la pedra --- */
  var terres=[{x:4.4,z:-44},{x:-4.4,z:-128}];
  terres.forEach(function(t){
    var y=FY(t.z);
    var m=box(1.4,3.4,4.6,new THREE.MeshStandardMaterial({color:0x7a5a36,roughness:1}),t.x,y+1.7,t.z);
    t.m=m; t.oberta=false;
    makeSign('Terra tova · trenca-la amb una pedra',t.x*0.82,y,t.z,false,t.x>0?-Math.PI/2:Math.PI/2);
    if(typeof staticBlockers!=='undefined')
      staticBlockers.push(t.b={x0:t.x-0.8,x1:t.x+0.8,z0:t.z+2.3,z1:t.z-2.3});
  });
  setInterval(function(){
    terres.forEach(function(t){
      if(t.oberta)return;
      if(Math.hypot(t.x-G.px,t.z-G.pz)<2.6){
        t.oberta=true; t.m.visible=false;
        if(t.b){t.b.x0=t.b.x1=9999;}
        if(typeof burst==='function')burst(t.x,FY(t.z)+1.6,t.z,0x8a6a42,34,3,1.3,-2.4,0.15);
        if(typeof toast==='function')toast('⛏️ Terra tova oberta: drecera descoberta!',3.5,1);
        G.score+=100;
      }
    });
  },400);

  /* --- Misteri: una peça per galeria + Marta perd la connexió --- */
  var PECES={1:'📓 Pista: els cables no s\u2019han trencat sols; estan tallats nets.',
    2:'📓 Pista: algú va deixar eines noves amagades a les trinxeres.',
    3:'📓 Pista: als túnels dels antics hi ha marques recents a la roca.',
    4:'📓 Pista: el tap no ha caigut sol; l\u2019han tret i amagat.',
    5:'📓 Pista final: qui ho va fer volia la mina buida, no destruïda.'};
  var pecesVistes={}, connexio={perduda:false,tornada:false};
  setInterval(function(){
    if(!G.started||G.over)return;
    var f=floorAt(G.pz);
    if(PECES[f]&&!pecesVistes[f]&&G.pz<0){ pecesVistes[f]=true;
      if(typeof toast==='function')toast(PECES[f],5,1); }
    if(G.pz<-136&&!connexio.perduda){ connexio.perduda=true;
      if(typeof toast==='function')toast('📻 La Marta… s\u2019ha tallat la connexió',4,1);
      if(typeof speak==='function')speak('Marta? Marta, em sents? Res. Estic sol aquí baix.','bernat'); }
    if(G.pz<-176&&!connexio.tornada){ connexio.tornada=true;
      if(typeof speak==='function')speak('Bernat! Torno a ser-hi. No tornis a espantar-me així.','marta'); }
  },900);
})();
