/* ================= ELS CIRCUITS (v12): dades i mesures =================
   La galeria principal està esfondrada a cada nivell. Per passar cal fer la
   volta per un circuit lateral: un túnel que serpenteja, amb sales de debò.
   Cada circuit és una llista de punts [x, z, radi, alçada, desnivell].
   El mateix camp de distàncies diu on hi ha roca (36_c_coves.js), per on es
   pot caminar i a quina alçada és el terra: el que es veu és el que es toca.
   Va el primer de tots: només són números. */
var NIVELL_Y=[0,0,-3,-6,-9,-12];
var CIRCUITS=[
  {id:'1e',n:1,vies:true,nom:'Volta de la quadra',p:[[4.4,-20,2.5,4],[11,-19,2.6,4.2],[18,-13,3,4.5],[25,-9.5,5.5,6],[33,-9,3,4.6,0.4],[40,-6.5,2.8,4.2,0.8],[47,-10,6,6.6,0.8],[49,-20,2.8,4.2,0.6],[44,-27,3,4.4,0.2],[36,-30,5.4,5.6],[28,-24.5,2.8,4.2],[20,-27.5,2.8,4.2],[12,-31,2.7,4.2],[4.4,-30.5,2.5,4]]},
  {id:'2e',n:2,vies:true,nom:'Volta del gran tall',p:[[4.4,-50.5,2.5,4.2],[11,-51,2.7,4.4],[18,-49.5,3,5],[26,-51.5,5.5,8],[34,-49.5,3,5,-0.5],[42,-50.5,2.8,4.6,-1],[49,-56,3,5,-1.2],[48,-66,6.6,10,-1.2],[39,-73,3,5,-0.8],[31,-76,4.6,5.4],[24,-70.5,2.8,4.4],[19.5,-63,2.9,4.6],[12,-60.5,2.7,4.4],[4.4,-60.5,2.5,4.2]]},
  {id:'2w',n:2,vies:true,nom:'Volta de les vagonetes',p:[[-4.4,-65,2.5,4.2],[-11,-63,2.7,4.4],[-17,-56.5,3,4.6],[-24,-51.5,5,5.6],[-33,-52,3,4.6,0.4],[-41,-50.5,3,4.6,0.8],[-49,-55.5,6,7.4,0.8],[-51,-66,3,4.6,0.4],[-46,-74.5,5.2,7],[-37,-75.5,2.8,4.4],[-30,-68.5,3,4.6],[-22,-70,3,4.6],[-14,-75.5,2.8,4.4],[-4.4,-75.5,2.5,4.2]]},
  {id:'3w',n:3,nom:'Volta del bosc de pedra',p:[[-4.4,-91.5,2.4,3.9],[-12,-92.5,2.6,4],[-20,-91,3,4.3],[-29,-93.5,5.4,6.4],[-38,-92,2.8,4.2,-0.4],[-45,-95.5,3,4.3,-0.8],[-51,-104,6.4,7,-1],[-47,-114,3,4.4,-0.6],[-39,-118.5,3,4.2],[-30,-116,5,5.8],[-22,-109.5,2.8,4],[-16,-110.5,3,4.4],[-10,-111,5.7,6.4],[-4.4,-111,2.3,3.7]]},
  {id:'3e',n:3,nom:'Volta del forn',p:[[4.4,-103,2.3,3.7],[10,-103,5.5,5.8],[17,-101,2.7,4],[24,-95,3,4.2],[32,-93.5,5.4,6],[41,-95,3,4.2,0.4],[48,-102,5.4,6,0.4],[48.5,-111,3,4.2,0.2],[41,-118,3,4.2],[32,-115,5,5.6],[24,-118,2.8,4],[15,-117.5,2.7,4],[4.4,-116,2.5,3.9]]},
  {id:'4w',n:4,nom:'Volta del llac cec',p:[[-4.4,-134.5,2.5,4.2],[-12,-134,2.8,4.4],[-20,-134,3,4.6],[-29,-136.5,5.4,6.4],[-38,-134.5,3,4.6],[-46,-138.5,3,4.6],[-48.5,-149,8,8.4],[-41,-160,3,4.6],[-33,-160,3,4.4],[-27,-153,4.8,7],[-20,-148,2.8,4.4],[-12,-145,2.7,4.2],[-4.4,-145,2.5,4.2]]},
  {id:'4e',n:4,anella:2,nom:'Volta del jardí de llum',p:[[4.4,-160.5,2.5,4.2],[12,-161,2.8,4.4],[19,-158,3.4,5],[28,-161,3,4.4],[37,-158.5,5,5.8],[45,-153,3,4.6,-0.3],[48,-143,6.4,7.6,-0.5],[40,-135.5,3,4.6,-0.3],[31,-138,4.8,6.2],[24,-146,3,4.6],[19,-158,3.4,5]]},
  {id:'5e',n:5,vies:true,nom:'Volta de les bombes',p:[[4.4,-175,2.4,4.2],[12,-174.5,2.8,4.6],[20,-176,3.2,5],[29,-176.5,6.2,8],[39,-176,3.2,5],[47,-181.5,3.2,5],[50,-191,6.2,7.4],[44,-200,3.2,5],[35,-201.5,5,6.4],[26,-196,3,4.8],[19,-189,3,4.8],[12,-185,2.8,4.6],[4.4,-184,2.4,4.2]]},
  {id:'5w',n:5,anella:2,extra:true,nom:'Volta del pou mestre',p:[[-4.4,-188.5,2.5,4.2],[-13,-188,2.8,4.6],[-21,-187,3.4,5],[-29,-179.5,3,4.8],[-38,-177,5,6],[-47,-183,3,4.8],[-49,-193.5,7.4,15],[-40,-202,3,4.8],[-31,-201,4.6,6],[-23,-195,3,4.8],[-21,-187,3.4,5]]}
];
/* On la galeria principal ha cedit. La volta fa passar a l'altra banda. */
var ESFONDRES=[-25.2,-55.5,-70.2,-107,-139.8,-179.5];
/* Pilars que aguanten el sostre [x, z, radi] i aigua que no es trepitja [x, z, radi] */
var PILARS=[[45.2,-63.5,1.1],[50.6,-68.6,1.0],[-49.2,-101.2,0.9],[-53.4,-106.4,0.8],[-48,-106.6,0.75],[-52.6,-99.8,0.6],[49.8,-194,0.9],[-27.6,-95.6,0.6],[-30.8,-91.2,0.6]];
var BASSES=[[-48,-149.5,3.6],[46.6,-102.6,2.2],[-28.8,-154.4,1.9]];

