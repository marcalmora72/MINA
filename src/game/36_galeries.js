/* ================= LES GALERIES (v11) =================
   Tota la roca de sota terra en un sol lloc: secció de volta irregular,
   identitat de color i d'objectes per nivell, cambres, vies, estintolament,
   cables i fanals. La geometria es cou en trossos de 12 m amb només dos
   materials (un que rep llum i un que en fa), perquè vagi bé al mòbil. */
var NIVELLS=[
  {n:0,roca:0x7d8790,clar:0xa7adab,terra:0x7a7062,accent:0xffc46b,boira:0x9db6c8,densitat:0.006,ambient:1.5,cel:0xcfe2ee},
  {n:1,roca:0x5b6872,clar:0x8b8f8a,terra:0x6b5f50,accent:0xffb84d,boira:0x1a222b,densitat:0.026,ambient:0.95,cel:0x9fb8cc},
  {n:2,roca:0x62586e,clar:0x94809a,terra:0x64564f,accent:0xc79bff,boira:0x1c1826,densitat:0.024,ambient:0.9,cel:0xb0a2cc},
  {n:3,roca:0x46606c,clar:0x6f9296,terra:0x4f5752,accent:0x54e0ff,boira:0x0f1e27,densitat:0.032,ambient:0.72,cel:0x86b8cc},
  {n:4,roca:0x35646a,clar:0x5fa39a,terra:0x3d5a58,accent:0x35e0d0,boira:0x0b262b,densitat:0.028,ambient:0.85,cel:0x7ed0cc},
  {n:5,roca:0x6a544c,clar:0xa07458,terra:0x574a44,accent:0xff7a3c,boira:0x26140f,densitat:0.026,ambient:0.85,cel:0xd8a890}
];
/* Barreja suau de paleta a les rampes entre nivells */
function nivellMescla(z){
  if(z>6)return {a:0,b:0,k:0};
  var F=FLOOR_INFO;
  for(var i=0;i<F.length;i++){
    if(z>=F[i].z1)return z<=F[i].z0?{a:i+1,b:i+1,k:0}:{a:i,b:i+1,k:Math.min(1,(F[i-1]?F[i-1].z1-z:6-z)/8)};
  }
  return {a:5,b:5,k:0};
}
var _cA=new THREE.Color(), _cB=new THREE.Color();
function colorNivell(camp,z,out){
  var m=nivellMescla(z); out=out||new THREE.Color();
  _cA.setHex(NIVELLS[m.a][camp]); _cB.setHex(NIVELLS[m.b][camp]);
  return out.copy(_cA).lerp(_cB,m.k);
}

/* Atzar amb llavor: la mina és sempre la mateixa */
var zonesLlum=[]; /* llums petits fixos: cristalls, flors i flames (98_llums.js) */
var _llavor=20261224;
function atzar(a,b){ _llavor=(_llavor*1103515245+12345)%2147483648; var r=_llavor/2147483648; return a===undefined?r:a+r*(b-a); }
function soroll(i,j,k){ var s=Math.sin(i*127.1+j*311.7+(k||0)*74.7)*43758.5453; return s-Math.floor(s); }

