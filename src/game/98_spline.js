
/* Estil spline a tot arreu (v5.7, Marçal): parets, arcs i sostres orgànics
   amb corbes CatmullRom i tubs, com en Bernat. Només visual. */
(function splineTot(){
  function tub(punts,radi,mat,seg){
    var corba=new THREE.CatmullRomCurve3(punts.map(function(p){
      return new THREE.Vector3(p[0],p[1],p[2]); }));
    var m=new THREE.Mesh(new THREE.TubeGeometry(corba,seg||24,radi,7,false),mat);
    m.castShadow=true; scene.add(m); return m;
  }
  var rng=(function(s){return function(){s=(s*1103515245+12345)%2147483648;return s/2147483648;};})(987654);
  /* Parets ondulades: filades de roca corbades seguint cada galeria */
  for(var z=4;z>=-204;z-=4){
    var y=FY(z);
    [-1,1].forEach(function(dir){
      for(var f=0;f<3;f++){
        var rk=new THREE.Mesh(rockGeo,f===1?MAT.rockDark||MAT.rock:MAT.rock);
        rk.position.set(dir*(5.9+rng()*0.5),y+0.8+f*1.7+rng()*0.4,z+rng()*2-1);
        rk.scale.set(0.8+rng()*0.4,1.0+rng()*0.5,1.1+rng()*0.6);
        rk.rotation.set(rng()*0.6,rng()*3,rng()*0.6);
        scene.add(rk);
      }
    });
  }
  /* Arcs de fusta corbats (spline) en lloc de marcs rectes, cada 12 m */
  for(var az=0;az>=-200;az-=12){
    var ay=FY(az);
    tub([[-4.6,ay,az],[-4.4,ay+2.6,az],[-2.6,ay+4.7,az],[0,ay+5.3,az],
         [2.6,ay+4.7,az],[4.4,ay+2.6,az],[4.6,ay,az]],0.22,MAT.woodDark,28);
    tub([[-4.6,ay+0.4,az-0.5],[-4.2,ay+2.8,az-0.5],[0,ay+5.0,az-0.5],
         [4.2,ay+2.8,az-0.5],[4.6,ay+0.4,az-0.5]],0.12,MAT.wood,24);
  }
  /* Estalactites spline: perfils de revolució corbats al sostre */
  var perfil=[]; for(var i=0;i<=8;i++){var t=i/8;perfil.push(new THREE.Vector2(0.42*Math.pow(1-t,1.6)+0.02,t*2.2));}
  var estGeo=new THREE.LatheGeometry(perfil,9);
  for(var ez=-6;ez>=-202;ez-=7){
    var ey=FY(ez), ex=(rng()-0.5)*6.5;
    if(Math.abs(ex)<1.4)ex+=2.2;
    var est=new THREE.Mesh(estGeo,MAT.rock);
    est.position.set(ex,ey+5.4,ez+rng()*3); est.rotation.x=Math.PI;
    est.scale.setScalar(0.8+rng()*0.9); scene.add(est);
  }
  /* Vetes de mineral corbades a les parets (tubs fins cian i àmbar) */
  var matCian=new THREE.MeshStandardMaterial({color:0x1d4b55,emissive:0x18c8d8,emissiveIntensity:0.9,roughness:0.4});
  var matAmbre=new THREE.MeshStandardMaterial({color:0x4b3418,emissive:0xff9d2e,emissiveIntensity:0.7,roughness:0.4});
  for(var vz=-14;vz>=-198;vz-=16){
    var vy=FY(vz), vd=(vz/16)%2===0?-1:1;
    tub([[vd*4.55,vy+0.5,vz],[vd*4.4,vy+1.8,vz-3],[vd*4.6,vy+3.0,vz-6],
         [vd*4.45,vy+4.1,vz-9]],0.07,vd<0?matCian:matAmbre,20);
  }
})();
