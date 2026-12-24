/* ================= EL SO DE LA MINA (v11) =================
   Només sota terra (a fora no hi ha ambient, com va demanar Marçal).
   Tot és sintetitzat: aire, gotes amb eco, brunzit dels quadres, passos i portes. */
var soMina=null;
(function so(){
  function crea(){
    var ac=audio(); if(!ac)return null; var m=ac.createGain(); m.gain.value=0; m.connect(ac.destination);
    var len=ac.sampleRate*3, buf=ac.createBuffer(1,len,ac.sampleRate), d=buf.getChannelData(0), l=0; for(var i=0;i<len;i++){ l=(l+0.02*(Math.random()*2-1))/1.02; d[i]=l*3.2*Math.min(1,i/4000,(len-i)/4000); }
    var s=ac.createBufferSource(); s.buffer=buf; s.loop=true; var f=ac.createBiquadFilter(); f.type='lowpass'; f.frequency.value=320; var ga=ac.createGain(); ga.gain.value=0.2; s.connect(f); f.connect(ga); ga.connect(m); s.start();
    var ec=ac.createDelay(1), fb=ac.createGain(), wet=ac.createGain(); ec.delayTime.value=0.34; fb.gain.value=0.42; wet.gain.value=0.5; ec.connect(fb); fb.connect(ec); ec.connect(wet); wet.connect(m);
    var br=ac.createOscillator(), bf=ac.createBiquadFilter(), bg=ac.createGain(); br.type='sawtooth'; br.frequency.value=100; bf.type='lowpass'; bf.frequency.value=420; bg.gain.value=0; br.connect(bf); bf.connect(bg); bg.connect(m); br.start();
    var sb=ac.createBuffer(1,ac.sampleRate*0.12|0,ac.sampleRate), sd=sb.getChannelData(0); for(i=0;i<sd.length;i++)sd[i]=(Math.random()*2-1)*Math.pow(1-i/sd.length,3);
    return {ac:ac,m:m,f:f,ga:ga,ec:ec,bg:bg,br:br,pas:sb,gota:1,cruix:9};
  }
  function to(S,f0,f1,dur,vol,tipus){ var t=S.ac.currentTime,o=S.ac.createOscillator(),g=S.ac.createGain(); o.type=tipus||'sine'; o.frequency.setValueAtTime(f0,t); o.frequency.exponentialRampToValueAtTime(f1,t+dur*0.7); g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(vol,t+0.012); g.gain.exponentialRampToValueAtTime(0.0001,t+dur); o.connect(g); g.connect(S.m); g.connect(S.ec); o.start(t); o.stop(t+dur+0.05); }
  function pas(S,moll,corre){ var t=S.ac.currentTime,s=S.ac.createBufferSource(),f=S.ac.createBiquadFilter(),g=S.ac.createGain(); s.buffer=S.pas; s.playbackRate.value=(moll?0.6:0.9)+Math.random()*0.25; f.type=moll?'bandpass':'lowpass'; f.frequency.value=moll?1500:620+Math.random()*240; g.gain.value=(moll?0.55:0.42)*(corre?1.25:1); s.connect(f); f.connect(g); g.connect(S.ac.destination); if(G.pz<6)g.connect(S.ec); s.start(t); }
  /*              aire(Hz) volum gotes/s */
  var ZONA=[null,[330,0.16,0.35],[420,0.2,0.2],[240,0.24,0.5],[300,0.16,1.3],[200,0.26,0.7]], dist=0, px=0, pz=0, obertes=0;
  var _uwS=updateWorld;
  updateWorld=function(dt){
    _uwS(dt); if(!soMina)soMina=crea(); var S=soMina; if(!S)return;
    var dins=G.pz<6&&G.finaleStage<2, z=ZONA[dins?floorAt(G.pz).n:1]||ZONA[1], t=S.ac.currentTime;
    S.m.gain.setTargetAtTime(soOn&&dins?0.7:0,t,0.5); S.f.frequency.setTargetAtTime(z[0],t,0.8); S.ga.gain.setTargetAtTime(z[1]*(G.finaleStage===1?2.4:1),t,0.6);
    var prop=99,cp=null; cablePoints.forEach(function(c){var d=Math.hypot(c.x-G.px,c.z-G.pz); if(d<prop){prop=d;cp=c;}});
    S.bg.gain.setTargetAtTime(prop<9&&cp?(1-prop/9)*(cp.done?0.05:0.09*(Math.random()<0.25?0:1)):0,t,0.05);
    var d=Math.hypot(G.px-px,G.pz-pz); px=G.px; pz=G.pz; if(d<1&&G.grounded&&!G.anim){ dist+=d; if(dist>(window.__corre?2.1:1.55)){ dist=0; if(soOn)pas(S,dins&&G.pz<-124&&(FY(G.pz)<=-9),window.__corre); } }
    if(!dins||!soOn)return;
    S.gota-=dt*z[2]; if(S.gota<=0){ S.gota=0.4+Math.random()*1.6; var f=900+Math.random()*800; to(S,f,f*0.42,0.16,0.09); }
    S.cruix-=dt; if(S.cruix<=0){ S.cruix=9+Math.random()*16; to(S,58+Math.random()*30,36,0.9,0.12,'triangle'); }
    var ob=gates.filter(function(g){return g.open;}).length; if(ob>obertes&&G.mode==='playing'){ to(S,70,42,1.5,0.32,'sawtooth'); to(S,190,120,0.5,0.12,'square'); var gt=gates[ob-1]; burst(0,FY(gt.z)+1,gt.z,0xcbb27a,22,2.4,1.2,-1); } obertes=ob;
  };
  /* Fora de la partida (quadern, quadre, final) l'ambient s'abaixa sol */
  setInterval(function(){ if(soMina&&G.mode!=='playing')soMina.m.gain.setTargetAtTime(soOn&&G.pz<6&&(G.mode==='quadern'||G.mode==='quadre')?0.25:0,soMina.ac.currentTime,0.3); },300);
})();
