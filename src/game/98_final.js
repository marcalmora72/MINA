
/* Final potent + Marta a les galeries fondes + curses (v5.4, Marçal):
   el generador arrenca, tot s'inunda, en Bernat surt nedant fins al
   mig del llac on l'espera la barca. */
(function finalPotent(){
  var dit={}, cursa=null, finalFet=false, aigua=null;
  var MARTA_FONDA=[
    {z:-52,t:'Les trinxeres',x:'Bernat, et sento bé. A les trinxeres, compte amb els forats: passa pels taulons.'},
    {z:-92,t:'Els túnels dels antics',x:'Segueixo amb tu, Bernat. Si veus una paret esquerdada, la dinamita l\u2019obre: posa-t\u2019hi a prop i prem DINAMITA, però allunya-t\u2019en després.'},
    {z:-132,t:'La galeria inundada',x:'Bernat, l\u2019aigua puja per aquí baix. Busca el tap i no et quedis sense aire.'},
    {z:-172,t:'Gairebé hi ets',x:'Et sento fluix, però et sento. La cambra del transformador és a prop: primer el tap, després l\u2019interruptor.'}
  ];
  function avisaCursa(nom,segons,bonus){
    cursa={fi:Date.now()+segons*1000,bonus:bonus,nom:nom};
    if(typeof toast==='function')toast('🏁 <b>Cursa!</b> '+nom+': '+segons+' s · +'+bonus+' punts',4,1);
    if(typeof story==='function')story('Ràdio · Marta','Cursa, Bernat!',nom+'. Tens '+segons+' segons. Corre!',4);
  }
  setInterval(function(){
    if(typeof G==='undefined'||G.mode!=='playing')return;
    /* Marta a les galeries fondes */
    MARTA_FONDA.forEach(function(m){
      if(!dit[m.z]&&G.pz<m.z){ dit[m.z]=true;
        if(typeof story==='function')story('Ràdio · Marta',m.t,m.x,6.5); }
    });
    /* Cursa de baixada en obrir cada porta */
    if(typeof gates!=='undefined')gates.forEach(function(gt,i){
      var clau='porta'+i;
      if(gt.open&&!dit[clau]){ dit[clau]=true;
        avisaCursa('Baixa a la galeria següent',50,150); }
    });
    if(cursa){
      var queda=Math.ceil((cursa.fi-Date.now())/1000);
      if(queda<=0){ cursa=null;
        if(typeof toast==='function')toast('🏁 Cursa acabada. La propera, més ràpid!',3); }
    }
    /* FINAL: el generador arrenca i tot s'inunda */
    if(G.finaleStage===1&&!finalFet){
      finalFet=true;
      if(typeof beep==='function'){ beep(55,55,1.6,'sawtooth',0.14); beep(110,110,1.6,'triangle',0.12,0.4); beep(220,440,1.2,'sine',0.1,0.9); }
      if(typeof zoneLights!=='undefined')zoneLights.forEach(function(zl){ zl.on=true; });
      /* aigua que puja a la cambra */
      aigua=new THREE.Mesh(new THREE.PlaneGeometry(11,44),
        new THREE.MeshStandardMaterial({color:0x2e7bab,transparent:true,opacity:0.82,emissive:0x1a5a80,emissiveIntensity:0.7,roughness:0.15}));
      aigua.rotation.x=-Math.PI/2; aigua.position.set(0,-12.4,-186); scene.add(aigua);
      setTimeout(function(){ if(typeof story==='function')
        story('Ràdio · Marta','El generador ha arrencat!','Bernat, aquí dalt tot s\u2019ha encès! El generador funciona! Però l\u2019aigua puja de cop: surt pel conducte, nedant, cap al llac. T\u2019espero amb la barca al mig!',8); },1500);
      avisaCursa('Escapa nedant cap al llac',90,500);
    }
    if(aigua&&aigua.position.y<-10.6)aigua.position.y+=0.006;
    /* nedant al mig del llac: en Bernat sura i es mou */
    if(G.finaleStage===2&&typeof player!=='undefined'&&player){
      player.position.y=Math.sin(Date.now()/420)*0.14;
      player.rotation.x=0.5;
    }
  },500);
})();