/* ---------- Forn: acumula triangles i en fa malles per trossos ---------- */
var MAT_ROCA=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
var MAT_BRILLA=new THREE.MeshBasicMaterial({vertexColors:true});
var TROS=12, forn={}, trossos=[], fornFora=false, fornOn=null, muntanyes=[], llunyans=[];
function calaix(z,x,brilla){
  /* fornOn: el paisatge de fora ('vall') i del llac ('riba') no entra mai a les voltes, encara que els passi pel damunt */
  var ci=fornFora||fornOn==='riba'||(fornOn&&Math.abs(x)>6)?-1:cirDe(x,z), F=fornFora||(ci<0&&Math.abs(x)>14&&z<12&&fornOn==='vall'), L=!F&&(x>CORBA_XMAX||fornOn==='riba');
  var k=(F?'F':L?'L'+Math.floor(x/70)+'_'+Math.floor(z/100):ci>=0?'C'+ci+'_'+Math.floor(x/TROS)+'_'+Math.floor(z/TROS):Math.floor(z/TROS))+(brilla?'b':'r');
  return forn[k]||(forn[k]={p:[],c:[],n:[],k:[],pla:[],ci:ci,x:ci>=0?(Math.floor(x/TROS)+0.5)*TROS:0,fora:F,z:F||L?null:(Math.floor(z/TROS)+0.5)*TROS,brilla:!!brilla});
}
/* Un triangle solt: la normal i el color definitius els posa suavitzaForn() */
function tri(a,b,c,col,brilla){
  var q=calaix((a[2]+b[2]+c[2])/3,a[0],brilla);
  if(!brilla)q.pla.push(q.p.length);
  q.p.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);
  for(var i=0;i<3;i++){ q.c.push(col.r,col.g,col.b); if(!brilla)q.n.push(0,1,0); }
}
/* Cou una geometria de three amb la seva matriu, en la versió suau (36_0_suau.js); varia trenca el color pla */
var _v=new THREE.Vector3(), _col=new THREE.Color(), _nm=new THREE.Matrix3();
function cou(geo,matriu,color,brilla,varia){
  var base=(color&&color.isColor)?color:new THREE.Color(color), e=matriu.elements, i, k;
  var sx=Math.hypot(e[0],e[1],e[2]), sy=Math.hypot(e[4],e[5],e[6]), sz=Math.hypot(e[8],e[9],e[10]);
  var F=formaSuau(geo,sx,sy,sz,e[12],e[14]), gir=matriu.determinant()<0;
  if(!F){ /* cristalls: cares vives, cada una amb el seu to */
    var P=(geo.index?geo.toNonIndexed():geo).attributes.position;
    for(i=0;i<P.count;i+=3){ var v=[]; for(k=0;k<3;k++){ _v.fromBufferAttribute(P,i+(gir?2-k:k)).applyMatrix4(matriu); v.push([_v.x,_v.y,_v.z]); }
      _col.copy(base); if(varia)_col.multiplyScalar(1-varia/2+soroll(v[0][0]*3.1,v[0][1]*2.3,v[0][2])*varia); tri(v[0],v[1],v[2],_col,brilla); }
    return;
  }
  var p=F.P, n=F.N||(F.N=normalsMitjanes(p)), S=F.S, kr=F.k||1, ky=F.ky||kr, V=[[0,0,0],[0,0,0],[0,0,0]], W=[[0,0,0],[0,0,0],[0,0,0]], O=[0,0,0];
  var to=varia?1-varia/2+soroll(e[12]*3.1+e[14],e[13]*2.3,e[14]*1.7)*varia:1, fs=varia?Math.min(1,varia*3.2):0;
  _nm.getNormalMatrix(matriu); var N=_nm.elements;
  for(i=0;i<p.length;i+=9){
    for(k=0;k<3;k++){ var j=i+(gir?2-k:k)*3, x=p[j]*kr,y=p[j+1]*ky,z=p[j+2]*kr, a=n[j]/kr,b=n[j+1]/ky,c=n[j+2]/kr, w=V[k], u=W[k];
      w[0]=e[0]*x+e[4]*y+e[8]*z+e[12]; w[1]=e[1]*x+e[5]*y+e[9]*z+e[13]; w[2]=e[2]*x+e[6]*y+e[10]*z+e[14];
      u[0]=N[0]*a+N[3]*b+N[6]*c; u[1]=N[1]*a+N[4]*b+N[7]*c; u[2]=N[2]*a+N[5]*b+N[8]*c; var l=Math.hypot(u[0],u[1],u[2])||1; u[0]/=l;u[1]/=l;u[2]/=l;
      O[k]=to*(S?1+(S[j/3]-1)*fs:1)*(brilla?1:0.95+0.08*u[1]); }
    var q=i===0||geo.type==='PlaneGeometry'||sx*(kr||1)>4?calaix((V[0][2]+V[1][2]+V[2][2])/3,V[0][0],brilla):q;
    for(k=0;k<3;k++){ q.p.push(V[k][0],V[k][1],V[k][2]); q.c.push(base.r*O[k],base.g*O[k],base.b*O[k]); if(!brilla)q.n.push(W[k][0],W[k][1],W[k][2]); }
  }
}
var _o=new THREE.Object3D();
function posa(geo,color,x,y,z,o){
  o=o||{}; _o.position.set(x,y,z); _o.rotation.set(o.rx||0,o.ry||0,o.rz||0);
  var s=o.s||1; _o.scale.set(o.sx||s,o.sy||s,o.sz||s); _o.updateMatrix();
  cou(geo,_o.matrix,color,o.brilla,o.varia===undefined?0.18:o.varia);
}
function fornMalles(){
  suavitzaForn();
  Object.keys(forn).forEach(function(k){
    var q=forn[k], g=new THREE.BufferGeometry();
    g.setAttribute('position',new THREE.Float32BufferAttribute(q.p,3));
    g.setAttribute('color',new THREE.Float32BufferAttribute(q.c,3));
    if(!q.brilla)g.setAttribute('normal',new THREE.Float32BufferAttribute(q.n,3));
    var m=new THREE.Mesh(g,q.brilla?MAT_BRILLA:MAT_ROCA);
    g.computeBoundingSphere(); g.boundingSphere.radius+=3.5; /* el dibuix es corba */ m.frustumCulled=true; m.matrixAutoUpdate=false; scene.add(m);
    if(q.fora)muntanyes.push(m); else if(q.z===null)llunyans.push(m);
    if(q.z!==null)trossos.push({m:m,z:q.z,x:q.x,ci:q.ci});
  });
  forn={};
}
var GEO={
  roc:new THREE.DodecahedronGeometry(1,0), caixa:new THREE.BoxGeometry(1,1,1), con:new THREE.ConeGeometry(1,1,6),
  cil:new THREE.CylinderGeometry(1,1,1,8), cristall:new THREE.CylinderGeometry(0.02,1,1,5), ico:new THREE.IcosahedronGeometry(1,0),
  bola:new THREE.IcosahedronGeometry(1,1), arc:new THREE.TorusGeometry(1,0.06,5,16)
};
function caixaF(w,h,d,col,x,y,z,o){ o=o||{}; o.sx=w;o.sy=h;o.sz=d; posa(GEO.caixa,col,x,y,z,o); }

