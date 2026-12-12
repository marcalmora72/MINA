
/* Ambient de gruta sintetitzat (v8.5, Marçal): gotes amb eco, aire
   suau i cruixits de fusta, només sota terra i a volum baix. */
(function ambient(){
  var ctx=null, master=null, engegat=false;
  function crea(){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain(); master.gain.value=0; master.connect(ctx.destination);
    /* aire: soroll filtrat */
    var buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);
    var d=buf.getChannelData(0);
    for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    var src=ctx.createBufferSource(); src.buffer=buf; src.loop=true;
    var f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=320;
    var g=ctx.createGain(); g.gain.value=0.05;
    src.connect(f); f.connect(g); g.connect(master); src.start();
    var lfo=ctx.createOscillator(); lfo.frequency.value=0.07;
    var lg=ctx.createGain(); lg.gain.value=0.025;
    lfo.connect(lg); lg.connect(g.gain); lfo.start();
    /* eco per a les gotes */
    window.__minaEco=ctx.createDelay(1); window.__minaEco.delayTime.value=0.34;
    var fb=ctx.createGain(); fb.gain.value=0.45;
    window.__minaEco.connect(fb); fb.connect(window.__minaEco);
    window.__minaEco.connect(master);
  }
  function gota(){
    if(!ctx)return;
    var t=ctx.currentTime, o=ctx.createOscillator(), g=ctx.createGain();
    o.type='sine';
    o.frequency.setValueAtTime(1400+Math.random()*700,t);
    o.frequency.exponentialRampToValueAtTime(700,t+0.09);
    g.gain.setValueAtTime(0.12,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+0.25);
    o.connect(g); g.connect(master); g.connect(window.__minaEco);
    o.start(t); o.stop(t+0.3);
    setTimeout(gota,1800+Math.random()*4200);
  }
  function cruixit(){
    if(!ctx)return;
    var t=ctx.currentTime, o=ctx.createOscillator(), g=ctx.createGain();
    o.type='sawtooth'; o.frequency.setValueAtTime(90+Math.random()*40,t);
    o.frequency.linearRampToValueAtTime(60,t+0.5);
    g.gain.setValueAtTime(0.0,t);
    g.gain.linearRampToValueAtTime(0.02,t+0.2);
    g.gain.linearRampToValueAtTime(0.0,t+0.55);
    var f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=240;
    o.connect(f); f.connect(g); g.connect(master);
    o.start(t); o.stop(t+0.6);
    setTimeout(cruixit,9000+Math.random()*14000);
  }
  setInterval(function(){
    if(typeof G==='undefined'||!G.started)return;
    if(!engegat){ engegat=true; try{ crea(); gota(); cruixit(); }catch(e){} }
    if(ctx&&master){
      if(ctx.state==='suspended')ctx.resume();
      var sota=G.pz<6;
      master.gain.linearRampToValueAtTime(sota?0.5:0.0,ctx.currentTime+1.2);
    }
  },800);
})();