(function mostreja(){
  function cr(a,b,c,d,t){ var t2=t*t,t3=t2*t; return 0.5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3); }
  CIRCUITS.forEach(function(C,ci){
    var P=C.p, y0=NIVELL_Y[C.n], S=[], L=0; C.i=ci; C.s=P[0][0]>0?1:-1;
    for(var i=0;i<P.length-1;i++){
      var a=P[Math.max(0,i-1)],b=P[i],c=P[i+1],d=P[Math.min(P.length-1,i+2)];
      if(C.anella!==undefined){ if(i===P.length-2)d=P[C.anella+1]; }
      var n=Math.max(4,Math.round(Math.hypot(c[0]-b[0],c[1]-b[1])/1.2));
      for(var k=0;k<n+(i===P.length-2?1:0);k++){ var t=k/n, e=t*t*(3-2*t);
        S.push({x:cr(a[0],b[0],c[0],d[0],t),z:cr(a[1],b[1],c[1],d[1],t),r:b[2]+(c[2]-b[2])*e,H:b[3]+(c[3]-b[3])*e,y:y0+(b[4]||0)+((c[4]||0)-(b[4]||0))*e}); }
    }
    S.forEach(function(q,k){ if(k)L+=Math.hypot(q.x-S[k-1].x,q.z-S[k-1].z); q.l=L; });
    C.S=S; C.llarg=L; C.b=[1e9,-1e9,1e9,-1e9];
    S.forEach(function(q){ C.b[0]=Math.min(C.b[0],q.x-q.r-3);C.b[1]=Math.max(C.b[1],q.x+q.r+3);C.b[2]=Math.min(C.b[2],q.z-q.r-3);C.b[3]=Math.max(C.b[3],q.z+q.r+3); });
  });
})();
/* El tros de circuit més proper: d<0 vol dir a dins. o: {d,y,H,r,c,k} */
function campCova(x,z,o,nomes){
  o=o||{}; o.d=1e9; o.c=-1;
  if(x>60||z>6)return o;
  for(var i=0;i<CIRCUITS.length;i++){ if(nomes!==undefined&&i!==nomes)continue;
    var C=CIRCUITS[i], b=C.b; if(x<b[0]||x>b[1]||z<b[2]||z>b[3])continue;
    for(var k=0,S=C.S;k<S.length-1;k++){
      var p=S[k],q=S[k+1],vx=q.x-p.x,vz=q.z-p.z,t=((x-p.x)*vx+(z-p.z)*vz)/(vx*vx+vz*vz||1); t=t<0?0:t>1?1:t;
      var r=p.r+(q.r-p.r)*t, d=Math.hypot(x-p.x-vx*t,z-p.z-vz*t)-r;
      if(d<o.d){ o.d=d; o.r=r; o.H=p.H+(q.H-p.H)*t; o.y=p.y+(q.y-p.y)*t; o.c=i; o.k=k; }
    }
  }
  return o;
}
var PASSERES=[]; /* taulons per on es creua un canal: s'hi puja a sobre {x0,x1,z0,z1,y} */
var TOPALLS=[]; /* mobles i màquines grossos [x, z, radi]: els omple 36_s_sales.js */
var _lat={}, _lat2={}, MARGE_ROCA=0.8;
function latDins(x,z){
  if(Math.abs(x)<4.2)return false;
  /* a la boca, un llindar recte: sense osques on quedar-se encallat */
  if(Math.abs(x)<5.8&&z<3){ for(var c=0;c<CIRCUITS.length;c++){ var C=CIRCUITS[c]; if((x>0)!==(C.s>0)||!C.boques)continue; for(var b=0;b<C.boques.length;b++)if(Math.abs(z-C.boques[b].z)<C.boques[b].r-0.6)return true; } return false; }
  if(campCova(x,z,_lat).d>-MARGE_ROCA)return false; var i,q;
  for(i=0;i<PILARS.length;i++){ q=PILARS[i]; if(Math.hypot(x-q[0],z-q[1])<q[2]+0.75)return false; }
  for(i=0;i<BASSES.length;i++){ q=BASSES[i]; if(Math.hypot(x-q[0],z-q[1])<q[2]+0.1)return false; }
  for(i=0;i<TOPALLS.length;i++){ q=TOPALLS[i]; if(Math.abs(x-q[0])<2.4&&Math.hypot(x-q[0],z-q[1])<q[2]+0.3)return false; }
  return true;
}
/* Circuit d'un punt (memòria d'un metre): -1 si és de la galeria principal */
var _cirMem={};
function cirDe(x,z){
  if(Math.abs(x)<5.6||x>60||z>4)return -1;
  var k=Math.round(x)+','+Math.round(z); if(_cirMem[k]!==undefined)return _cirMem[k];
  var o=campCova(Math.round(x),Math.round(z),_lat2); return (_cirMem[k]=o.d<3.5?o.c:-1);
}
/* Alçada del terra a qualsevol lloc de la mina */
function solY(x,z){ if(Math.abs(x)>4.9&&x<60&&z<4){ var o=campCova(x,z,_lat2); if(o.d<1.5)return o.y; } return FY(z); }

