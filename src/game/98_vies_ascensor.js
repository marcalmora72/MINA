
/* v8.9: vies sense cap pedra + ascensor remodelat i clar */
(function viesAscensor(){
  /* 1. Fora qualsevol pedra/estalagmita del corredor de les vies */
  var tretes=0;
  scene.traverse(function(o){
    if(!o.isMesh||!o.geometry)return;
    var tipus=o.geometry.type||'';
    if(!/Dodecahedron|Icosahedron|Cone/.test(tipus))return;
    var p=new THREE.Vector3(); o.getWorldPosition(p);
    if(p.z<2&&p.z>-220&&Math.abs(p.x)<1.7&&p.y<FY(p.z)+2.2){
      o.visible=false; tretes++;
    }
  });
  /* també els bloquejadors invisibles sobre les vies */
  if(typeof staticBlockers!=='undefined'){
    for(var i=staticBlockers.length-1;i>=0;i--){
      var r=staticBlockers[i];
      if(r.z1<2&&r.x0<1.2&&r.x1>-1.2&&(r.x1-r.x0)<3.4)staticBlockers.splice(i,1);
    }
  }
  /* 2. Ascensor remodelat: gàbia, cables, plataforma i rètol clar */
  var x=-4.3,z=-6,y0=FY(z);
  var ferro=new THREE.MeshStandardMaterial({color:0x8a5a2e,roughness:.55,metalness:.45});
  var groc=new THREE.MeshStandardMaterial({color:0xffc83d,roughness:.5,emissive:0x664400,emissiveIntensity:.5});
  var grup=new THREE.Group(); grup.position.set(x,y0,z); scene.add(grup);
  function caixa(w,h,d,px,py,pz,mat){
    var m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat||ferro);
    m.position.set(px,py,pz); grup.add(m); return m;
  }
  /* quatre pals de la gàbia */
  [[-0.95,-0.95],[0.95,-0.95],[-0.95,0.95],[0.95,0.95]].forEach(function(c){
    caixa(0.14,5.6,0.14,c[0],2.8,c[1]);
  });
  /* barres horitzontals de gàbia */
  [0.4,1.6,2.8,4.0,5.2].forEach(function(h){
    caixa(2.04,0.09,0.09,0,h,-0.95); caixa(2.04,0.09,0.09,0,h,0.95);
    caixa(0.09,0.09,2.04,-0.95,h,0); caixa(0.09,0.09,2.04,0.95,h,0);
  });
  /* plataforma de l'ascensor amb vora groga */
  caixa(1.9,0.16,1.9,0,0.35,0);
  caixa(1.98,0.1,0.12,0,0.46,-0.95,groc); caixa(1.98,0.1,0.12,0,0.46,0.95,groc);
  caixa(0.12,0.1,1.98,-0.95,0.46,0,groc); caixa(0.12,0.1,1.98,0.95,0.46,0,groc);
  /* sostre i politja amb cables cap amunt */
  caixa(2.2,0.18,2.2,0,5.7,0);
  var politja=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.09,10,24),groc);
  politja.position.set(0,6.15,0); grup.add(politja);
  [-0.5,0.5].forEach(function(dx){
    var cable=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,9,6),
      new THREE.MeshStandardMaterial({color:0x222222}));
    cable.position.set(dx,10.2,0); grup.add(cable);
  });
  /* fletxes amunt/avall lluminoses */
  [1.9,3.1].forEach(function(h,i){
    var fletxa=new THREE.Mesh(new THREE.ConeGeometry(0.3,0.62,4),
      new THREE.MeshStandardMaterial({color:0x7dff9a,emissive:0x2aff66,emissiveIntensity:1.6}));
    fletxa.position.set(0,h,1.06); if(i===1)fletxa.rotation.x=Math.PI;
    grup.add(fletxa);
  });
  makeSign('🛗 ASCENSOR · queviures',x+0.4,y0+1.1,z+2.4,true,0);
  /* Profunditat: arcs i llums llunyanes al llarg de les vies */
  for(var zz=-20;zz>=-208;zz-=16){
    var llum=new THREE.PointLight(0xffc27a,0.55,15,1.8);
    llum.position.set(0,FY(zz)+3.6,zz); scene.add(llum);
    var bombeta=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),
      new THREE.MeshStandardMaterial({color:0xffd9a0,emissive:0xffaa33,emissiveIntensity:2}));
    bombeta.position.copy(llum.position); scene.add(bombeta);
  }
  /* Parets mai trepitjant la via: roques grans empeses cap enfora */
  scene.traverse(function(o){
    if(!o.isMesh||!o.geometry)return;
    if(!/Dodecahedron|Icosahedron/.test(o.geometry.type||''))return;
    var p=new THREE.Vector3(); o.getWorldPosition(p);
    if(p.z<2&&p.z>-220&&Math.abs(p.x)<3.4&&p.y<FY(p.z)+3){
      var dir=p.x>=0?1:-1;
      o.position.x+=dir*(3.6-Math.abs(p.x));
    }
  });
})();
