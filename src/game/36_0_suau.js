/* ================= FORMES SUAUS (v13) =================
   L'usuari vol l'escenari suau, com els personatges: cap cara plana ni aresta
   viva. Aquí hi ha les formes arrodonides que fa servir el forn (36_galeries.js)
   en lloc de les de Three.js: roques de riu, mates, cons i caixes bisellades.
   Cada forma té menys detall com més petita és, perquè vagi bé al mòbil.
   Els cristalls conserven les cares: són cristalls. */
var _suau;
function suauCau(){ return _suau||(_suau={}); }

/* Normals mitjanes a cada punt compartit d'una geometria sense índex */
function normalsMitjanes(P){
  var N=new Float32Array(P.length), M=new Map(), i, k, e;
  for(i=0;i<P.length;i+=9){
    var ax=P[i+3]-P[i],ay=P[i+4]-P[i+1],az=P[i+5]-P[i+2],bx=P[i+6]-P[i],by=P[i+7]-P[i+1],bz=P[i+8]-P[i+2];
    var n=[ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx];
    for(k=0;k<9;k+=3){ var c=clau3(P[i+k],P[i+k+1],P[i+k+2]); e=M.get(c); if(!e)M.set(c,e=[0,0,0]); e[0]+=n[0];e[1]+=n[1];e[2]+=n[2]; }
  }
  for(i=0;i<P.length;i+=3){ e=M.get(clau3(P[i],P[i+1],P[i+2])); var l=Math.hypot(e[0],e[1],e[2])||1; N[i]=e[0]/l;N[i+1]=e[1]/l;N[i+2]=e[2]/l; }
  return N;
}
function clau3(x,y,z){ return ((Math.round(x*200)+60000)*40000+Math.round(y*200)+20000)*200000+Math.round(z*200)+100000; }