/* ---------- Volta principal ---------- */
var MEITAT=5.15, ALT=5.7, PASZ=1;
/* Obertures laterals: s=costat, z0>z1, h=alçada del pas */
var OBERTURES=[
  {s:1,z0:2,z1:-4,h:4.6},{s:-1,z0:-8,z1:-14,h:4.6},
  {s:1,z0:-150.5,z1:-155.5,h:3},{s:-1,z0:-150.5,z1:-155.5,h:3},
];
CIRCUITS.forEach(function(C){ C.boques=[C.S[0]]; if(C.anella===undefined)C.boques.push(C.S[C.S.length-1]); C.boques.forEach(function(q){ OBERTURES.push({s:C.s,z0:q.z+q.r-0.1,z1:q.z-q.r+0.1,h:q.H-0.25}); }); });
function obertura(x,y,z){
  var s=x>0?1:-1;
  for(var i=0;i<OBERTURES.length;i++){ var o=OBERTURES[i]; if(o.s===s&&z<o.z0&&z>o.z1&&y<o.h&&Math.abs(x)>3)return true; }
  return false;
}
function altSostre(z){ var n=nivellMescla(z).b; return n===2?7.4:n===3?4.9:n===5?6.6:ALT; }
function seccio(a,z,j,y0,W,H){
  var c=Math.cos(a), s=Math.sin(a), e=0.58;
  var x=Math.sign(c)*Math.pow(Math.abs(c),e)*W, y=Math.pow(Math.max(0,s),e)*H;
  var n=sorollSuau(a*2.1+9,j*0.36+50,3)*1.25+sorollSuau(a*5+20,j*0.8+50,9)*0.45-0.5;
  if(s<0.02)n=0.25;
  var ll=Math.hypot(x,y-H*0.35)||1;
  return [x+x/ll*n,y0+y+(y-H*0.35)/ll*n*(s<0.02?0:1),z];
}
function voltaColor(p,y0,H,z,i,j){
  var h=(p[1]-y0)/H; colorNivell('roca',z,_col);
  colorNivell('clar',z,_cB2); _col.lerp(_cB2,Math.pow(soroll(i,j,5),2)*0.75);
  /* oclusió pintada: racons del terra i sostre més foscos */
  var ao=0.5+0.55*Math.sin(Math.min(1,Math.max(0,h*1.05))*Math.PI*0.86+0.22);
  return _col.multiplyScalar(ao*(0.8+soroll(j,i,7)*0.4));
}
var _cB2=new THREE.Color();
(function volta(){
  var N=24, z0=6, files=Math.ceil(214/PASZ), prev=null;
  for(var j=0;j<=files;j++){
    var z=z0-j*PASZ, y0=FY(Math.max(-208,z)), H=altSostre(z), fila=[];
    for(var i=0;i<=N;i++)fila.push(seccio(Math.PI*i/N,z,j,y0,MEITAT,H));
    if(prev)for(i=0;i<N;i++){
      var a=prev[i],b=prev[i+1],c=fila[i],d=fila[i+1];
      var mx=(a[0]+d[0])/2,my=(a[1]+d[1])/2-y0,mz=(a[2]+d[2])/2;
      if(obertura(mx,my,mz))continue;
      tri(a,c,b,voltaColor(a,y0,H,mz,i,j)); tri(b,c,d,voltaColor(d,y0,H,mz,i+40,j));
    }
    prev=fila;
  }
  /* Terra: grava trepitjada al mig, roca als costats */
  var X=[-5.7,-4.2,-2.6,-1.3,0,1.3,2.6,4.2,5.7], gris=new THREE.Color(0x3f3a36), pf=null;
  for(j=0;j<=files;j++){
    z=z0-j*PASZ; y0=FY(Math.max(-208,z));
    fila=X.map(function(x,i){ return [x,y0+(Math.abs(x)<3?0:soroll(i,j)*0.12)+(Math.abs(x)>5?0.3:0)-0.02,z+(i&&i<8?(soroll(i,j,2)-0.5)*0.6:0)]; });
    if(pf)for(i=0;i<8;i++){
      colorNivell('terra',z,_col); if(i>2&&i<5)_col.lerp(gris,0.35);
      _col.multiplyScalar(0.72+soroll(i,j,4)*0.36); if(i===0||i===7)_col.multiplyScalar(0.7);
      tri(pf[i],pf[i+1],fila[i],_col); _col.multiplyScalar(0.93+soroll(j,i)*0.14); tri(pf[i+1],fila[i+1],fila[i],_col);
    }
    pf=fila;
  }
  /* Paret del fons, darrere el transformador */
  for(i=0;i<N;i++){ colorNivell('roca',-208,_col).multiplyScalar(0.55+soroll(i,1)*0.2); tri(prev[i],[0,-9.5,-208.5],prev[i+1],_col); }
})();

/* ---------- Cambres laterals: mateixa volta, girada cap al costat ---------- */
/* des: anell final del tram anterior (s'hi cus); obert: no tanquis el fons, que continua */
function cambra(s,xa,xb,z0,z1,H,z,des,obert){
  var N=12, W=(z0-z1)/2, cz=(z0+z1)/2, y0=FY(z===undefined?cz:z), n=Math.max(2,Math.round((xb-xa)/1.5)), prev=des||null, llarg=(xb-xa)/n;
  function pt(p,x){ return [s*x+(p[2]-cz)*0.6*s,p[1],cz+p[0]]; }
  for(var j=0;j<=n;j++){
    var x=xa+j*llarg, e=j===0?0.86:1, fila=[];
    for(var i=0;i<=N;i++)fila.push(pt(seccio(Math.PI*i/N,cz,j+xa*3,y0,W*e,H*e),x));
    if(prev)for(i=0;i<N;i++){
      var a=prev[i],b=prev[i+1],c=fila[i],d=fila[i+1];
      var q1=voltaColor(a,y0,H,cz,i,j+9).clone(), q2=voltaColor(d,y0,H,cz,i+7,j+9).clone();
      if(s>0){ tri(a,c,b,q1); tri(b,c,d,q2); } else { tri(a,b,c,q1); tri(b,d,c,q2); }
    }
    prev=fila;
  }
  var cap=[s*(xb+0.5),y0+H*0.42,cz];
  if(!obert)for(i=0;i<N;i++){ var q=voltaColor(prev[i],y0,H,cz,i,99).clone().multiplyScalar(0.8); if(s>0)tri(prev[i],cap,prev[i+1],q); else tri(prev[i],prev[i+1],cap,q); }
  if(!obert)tri(prev[0],cap,prev[N],colorNivell('roca',cz,_col).multiplyScalar(0.5));
  for(j=0;j<n+1;j++)for(i=0;i<4;i++){
    var xx=xa-0.4+j*llarg, zz=z0-(i)*(z0-z1)/4, dz=(z0-z1)/4;
    colorNivell('terra',cz,_col).multiplyScalar(0.62+soroll(i,j,xa)*0.4);
    var A=[s*xx,y0-0.01,zz],B=[s*(xx+llarg),y0-0.01,zz],C=[s*xx,y0-0.01,zz-dz],D=[s*(xx+llarg),y0-0.01,zz-dz];
    if(s>0){ tri(A,B,C,_col); tri(B,D,C,_col); } else { tri(A,C,B,_col); tri(B,C,D,_col); }
  }
  return prev;
}
cambra(1,4.4,11.4,-150,-156,4.2,-153); cambra(-1,4.4,11.4,-150,-156,4.2,-153);
/* ---------- Contraforts: roca als costats que estreny el pas, mai la via ---------- */
var CONTRAFORTS=[[1,-35.6],[-1,-46.5],[1,-66],[1,-94.5],[1,-130.5],[-1,-163],[-1,-174.5],[1,-193.5]];
CONTRAFORTS.forEach(function(c,i){
  var s=c[0], z=c[1], y=FY(z);
  for(var k=0;k<6;k++){
    colorNivell('roca',z,_cB2).lerp(colorNivell('clar',z),atzar()*0.5);
    posa(GEO.roc,_cB2.clone(),s*(4.4-(k%3)*0.55),y+0.5+Math.floor(k/3)*1.5+atzar(0,0.4),z+(k%3-1)*0.75,
      {sx:atzar(0.9,1.3),sy:atzar(1,1.5),sz:atzar(0.8,1.2),ry:atzar(0,3),rx:atzar(0,1),varia:0.35});
  }
  staticBlockers.push(s>0?{x0:2.6,x1:4.7,z0:z+1.1,z1:z-1.1}:{x0:-4.7,x1:-2.6,z0:z+1.1,z1:z-1.1});
});

