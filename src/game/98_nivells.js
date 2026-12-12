
/* Nivells separats (v6.1, Marçal): cada galeria és un nivell que es carrega
   amb fos a negre en acabar l'anterior. 1: tercera persona. 2: 2D de costat.
   3: tercera persona a les fosques, només la llanterna del casc.
   4: 2D de més lluny, laberint llarg buscant la sortida. 5: 3D tercera persona. */
(function nivells(){
  var css=document.createElement('style');
  css.textContent='#fosNivell{position:absolute;inset:0;background:#000;opacity:0;'+
   'pointer-events:none;transition:opacity .7s;z-index:40;display:flex;align-items:center;'+
   'justify-content:center;color:#ffd98a;font-weight:900;font-size:26px;text-align:center}';
  document.head.appendChild(css);
  var fos=document.createElement('div'); fos.id='fosNivell';
  (document.getElementById('hud')||document.body).appendChild(fos);

  var NOMS={1:'Nivell 1 · La galeria de la boca',2:'Nivell 2 · Les trinxeres',
    3:'Nivell 3 · Els túnels dels antics',4:'Nivell 4 · La galeria inundada',
    5:'Nivell 5 · Cambra del transformador'};
  var nivellActual=0, carregant=false;
  function carregaNivell(n){
    if(carregant)return; carregant=true;
    fos.textContent=NOMS[n]||'';
    fos.style.opacity='1';
    setTimeout(function(){
      nivellActual=n;
      /* descarrega visualment les galeries anteriors: boira tanca la vista */
      if(scene.fog){
        if(n===3){ scene.fog.color.setHex(0x000000); scene.fog.near=1; scene.fog.far=13; }
        else{ scene.fog.near=14; scene.fog.far=(n===4?70:46); }
      }
      setTimeout(function(){ fos.style.opacity='0'; carregant=false; },650);
    },750);
  }
  setInterval(function(){
    if(!G.started||G.over)return;
    var n=G.pz>6?1:floorAt(G.pz);
    if(n!==nivellActual&&nivellActual!==0)carregaNivell(n);
    else if(nivellActual===0)nivellActual=n;
  },500);

  /* Laberint llarg al nivell 4: parets alternes buscant la sortida */
  [-132,-140,-148,-156].forEach(function(z,i){
    var y=FY(z), dir=i%2===0?1:-1;
    box(6.8,4.4,0.9,MAT.rock,dir*-1.4,y+2.2,z).castShadow=false;
    if(typeof staticBlockers!=='undefined')
      staticBlockers.push({x0:dir>0?-4.8:-2.0,x1:dir>0?2.0:4.8,z0:z+0.7,z1:z-0.7});
  });
  makeSign('Laberint · busca la sortida',0,FY(-128),-128,false,0);

  /* Càmeres per nivell, aplicades just abans de dibuixar cada fotograma:
     2D de costat als nivells 2 i 4; als 3D la càmera no travessa roques. */
  if(typeof renderer!=='undefined'&&renderer.render){
    var renderOriginal=renderer.render.bind(renderer);
    renderer.render=function(escena,cam){
      if(G.started&&!G.over&&typeof camera!=='undefined'){
        var n=nivellActual||floorAt(G.pz), y=FY(G.pz);
        if(n===2||n===4){
          var dist=n===2?17:30;
          camera.position.set(dist,y+3.2,G.pz+2);
          camera.lookAt(0,y+1.6,G.pz-2);
        }else if(G.pz<10){
          /* dins la mina: càmera sempre dins el túnel, mai dins una roca */
          camera.position.x=Math.max(-3.9,Math.min(3.9,camera.position.x));
          camera.position.y=Math.max(y+0.7,Math.min(y+4.6,camera.position.y));
          if(typeof staticBlockers!=='undefined')staticBlockers.forEach(function(b){
            var cx=camera.position.x, cz=camera.position.z;
            if(cx>b.x0&&cx<b.x1&&cz<b.z0&&cz>b.z1){
              camera.position.x=G.px; camera.position.z=G.pz+2.2;
              camera.position.y=y+2.4;
            }
          });
        }
        if(n===3&&typeof helmetLight!=='undefined'&&helmetLight)
          helmetLight.intensity=2.6;
      }
      return renderOriginal(escena,cam);
    };
  }
  /* Quadern actualitzat amb els nivells i les mecàniques noves */
  var btnIni=document.getElementById('btnStart');
  if(btnIni)btnIni.addEventListener('click',function(){
    setTimeout(function(){
      if(typeof addJournal!=='function')return;
      addJournal('guia','nivells','Els nivells de la mina',
        'Nivell 1 en tercera persona; nivell 2 en 2D de costat; nivell 3 a les fosques només amb la llanterna del casc; nivell 4 en 2D de lluny, laberint buscant la sortida; nivell 5 en 3D.');
      addJournal('guia','mec','Què cal saber',
        'Córrer mantenint CORRE. Ramalls laterals amb mineral i dinamita. Escàner al mòbil. 4 fanals per galeria que s\u2019encenen en reparar. Bateria del focus recarregable als interruptors. Sense esvorancs. Progrés guardat.');
      addJournal('misteri','pistes','El misteri',
        'Els cables estan tallats nets. El tap l\u2019han tret i amagat. Qui ho va fer volia la mina buida, no destruïda.');
    },600);
  });
})();