/* ---------- El camí a peu: saber per on s'hi va, no només cap on és ---------- */
var NODES=[], nodeLlest=false;
function fesNodes(){
  nodeLlest=true; function N(x,z,c){ var n={x:x,z:z,c:c,v:[],i:NODES.length,vist:false}; NODES.push(n); return n; }
  function lliga(a,b){ a.v.push(b); b.v.push(a); }
  var main=[], z, ant=null; for(z=111;z>=-206;z-=1.5){ var n=N(0,z,-1); if(ant)lliga(ant,n); ant=n; main.push(n); }
  function prop(z){ return main[Math.max(0,Math.min(main.length-1,Math.round((111-z)/1.5)))]; }
  CIRCUITS.forEach(function(C){ var pr=null, tots=[]; C.S.forEach(function(q){ var m=N(q.x,q.z,C.i); if(pr)lliga(pr,m); pr=m; tots.push(m); });
    lliga(tots[0],prop(tots[0].z)); if(C.anella===undefined)lliga(pr,prop(pr.z)); else { var j=C.p[C.anella], m=null, d=1e9; tots.slice(0,40).forEach(function(q){ var e=Math.hypot(q.x-j[0],q.z-j[1]); if(e<d){d=e;m=q;} }); lliga(pr,m); }
    C.nodes=tots; });
}
function nodeProper(x,z){ var m=null,d=1e9; for(var i=0;i<NODES.length;i++){ var n=NODES[i],e=Math.hypot(n.x-x,n.z-z); if(e<d){d=e;m=n;} } return m; }
function tallat(a,b){
  if(a.c!==-1||b.c!==-1||a.x||b.x)return false; var h=Math.max(a.z,b.z), l=Math.min(a.z,b.z), i;
  for(i=0;i<ESFONDRES.length;i++)if(h>ESFONDRES[i]&&l<=ESFONDRES[i])return true;
  for(i=0;i<gates.length;i++)if(!gates[i].open&&h>gates[i].z&&l<=gates[i].z)return true;
  return false;
}
/* Retorna {x,z: on mirar ara; dist: metres a peu; pts: el camí} o null */
function rutaCap(tx,tz){
  if(!nodeLlest)fesNodes();
  if(G.px>60||tx>60)return null;
  var de=nodeProper(G.px,G.pz), a=nodeProper(tx,tz), cua=[a], ve={}; ve[a.i]=a;
  for(var h=0;h<cua.length;h++){ var n=cua[h]; if(n===de)break; for(var k=0;k<n.v.length;k++){ var m=n.v[k]; if(ve[m.i]||tallat(n,m))continue; ve[m.i]=n; cua.push(m); } }
  if(!ve[de.i])return null;
  var pts=[], q=de, dist=0, mira=null, ul=de; while(true){ pts.push(q); dist+=Math.hypot(q.x-ul.x,q.z-ul.z); if(!mira&&dist>5.5)mira=q; if(q===a)break; ul=q; q=ve[q.i]; }
  if(!mira||Math.hypot(tx-G.px,tz-G.pz)<7)mira={x:tx,z:tz};
  return {x:mira.x,z:mira.z,dist:dist,pts:pts};
}