/* ---------- Vies, travesses i cable d'alimentació ---------- */
(function vies(){
  var fusta=new THREE.Color(0x5a3f28), ferro=new THREE.Color(0x8d8a86);
  for(var z=5;z>-199;z-=1.5){
    var y=FY(z-0.75), pend=Math.atan2(FY(z-1.5)-FY(z),1.5);
    [-0.8,0.8].forEach(function(x){ caixaF(0.11,0.13,1.56/Math.cos(pend),ferro,x,y+0.1,z-0.75,{rx:pend,varia:0.12}); });
    caixaF(atzar(2.1,2.5),0.08,0.32,fusta,atzar(-0.06,0.06),y+0.03,z-0.4,{ry:atzar(-0.06,0.06),varia:0.4});
  }
})();

/* ---------- Estintolament i cables penjats ---------- */
var marcs=[];
(function estintolament(){
  var fusta=new THREE.Color(0x7a5230), fosca=new THREE.Color(0x523620), cable=new THREE.Color(0x15171b), acer=new THREE.Color(0x4c4b50);
  for(var z=2.5;z>-206;z-=7){
    var n=nivellMescla(z).b, y=FY(z), H=altSostre(z);
    if(obertura(4.6,1,z)||obertura(-4.6,1,z)||gates.some(function(g){return Math.abs(g.z-z)<1.6;})){ marcs.push({z:z,y:y+H-0.7}); continue; }
    if(n===3||n===4&&atzar()<0.45){
      /* arc de pedra seca amb molsa: els antics no gastaven fusta */
      for(var k=0;k<=10;k++){ var a=Math.PI*k/10, p=seccio(a,z,900+k,y,4.95,H-0.35);
        colorNivell('clar',z,_cB2); posa(GEO.caixa,_cB2.clone().multiplyScalar(0.72),p[0],p[1],z,{sx:0.75,sy:0.95,sz:0.9,rz:a,varia:0.4});
        if(k>5&&k<10)posa(GEO.roc,0x5d8a4a,p[0]*0.97,p[1]+0.2,z+0.35,{sx:0.42,sy:0.16,sz:0.3,varia:0.4}); }
    } else if(n===5){
      [-4.65,4.65].forEach(function(x){ caixaF(0.3,H-0.6,0.42,acer,x,y+(H-0.6)/2,z); });
      caixaF(9.6,0.36,0.42,acer,0,y+H-0.65,z);
      [-1,1].forEach(function(s){ caixaF(1.8,0.2,0.24,acer,s*3.9,y+H-1.3,z,{rz:s*-0.8}); });
    } else {
      var t=atzar(-0.05,0.05);
      caixaF(0.36,H-0.5,0.36,fusta,-4.55,y+(H-0.5)/2,z,{rz:t,varia:0.3}); caixaF(0.36,H-0.5,0.36,fusta,4.55,y+(H-0.5)/2,z,{rz:-t*0.6,varia:0.3});
      caixaF(9.9,0.42,0.42,fusta,0,y+H-0.55,z,{rz:t*0.5,varia:0.3});
      [-1,1].forEach(function(s){ caixaF(1.5,0.2,0.22,fosca,s*3.9,y+H-1.15,z,{rz:s*-0.78}); });
    }
    marcs.push({z:z,y:y+H-0.8});
  }
  /* cables de marc a marc, amb panxa */
  for(var m=0;m<marcs.length-1;m++){ var A=marcs[m],B=marcs[m+1];
    [[3.5,0.5],[3.9,0.9],[-3.7,0.7]].forEach(function(cb,ci){
      if(ci===2&&m%3===2)return; var pr=null;
      for(var q=0;q<=6;q++){ var u=q/6, P=new THREE.Vector3(cb[0],A.y+(B.y-A.y)*u-cb[1]*4*u*(1-u),A.z+(B.z-A.z)*u);
        if(pr){ var L=pr.distanceTo(P); caixaF(0.07,0.07,L+0.03,cable,P.x,(P.y+pr.y)/2,(P.z+pr.z)/2,{rx:-Math.atan2(P.y-pr.y,pr.z-P.z)*-1,varia:0}); }
        pr=P; }
    }); }
})();

