/* ================= QUADRES ELÈCTRICS (v11) =================
   Reparar un quadre és resoldre'l. Tres menes de feina:
   fils (connectar iguals), circuit (girar peces fins que passi el corrent)
   i seqüència (repetir l'ordre dels llums). Color i símbol sempre junts. */
var QUADRES=[ /* mateix ordre que cablePoints */
  {t:'fils',n:3},{t:'fils',n:4},{t:'circuit',c:3,f:3},{t:'circuit',c:4,f:3},{t:'sequencia',n:3},
  {t:'circuit',c:4,f:4},{t:'fils',n:5},{t:'sequencia',n:5},{t:'circuit',c:5,f:4}
];
var FILS_SEGONS=6; /* demanat per l'usuari: els fils tallats, en 6 segons o es torna a començar */
var quadreObert=null;
(function quadres(){
  var css=document.createElement('style');
  css.textContent='#quadre{position:fixed;inset:0;z-index:45;display:none;align-items:center;justify-content:center;padding:14px;background:rgba(4,8,12,.78)}'+
  '#quadre .caixa{width:min(94vw,430px);max-height:94vh;background:#2a3138;border:3px solid #596570;border-radius:14px;padding:14px;box-shadow:inset 0 0 0 2px #171b20,0 18px 50px #000;color:#f3ead6}'+
  '#quadre .cap{display:flex;align-items:center;gap:10px;margin-bottom:10px}#quadre h2{font-size:17px;margin:0;flex:1}#quadre .led{width:16px;height:16px;border-radius:50%;background:#ff4a38;box-shadow:0 0 12px #ff4a38}'+
  '#quadre.fet .led{background:#51ff7a;box-shadow:0 0 16px #51ff7a}#quadre p{margin:0 0 10px;font-size:15px;color:#d8cfb8}'+
  '#quadre button{border:none;font-weight:800}#quadre .surt{background:#454f59;color:#f3ead6;border-radius:10px;padding:8px 14px;font-size:15px}'+
  '#quadre .taula{position:relative;background:#12171c;border-radius:10px;padding:12px;touch-action:manipulation}'+
  '#quadre button:focus-visible{outline:3px solid #ffe27a;outline-offset:2px}'+
  '#quadre .fils{display:flex;justify-content:space-between}#quadre .fils div{display:flex;flex-direction:column;gap:12px}'+
  '#quadre .born{width:64px;height:54px;border-radius:10px;font-size:25px;color:#10151a;border:3px solid transparent!important}#quadre .born.tria{border-color:#fff!important;transform:scale(1.07)}#quadre .born.ok{opacity:.55}'+
  '#quadre .temps{display:flex;align-items:center;gap:10px;margin:0 0 10px}#quadre .temps i{flex:1;height:16px;border-radius:8px;background:#12171c;border:2px solid #171b20;overflow:hidden}#quadre .temps i b{display:block;height:100%;width:100%;border-radius:6px;background:#ffc84a}#quadre .temps span{min-width:34px;text-align:right;font-size:22px;font-weight:900;font-variant-numeric:tabular-nums;color:#ffd98a}#quadre .temps.poc i b{background:#ff5540}#quadre .temps.poc span{color:#ff8a70}#quadre .taula.tornem{animation:tornem .4s}@keyframes tornem{25%{transform:translateX(-7px)}75%{transform:translateX(7px)}}'+
  '#quadre svg.cables{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}'+
  '#quadre .graella{display:grid;gap:5px}#quadre .peca{aspect-ratio:1;min-width:0;min-height:0;padding:0;border-radius:8px;background:#26303a}#quadre .peca svg{width:100%;height:100%;display:block;transition:transform .14s}'+
  '#quadre .peca path{stroke:#6d7a86;stroke-width:16;fill:none;stroke-linecap:round}#quadre .peca.viva path{stroke:#ffd23f;filter:drop-shadow(0 0 5px #ffb020)}'+
  '#quadre .borns{display:flex;justify-content:space-between;font-size:14px;font-weight:800;margin:0 0 6px;color:#ffd98a}'+
  '#quadre .llums{display:grid;grid-template-columns:1fr 1fr;gap:12px}#quadre .llum{height:92px;border-radius:14px;font-size:36px;color:#0c1014;opacity:.42}#quadre .llum.on{opacity:1;box-shadow:0 0 26px currentColor;transform:scale(1.03)}'+
  '@media (prefers-reduced-motion:reduce){#quadre *{transition:none!important}}@media (max-height:520px){#quadre .caixa{width:min(94vw,360px);padding:9px}#quadre .llum{height:62px}#quadre .born{height:44px;min-height:40px}#quadre p{display:none}}';
  document.head.appendChild(css);
  var el=document.createElement('div'); el.id='quadre'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','Quadre elèctric');
  el.innerHTML='<div class="caixa"><div class="cap"><span class="led"></span><h2>Quadre elèctric</h2><button class="surt">Deixa-ho</button></div><p></p><div class="taula"></div></div>';
  document.body.appendChild(el);
  var taula=el.querySelector('.taula'), txt=el.querySelector('p'), temps=[];
  var COL=['#ff6b57','#4fc3ff','#ffd23f','#7dea7a','#d79bff'], SIM=['▲','●','■','✚','★'];
  var rellotge=null;
  function mes(f,ms){ temps.push(setTimeout(f,ms)); }
  function barreja(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.random()*(i+1)|0, t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function boto(cls,html,nom){ var b=document.createElement('button'); b.className=cls; b.innerHTML=html; b.setAttribute('aria-label',nom); return b; }
  function malament(){ beep(160,70,0.25,'sawtooth',0.1); if(navigator.vibrate)try{navigator.vibrate(60);}catch(e){} }

  function fils(q,fet){
    txt.textContent='Uneix cada born amb el seu igual en '+FILS_SEGONS+' segons.';
    var ids=[]; for(var i=0;i<q.n;i++)ids.push(i);
    taula.innerHTML='<svg class="cables"></svg><div class="fils"><div></div><div></div></div>';
    var cols=taula.querySelectorAll('.fils div'), svg=taula.querySelector('svg'), tria=null, units=0, dreta=barreja(ids);
    if(dreta.every(function(d,i){return d===i;}))dreta.reverse();
    function posa(col,llista,costat){ llista.forEach(function(id){ var b=boto('born',SIM[id],'Born '+SIM[id]+(costat?', dreta':', esquerra')); b.style.background=COL[id]; b.onclick=function(){ toca(b,id,costat); }; col.appendChild(b); }); }
    /* el temps corre des del primer toc; si s'acaba, els cables cauen i torna a començar */
    var T=document.createElement('div'); T.className='temps'; T.innerHTML='<i><b></b></i><span></span>'; taula.parentNode.insertBefore(T,taula);
    var queda=FILS_SEGONS, bip=3; pintaTemps();
    function pintaTemps(){ T.querySelector('b').style.width=Math.max(0,queda/FILS_SEGONS*100)+'%'; T.querySelector('span').textContent=Math.ceil(Math.max(0,queda)); T.classList.toggle('poc',queda<=2); }
    function engega(){ if(rellotge)return; var abans=performance.now(); rellotge=setInterval(function(){ var ara=performance.now(); queda-=Math.min(0.25,(ara-abans)/1000); abans=ara; if(queda<=bip-1&&bip>1){ bip--; beep(880,880,0.05,'square',0.04); } pintaTemps(); if(queda<=0)torna(); },50); }
    function torna(){ clearInterval(rellotge); rellotge=null; malament(); queda=FILS_SEGONS; bip=3; units=0; tria=null; svg.innerHTML=''; [].forEach.call(taula.querySelectorAll('.born'),function(z){z.classList.remove('ok','tria');}); txt.textContent='S\'ha acabat el temps. Torna-hi.'; taula.classList.remove('tornem'); void taula.offsetWidth; taula.classList.add('tornem'); pintaTemps(); }
    function toca(b,id,costat){
      if(b.classList.contains('ok')||units===q.n)return;
      engega();
      if(!tria||tria.costat===costat){ if(tria)tria.b.classList.remove('tria'); tria={b:b,id:id,costat:costat}; b.classList.add('tria'); beep(500,620,0.06,'sine',0.05); return; }
      if(tria.id!==id){ malament(); tria.b.classList.remove('tria'); tria=null; return; }
      var R=taula.getBoundingClientRect(), A=(costat?tria.b:b).getBoundingClientRect(), B=(costat?b:tria.b).getBoundingClientRect();
      var x1=A.right-R.left,y1=A.top+A.height/2-R.top,x2=B.left-R.left,y2=B.top+B.height/2-R.top, p=document.createElementNS('http://www.w3.org/2000/svg','path');
      p.setAttribute('d','M'+x1+' '+y1+' C'+(x1+55)+' '+(y1+22)+' '+(x2-55)+' '+(y2+22)+' '+x2+' '+y2); p.setAttribute('stroke',COL[id]); p.setAttribute('stroke-width','8'); p.setAttribute('fill','none'); p.setAttribute('stroke-linecap','round'); svg.appendChild(p);
      [tria.b,b].forEach(function(z){z.classList.remove('tria');z.classList.add('ok');}); tria=null; units++; beep(420+units*90,700+units*90,0.12,'triangle',0.1); if(units===q.n){ clearInterval(rellotge); rellotge=null; fet(); }
    }
    posa(cols[0],ids,0); posa(cols[1],dreta,1);
  }

  /* Circuit: 0 amunt, 1 dreta, 2 avall, 3 esquerra */
  var DX=[0,1,0,-1], DY=[-1,0,1,0];
  function circuit(q,fet){
    txt.textContent='Toca les peces per girar-les fins que el corrent arribi a la bombeta.';
    var C=q.c,F=q.f,cel=[],cami=null;
    while(!cami){ var x=0,y=0,vist={'0,0':1},c=[[0,0]]; for(var pas=0;pas<60;pas++){ if(x===C-1&&y===F-1)break; var op=[0,1,2,3].filter(function(d){var a=x+DX[d],b=y+DY[d];return a>=0&&b>=0&&a<C&&b<F&&!vist[a+','+b];}); if(!op.length)break; var d=op[Math.random()*op.length|0]; x+=DX[d]; y+=DY[d]; vist[x+','+y]=1; c.push([x,y]); } if(x===C-1&&y===F-1&&c.length>=C+F-1)cami=c; }
    for(var i=0;i<C*F;i++)cel.push(Math.random()<0.5?[0,1]:[0,2]);
    cami.forEach(function(p,k){ var ant=k?cami[k-1]:[-1,0], seg=k<cami.length-1?cami[k+1]:[C,F-1]; function dir(a){return [0,1,2,3].filter(function(d){return p[0]+DX[d]===a[0]&&p[1]+DY[d]===a[1];})[0];} cel[p[1]*C+p[0]]=[dir(ant),dir(seg)]; });
    cel=cel.map(function(a){ return {b:a,r:0}; }); do{ cel.forEach(function(e){e.r=Math.random()*4|0;}); }while(corrent().ok);
    taula.innerHTML='<div class="borns"><span>⚡ entra ▸</span><span>▸ 💡 surt</span></div><div class="graella" style="grid-template-columns:repeat('+C+',1fr)"></div>';
    var g=taula.querySelector('.graella'), P=[[50,0],[100,50],[50,100],[0,50]], acabat=false;
    function ob(e){ return e.b.map(function(d){return (d+e.r)%4;}); }
    function corrent(){ var v={},x=0,y=0,ent=3,ok=false; for(var n=0;n<C*F+1;n++){ if(x===C&&y===F-1){ ok=true; break; } if(x<0||y<0||x>=C||y>=F||v[y*C+x])break; var o=ob(cel[y*C+x]); if(o.indexOf(ent)<0)break; v[y*C+x]=1; var s=o[0]===ent?o[1]:o[0]; x+=DX[s]; y+=DY[s]; ent=(s+2)%4; } return {ok:ok,v:v}; }
    cel.forEach(function(e,i){ var a=P[e.b[0]],b2=P[e.b[1]], b=boto('peca','<svg viewBox="0 0 100 100"><path d="M'+a+' Q50 50 '+b2+'"/></svg>','Peça '+(i%C+1)+', fila '+((i/C|0)+1)+': gira'); e.el=b; b.onclick=function(){ if(acabat)return; e.r++; beep(300,340,0.04,'square',0.04); pinta(); }; g.appendChild(b); });
    function pinta(){ var r=corrent(); cel.forEach(function(e,i){ e.el.firstChild.style.transform='rotate('+e.r*90+'deg)'; e.el.classList.toggle('viva',!!r.v[i]); }); if(r.ok&&!acabat){ acabat=true; fet(); } }
    pinta();
    window.__quadreSol=function(){ cel.forEach(function(e){ e.r=Math.ceil(e.r/4)*4; }); pinta(); };
  }

  function sequencia(q,fet){
    txt.textContent='Mira l\'ordre dels llums i repeteix-lo.';
    taula.innerHTML='<div class="llums"></div><button class="surt torna" style="margin-top:12px;width:100%">Torna-m\'ho a ensenyar</button>';
    var w=taula.querySelector('.llums'), ll=[], ordre=[], pos=0, espera=true, torn=0;
    for(var i=0;i<q.n;i++){ var s; do{s=Math.random()*4|0;}while(i&&s===ordre[i-1]); ordre.push(s); }
    for(i=0;i<4;i++)(function(k){ var b=boto('llum',SIM[k],'Llum '+SIM[k]); b.style.background=COL[k]; b.style.boxShadow=''; b.onclick=function(){ if(espera)return; encen(k); if(ordre[pos]===k){ pos++; if(pos===q.n){ espera=true; mes(fet,350); } } else { espera=true; mes(function(){ malament(); mostra(); },260); } }; w.appendChild(b); ll.push(b); })(i);
    function encen(k){ ll[k].classList.add('on'); beep(330+k*110,330+k*110,0.22,'triangle',0.12); mes(function(){ll[k].classList.remove('on');},300); }
    function mostra(){ var t=++torn; espera=true; pos=0; ordre.forEach(function(k,i){ mes(function(){ if(t===torn)encen(k); },600+i*560); }); mes(function(){ if(t===torn)espera=false; },500+q.n*560); }
    taula.querySelector('.torna').onclick=mostra; mostra();
    window.__quadreSol=function(){ torn++; espera=true; fet(); };
  }

  function netejaTemps(){ clearInterval(rellotge); rellotge=null; var T=el.querySelector('.temps'); if(T)T.remove(); }
  function tanca(){ netejaTemps(); temps.forEach(clearTimeout); temps=[]; el.style.display='none'; el.classList.remove('fet'); quadreObert=null; G.mode='playing'; lastT=performance.now(); touch.repair=false; keys.KeyE=false; }
  function obre(it){
    var i=cablePoints.indexOf(it.cp), q=QUADRES[i]; quadreObert=it; G.mode='quadre'; window.__corre=false; for(var k in keys)keys[k]=false;
    el.style.display='flex'; el.querySelector('h2').textContent='Quadre elèctric · '+({fils:'fils tallats',circuit:'circuit',sequencia:'encesa'})[q.t];
    var fet=function(){ el.classList.add('fet'); beep(620,930,0.14,'sine',0.09); mes(function(){ var x=quadreObert; tanca(); if(x){ _doQ(x); if(x.cp.done)celebraQuadre(x.cp); } },750); };
    window.__quadreSol=null; netejaTemps(); ({fils:fils,circuit:circuit,sequencia:sequencia})[q.t](q,fet);
    var b=taula.querySelector('button'); if(b)b.focus({preventScroll:true});
  }
  el.querySelector('.cap .surt').onclick=tanca;
  /* Teclat: fletxes per moure's entre peces, Retorn per triar, Escapada per sortir */
  window.addEventListener('keydown',function(e){
    if(!quadreObert)return;
    if(e.code==='Escape'){ e.preventDefault(); tanca(); return; }
    var d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.code]; if(d===undefined)return; e.preventDefault(); e.stopPropagation();
    var a=document.activeElement, A=a.getBoundingClientRect(), ax=A.left+A.width/2, ay=A.top+A.height/2, m=null, md=1e9;
    [].forEach.call(taula.querySelectorAll('button'),function(b){ if(b===a)return; var B=b.getBoundingClientRect(),x=B.left+B.width/2-ax,y=B.top+B.height/2-ay, f=x*DX[d]+y*DY[d], l=Math.abs(x*DY[d])+Math.abs(y*DX[d]); if(f>4&&f+l*2<md){md=f+l*2;m=b;} }); if(m)m.focus();
  },true);
  var _doQ=doInteract;
  doInteract=function(it){ if(it.act==='cable'&&!it.cp.done&&!(it.cp.floor===5&&!G.tapDone)){ obre(it); return; } _doQ(it); };
})();
