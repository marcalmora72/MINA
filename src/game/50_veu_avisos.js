/* =====================================================================
   VEU INTERIOR + SONS DE GRUTA + AVISOS (2026-12-11)
   - En Bernat pensa en veu alta: llegeix els rètols, diu què ha de fer
     i per què. És la guia mental de la història (guió escrit a GUIO.md).
   - Botó 🔊/🔇 silencia la veu; 💬 subtítols opcionals; tecla M tot.
   - Sons de gruta generats: aire de cova, gotes amb eco, cruixits.
   - Vida/set/gana: canvien de color i parpellegen als mínims.
   - Quadern: quan hi entra una descoberta, el botó creix uns segons.
   ===================================================================== */
var veuOn=localStorage.getItem('mina.veu')!=='0';
var subOn=localStorage.getItem('mina.subtitols')==='1'; /* desactivats per defecte */
var soOn=true;
(function veuAvisos(){
  var css=document.createElement('style');
  css.textContent=
   '#veuRow{display:flex;gap:5px;margin-top:4px}'+
   '#veuRow button{pointer-events:auto;min-height:26px;padding:2px 8px;font-size:11px;border-radius:9px;background:rgba(24,17,10,.8);color:#ffe9b0;border:1px solid rgba(255,190,90,.35)}'+
   '#veuRow button.off{opacity:.45}'+
   '#subtitols{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:7;max-width:min(640px,92vw);padding:7px 14px;border-radius:12px;background:rgba(0,0,0,.78);color:#fff;font-size:15px;line-height:1.35;text-align:center;display:none;pointer-events:none}'+
   '#subtitols b{color:#ffe27a}'+
   '@keyframes parpelleig{0%,100%{opacity:1}50%{opacity:.25}}'+
   '.parpelleja{animation:parpelleig .55s infinite}'+
   '#btnQuadern{transition:transform .35s,background .35s;transform-origin:left bottom}'+
   '#btnQuadern.nou{transform:scale(1.5);background:rgba(120,85,20,.95) !important;box-shadow:0 0 18px rgba(255,210,90,.8)}';
  document.head.appendChild(css);

  /* Botons de veu i subtítols dins la pastilla del HUD */
  var pill=document.getElementById('hudPill');
  var row=document.createElement('div'); row.id='veuRow';
  var bVeu=document.createElement('button'); bVeu.id='btnVeu';
  var bSub=document.createElement('button'); bSub.id='btnSubtitols';
  row.appendChild(bVeu); row.appendChild(bSub); pill.appendChild(row);
  function pintaBotons(){
    bVeu.textContent=veuOn?'🔊 Veu':'🔇 Veu'; bVeu.classList.toggle('off',!veuOn);
    bSub.textContent='💬 Subtítols'; bSub.classList.toggle('off',!subOn);
    if(!subOn)document.getElementById('subtitols').style.display='none';
  }
  bVeu.addEventListener('click',function(e){ e.stopPropagation(); veuOn=!veuOn; soOn=veuOn;
    localStorage.setItem('mina.veu',veuOn?'1':'0');
    if(!veuOn&&window.speechSynthesis)speechSynthesis.cancel();
    if(ambGain)ambGain.gain.value=soOn?0.5:0; pintaBotons(); });
  bSub.addEventListener('click',function(e){ e.stopPropagation(); subOn=!subOn;
    localStorage.setItem('mina.subtitols',subOn?'1':'0'); pintaBotons(); });
  window.addEventListener('keydown',function(e){
    if(e.code==='KeyM'){ soOn=!soOn; if(!soOn&&window.speechSynthesis)speechSynthesis.cancel();
      if(ambGain)ambGain.gain.value=soOn?0.5:0; toast(soOn?'🔊 So activat':'🔇 So silenciat (M)',1.6); }
  });

  var sub=document.createElement('div'); sub.id='subtitols'; document.body.appendChild(sub);
  pintaBotons();
  var subTimer=null;
  function subtitola(who,text){
    if(!subOn)return;
    sub.innerHTML='<b>'+who+':</b> '+text; sub.style.display='block';
    clearTimeout(subTimer);
    subTimer=setTimeout(function(){ sub.style.display='none'; },Math.max(2600,text.length*75));
  }
  var MALE=/jordi|pau|oriol|marc|joan|pere|josep|jorge|pablo|diego|carlos|miguel|antonio|javier|fernando|raul|sergio|alvaro|david|daniel|male|hombre/i;
  var FEMALE=/marta|anna|laia|maria|meritxell|nuria|carmen|lucia|elena|laura|sara|female|mujer|monica|paulina/i;
  function triaVeu(who){
    if(!window.speechSynthesis)return null;
    var vs=speechSynthesis.getVoices();
    var pool=vs.filter(function(v){return /^ca/i.test(v.lang);});
    if(!pool.length)pool=vs.filter(function(v){return /^es/i.test(v.lang);});
    if(!pool.length)pool=vs;
    var want=who&&who.indexOf('Marta')>=0?FEMALE:MALE; /* veu interior: d'home */
    var avoid=who&&who.indexOf('Marta')>=0?MALE:FEMALE;
    return pool.filter(function(v){return want.test(v.name);})[0]||
           pool.filter(function(v){return !avoid.test(v.name);})[0]||pool[0]||null;
  }
  if(window.speechSynthesis)speechSynthesis.onvoiceschanged=function(){ triaVeu('En Bernat'); };
  function parla(who,text){
    subtitola(who,text);
    if(!veuOn||!soOn||!window.speechSynthesis)return;
    /* Sense cancel(): les frases fan cua i se senten senceres, una darrere l'altra.
       Abans cada frase tallava l'anterior i només se sentia l'última. */
    var u=new SpeechSynthesisUtterance(text.replace(/<[^>]+>/g,''));
    var v=triaVeu(who); if(v){ u.voice=v; u.lang=v.lang; } else u.lang='ca-ES';
    var esMarta=!!(who&&who.indexOf&&who.indexOf('Marta')>=0); u.rate=esMarta?0.98:0.92; u.pitch=esMarta?1.12:0.68; /* Bernat: veu d'home, greu */ u.volume=0.95;
    speechSynthesis.speak(u);
  }
  window.bernatParla=parla;

  /* La veu llegeix tot el que surt per la ràdio / pensament */
  var _story=story;
  story=function(who,title,text,dur){ _story(who,title,text,dur); parla(who,title+'. '+text); };
  /* I també llegeix els rètols de la ruta quan apareixen */
  var _toast=toast;
  toast=function(html,dur,who){
    _toast(html,dur,who);
    /* els rètols no es llegeixen: només la Marta i en Bernat parlen */
  };

  /* ---- Sons de gruta: aire, gotes amb eco i cruixits llunyans ---- */
  var ambGain=null, ambStarted=false;
  function startAmbience(){
    if(ambStarted||!window.AudioContext&&!window.webkitAudioContext)return;
    ambStarted=true;
    var AC=window.AudioContext||window.webkitAudioContext, ac=new AC();
    ambGain=ac.createGain(); ambGain.gain.value=soOn?0.5:0; ambGain.connect(ac.destination);
    /* Aire de cova: soroll filtrat que respira */
    var len=ac.sampleRate*3, buf=ac.createBuffer(1,len,ac.sampleRate), d=buf.getChannelData(0), last=0;
    for(var i=0;i<len;i++){ var w=Math.random()*2-1; last=(last+0.02*w)/1.02; d[i]=last*3.2; }
    var src=ac.createBufferSource(); src.buffer=buf; src.loop=true;
    var filt=ac.createBiquadFilter(); filt.type='lowpass'; filt.frequency.value=320;
    var airGain=ac.createGain(); airGain.gain.value=0.16;
    var lfo=ac.createOscillator(); lfo.frequency.value=0.07;
    var lfoG=ac.createGain(); lfoG.gain.value=0.07;
    lfo.connect(lfoG); lfoG.connect(airGain.gain);
    src.connect(filt); filt.connect(airGain); airGain.connect(ambGain);
    src.start(); lfo.start();
    /* Eco per a les gotes */
    var delay=ac.createDelay(1); delay.delayTime.value=0.34;
    var fb=ac.createGain(); fb.gain.value=0.38;
    var wet=ac.createGain(); wet.gain.value=0.5;
    delay.connect(fb); fb.connect(delay); delay.connect(wet); wet.connect(ambGain);
    function gota(){
      if(G.mode==='playing'){
        var o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime;
        var f=900+Math.random()*700;
        o.frequency.setValueAtTime(f,t);
        o.frequency.exponentialRampToValueAtTime(f*0.42,t+0.09);
        g.gain.setValueAtTime(0.0001,t);
        g.gain.exponentialRampToValueAtTime(0.11,t+0.012);
        g.gain.exponentialRampToValueAtTime(0.0001,t+0.16);
        o.connect(g); g.connect(ambGain); g.connect(delay);
        o.start(t); o.stop(t+0.2);
      }
      setTimeout(gota,900+Math.random()*3400);
    }
    function cruixit(){
      if(G.mode==='playing'&&G.pz<6){
        var o=ac.createOscillator(), g=ac.createGain(), t=ac.currentTime;
        o.type='triangle'; o.frequency.setValueAtTime(58+Math.random()*30,t);
        o.frequency.exponentialRampToValueAtTime(38,t+0.7);
        g.gain.setValueAtTime(0.0001,t);
        g.gain.exponentialRampToValueAtTime(0.07,t+0.15);
        g.gain.exponentialRampToValueAtTime(0.0001,t+0.8);
        o.connect(g); g.connect(ambGain); g.connect(delay);
        o.start(t); o.stop(t+0.85);
      }
      setTimeout(cruixit,7000+Math.random()*13000);
    }
    gota(); cruixit();
  }
  var _start=startGame;
  startGame=function(){ if(window.speechSynthesis)speechSynthesis.cancel(); /* buida la cua d'una partida anterior */ _start(); /* sense sons de gruta a l'inici: la música és al mòbil */ };

  /* ---- Explicació de menjar i beure, abans que faci falta ---- */
  var survExplained=false;
  setInterval(function(){
    if(survExplained||G.mode!=='playing')return;
    if(G.thirst<82||G.hunger<82){
      survExplained=true;
      story('Ràdio · Marta','Menja i beu, Bernat',
        'Bernat, si tens set, beu dels queviures que portes: passa per sobre de les ampolles blaves 💧. I pels túnels en trobaràs més, amb llaunes 🥫 per menjar. Només camina-hi a sobre, sense botons.',7);
      if(typeof say==='function')say('marta','Bernat, vigila la set i la gana. Per beure, passa per sobre de les ampolles blaves. Per menjar, passa per sobre de les llaunes. No cal cap botó: només camina-hi a sobre.');
    }
  },900);
  /* ---- Avisos de vida, set i gana: color + parpelleig als mínims ---- */
  function pintaBarra(id,val,normal){
    var el=document.getElementById(id); if(!el)return;
    el.style.background=val<=15?'#ff3322':val<=30?'#ff8a2a':val<=45?'#ffd23f':normal;
    el.classList.toggle('parpelleja',val<=30);
    if(el.parentNode)el.parentNode.classList.toggle('parpelleja',val<=15);
  }
  var _uw=updateWorld;
  updateWorld=function(dt){
    _uw(dt);
    if(G.mode!=='playing')return;
    pintaBarra('healthBar',G.health,'linear-gradient(90deg,#e2543e,#f2a03d)');
    pintaBarra('thirstBar',G.thirst,'#4db2ff');
    pintaBarra('hungerBar',G.hunger,'#f2a03d');
    var vidaNum=document.getElementById('vidaNum');
    if(vidaNum){ vidaNum.style.color=G.health<=30?'#ff5540':'#fff';
      vidaNum.classList.toggle('parpelleja',G.health<=30); }
  };

  /* ---- Quadern: creix uns segons quan hi entra una descoberta ---- */
  var _addJournal=addJournal, quadernTimer=null;
  addJournal=function(cat,id,title,text){
    var abans=G.journal.length;
    _addJournal(cat,id,title,text);
    if(G.journal.length>abans){
      var b=document.getElementById('btnQuadern');
      if(b){ b.classList.add('nou'); b.textContent='📓✨ Quadern';
        clearTimeout(quadernTimer);
        quadernTimer=setTimeout(function(){ b.classList.remove('nou'); b.textContent='📓 Quadern (N)'; },3200); }
      subtitola('En Bernat','Nova entrada al quadern: '+title+'.'); /* només subtítol: no tapa el guió */
    }
  };
})();