/* ---------- Roques, estalactites, cristalls i flors ---------- */
(function detalls(){
  function lliure(z,s){ return !OBERTURES.some(function(o){return o.s===s&&z<o.z0+0.8&&z>o.z1-0.8;})&&!cablePoints.some(function(c){return Math.abs(c.z-z)<1.5&&(c.x>0?1:-1)===s;}); }
  for(var i=0;i<330;i++){
    var z=atzar(-206,4), s=atzar()<0.5?-1:1; if(!lliure(z,s))continue;
    colorNivell('roca',z,_cB2).lerp(colorNivell('terra',z),atzar()*0.6).multiplyScalar(atzar(0.75,1.1));
    var r=Math.pow(atzar(),2)*0.62+0.14;
    posa(GEO.roc,_cB2.clone(),s*atzar(4.0,5.0),FY(z)+r*0.35,z,{sx:r*atzar(0.8,1.3),sy:r*atzar(0.6,1.1),sz:r*atzar(0.8,1.3),ry:atzar(0,3),rx:atzar(0,3),varia:0.3});
  }
  for(i=0;i<230;i++){
    z=atzar(-206,2); var n=nivellMescla(z).b, x=atzar(-3.9,3.9), H=altSostre(z), l=atzar(0.35,n===3||n===4?1.7:0.9);
    if(n===5&&atzar()<0.6)continue;
    colorNivell('clar',z,_cB2).multiplyScalar(atzar(0.55,0.85));
    var a=Math.acos(Math.sign(x)*Math.pow(Math.abs(x)/5.15,1/0.58)), yS=FY(z)+Math.pow(Math.sin(a),0.58)*H;
    posa(GEO.con,_cB2.clone(),x,yS-l*0.42,z,{sx:l*0.2,sy:l,sz:l*0.2,rx:Math.PI,varia:0.3});
  }
  /* Rams de cristalls amb el color del nivell */
  var perNivell=[0,5,8,13,7,8];
  for(var nn=1;nn<=5;nn++)for(i=0;i<perNivell[nn];i++){
    var f=FLOOR_INFO[nn-1]; z=atzar(f.z1+3,f.z0-3); s=atzar()<0.5?-1:1; if(!lliure(z,s))continue;
    var ac=new THREE.Color(NIVELLS[nn].accent), y=FY(z)+(atzar()<0.6?0.05:atzar(1.2,2.6)), xb=y-FY(z)>1?5.0:4.5;
    for(var k=0;k<5;k++){ var h=atzar(0.35,1.05), rz=s*atzar(0.15,0.9)*(y-FY(z)>1?1.4:1);
      posa(GEO.cristall,ac.clone().multiplyScalar(atzar(0.45,0.95)),s*(xb-atzar(0,0.4))-Math.sin(rz)*-h*0.5*0,y+h*0.4,z+atzar(-0.45,0.45),{sx:h*0.17,sy:h,sz:h*0.17,rz:rz,rx:atzar(-0.4,0.4),brilla:true,varia:0.5}); }
    zonesLlum.push({x:s*3.9,y:y+0.7,z:z,color:NIVELLS[nn].accent,i:3.2,d:7});
  }
  /* Flors en espiral, el senyal de la portada: marquen la roca humida */
  var quantes=[0,3,3,5,14,3], geoP=new THREE.SphereGeometry(1,6,4);
  for(nn=1;nn<=5;nn++)for(i=0;i<quantes[nn];i++){
    f=FLOOR_INFO[nn-1]; z=atzar(f.z1+2,f.z0-2); s=atzar()<0.5?-1:1; if(!lliure(z,s))continue;
    y=FY(z)+atzar(1.0,2.9); var esc=atzar(0.7,1.25);
    for(k=0;k<13;k++){ var an=k*0.62, rr=(0.06+k*0.034)*esc;
      _cA.setHex(0x9ffcf0).lerp(_cB.setHex(0x0f9e92),k/13);
      posa(geoP,_cA.clone(),s*4.92,y+Math.sin(an)*rr,z+Math.cos(an)*rr,{sx:0.05,sy:(0.09-k*0.0035)*esc,sz:(0.09-k*0.0035)*esc,brilla:true,varia:0.25}); }
    if(i%2===0)zonesLlum.push({x:s*4.1,y:y,z:z,color:0x35e0d0,i:2.4,d:6});
  }
})();