function formaDe(P,ombra){ return {P:P,N:normalsMitjanes(P),S:ombra}; }
/* Roca gastada: un políedre irregular amb totes les arestes foses. mata: més bonyeguda, per a verd */
function roca3(detall,varia,mata){
  var C=suauCau(), id='r'+detall+'_'+varia+(mata?'m':''); if(C[id])return C[id];
  var g=new THREE.IcosahedronGeometry(1,detall), P=new Float32Array(g.attributes.position.array), S=new Float32Array(P.length/3), D=[], i, k;
  for(k=0;k<13;k++){ var y=1-2*(k+0.5)/13, r=Math.sqrt(1-y*y), a=k*2.39996+varia*1.7+soroll(k,varia,2)*0.7; D.push([Math.cos(a)*r,y,Math.sin(a)*r,0.76+soroll(k,varia,5)*0.24]); }
  for(i=0;i<P.length;i+=3){
    var x=P[i],yy=P[i+1],z=P[i+2],q=0,R,n=sorollSuau(x*1.7+varia*9+20,yy*1.7+20,z*1.7+20);
    if(mata)R=0.8+0.34*sorollSuau(x*2.6+varia*7+30,yy*2.6+30,z*2.6+30);
    else { for(k=0;k<13;k++){ var d=(x*D[k][0]+yy*D[k][1]+z*D[k][2])/D[k][3]; if(d>0)q+=Math.pow(d,9); } R=Math.pow(q,-1/9)*(0.95+n*0.12); }
    P[i]=x*R;P[i+1]=yy*R;P[i+2]=z*R; S[i/3]=0.86+n*0.28;
  }
  return C[id]=formaDe(P,S);
}
/* Perfil girat (cons i cilindres amb la vora arrodonida) */
function torn3(id,perfil,seg){
  var C=suauCau(); id+=seg; if(C[id])return C[id];
  var P=[],S=[],i,j;
  function p(j,i){ var a=i/seg*Math.PI*2; return [Math.sin(a)*perfil[j][0],perfil[j][1],Math.cos(a)*perfil[j][0]]; }
  function t(a,b,c){ P.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]); }
  for(j=0;j<perfil.length-1;j++)for(i=0;i<seg;i++){ var a=p(j,i),b=p(j,(i+1)%seg),c=p(j+1,i),d=p(j+1,(i+1)%seg);
    if(perfil[j][0]>0)t(a,b,d); if(perfil[j+1][0]>0)t(a,d,c); }
  for(i=0;i<P.length/3;i++)S.push(1);
  return C[id]=formaDe(new Float32Array(P),S);
}
var CON_P=[[0,-0.5],[0.82,-0.5],[0.98,-0.47],[0.97,-0.41],[0.5,0.04],[0.12,0.42],[0.05,0.485],[0,0.5]];
/* Caixa amb les arestes bisellades: les cares queden planes i la llum gira a les vores. s: mida real */
function caixa3(w,h,d,sx,sy,sz){
  var b=Math.min(0.09,Math.min(sx,sy,sz)*0.24), B=[w/2-b*w/sx,h/2-b*h/sy,d/2-b*d/sz], T=[w/2,h/2,d/2], esc=[sx/w,sy/h,sz/d], P=[], N=[];
  function v(c,eix){ var r=[0,0,0,0,0,0]; for(var k=0;k<3;k++){ r[k]=c[k]*(k===eix?T[k]:B[k]); } r[3+eix]=c[eix]; return r; }
  function t(p,q,r){ /* orienta cap enfora */
    var ax=q[0]-p[0],ay=q[1]-p[1],az=q[2]-p[2],bx=r[0]-p[0],by=r[1]-p[1],bz=r[2]-p[2];
    var o=(ay*bz-az*by)*(p[0]+q[0]+r[0])+(az*bx-ax*bz)*(p[1]+q[1]+r[1])+(ax*by-ay*bx)*(p[2]+q[2]+r[2]);
    (o<0?[p,r,q]:[p,q,r]).forEach(function(u){ P.push(u[0],u[1],u[2]); N.push(u[3],u[4],u[5]); });
  }
  var e,s1,s2,u;
  for(e=0;e<3;e++){ var f=(e+1)%3,g=(e+2)%3;
    for(s1=-1;s1<=1;s1+=2){
      var c=function(a,b){ var r=[0,0,0]; r[e]=s1; r[f]=a; r[g]=b; return r; };
      t(v(c(-1,-1),e),v(c(1,-1),e),v(c(1,1),e)); t(v(c(-1,-1),e),v(c(1,1),e),v(c(-1,1),e));
      for(s2=-1;s2<=1;s2+=2){ /* bisell entre les cares e i f, al llarg de g */
        var A=c(s2,-1),Z=c(s2,1); t(v(A,e),v(A,f),v(Z,f)); t(v(A,e),v(Z,f),v(Z,e));
      }
    } }
  for(u=0;u<8;u++){ var q=[u&1?1:-1,u&2?1:-1,u&4?1:-1]; t(v(q,0),v(q,1),v(q,2)); }
  return {P:P,N:N,S:null};
}
/* Té encara la forma de sèrie, o algú l'ha girada o retallada? */
function deSerie(geo,w,h){ if(geo._serie===undefined){ geo.computeBoundingBox(); var b=geo.boundingBox; geo._serie=Math.abs(b.max.y-b.min.y-h)<h*0.02+0.001&&Math.abs(b.max.x+b.min.x)<w*0.2&&b.max.x-b.min.x<=w*1.03; } return geo._serie; }
/* La versió suau d'una geometria de Three.js; m: escala més gran amb què es dibuixa */
function formaSuau(geo,sx,sy,sz,x,z){
  var p=geo.parameters||{}, m=Math.max(sx,sy,sz), t=geo.type, r, f, k;
  if(geo===GEO.cristall)return null;
  if((t==='DodecahedronGeometry'||t==='IcosahedronGeometry')&&p.detail===0){
    r=p.radius*m; k=Math.floor(soroll(x*3.1,z*2.7,1)*4); f=roca3(r<0.3?1:r<0.75?2:r<1.3?3:r<1.8?4:5,k,t==='IcosahedronGeometry');
    return {P:f.P,N:f.N,S:f.S,k:p.radius};
  }
  if(t==='IcosahedronGeometry'&&p.detail===1){ f=roca3esfera(p.radius*m<0.25?1:p.radius*m<0.7?2:3); return {P:f.P,N:f.N,S:f.S,k:p.radius}; }
  if(t==='ConeGeometry'&&!p.openEnded&&p.radialSegments>=5&&deSerie(geo,p.radius*2,p.height)){
    r=p.radius*Math.max(sx,sz); f=torn3('con',CON_P,r<0.12?7:r<0.6?11:18); return {P:f.P,N:f.N,S:f.S,k:p.radius,ky:p.height};
  }
  if(t==='CylinderGeometry'&&!p.openEnded&&p.radiusTop===p.radiusBottom&&p.thetaLength>6.2&&p.radialSegments>=6&&deSerie(geo,p.radiusTop*2,p.height)){
    r=p.radiusTop*Math.max(sx,sz); var b=Math.min(0.2,0.035/(p.height*sy),0.05); if(r<0.07)return natural(geo);
    var q=Math.round(b*100)/100+0.004, w=r<0.2?0.8:0.93; f=torn3('cil'+q+'_'+w,[[0,-0.5],[w,-0.5],[1,-0.5+q],[1,0.5-q],[w,0.5],[0,0.5]],r<0.2?9:r<0.6?14:22); return {P:f.P,N:null,S:f.S,k:p.radiusTop,ky:p.height,cil:{q:q,w:w}};
  }
  if(t==='BoxGeometry'&&deSerie(geo,p.width,p.height)){
    var a=p.width*sx,h=p.height*sy,d=p.depth*sz; if(Math.min(a,h,d)<0.14)return natural(geo); return caixa3(p.width,p.height,p.depth,a,h,d);
  }
  return natural(geo);
}
function roca3esfera(d){ var C=suauCau(), id='e'+d; if(C[id])return C[id]; var g=new THREE.IcosahedronGeometry(1,d), P=new Float32Array(g.attributes.position.array); return C[id]={P:P,N:P,S:null}; }
function natural(geo){ if(!geo._nat){ var g=geo.index?geo.toNonIndexed():geo; if(!g.attributes.normal)g.computeVertexNormals(); geo._nat={P:g.attributes.position.array,N:g.attributes.normal.array,S:null}; } return geo._nat; }

