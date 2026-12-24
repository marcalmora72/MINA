
/* Millora estètica (v8.4): vinyeta suau, pols en suspensió a la llum
   del casc i cristalls que respiren. Només visual. */
(function estetica2(){
  var v=document.createElement('div');
  v.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:5;'+
    'background:radial-gradient(ellipse at center,transparent 55%,rgba(5,8,12,.45) 100%)';
  document.body.appendChild(v);
  /* pols daurada flotant prop d'en Bernat */
  var n=220, pos=new Float32Array(n*3);
  for(var i=0;i<n;i++){ pos[i*3]=(Math.random()-0.5)*14; pos[i*3+1]=Math.random()*5; pos[i*3+2]=(Math.random()-0.5)*14; }
  var geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  var pols=new THREE.Points(geo,new THREE.PointsMaterial({
    color:0xffd9a0,size:0.028,transparent:true,opacity:0.55,depthWrite:false}));
  scene.add(pols);
  var t0=Date.now();
  setInterval(function(){
    if(typeof G==='undefined'||G.mode!=='playing'){ return; }
    pols.visible=G.pz<6&&G.px<60; if(!pols.visible)return;
    var t=(Date.now()-t0)/1000;
    pols.position.set(G.px,solY(G.px,G.pz)+0.4+Math.sin(t*0.4)*0.15,G.pz);
    pols.rotation.y=t*0.03;
  },90);
})();