/* ---------- El que hi feia la gent: objectes propis de cada nivell ---------- */
(function atrezzo(){
  var fusta=0x7a5230, fosca=0x4e3420, ferro=0x55585e, rovell=0x8a4a2c;
  function bota(x,z){ var y=FY(z); posa(GEO.cil,fusta,x,y+0.45,z,{sx:0.34,sy:0.9,sz:0.34,varia:0.35}); [0.2,0.7].forEach(function(h){posa(GEO.cil,ferro,x,y+h,z,{sx:0.36,sy:0.07,sz:0.36});}); }
  function caixot(x,z,s,ry){ var y=FY(z); caixaF(s,s,s,fusta,x,y+s/2,z,{ry:ry,varia:0.4}); caixaF(s*1.05,s*0.12,s*1.05,fosca,x,y+s*0.93,z,{ry:ry}); caixaF(s*1.05,s*0.12,s*1.05,fosca,x,y+s*0.07,z,{ry:ry}); }
  function pic(x,y,z,rz){ posa(GEO.cil,fusta,x,y,z,{sx:0.035,sy:1.1,sz:0.035,rz:rz}); caixaF(0.62,0.07,0.07,ferro,x-Math.sin(rz)*0.5,y+Math.cos(rz)*0.5,z,{rz:rz}); }
  function canonada(x,y0h,z0,z1,r,col){ for(var z=z0;z>z1;z-=1.5){ if(obertura(x,1,z)||obertura(x,1,z-1.5))continue; posa(GEO.cil,col,x,FY(z-0.75)+y0h,z-0.75,{sx:r,sy:1.54,sz:r,rx:Math.PI/2+Math.atan2(FY(z-1.5)-FY(z),1.5),varia:0.2}); if(Math.round(z)%6===0)posa(GEO.cil,ferro,x,FY(z)+y0h,z,{sx:r*1.35,sy:0.16,sz:r*1.35,rx:Math.PI/2}); } }
  /* 1 · la boca: magatzem i vestidor */
  bota(4.2,-7);bota(3.75,-7.9);caixot(-4.0,-17.2,0.8,0.2);caixot(-3.9,-18.4,0.6,0.6);pic(4.75,FY(-10)+0.7,-10,0.25);pic(4.75,FY(-10)+0.7,-10.5,0.3);
  for(var c=0;c<4;c++){ caixaF(0.12,0.12,0.3,fosca,-4.75,2.1,-20-c*0.8); caixaF(0.12,0.75,0.5,[0x2c4470,0x8a6a3c,0x3f5a44,0x5a3a3a][c],-4.6,1.65,-20-c*0.8,{varia:0.25}); }
  /* 2 · les trinxeres: passeres enlairades i politges */
  [-50,-60,-72].forEach(function(z){ var y=FY(z)+4.7; for(var x=-4.6;x<4.6;x+=0.55)caixaF(0.46,0.09,1.3,fusta,x,y-0.35*Math.cos(x/4.6*1.5),z+atzar(-0.08,0.08),{varia:0.5});
    [-0.6,0.6].forEach(function(d){for(var x=-4.6;x<4.4;x+=1.15)caixaF(1.17,0.05,0.05,0xb09a72,x+0.55,y+0.75-0.3*Math.cos(x/4.6*1.5),z+d);}); });
  [[-4.3,-53],[4.3,-66.5]].forEach(function(p){ var y=FY(p[1]); [-0.25,0.25].forEach(function(d){caixaF(0.08,4.6,0.08,fusta,p[0],y+2.3,p[1]+d);}); for(var h=0.4;h<4.5;h+=0.45)caixaF(0.07,0.07,0.5,fusta,p[0],y+h,p[1]); });
  bota(-4.1,-49);caixot(4.1,-70.5,0.7,0.4);
  /* 3 · els antics: eines i llànties d'oli abandonades */
  pic(-4.5,FY(-96)+1.1,-95,-0.5);pic(4.5,FY(-108)+1.0,-109,0.6);pic(-4.45,FY(-101)+0.9,-102.5,-0.35);
  [[-4.55,-94],[4.55,-107],[-4.55,-104],[4.55,-119]].forEach(function(p){ var y=FY(p[1])+1.55; caixaF(0.4,0.1,0.4,0x8a8172,p[0],y,p[1]); posa(GEO.cil,0xa8743c,p[0],y+0.13,p[1],{sx:0.1,sy:0.14,sz:0.1}); posa(GEO.con,0xffc66b,p[0],y+0.29,p[1],{sx:0.05,sy:0.18,sz:0.05,brilla:true,varia:0}); zonesLlum.push({x:p[0]*0.93,y:y+0.4,z:p[1],color:0xffa648,i:5,d:9,flama:true}); });
  /* 4 · la inundada: canonades rebentades i fusta surant */
  canonada(4.85,2.5,-130,-149,0.2,0x3f7a78);canonada(-4.85,3.1,-130,-141,0.16,0x3f7a78);
  bota(-4.1,-134);[[2.8,-138,0.4],[-2.4,-148,1.1],[1.9,-160.5,-0.5]].forEach(function(p){ caixaF(0.35,0.08,1.9,fusta,p[0],FY(p[1])+0.2,p[1],{ry:p[2],varia:0.4}); });
  /* 5 · la sala de màquines */
  canonada(4.8,3.4,-168,-199,0.26,rovell);canonada(4.8,2.75,-168,-199,0.14,ferro);canonada(-4.8,3.8,-168,-194,0.3,rovell);
  [-190.5].forEach(function(z){ var x=4.3,y=FY(z); caixaF(0.7,2.1,1.6,ferro,x,y+1.05,z); for(var d=0;d<3;d++){ posa(GEO.cil,0xe8dcc0,x-0.37,y+1.65,z-0.5+d*0.5,{sx:0.17,sy:0.05,sz:0.17,rz:Math.PI/2}); caixaF(0.03,0.13,0.03,0xc22e22,x-0.41,y+1.7,z-0.5+d*0.5,{rx:d-1}); } caixaF(0.05,0.12,0.9,0xff7a3c,x-0.37,y+1.15,z,{brilla:true}); staticBlockers.push({x0:3.8,x1:4.7,z0:z+0.9,z1:z-0.9}); });
})();

/* ---------- Fanals que s'encenen d'un en un ---------- */
(function fanals(){
  function fanal(x,z,gal){
    var o=Math.abs(x)>5?campCova(x,z):null, y=o?o.y:FY(z), H=o?Math.min(6.4,o.H*0.92):altSostre(z), yl=y+H-1.75;
    if(x===0||Math.abs(x)<4){ posa(GEO.cil,0x202226,x,(yl+y+H)/2,z,{sx:0.025,sy:y+H-yl,sz:0.025}); }
    posa(GEO.con,0x2f4038,x,yl+0.2,z,{sx:0.42,sy:0.26,sz:0.42});
    var m=new THREE.MeshBasicMaterial({color:0x3a2e20}), b=new THREE.Mesh(new THREE.SphereGeometry(0.15,8,6),m);
    b.position.set(x,yl,z); scene.add(b);
    zoneLights.push({mat:m,mesh:b,x:x,y:yl,z:z,on:false,t:0,galeria:gal,ci:cirDe(x,z)});
  }
  /* 4 fanals per galeria, com va demanar Marçal, i un a cada cambra */
  FLOOR_INFO.forEach(function(f){ for(var i=0;i<4;i++)fanal(i%2?2.7:-2.7,f.z0-(f.z0-f.z1)*(i+0.5)/4,f.n); });
  fanal(0,-200.5,5);
})();

