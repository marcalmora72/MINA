
/* Mapa isomètric (v7.9, Marçal): terreny en rombe isomètric, llacs
   a les valls (no sobre les muntanyes), ascensor a prop del pati de
   vagonetes i quadres elèctrics dibuixats com a quadres ⚡ amb
   llegenda clara. Circuit de la ruta mantingut. */
(function mapaIso(){
  window.drawBigMap=function(){
    var cv=document.getElementById('bigMapCanvas'); if(!cv)return;
    var W=cv.width=cv.clientWidth*2||720, H=cv.height=cv.clientHeight*2||1000;
    var g=cv.getContext('2d');
    g.fillStyle='#b8d4e8'; g.fillRect(0,0,W,H);
    /* projecció isomètrica: x,y del món -> pantalla */
    function P(x,y,z){ z=z||0;
      return [W/2+(x-y)*W*0.021, H*0.16+(x+y)*H*0.0115-z*H*0.02]; }
    function poly(pts,fill,stroke){
      g.beginPath(); pts.forEach(function(p,i){ if(i===0)g.moveTo(p[0],p[1]); else g.lineTo(p[0],p[1]); });
      g.closePath(); g.fillStyle=fill; g.fill();
      if(stroke){ g.strokeStyle=stroke; g.lineWidth=2; g.stroke(); }
    }
    /* base del terreny */
    poly([P(0,0),P(20,0),P(20,20),P(0,20)],'#7fae5a','#5d8140');
    poly([P(0,20),P(20,20),[P(20,20)[0],P(20,20)[1]+H*0.05],[P(0,20)[0],P(0,20)[1]+H*0.05]],'#6b4f33');
    poly([P(20,0),P(20,20),[P(20,20)[0],P(20,20)[1]+H*0.05],[P(20,0)[0],P(20,0)[1]+H*0.05]],'#5a4230');
    /* muntanyes al fons */
    function muntanya(x,y,h){
      var b=P(x,y), l=P(x-2.2,y+1), r=P(x+1,y-2.2), t=P(x,y,h);
      poly([l,b,t],'#8d99a6','#5d6a76'); poly([b,r,t],'#aeb9c4','#5d6a76');
      poly([[t[0]-W*0.02,t[1]+H*0.025],t,[t[0]+W*0.02,t[1]+H*0.025]],'#ffffff');
    }
    muntanya(3,2,4.5); muntanya(8,1,5.5); muntanya(13,2,4.8); muntanya(18,3,4);
    /* llacs a les valls, plans sobre el terreny */
    function llac(x,y,rx,ry,nom){
      var c=P(x,y); g.beginPath();
      g.ellipse(c[0],c[1],rx*W*0.021,ry*H*0.016,0,0,7);
      g.fillStyle='#2e6b9a'; g.fill(); g.strokeStyle='#1d4a6b'; g.lineWidth=3; g.stroke();
      g.fillStyle='#eaf4fa'; g.font='bold '+Math.round(W*0.03)+'px sans-serif';
      g.textAlign='center'; g.fillText(nom,c[0],c[1]);
    }
    llac(4.5,10,3.4,2.6,'Llac de l\u2019oest');
    llac(15.5,10,3.4,2.6,'Llac de l\u2019est');
    /* circuit */
    var ruta=[[10,19,'Aparcament'],[10,15.5,'Centre d\u2019interpretació'],[6.5,13,'Mirador de la vall'],
      [10,11,'Túnel d\u2019entrada'],[10,8.5,'Pati de vagonetes'],[13.5,12.5,'Mirador entre llacs']];
    g.strokeStyle='#8a6a45'; g.lineWidth=W*0.014; g.setLineDash([W*0.02,W*0.012]);
    g.beginPath(); ruta.forEach(function(p,i){ var s=P(p[0],p[1]);
      if(i===0)g.moveTo(s[0],s[1]); else g.lineTo(s[0],s[1]); }); g.stroke(); g.setLineDash([]);
    /* casa del centre */
    var hc=P(10,15.5);
    poly([[hc[0]-W*0.05,hc[1]],[hc[0],hc[1]-H*0.035],[hc[0]+W*0.05,hc[1]],[hc[0],hc[1]+H*0.02]],'#e8dcc0','#8a6a45');
    poly([[hc[0]-W*0.055,hc[1]-H*0.01],[hc[0],hc[1]-H*0.06],[hc[0]+W*0.055,hc[1]-H*0.01]],'#b03a2a','#7a2418');
    ruta.forEach(function(p){
      var s=P(p[0],p[1]);
      g.fillStyle='#fff3d6'; g.strokeStyle='#5d4f38'; g.lineWidth=3;
      g.beginPath(); g.arc(s[0],s[1],W*0.013,0,7); g.fill(); g.stroke();
      g.fillStyle='#26331c'; g.font='bold '+Math.round(W*0.028)+'px sans-serif'; g.textAlign='center';
      g.fillText(p[2],s[0],s[1]-H*0.022);
    });
    /* ascensor A PROP del pati de vagonetes */
    var asc=P(11.8,8.5);
    g.font=Math.round(W*0.055)+'px sans-serif'; g.textAlign='center';
    g.fillText('🛗',asc[0],asc[1]);
    g.fillStyle='#26331c'; g.font='bold '+Math.round(W*0.027)+'px sans-serif';
    g.fillText((typeof elevator!=='undefined'&&elevator.repaired)?'Ascensor ✓':'Ascensor',asc[0],asc[1]+H*0.03);
    /* quadres elèctrics: caixes amb ⚡, vermell pendent / verd reparat */
    if(typeof cablePoints!=='undefined'){
      cablePoints.forEach(function(c,i){
        var s=P(3+i*1.75,18.6), w=W*0.045, h=H*0.035;
        g.fillStyle=c.done?'#2e9a4a':'#c0392b';
        g.strokeStyle='#33270f'; g.lineWidth=2;
        g.fillRect(s[0]-w/2,s[1]-h,w,h); g.strokeRect(s[0]-w/2,s[1]-h,w,h);
        g.fillStyle='#ffe94a'; g.font='bold '+Math.round(W*0.032)+'px sans-serif';
        g.textAlign='center'; g.fillText('⚡',s[0],s[1]-h*0.18);
      });
      var lc=P(10,19.8);
      g.fillStyle='#26331c'; g.font='bold '+Math.round(W*0.028)+'px sans-serif';
      g.fillText('Quadres elèctrics:  ⚡ vermell = per reparar · verd = reparat',lc[0],H*0.965);
    }
    /* nivells */
    g.fillStyle='rgba(38,51,28,0.92)'; g.fillRect(W*0.04,H*0.905,W*0.92,H*0.038);
    g.fillStyle='#ffe9b0'; g.font='bold '+Math.round(W*0.027)+'px sans-serif'; g.textAlign='center';
    g.fillText('⛏️ Nivell 1 → Nivell 2 → Nivell 3 → Nivell 4 → Nivell 5',W/2,H*0.933);
    /* en Bernat */
    var bz=(typeof G!=='undefined')?G.pz:100;
    var bp=bz>6?P(10,19-(110-bz)*0.09):P(10,8.5);
    g.font=Math.round(W*0.055)+'px sans-serif'; g.fillText('⛏️',bp[0],bp[1]-H*0.02);
    g.fillStyle='#7a1d12'; g.font='bold '+Math.round(W*0.028)+'px sans-serif';
    g.fillText('← ETS AQUÍ',bp[0]+W*0.11,bp[1]-H*0.025);
  };
  /* Botó MAPA ben visible al HUD */
  var b=document.createElement('button'); b.id='btnMapa'; b.textContent='🗺️ MAPA';
  b.style.cssText='position:fixed;left:10px;bottom:calc(150px + env(safe-area-inset-bottom,0px));z-index:25;'+
    'padding:10px 14px;border-radius:14px;border:2px solid #ffe9b0;background:rgba(20,30,18,.92);'+
    'color:#ffe9b0;font-weight:800;font-size:15px';
  b.addEventListener('click',function(){ if(typeof openBigMap==='function')openBigMap(); });
  document.body.appendChild(b);
  setInterval(function(){ b.style.display=(typeof G!=='undefined'&&G.started)?'block':'none'; },400);
})();
