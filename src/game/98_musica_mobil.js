
/* Música com una playlist del mòbil (v4.9): s'activa i es desactiva
   des del mòbil (mapa gran), amb cançó següent. Sense sons de gruta. */
(function musicaMobil(){
  var PISTES=[
    {nom:'Baixada tranquil·la', bpm:72, notes:[220,261.6,329.6,392,329.6,261.6,196,261.6], tipus:'triangle'},
    {nom:'Llums de la galeria', bpm:96, notes:[293.7,349.2,440,349.2,392,440,523.3,440], tipus:'sine'},
    {nom:'Camí de tornada', bpm:84, notes:[174.6,220,261.6,220,196,246.9,293.7,246.9], tipus:'triangle'}
  ];
  var ac=null, gain=null, timer=null, pista=0, pas=0, sona=false;
  function nota(freq,dur,tipus,vol){
    var o=ac.createOscillator(), g=ac.createGain();
    o.type=tipus; o.frequency.value=freq;
    g.gain.setValueAtTime(0.0001,ac.currentTime);
    g.gain.exponentialRampToValueAtTime(vol,ac.currentTime+0.06);
    g.gain.exponentialRampToValueAtTime(0.0001,ac.currentTime+dur);
    o.connect(g); g.connect(gain); o.start(); o.stop(ac.currentTime+dur+0.05);
  }
  function toca(){
    var p=PISTES[pista], beat=60/p.bpm;
    nota(p.notes[pas%p.notes.length],beat*1.8,p.tipus,0.16);
    if(pas%4===0)nota(p.notes[0]/2,beat*3.6,'sine',0.12);
    if(pas%2===0)nota(p.notes[(pas+2)%p.notes.length]*2,beat*0.9,'sine',0.035);
    pas++;
    timer=setTimeout(toca,beat*1000);
  }
  function pinta(){
    var b=document.getElementById('btnMusica');
    if(b)b.textContent=(sona?'⏸ ':'▶ ')+PISTES[pista].nom;
  }
  function alterna(){
    if(!ac){
      var AC=window.AudioContext||window.webkitAudioContext; if(!AC)return;
      ac=new AC(); gain=ac.createGain(); gain.gain.value=0.8; gain.connect(ac.destination);
    }
    if(ac.state==='suspended')ac.resume();
    sona=!sona;
    if(sona){ pas=0; toca(); }
    else if(timer){ clearTimeout(timer); timer=null; }
    pinta();
  }
  var head=document.getElementById('bigMapHead');
  if(head){
    var b=document.createElement('button'); b.id='btnMusica'; b.className='tab';
    b.textContent='▶ '+PISTES[0].nom;
    b.addEventListener('click',alterna);
    var next=document.createElement('button'); next.className='tab'; next.textContent='⏭';
    next.setAttribute('aria-label','Cançó següent');
    next.addEventListener('click',function(){
      pista=(pista+1)%PISTES.length; pas=0; pinta();
      if(typeof toast==='function')toast('🎵 '+PISTES[pista].nom,2);
    });
    head.appendChild(b); head.appendChild(next);
  }
})();
