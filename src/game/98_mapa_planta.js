
/* Mapa en planta (v7.8, idees de Marçal): com els mapes de joc que
   ha enviat —planta orgànica, vies que es ramifiquen, zones amb nom
   i llacs— mantenint el circuit de la ruta: aparcament → centre →
   mirador → túnel → pati → llac est → mirador entre llacs → llac oest,
   i els nivells numerats sota terra. */
(function mapaPlanta(){
  window.drawBigMap=function(){
    var cv=document.getElementById('bmCanvas'); if(!cv)return;
    var W=cv.width=cv.clientWidth*2||720, H=cv.height=cv.clientHeight*2||1000;
    var g=cv.getContext('2d');
    /* fons pergamí amb taques */
    g.fillStyle='#cbb98f'; g.fillRect(0,0,W,H);
    for(var i=0;i<70;i++){
      g.fillStyle='rgba(120,95,60,'+(0.05+Math.random()*0.08)+')';
      g.beginPath(); g.ellipse(Math.random()*W,Math.random()*H,30+Math.random()*90,20+Math.random()*60,Math.random()*3,0,7); g.fill();
    }
    function X(v){return v/100*W;} function Y(v){return v/100*H;}
    /* muntanyes */
    g.fillStyle='#8a7a5c'; g.strokeStyle='#5d4f38'; g.lineWidth=3;
    [[12,8],[30,5],[52,7],[74,5],[90,9],[8,30],[93,34]].forEach(function(m){
      g.beginPath(); g.moveTo(X(m[0]-7),Y(m[1]+4)); g.lineTo(X(m[0]),Y(m[1]-4)); g.lineTo(X(m[0]+7),Y(m[1]+4)); g.closePath(); g.fill(); g.stroke();
    });
    /* llacs orgànics */
    function llac(cx,cy,rx,ry,nom){
      g.fillStyle='#2e5f7a'; g.strokeStyle='#173a4d'; g.lineWidth=4;
      g.beginPath();
      for(var a=0;a<=6.3;a+=0.35){
        var r=1+0.18*Math.sin(a*3+cx);
        var px=X(cx+Math.cos(a)*rx*r), py=Y(cy+Math.sin(a)*ry*r);
        if(a===0)g.moveTo(px,py); else g.lineTo(px,py);
      }
      g.closePath(); g.fill(); g.stroke();
      g.fillStyle='#eaf4fa'; g.font='bold '+Math.round(W*0.032)+'px sans-serif';
      g.textAlign='center'; g.fillText(nom,X(cx),Y(cy));
    }
    llac(24,30,15,9,'Llac de l\u2019oest');
    llac(76,30,15,9,'Llac de l\u2019est');
    /* circuit de la ruta */
    var ruta=[[50,92,'Aparcament'],[50,76,'Centre d\u2019interpretació'],[34,62,'Mirador de la vall'],
      [50,50,'Túnel d\u2019entrada'],[50,40,'Pati de vagonetes'],[66,44,'Mirador entre llacs']];
    g.strokeStyle='#6b543a'; g.lineWidth=W*0.012; g.setLineDash([W*0.02,W*0.012]);
    g.beginPath(); ruta.forEach(function(p,i){ if(i===0)g.moveTo(X(p[0]),Y(p[1])); else g.lineTo(X(p[0]),Y(p[1])); });
    g.stroke(); g.setLineDash([]);
    ruta.forEach(function(p){
      g.fillStyle='#fff3d6'; g.strokeStyle='#5d4f38'; g.lineWidth=3;
      g.beginPath(); g.arc(X(p[0]),Y(p[1]),W*0.014,0,7); g.fill(); g.stroke();
      g.fillStyle='#33270f'; g.font='bold '+Math.round(W*0.03)+'px sans-serif'; g.textAlign='center';
      g.fillText(p[2],X(p[0]),Y(p[1])-W*0.025);
    });
    /* nivells sota terra: vies que es ramifiquen */
    var nivells=['Nivell 1 · La galeria de la boca','Nivell 2 · Les trinxeres',
      'Nivell 3 · Els túnels dels antics','Nivell 4 · La galeria inundada',
      'Nivell 5 · Cambra del transformador'];
    nivells.forEach(function(nom,i){
      var y=58+i*0; /* els nivells van a la banda inferior dreta */
    });
    g.fillStyle='rgba(60,45,25,0.92)'; g.fillRect(X(4),Y(95.5),X(92),Y(4));
    g.fillStyle='#ffe9b0'; g.font='bold '+Math.round(W*0.026)+'px sans-serif'; g.textAlign='center';
    g.fillText('⛏️ '+nivells.map(function(n){return n.split(' ·')[0];}).join('  →  '),X(50),Y(98.3));
    /* interruptors i ascensor */
    if(typeof cablePoints!=='undefined'){
      cablePoints.forEach(function(c,idx){
        var px=X(12+idx*10), py=Y(12);
        g.font=Math.round(W*0.045)+'px sans-serif'; g.textAlign='center';
        g.fillText(c.done?'🟢':'🔴',px,py);
      });
      g.fillStyle='#33270f'; g.font='bold '+Math.round(W*0.028)+'px sans-serif';
      g.fillText('Quadres elèctrics',X(50),Y(16));
    }
    if(typeof elevator!=='undefined'){
      g.font=Math.round(W*0.05)+'px sans-serif'; g.textAlign='center';
      g.fillText('🛗',X(90),Y(50));
      g.fillStyle='#33270f'; g.font='bold '+Math.round(W*0.026)+'px sans-serif';
      g.fillText(elevator.repaired?'Ascensor ✓':'Ascensor',X(90),Y(54));
    }
    /* en Bernat */
    var bz=(typeof G!=='undefined')?G.pz:100;
    var by=bz>6?92-(110-bz)*0.45:40;
    g.font=Math.round(W*0.06)+'px sans-serif'; g.textAlign='center';
    g.fillText('⛏️',X(50),Y(Math.max(20,Math.min(94,by))));
    g.fillStyle='#7a1d12'; g.font='bold '+Math.round(W*0.03)+'px sans-serif';
    g.fillText('← ETS AQUÍ',X(63),Y(Math.max(20,Math.min(94,by))));
  };
})();
