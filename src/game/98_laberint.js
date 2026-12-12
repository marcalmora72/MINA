
/* v9.2: laberint a tots els nivells + brúixola al mòbil */
(function laberint(){
  var roca=new THREE.MeshStandardMaterial({color:0x46586a,roughness:.95});
  /* parets de laberint amb pas altern, mai sobre les vies (x=0 lliure) */
  var murs=[[-24,1],[-32,-1],[-52,-1],[-66,1],[-92,1],[-106,-1],[-132,-1],[-148,1],[-172,1],[-190,-1]];
  murs.forEach(function(m){
    var z=m[0], dir=m[1];
    for(var i=0;i<4;i++){
      var r=new THREE.Mesh(new THREE.DodecahedronGeometry(1.15,0),roca);
      r.position.set(dir*(2.1+i*0.85),FY(z)+1.1,z+(i%2?0.5:-0.5));
      r.scale.set(1,1.9,1); r.rotation.y=i*0.7; scene.add(r);
    }
    if(typeof staticBlockers!=='undefined')
      staticBlockers.push({x0:Math.min(dir*1.6,dir*5.2),x1:Math.max(dir*1.6,dir*5.2),z0:z-1.1,z1:z+1.1});
  });
  /* camins que no porten enlloc, amb rètol i recompensa petita */
  [[-44,-1],[-84,1],[-124,-1],[-164,1],[-202,-1]].forEach(function(c){
    var z=c[0], dir=c[1];
    makeSign('Camí sense sortida?',dir*3.4,FY(z)+0.6,z,false,0);
    for(var i=0;i<3;i++){
      var r=new THREE.Mesh(new THREE.DodecahedronGeometry(1.3,0),roca);
      r.position.set(dir*7.6,FY(z)+1.2,z-1.6+i*1.6); r.scale.set(1,2,1); scene.add(r);
    }
    if(typeof addPickup==='function')addPickup('can',dir*6.2,z,{y:FY(z)});
    if(typeof WALK!=='undefined')WALK.push({x0:Math.min(0,dir*7),x1:Math.max(0,dir*7),z0:z-2,z1:z+2});
  });
  /* brúixola: fletxa que gira cap a l'objectiu (quadre pendent) */
  var bru=document.createElement('div');
  bru.style.cssText='position:fixed;top:calc(64px + env(safe-area-inset-top,0px));right:12px;z-index:24;'+
    'width:58px;height:58px;border-radius:50%;background:rgba(10,18,28,.88);border:2px solid #7fd8e8;'+
    'display:none;align-items:center;justify-content:center;flex-direction:column;color:#ffe9b0';
  bru.innerHTML='<div id="bruFletxa" style="font-size:26px;line-height:1;transition:transform .25s">⬆</div>'+
    '<div style="font-size:9px;font-weight:800;letter-spacing:.08em">SEGUEIX</div>';
  document.body.appendChild(bru);
  setInterval(function(){
    if(typeof G==='undefined'||!G.started){bru.style.display='none';return;}
    bru.style.display='flex';
    var obj=null,best=1e9;
    if(typeof cablePoints!=='undefined')cablePoints.forEach(function(c){
      if(c.done)return;
      var d=Math.hypot(c.x-G.px,c.z-G.pz); if(d<best){best=d;obj=c;}
    });
    if(!obj)obj={x:0,z:-210};
    var ang=Math.atan2(obj.x-G.px,-(obj.z-G.pz));
    var cap=(typeof G.heading==='number')?G.heading:0;
    var f=document.getElementById('bruFletxa');
    if(f)f.style.transform='rotate('+((ang-cap)*180/Math.PI)+'deg)';
  },200);
})();
