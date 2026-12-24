/* ================= EL MOTLLE DELS PERSONATGES (v12) =================
   Estil cartoon: volums rodons, colors vius, ombra a esglaons i un contorn
   fosc. Totes les peces d'una extremitat es fonen en una sola malla: cada
   personatge es veu amb detall i costa ben poques crides de dibuix. */
var MOTLLE=(function(){
  var d=new Uint8Array([88,150,214,255]), t=new THREE.DataTexture(d,4,1,THREE.RedFormat); t.minFilter=t.magFilter=THREE.NearestFilter; t.needsUpdate=true;
  return {toon:new THREE.MeshToonMaterial({vertexColors:true,gradientMap:t}), brilla:new THREE.MeshBasicMaterial({vertexColors:true}), vora:new THREE.MeshBasicMaterial({color:0x130d16,side:THREE.BackSide})};
})();
var FORMA={ bola:new THREE.SphereGeometry(1,16,12), cil:new THREE.CylinderGeometry(1,1,1,14), con:new THREE.ConeGeometry(1,1,12), dau:new THREE.BoxGeometry(1,1,1,1,1,1), gema:new THREE.OctahedronGeometry(1,0) };
function motlle(){
  var L=[], G2=[], o=new THREE.Object3D(), col=new THREE.Color(), v=new THREE.Vector3(), nm=new THREE.Matrix3();
  function acumula(D,geo,c,x,y,z,s,r,fi){
    var g=geo.index?geo.toNonIndexed():geo, p=g.attributes.position, n=g.attributes.normal; o.position.set(x||0,y||0,z||0);
    if(s===undefined)s=1; if(s.length)o.scale.set(s[0],s[1],s[2]); else o.scale.setScalar(s); o.rotation.set(r?r[0]:0,r?r[1]:0,r?r[2]:0); o.updateMatrix(); nm.getNormalMatrix(o.matrix); col.setHex(c);
    var ini=D.length, junts={};
    for(var i=0;i<p.count;i++){ v.fromBufferAttribute(p,i).applyMatrix4(o.matrix); var P=[v.x,v.y,v.z]; v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize(); D.push({p:P,n:[v.x,v.y,v.z],c:[col.r,col.g,col.b],f:fi}); }
    /* el contorn surt cap a la normal mitjana de cada punt: puntes i cantonades queden tancades */
    if(!fi){ var clau=function(q){return Math.round(q.p[0]*2e3)+','+Math.round(q.p[1]*2e3)+','+Math.round(q.p[2]*2e3);}; for(i=ini;i<D.length;i++){ var k=clau(D[i]), e=junts[k]||(junts[k]=[0,0,0]); for(var j=0;j<3;j++)e[j]+=D[i].n[j]; }
      for(i=ini;i<D.length;i++){ e=junts[clau(D[i])]; var l=Math.hypot(e[0],e[1],e[2])||1; D[i].m=[e[0]/l,e[1]/l,e[2]/l]; } }
  }
  function fon(D,gruix){ var g=new THREE.BufferGeometry(), P=[],N=[],C=[]; D.forEach(function(q){ if(gruix){ if(q.f)return; P.push(q.p[0]+q.m[0]*gruix,q.p[1]+q.m[1]*gruix,q.p[2]+q.m[2]*gruix); } else P.push(q.p[0],q.p[1],q.p[2]); N.push(q.n[0],q.n[1],q.n[2]); C.push(q.c[0],q.c[1],q.c[2]); });
    g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); if(!gruix)g.setAttribute('color',new THREE.Float32BufferAttribute(C,3)); return g; }
  var M={
    /* geometria, color, posició, escala, gir; fi=true: detall petit sense contorn */
    p:function(geo,c,x,y,z,s,r,fi){ acumula(L,geo,c,x,y,z,s,r,fi); return M; },
    g:function(geo,c,x,y,z,s,r){ acumula(G2,geo,c,x,y,z,s,r,true); return M; },
    tub:function(pts,r,c,fi){ return M.p(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(function(q){return new THREE.Vector3(q[0],q[1],q[2]);})),12,r,8,false),c,0,0,0,1,null,fi); },
    torn:function(perfil,c,x,y,z,s,r,fi){ return M.p(new THREE.LatheGeometry(perfil.map(function(q){return new THREE.Vector2(q[0],q[1]);}),18),c,x,y,z,s,r,fi); },
    geos:function(gruix){ return {a:L.length?fon(L,0):null,b:G2.length?fon(G2,0):null,v:gruix===0?null:fon(L,gruix||0.02)}; },
    fes:function(pare,gruix){ return munta(M.geos(gruix),pare); }
  };
  return M;
}
function munta(q,pare){ var g=new THREE.Group(); if(q.a)g.add(new THREE.Mesh(q.a,MOTLLE.toon)); if(q.b)g.add(new THREE.Mesh(q.b,MOTLLE.brilla)); if(q.v)g.add(new THREE.Mesh(q.v,MOTLLE.vora)); if(pare)pare.add(g); return g; }
