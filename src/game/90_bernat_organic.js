/* ================= BERNAT ORGÀNIC AMB SPLINES (v3.2) =================
   Res de caixes: el cos es construeix amb corbes.
   - Torso i barba: superfícies de revolució (LatheGeometry) des d'un
     perfil spline, com modelar amb torn.
   - Braços, cames, tirants i cable: tubs (TubeGeometry) seguint corbes
     CatmullRom, amb colzes i genolls suaus.
   - Cap, casc, guants i botes: esferes deformades.
   Es conserven legL/legR, BERNAT.armL/armR/head/tool i el focus del casc,
   perquè l'animació i la jugabilitat no canviïn. */
(function bernatOrganic(){
  player.children.slice().forEach(function(o){
    if(o!==headLamp&&o!==headLamp.target)player.remove(o);
  });
  function std(c,o){ return new THREE.MeshStandardMaterial(Object.assign(
    {color:c,roughness:0.8,flatShading:false},o||{})); }
  var suit=std(0x2c4470), pants=std(0x2a3a56), skin=std(0xe2ac80,{roughness:0.6});
  var grey=std(0xa8bcc0,{roughness:1}), helmetM=std(0xffc92e,{roughness:0.35,metalness:0.12});
  var boot=std(0x5a3a20,{roughness:0.85}), glove=std(0x7a5230,{roughness:0.9});
  var dark=std(0x2a2118), gold=std(0xc9a447,{metalness:0.8,roughness:0.3});
  function add(geo,mat,x,y,z,parent){
    var m=new THREE.Mesh(geo,mat); m.position.set(x||0,y||0,z||0);
    m.castShadow=true; (parent||player).add(m); return m;
  }
  /* Tub seguint una corba spline pels punts donats */
  function tube(points,radius,mat,parent){
    var curve=new THREE.CatmullRomCurve3(points.map(function(p){
      return new THREE.Vector3(p[0],p[1],p[2]);
    }));
    return add(new THREE.TubeGeometry(curve,20,radius,10,false),mat,0,0,0,parent);
  }
  /* Superfície de revolució des d'un perfil (radi, alçada) */
  function lathe(profile,mat,x,y,z,parent){
    var pts=profile.map(function(p){ return new THREE.Vector2(p[0],p[1]); });
    return add(new THREE.LatheGeometry(pts,22),mat,x,y,z,parent);
  }

  /* ---- Cames: tub corbat maluc-genoll-turrell + bota arrodonida ---- */
  function leg(sx){
    var g=new THREE.Group(); g.position.set(sx,0.78,0); player.add(g);
    tube([[0,0,0],[sx*0.25,-0.3,-0.05],[sx*0.2,-0.58,0.01],[0,-0.72,0.02]],0.115,pants,g);
    var knee=add(new THREE.SphereGeometry(0.105,12,9),std(0x4a5560,{roughness:0.55}),sx*0.22,-0.4,-0.11,g);
    knee.scale.set(1,1.2,0.6);
    var bt=add(new THREE.SphereGeometry(0.13,12,9),boot,0,-0.76,-0.05,g);
    bt.scale.set(0.95,0.62,1.55);
    var toe=add(new THREE.SphereGeometry(0.095,10,8),boot,0,-0.78,-0.2,g);
    toe.scale.set(1,0.6,1);
    return g;
  }
  legL=leg(-0.15); legR=leg(0.15);

  /* ---- Torso: perfil spline de granota amb panxa, com la làmina ---- */
  var torso=lathe([
    [0.01,0],[0.24,0.02],[0.3,0.12],[0.33,0.3],[0.32,0.48],
    [0.29,0.62],[0.24,0.74],[0.15,0.82],[0.01,0.86]
  ],suit,0,0.62,0);
  torso.scale.set(1,1,0.78);
  /* Pitrera de la granota i tirants corbats */
  var bib=add(new THREE.SphereGeometry(0.24,14,10),std(0x35507e),0,1.18,-0.13);
  bib.scale.set(0.95,1.05,0.55);
  [-0.16,0.16].forEach(function(x){
    tube([[x,1.08,-0.24],[x,1.32,-0.2],[x,1.46,-0.02],[x,1.34,0.2],[x,1.1,0.24]],0.045,suit);
    add(new THREE.SphereGeometry(0.035,8,6),gold,x,1.1,-0.26);
  });
  /* Cinturó toroïdal i bossa d'eines arrodonida */
  var belt=add(new THREE.TorusGeometry(0.3,0.045,10,24),std(0x4a3220),0,0.86,0);
  belt.rotation.x=Math.PI/2; belt.scale.set(1,0.8,1);
  var pouch=add(new THREE.SphereGeometry(0.11,10,8),glove,-0.32,0.74,0.04);
  pouch.scale.set(0.8,1.15,0.65);
  /* Motxilla arrodonida amb corda enrotllada */
  var pack=add(new THREE.SphereGeometry(0.27,14,10),std(0x6b4a2c),0,1.08,0.27);
  pack.scale.set(0.95,1.15,0.62);
  var rope=add(new THREE.TorusGeometry(0.14,0.04,8,20),std(0xc9b17a,{roughness:1}),0,1.34,0.34);
  rope.rotation.x=Math.PI/2.3;

  /* ---- Braços: tubs amb colze suau i guant-esfera ---- */
  function arm(sx){
    var g=new THREE.Group(); g.position.set(sx,1.34,0); player.add(g);
    add(new THREE.SphereGeometry(0.13,12,9),suit,0,0,0,g);
    tube([[0,0,0],[sx*0.35,-0.22,0.02],[sx*0.42,-0.42,-0.04],[sx*0.3,-0.58,-0.1]],0.085,suit,g);
    var hand=add(new THREE.SphereGeometry(0.095,12,9),glove,sx*0.3,-0.62,-0.11,g);
    hand.scale.set(0.9,1.15,0.95);
    return g;
  }
  BERNAT.armL=arm(-0.34); BERNAT.armR=arm(0.34);
  armR=new THREE.Object3D();

  /* ---- Cap: esfera, nas, barba de revolució, casc corbat ---- */
  var headG=new THREE.Group(); headG.position.set(0,1.58,0); player.add(headG);
  BERNAT.head=headG;
  var neck=add(new THREE.CylinderGeometry(0.075,0.09,0.14,12),skin,0,-0.16,0,headG);
  var hd=add(new THREE.SphereGeometry(0.195,20,16),skin,0,0.03,0,headG);
  hd.scale.set(0.94,1.06,0.96);
  [-0.07,0.07].forEach(function(x){
    add(new THREE.SphereGeometry(0.03,8,6),std(0xffffff,{roughness:0.3}),x,0.07,-0.165,headG);
    add(new THREE.SphereGeometry(0.017,8,6),dark,x,0.07,-0.19,headG);
    var brow=tube([[x-0.045,0.135,-0.165],[x,0.15,-0.18],[x+0.045,0.135,-0.165]],0.016,grey,headG);
    var ear=add(new THREE.SphereGeometry(0.045,8,6),skin,x*2.55,0.02,0,headG);
    ear.scale.set(0.5,1,0.8);
    var cheek=add(new THREE.SphereGeometry(0.04,8,6),std(0xd0906a),x*1.35,-0.02,-0.145,headG);
    cheek.scale.set(1,0.8,0.5);
  });
  var nose=add(new THREE.SphereGeometry(0.045,10,8),skin,0,0.0,-0.2,headG);
  nose.scale.set(0.8,1.1,1);
  /* Barba plena amb perfil spline, com la de la làmina */
  var beard=lathe([
    [0.01,-0.42],[0.09,-0.38],[0.15,-0.28],[0.185,-0.14],[0.19,-0.02],[0.15,0.06],[0.01,0.08]
  ],grey,0,0.02,-0.045,headG);
  beard.scale.set(1,1,0.88);
  var must=tube([[-0.1,-0.045,-0.175],[-0.04,-0.07,-0.2],[0,-0.055,-0.205],
    [0.04,-0.07,-0.2],[0.1,-0.045,-0.175]],0.028,grey,headG);
  /* Casc: cúpula de revolució amb ala corbada */
  var hel=lathe([
    [0.3,0],[0.3,0.025],[0.24,0.05],[0.235,0.13],[0.19,0.21],[0.11,0.26],[0.01,0.28]
  ],helmetM,0,0.13,0.01,headG);
  hel.scale.set(1,1,1.06);
  var crest=tube([[0,0.38,0.16],[0,0.43,0],[0,0.38,-0.16]],0.028,helmetM,headG);
  /* Ulleres sobre el casc */
  [-0.078,0.078].forEach(function(x){
    var lens=add(new THREE.CylinderGeometry(0.057,0.057,0.04,14),
      std(0x3a4a52,{roughness:0.25,metalness:0.5}),x,0.21,-0.2,headG);
    lens.rotation.x=Math.PI/2;
    var glass=add(new THREE.CircleGeometry(0.047,14),
      new THREE.MeshStandardMaterial({color:0xbfe8ff,emissive:0x4a90b8,emissiveIntensity:0.7}),
      x,0.21,-0.223,headG);
    glass.rotation.y=Math.PI;
  });
  tube([[-0.14,0.21,-0.19],[0,0.23,-0.21],[0.14,0.21,-0.19]],0.014,dark,headG);
  /* Focus del casc */
  var lampBox=add(new THREE.CylinderGeometry(0.055,0.07,0.09,12),dark,0,0.24,-0.25,headG);
  lampBox.rotation.x=Math.PI/2;
  var lampFace=add(new THREE.CircleGeometry(0.05,14),
    new THREE.MeshStandardMaterial({color:0xfff2b0,emissive:0xffdf80,emissiveIntensity:2.6}),
    0,0.24,-0.298,headG);
  lampFace.rotation.y=Math.PI;
  /* Cable corbat de la bateria al casc */
  tube([[0.2,0.82,0.24],[0.34,1.1,0.3],[0.3,1.45,0.24],[0.12,1.72,0.14]],0.014,dark);

  /* ---- Eina-llanterna a la mà dreta, sense caixes ---- */
  var tool=new THREE.Group(); tool.position.set(0.1,-0.62,-0.12); BERNAT.armR.add(tool);
  BERNAT.tool=tool;
  var grip=tube([[0,0.06,0.06],[0,-0.02,0],[0,-0.08,-0.06]],0.032,dark,tool);
  var body=add(new THREE.CylinderGeometry(0.055,0.07,0.34,14),MAT.darkMetal,0,0.02,-0.2,tool);
  body.rotation.x=Math.PI/2;
  var bell=add(new THREE.CylinderGeometry(0.085,0.055,0.12,14),gold,0,0.02,-0.42,tool);
  bell.rotation.x=Math.PI/2;
  var glow=add(new THREE.SphereGeometry(0.05,12,9),
    new THREE.MeshStandardMaterial({color:0xffc46b,emissive:0xff9a2e,emissiveIntensity:2.4}),
    0,0.02,-0.5,tool);
  glow.scale.set(1,1,0.6);
  var tank=add(new THREE.SphereGeometry(0.075,12,9),std(0x8a5a30,{metalness:0.4,roughness:0.45}),0,-0.09,-0.16,tool);
  tank.scale.set(0.9,1.1,1.3);
})();
