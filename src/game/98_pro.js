
/* v9.3 skill modelat_textura_estetica_pro: primera galeria */
(function pro(){
  /* Textura procedural de roca (canvas): esquerdes + taques + detall fi */
  function texturaRoca(){
    var c=document.createElement('canvas'); c.width=c.height=256;
    var g=c.getContext('2d'); g.fillStyle='#5a6b7c'; g.fillRect(0,0,256,256);
    for(var i=0;i<2600;i++){
      var x=Math.random()*256,y=Math.random()*256,r=1+Math.random()*5;
      g.fillStyle='rgba('+(40+Math.random()*70|0)+','+(55+Math.random()*70|0)+','+(70+Math.random()*80|0)+',.5)';
      g.beginPath(); g.arc(x,y,r,0,7); g.fill();
    }
    g.strokeStyle='rgba(18,24,32,.65)'; g.lineWidth=1.4;
    for(var j=0;j<26;j++){
      g.beginPath(); var px=Math.random()*256,py=Math.random()*256; g.moveTo(px,py);
      for(var k=0;k<6;k++){px+=(Math.random()-.5)*46;py+=(Math.random()-.5)*46;g.lineTo(px,py);}
      g.stroke();
    }
    var t=new THREE.CanvasTexture(c);
    t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(3,3); return t;
  }
  var tex=texturaRoca();
  scene.traverse(function(o){
    if(!o.isMesh||!o.material||!o.material.color)return;
    var col=o.material.color.getHex();
    /* materials de roca pissarra: relleu i variació, res de color pla */
    if(col===0x46586a||col===0x3d4c5e||col===0x52657a){
      o.material=o.material.clone();
      o.material.map=tex; o.material.bumpMap=tex; o.material.bumpScale=0.6;
      o.material.roughness=0.96; o.material.needsUpdate=true;
    }
  });
  /* Modelat orgànic: arcs corbs de fusta + molsa + pedretes (instanciades) */
  var fusta=new THREE.MeshStandardMaterial({color:0x7a5230,roughness:.85});
  [-8,-18,-28].forEach(function(z){
    var pts=[];
    for(var i=0;i<=10;i++){
      var a=Math.PI*i/10;
      pts.push(new THREE.Vector3(Math.cos(a)*4.6,FY(z)+Math.sin(a)*4.4,z));
    }
    var tub=new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,0.17,8),fusta);
    scene.add(tub);
  });
  var molsa=new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.5,10,8),
    new THREE.MeshStandardMaterial({color:0x3f7a3a,roughness:1}),60);
  var pedretes=new THREE.InstancedMesh(
    new THREE.DodecahedronGeometry(0.16,0),
    new THREE.MeshStandardMaterial({color:0x6b7c8c,roughness:1}),90);
  var m4=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler();
  for(var i=0;i<60;i++){
    var z=-4-Math.random()*34, dir=i%2?1:-1;
    e.set(0,Math.random()*3,0); q.setFromEuler(e);
    m4.compose(new THREE.Vector3(dir*(3.6+Math.random()*1.4),FY(z)+0.4+Math.random()*2.4,z),
      q,new THREE.Vector3(1,0.35,1));
    molsa.setMatrixAt(i,m4);
  }
  for(var j=0;j<90;j++){
    var z2=-2-Math.random()*38, dir2=j%2?1:-1;
    e.set(Math.random()*3,Math.random()*3,0); q.setFromEuler(e);
    var s=0.6+Math.random()*1.3;
    m4.compose(new THREE.Vector3(dir2*(1.8+Math.random()*2.6),FY(z2)+0.1,z2),
      q,new THREE.Vector3(s,s*0.7,s));
    pedretes.setMatrixAt(j,m4);
  }
  scene.add(molsa); scene.add(pedretes);
  /* Llum principal càlida d'entrada + ombra de contacte d'en Bernat */
  var clau=new THREE.PointLight(0xffb45e,1.5,34,1.5);
  clau.position.set(0,FY(-6)+4.6,-6); scene.add(clau);
  var ombra=new THREE.Mesh(new THREE.CircleGeometry(0.55,20),
    new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:0.42}));
  ombra.rotation.x=-Math.PI/2; scene.add(ombra);
  setInterval(function(){
    if(typeof G==='undefined')return;
    ombra.position.set(G.px,(typeof FY==='function'?FY(G.pz):0)+0.06,G.pz);
    ombra.visible=!!G.started&&G.pz<10;
  },90);
})();