/* Tub de roca llisa: anells [posició, mig ample, alçada] al llarg d'un eix; punt(costat, y, posició) el col·loca */
function tubRoca(anells,N,punt,color,gir,llavor){
  var prev=null;
  anells.forEach(function(A,j){
    var fila=[]; for(var i=0;i<=N;i++){ var a=Math.PI*i/N, c=Math.cos(a), s=Math.sin(a), n=(sorollSuau(a*2.3+9,A[0]*0.4+60,llavor)-0.5)*A[1]*0.22+(sorollSuau(a*5+9,A[0]*0.9+60,llavor+4)-0.5)*Math.min(0.35,A[1]*0.12);
      fila.push(punt(Math.sign(c)*Math.pow(Math.abs(c),0.72)*A[1]+c*n,Math.pow(Math.max(0,s),0.72)*A[2]+s*n,A[0])); }
    if(prev)for(i=0;i<N;i++){ color((i+0.5)/N,j,_col); if(gir){ tri(prev[i],prev[i+1],fila[i],_col); tri(prev[i+1],fila[i+1],fila[i],_col); } else { tri(prev[i],fila[i],prev[i+1],_col); tri(prev[i+1],fila[i],fila[i+1],_col); } }
    prev=fila; });
}
/* ---------- Els dos llacs del nivell 1: una cova rodona cadascun ---------- */
(function covesLlac(){
  [[1,-1,16.4,6.1,6.2],[-1,-11,33,7.6,7]].forEach(function(L,k){
    var s=L[0], anells=[], x;
    for(x=4.7;x<=L[2]+0.01;x+=0.9){ var t=(x-4.7)/(L[2]-4.7), ob=Math.min(1,(x-4.7)/3.6), fi=Math.sqrt(Math.max(0.0004,1-Math.pow(Math.max(0,(t-0.45)/0.55),2))); ob=ob*ob*(3-2*ob);
      anells.push([x,(3.15+(L[3]-3.15)*ob)*fi,(4.75+(L[4]-4.75)*ob)*(0.08+0.92*fi)]); }
    tubRoca(anells,22,function(c,y,p){ return [s*p,y-0.35,L[1]+c]; },function(u,j,col){ var fons=Math.min(1,j/anells.length*1.1); colorNivell('roca',-10,col).lerp(colorNivell('clar',-10,_cB2),soroll(j,u*50|0)*0.35).multiplyScalar((0.55+0.6*Math.sin(u*Math.PI))*(1.05-fons*0.65)); },s<0,k*7+3);
    /* un rengle de roques arrodonides tapa el tall entre la galeria i la cova */
    for(var i=0;i<=17;i++){ var an=Math.PI*i/17, q=0.62+soroll(i,k,4)*0.38, cu=Math.cos(an); colorNivell('roca',-10,_cB2).multiplyScalar(0.8+soroll(i,k,6)*0.25);
      posa(GEO.roc,_cB2.clone(),s*(4.95+soroll(i,k,2)*0.25),Math.pow(Math.sin(an),0.6)*4.55+0.1,L[1]+Math.sign(cu)*Math.pow(Math.abs(cu),0.6)*3.25,{sx:0.75,sy:q,sz:q,ry:i,rx:i*1.7,varia:0.2}); }
  });
})();
/* ---------- El túnel d'entrada (z 26-44): volta per dins, turó per fora ---------- */
(function tunelEntrada(){
  var dins=[], defora=[], z; for(z=44.4;z>=25.6;z-=0.94){ dins.push([z,2.95,5.75]); defora.push([z,5.4,7.2]); }
  function p(c,y,z){ return [c,y-0.05,z]; }
  tubRoca(dins,20,p,function(u,j,col){ col.setHex(0x7f8a91).multiplyScalar((0.62+0.35*Math.sin(u*Math.PI))*(0.9+soroll(j,u*40|0)*0.18)); },true,31);
  tubRoca(defora,18,p,function(u,j,col){ col.setHex(0x848e94).lerp(_cB2.setHex(0x5d8a4a),Math.max(0,Math.sin(u*Math.PI)-0.55)*1.6).multiplyScalar(0.9+soroll(j,u*40|0)*0.18); },false,33);
})();

