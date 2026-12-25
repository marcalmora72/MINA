/* ================= PISTES DE PAS (v13) =================
   L'usuari s'hi va encallar: davant dels taulons buscava dinamita, que era a
   l'altra banda. Ara, davant de cada obstacle, el joc diu què cal prémer i,
   si falta dinamita, on n'hi ha. La dinamita també trenca els taulons, i no es
   pot acabar mentre faci falta. */
(function pistes(){
  var css=document.createElement('style');
  css.textContent='#pista{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(150px + env(safe-area-inset-bottom,0px));width:max-content;max-width:min(92vw,430px);box-sizing:border-box;z-index:8;display:none;pointer-events:none;text-align:center;background:rgba(16,11,7,.9);border:2px solid #ffc84a;border-radius:14px;padding:10px 14px;color:#fff1cf;font-size:15px;line-height:1.35}#pista b{color:#ffd76a}'+
    '@media (orientation:portrait){#pista{left:12px;transform:none;bottom:calc(238px + env(safe-area-inset-bottom,0px));max-width:72vw}}body.pista #toast,body.pista #objective{display:none!important}body.escena #pista{display:none!important}';
  document.head.appendChild(css);
  var el=document.createElement('div'); el.id='pista'; el.setAttribute('role','status'); document.body.appendChild(el);
  var LLOCS=[[7.4,-101.4,'darrere els taulons de la dreta, en aquest mateix nivell'],[sala('polvori').x,sala('polvori').z,'al polvorí vell, a la Volta de les vagonetes, al nivell 2'],[-3.8,-136,'al començament del nivell 4']];
  function on(){ /* la més a mà que quedi; si no en queda cap, la caixa del nivell 3 es torna a omplir */
    var P=pickups.filter(function(p){return p.kind==='dynamite';}), q=null;
    LLOCS.forEach(function(l){ if(!q&&P.some(function(p){return !p.taken&&Math.hypot(p.x-l[0],p.z-l[1])<9;}))q=l; });
    if(!q){ q=LLOCS[0]; P.forEach(function(p){ if(Math.hypot(p.x-q[0],p.z-q[1])<1){ p.taken=false; p.g.visible=true; } }); }
    return q[2];
  }
  /* un senyal que es veu de lluny damunt de cada cartutx */
  pickups.forEach(function(p){ if(p.kind!=='dynamite')return; var h=new THREE.Mesh(new THREE.SphereGeometry(0.42,16,12),new THREE.MeshBasicMaterial({color:0xff5a2a,transparent:true,opacity:0.22,depthWrite:false})); h.position.y=0.34; p.g.add(h); });
  function text(){
    if(G.mode!=='playing'||G.anim)return '';
    var tecla=function(k){return isTouch?'':' ('+k+')';}, b=null, i;
    for(i=0;i<barricades.length;i++){ var q=barricades[i]; if(!q.dead&&Math.hypot(G.px-q.x,G.pz-q.z)<4.6)b=q; }
    if(b){
      if(G.aiming)return '🎯 Apunta als taulons i <b>torna a prémer</b> el mateix botó';
      if(b.hp<2)return '🪵 Ja cedeixen! <b>Una pedra més</b> amb la FONA'+tecla('F');
      return '🪵 <b>Taulons vells.</b> No cal dinamita: prem <b>FONA</b>'+tecla('F')+' per apuntar i torna-la a prémer per tirar. Amb dues pedres cauen.';
    }
    if(rockWall.alive&&Math.hypot(G.px+2,G.pz+119)<4.8){
      if(liveDyn)return '💥 <b>Enrere!</b>';
      return G.dynamite>0?'💥 <b>Paret esquerdada.</b> Mira-la, prem <b>DINAMITA</b>'+tecla('X')+' i fes tres passes enrere.':'💥 <b>Paret esquerdada.</b> Només cau amb dinamita. N\'hi ha <b>'+on()+'</b>.';
    }
    return '';
  }
  var ara='', t=0;
  updateWorld=(function(_u){ return function(dt){ _u(dt); t-=dt; if(t>0)return; t=0.15; mostra(text()); }; })(updateWorld);
  function mostra(q){ if(q===ara)return; ara=q; el.innerHTML=q; el.style.display=q?'block':'none'; document.body.classList.toggle('pista',!!q); }
  setInterval(function(){ if(G.mode!=='playing')mostra(''); },300);
  /* la dinamita també fa caure els taulons */
  explodeDynamite=(function(_e){ return function(){ var d=liveDyn; _e(); barricades.forEach(function(b){ if(b.dead||Math.hypot(b.x-d.x,b.z-d.z)>4)return; b.dead=true; dyn.remove(b.g); burst(b.x,solY(b.x,b.z)+1.3,b.z,0xa5763a,26,5,0.7,7); addScore(50); }); }; })(explodeDynamite);
})();
