/* ================= GALERIES EN S (v11) =================
   La lògica del joc (col·lisions, portes, quadres) viu en un passadís recte:
   x és el costat i z la fondària. El que es veu, en canvi, es corba: cada
   galeria dibuixa una S, com al mapa d'exemple de Marçal, i les vies la
   segueixen sense que cap roca les trepitgi.
   La mateixa corba s'aplica al vèrtex (GPU) i a la càmera i els llums (CPU). */
var CORBA_K=2*Math.PI/42, CORBA_A=2.0, CORBA_Z0=4, CORBA_XMAX=60;
function corba(z,x){
  if(z>=CORBA_Z0||(x!==undefined&&x>CORBA_XMAX))return 0;
  var t=(CORBA_Z0-z)*CORBA_K; return CORBA_A*Math.sin(t)*(1-Math.cos(t));
}
/* Gir de la via en aquest punt, perquè en Bernat miri cap on va el túnel */
function corbaGir(z,x){ return Math.atan2(corba(z-0.5,x)-corba(z+0.5,x),1); }
(function(){
  var glsl='if(wpC.z<'+CORBA_Z0.toFixed(1)+'&&wpC.x<'+CORBA_XMAX.toFixed(1)+'){float tC=('+CORBA_Z0.toFixed(1)+'-wpC.z)*'+CORBA_K.toFixed(7)+
    ';wpC.x+='+CORBA_A.toFixed(1)+'*sin(tC)*(1.0-cos(tC));}\n';
  THREE.ShaderChunk.project_vertex=
    'vec4 mvPosition=vec4(transformed,1.0);\n'+
    '#ifdef USE_BATCHING\nmvPosition=batchingMatrix*mvPosition;\n#endif\n'+
    '#ifdef USE_INSTANCING\nmvPosition=instanceMatrix*mvPosition;\n#endif\n'+
    'vec4 wpC=modelMatrix*mvPosition;\n'+glsl+
    'mvPosition=viewMatrix*wpC;\ngl_Position=projectionMatrix*mvPosition;\n';
  var sp=THREE.ShaderLib.sprite;
  sp.vertexShader=sp.vertexShader.replace(/vec4 mvPosition\s*=[^;]*;/,'vec4 wpC=modelMatrix*vec4(0.0,0.0,0.0,1.0);\n'+glsl+'vec4 mvPosition=viewMatrix*wpC;');
})();