/* ---------- La vall: vessants d'herba i roca als dos costats del camí ---------- */
(function vall(){
  fornOn='vall';
  var herba=new THREE.Color(0x6f9a48), herba2=new THREE.Color(0x4f7d3c), roca=new THREE.Color(0x9aa2a4), neu=new THREE.Color(0xeef4f8);
  var P=[[4.75,-0.1],[6.2,1.5],[8.6,3.2],[12.5,5.2],[18,6.6],[27,7.5]], roca2=new THREE.Color(0x7d8a90);
  function perfil(x){ for(var i=0;i<5;i++)if(x<=P[i+1][0])break; i=Math.min(i,4); var t=(x-P[i][0])/(P[i+1][0]-P[i][0]); return P[i][1]+(P[i+1][1]-P[i][1])*t; }
  function puja(z){ return z<50?1+Math.pow((50-z)/40,1.4)*1.5:1; }   /* puja cap a la muntanya */
  [-1,1].forEach(function(s){
    var X=[4.75,5.5,6.4,7.6,9,10.8,13,15.6,18.8,22.6,27], prev=null;
    for(var j=0;j<=60;j++){
      var z=113-j*1.8, prop=puja(z);
      var fila=X.map(function(x,i){ var k=Math.min(1,i/3); return [s*(x+(sorollSuau(i*0.6+30,j*0.35,s+5)-0.5)*1.3*k),perfil(x)*prop+(sorollSuau(x*0.3+9,z*0.24+40,s+3)-0.5)*3*k,z]; });
      if(prev&&!(s<0&&z>58&&z<72))for(var i=0;i<X.length-1;i++){
        /* clapes de roca que surten de l'herba, amb la vora difuminada */
        var q=sorollSuau(X[i]*0.24+70,z*0.2+70,s+8)+(z<50?(50-z)*0.006:0)+i*0.012, kr=Math.max(0,Math.min(1,(q-0.62)*7));
        _col.copy(herba).lerp(herba2,sorollSuau(z*0.3+20,X[i]*0.4,s+2)).lerp(roca,kr).multiplyScalar(0.92+soroll(i,j,6)*0.12);
        if(s>0){ tri(prev[i],prev[i+1],fila[i],_col); tri(prev[i+1],fila[i+1],fila[i],_col); } else { tri(prev[i],fila[i],prev[i+1],_col); tri(prev[i+1],fila[i],fila[i+1],_col); }
      }
      prev=fila;
    }
  });
  /* Terra del camí: grava al mig que es perd dins l'herba, sense cap vora recta */
  (function terraVall(){
    var X=[-5.6,-4.7,-3.9,-3.2,-2.6,-2.1,-1.6,-0.8,0,0.8,1.6,2.1,2.6,3.2,3.9,4.7,5.6], grava=new THREE.Color(0x9a938a), clara=new THREE.Color(0x76a24c), prev=null;
    for(var j=0;j<=134;j++){ var z=113-j*0.806, fila=X.map(function(x){ var a=Math.abs(x), e=1.95+(sorollSuau(z*0.55+20,x>0?3:9,1)-0.5)*1.1, g=Math.max(0,Math.min(1,(a-e)/0.55))*(z<9||(z>25&&z<45)?0:1); return [x,(z>61&&z<70&&x<-3.8?-0.3:0.03)+g*(0.05+sorollSuau(x*0.9+20,z*0.6+20,5)*0.07)+(a>4.5?0.05:0),z,g]; });
      if(prev)for(var i=0;i<X.length-1;i++){ var g=(prev[i][3]+prev[i+1][3]+fila[i][3]+fila[i+1][3])/4;
        _col.copy(grava).multiplyScalar(0.92+soroll(i,j)*0.14).lerp(_cB2.copy(herba).lerp(clara,sorollSuau(X[i]*0.5+20,z*0.25+20,8)),g); tri(prev[i],prev[i+1],fila[i],_col); tri(prev[i+1],fila[i+1],fila[i],_col); }
      prev=fila; }
  })();
  /* Tancament del vessant a banda i banda del mirador */
  [[59.5,1],[72,-1]].forEach(function(m){ for(var i=0;i<7;i++)posa(GEO.roc,i%4===2?0x8f9a98:0x5d8a4a,-5.6-i*1.5,0.3+i*0.35,m[0],{s:1.1+i*0.22,ry:i,varia:0.3}); });
  fornFora=true;
  /* La muntanya damunt la boca: comença sobre l'arc i no passa mai per davant de l'entrada.
     (Fins a la v12 eren tres cons, i el del mig feia de tapa a la boca de la mina.) */
  (function serra(){
    var DX=3.4, DZ=3.2, prev=null, cims=[[0,-34,27,17],[-27,-26,20,15],[29,-30,23,16],[-52,-40,17,18],[54,-44,18,18]];
    for(var j=0;j<=22;j++){ var z=6.4-j*DZ, fila=[];
      for(var i=-20;i<=20;i++){ var x=i*DX, y=Math.abs(x)>5?perfil(Math.min(27,Math.abs(x)))*puja(6.4)-0.5:7.3, pu=0;
        cims.forEach(function(c){ var d=Math.hypot(x-c[0],(z-c[1])*0.9)/c[3]; pu+=c[2]*Math.exp(-d*d*0.72); });
        y+=pu*Math.min(1,j/4)+j*0.35+(sorollSuau(x*0.17+50,z*0.17+50,2)-0.5)*9*Math.min(1,j/3)+(sorollSuau(x*0.4+50,z*0.4+50,7)-0.5)*3*Math.min(1,j/2);
        fila.push([x,y,z]); }
      if(prev)for(i=0;i<40;i++){ y=(prev[i][1]+fila[i+1][1])/2; var q=sorollSuau(i*0.5+9,j*0.5+9,4), kh=Math.max(0,Math.min(1,(17-y)/7+q-0.5)), kn=Math.max(0,Math.min(1,(y-29)/4+q*1.6-0.8));
        _col.copy(roca2).lerp(herba2,kh*0.8).lerp(neu,kn).multiplyScalar(0.92+soroll(i,j,6)*0.14); tri(prev[i],prev[i+1],fila[i],_col); tri(prev[i+1],fila[i+1],fila[i],_col); }
      prev=fila; }
  })();
  [[-60,130,30],[45,140,34],[0,175,42],[74,60,34]].forEach(function(m,k){ muntanya(m[0],m[1],m[2],m[2]*0.62,-4,0x7a93a2,0.72,k+1); });
  fornFora=false;
  /* Front de roca de la boca */
  for(var i=0;i<26;i++){ var a=Math.PI*i/25, r=5.6+soroll(i,3)*1.6; posa(GEO.roc,i%4===0?0x5d8a4a:0x828c92,Math.cos(a)*r,Math.sin(a)*r+0.2,7.4+soroll(i,5)*1.4,{s:1.25+soroll(i,6)*0.9,ry:i,rx:i*2,varia:0.3}); }
  [[5.5,0.5,6.5,1.35],[5.35,1.9,5.9,1.1],[5.9,3.1,6.6,1.3],[5.2,0.2,5.3,0.7]].forEach(function(q,k){ [-1,1].forEach(function(s){ posa(GEO.roc,0x7c868c,s*q[0],q[1],q[2],{s:q[3],ry:k*2+s,rx:k,varia:0.2}); }); });
  /* Vies del camí */
  for(var z=109;z>6;z-=1.5){ [-0.8,0.8].forEach(function(x){caixaF(0.11,0.12,1.52,0x8d8a86,x,0.1,z);}); caixaF(2.3,0.08,0.34,0x5a3f28,0,0.05,z-0.4,{ry:atzar(-0.06,0.06),varia:0.4}); }
  /* Paret de la zona de la boca del túnel d'entrada */
  for(i=0;i<16;i++){ var b=Math.PI*i/15; [45.2,24.8].forEach(function(q){ posa(GEO.roc,0x848e94,Math.cos(b)*4.6,Math.sin(b)*5.4+0.4,q,{s:1.5+soroll(i,q)*0.6,ry:i,rx:i,varia:0.3}); }); }
  fornOn=null;
})();

/* ---------- La riba del llac final ---------- */
(function riba(){
  fornOn='riba';
  var cx=120, cz=-184;
  for(var i=0;i<15;i++){ var a=i/15*Math.PI*2+0.2, r=60+soroll(i,1)*6, h=15+soroll(i,2)*20;
    muntanya(cx+Math.cos(a)*r,cz+Math.sin(a)*r,h*0.95,h,-3,i%3?0x5c7a86:0x6d8791,h>24?0.66:2,i+1); }
  for(i=0;i<74;i++){ a=soroll(i,5)*Math.PI*2; r=32+soroll(i,6)*13; var x=cx+Math.cos(a)*r, z=cz+Math.sin(a)*r, s=0.8+soroll(i,7)*0.9; if(x<109&&Math.abs(z-cz)<15)continue;
    if(i%5===0){ posa(GEO.roc,0x8b9496,x,0.3,z,{s:s*1.5,ry:i,varia:0.3}); continue; }
    posa(GEO.cil,0x5a3f28,x,0.6*s,z,{sx:0.17*s,sy:1.3*s,sz:0.17*s}); for(var k=0;k<3;k++)posa(GEO.con,k?0x3f7a48:0x2f6340,x,(1.7+k*1.05)*s,z,{sx:(1.5-k*0.38)*s,sy:1.7*s,sz:(1.5-k*0.38)*s,ry:i+k,varia:0.25}); }
  fornOn=null;
})();