/* Per a les peces que no passen pel forn (es mouen o surten a mitja partida) */
function rocaGeo(radi,varia){ var f=roca3(radi<0.3?1:2,varia||0), g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(f.P),3)); g.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(f.N),3)); g.scale(radi,radi,radi); return g; }

/* Suavitza tot el que s'ha dibuixat triangle a triangle: la normal i el color
   de cada punt són la mitjana de les cares que s'hi troben, fins i tot entre
   trossos diferents, perquè no es vegi cap costura. */
function suavitzaForn(){
  var L=[], n=0, k; Object.keys(forn).forEach(function(c){ var q=forn[c]; if(!q.pla.length)return; L.push(q); n+=q.pla.length*3; });
  var X=new Float32Array(n*3), C=new Float32Array(n*3), seg=new Int32Array(n).fill(-1), cap=new Map(), i=0;
  L.forEach(function(q){ q.pla.forEach(function(o){
    var p=q.p, ax=p[o+3]-p[o],ay=p[o+4]-p[o+1],az=p[o+5]-p[o+2],bx=p[o+6]-p[o],by=p[o+7]-p[o+1],bz=p[o+8]-p[o+2], nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;
    for(k=0;k<3;k++,i++){ X[i*3]=nx;X[i*3+1]=ny;X[i*3+2]=nz; C[i*3]=q.c[o];C[i*3+1]=q.c[o+1];C[i*3+2]=q.c[o+2];
      var c=clau3(p[o+k*3],p[o+k*3+1],p[o+k*3+2]), h=cap.get(c); if(h!==undefined)seg[i]=h; cap.set(c,i); }
  }); });
  i=0;
  L.forEach(function(q){ q.pla.forEach(function(o){ for(k=0;k<3;k++,i++){
    var a=X[i*3],b=X[i*3+1],c=X[i*3+2],l=Math.hypot(a,b,c)||1,sx=0,sy=0,sz=0,r=0,g=0,bl=0,w=0;
    for(var j=cap.get(clau3(q.p[o+k*3],q.p[o+k*3+1],q.p[o+k*3+2]));j>=0;j=seg[j]){
      var u=X[j*3],v=X[j*3+1],t=X[j*3+2],m=Math.hypot(u,v,t); if((a*u+b*v+c*t)<-0.15*l*m)continue;
      sx+=u;sy+=v;sz+=t; m+=1e-6; r+=C[j*3]*m;g+=C[j*3+1]*m;bl+=C[j*3+2]*m;w+=m; }
    l=Math.hypot(sx,sy,sz)||1; var d=o+k*3; q.n[d]=sx/l;q.n[d+1]=sy/l;q.n[d+2]=sz/l; q.k[d]=r/w;q.k[d+1]=g/w;q.k[d+2]=bl/w;
  } }); q.pla.forEach(function(o){ for(k=0;k<9;k++)q.c[o+k]=q.k[o+k]; }); });
}

/* Una muntanya amb crestes, i neu al capdamunt */
function muntanya(x,z,r,h,base,color,neu,llavor){
  var S=22, A=9, prev=null, roca=new THREE.Color(color), blanc=new THREE.Color(0xeef4f8), i, j;
  for(j=0;j<=A;j++){ var t=j/A, fila=[];
    for(i=0;i<S;i++){ var a=i/S*Math.PI*2, c=Math.cos(a), s=Math.sin(a), n=sorollSuau(c*2.2+llavor*3+40,s*2.2+40,t*1.6), e=sorollSuau(c*4.5+llavor+60,s*4.5+60,t*3)-0.5;
      var R=r*(1-t)*(0.78+n*0.5), y=base+h*Math.pow(t,1.25)+e*h*0.13*(1-t)*(t>0?1:0); fila.push([x+c*R,y,z+s*R]); }
    if(prev)for(i=0;i<S;i++){ var q=(i+1)%S, lim=neu+(soroll(i,llavor)-0.5)*0.14;
      _col.copy(t>lim?blanc:roca).multiplyScalar(0.9+soroll(i,j,llavor)*0.18); tri(prev[i],fila[i],prev[q],_col); tri(prev[q],fila[i],fila[q],_col); }
    prev=fila; }
}
