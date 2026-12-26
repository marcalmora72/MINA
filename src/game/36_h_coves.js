/* ================= LES COVES DELS CIRCUITS (v12) =================
   La roca de cada circuit surt del camp de distàncies de 00_a_circuits.js amb
   «surface nets»: una malla que segueix el buit. Així les cruïlles, les sales
   i els pilars són una sola cova contínua, sense costures ni caixes. */
var SALES=[
  /* id, circuit, x, z, color de la roca, nom, frase d'en Bernat */
  {id:'quadra',x:25,z:-9.5,c:0x8a7354,llum:0xffb45c,nom:'La quadra de les mules',diu:'Aquí baixaven les mules. Algunes no tornaven a veure el sol en anys.'},
  {id:'llumeria',x:47,z:-10,c:0x7a7468,llum:0xffc872,nom:'La llumeria',diu:'Cada llum té el seu número. Si a la nit en faltava un, tothom baixava a buscar-lo.'},
  {id:'menjador',x:36,z:-30,c:0x6f6a60,llum:0xff9a4a,nom:'El menjador',diu:'Les gavetes encara són a taula. Van marxar a mig dinar.'},
  {id:'bastides',x:26,z:-51.5,c:0x7a6250,llum:0xffb45c,nom:'La sala de les bastides',diu:'Tres pisos de taulons. I jo que em queixo de l\'escala de casa.'},
  {id:'tall',x:48,z:-66,c:0x8a5a48,llum:0xffa050,nom:'El gran tall',diu:'Tot aquest buit era mineral. Ho van treure a cops de pic.'},
  {id:'refugi',x:31,z:-76,c:0x5e6468,llum:0xffc070,nom:'El refugi',diu:'Fa olor de cafè. Aquí hi ha dormit algú.'},
  {id:'polvori',x:-24,z:-51.5,c:0x6a5a52,llum:0xff7a4a,nom:'El polvorí vell',diu:'Barrils buits. O això espero.'},
  {id:'vagonetes',x:-49,z:-55.5,c:0x6e5648,llum:0xffa868,nom:'El cementiri de vagonetes',diu:'Quan una vagoneta es trencava, la portaven aquí. Cap no en va sortir.'},
  {id:'geoda',x:-46,z:-74.5,c:0x6a4a8a,llum:0xc79bff,nom:'La geoda',diu:'Mare meva. I això no surt a cap mapa.'},
  {id:'arcs',x:-29,z:-93.5,c:0x7a7a6a,llum:0xffa648,nom:'La sala dels arcs',diu:'Ni un clau, ni un tauló. Pedra sobre pedra, i aguanta.'},
  {id:'bosc',x:-51,z:-104,c:0x4f8a86,llum:0x54e0ff,nom:'El bosc de pedra',diu:'Gota a gota, un arbre cada cent mil anys.'},
  {id:'pintures',x:-30,z:-116,c:0x9a6a4a,llum:0xffb060,nom:'La paret pintada',diu:'Una mà petita. Un nen va posar la mà aquí.'},
  {id:'forn',x:32,z:-93.5,c:0x7a4a3a,llum:0xff6a2a,nom:'El forn dels antics',diu:'Encara és tebi, el forn? No. Sóc jo, que suo.'},
  {id:'mirall',x:48,z:-102,c:0x3f7484,llum:0x54e0ff,nom:'El mirall',diu:'Aigua tan quieta que sembla que hi hagi una altra mina a sota.'},
  {id:'gerres',x:32,z:-115,c:0x86684e,llum:0xffb868,nom:'El rebost de les gerres',diu:'Oli per als llums. Una gerra per setmana.'},
  {id:'canal',x:-29,z:-136.5,c:0x3a7478,llum:0x35e0d0,nom:'El canal',diu:'Algú va desviar un riu sencer per aquí sota.'},
  {id:'llac',x:-48.5,z:-149,c:0x2f6a80,llum:0x3fc8ff,nom:'El llac cec',diu:'Un llac que no ha vist mai el cel.'},
  {id:'cascada',x:-27,z:-153,c:0x3f7f86,llum:0x7fe8ff,nom:'La cascada',diu:'Això ve de dalt. Del llac de debò.'},
  {id:'sifo',x:37,z:-158.5,c:0x4a6a62,llum:0x6fe0a0,nom:'La sala de les canonades',diu:'Set canonades. Sis de rebentades.'},
  {id:'jardi',x:48,z:-143,c:0x2f7a5c,llum:0x5effb0,nom:'El jardí de llum',diu:'Creixen soles, sense sol. Ningú no m\'ho creurà.'},
  {id:'arrels',x:31,z:-138,c:0x5c6a48,llum:0xa8e070,nom:'Les arrels',diu:'Arrels. Deu haver-hi un bosc just aquí sobre.'},
  {id:'bombes',x:29,z:-176.5,c:0x7a5a4c,llum:0xff8a48,nom:'La sala de bombes',diu:'Aquestes tres treien l\'aigua dia i nit. Quin silenci.'},
  {id:'taller',x:50,z:-191,c:0x6e5a50,llum:0xff7a30,nom:'El taller',diu:'Cada eina al seu lloc, amb la silueta pintada a la paret.'},
  {id:'comandament',x:35,z:-201.5,c:0x5e5a60,llum:0xffa060,nom:'La sala de comandament',diu:'Totes les agulles a zero. Menys una.'},
  {id:'arxiu',x:-38,z:-177,c:0x6a6052,llum:0xffc880,nom:'L\'arxiu',diu:'Llibres de torns. Hi ha la mateixa firma cada nit, durant anys: Ermínia.'},
  {id:'pou',x:-49,z:-193.5,c:0x747c84,llum:0xcfe8ff,nom:'El pou mestre',diu:'Allà dalt, aquell punt blanc… És el cel.'},
  {id:'campana',x:-31,z:-201,c:0x7a6444,llum:0xffc050,nom:'La campana',diu:'Tres tocs, tot bé. Un de sol, correu.'}
];
SALES.forEach(function(s){ var o=campCova(s.x,s.z); s.y=o.y; s.r=o.r; s.H=o.H; s.ci=o.c; s.n=CIRCUITS[o.c].n; });

function sorollSuau(x,y,z){
  var i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),a=x-i,b=y-j,c=z-k; a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);
  function s(q,w,e){return soroll(i+q,j+w,k+e);} function l(p,q,t){return p+(q-p)*t;}
  return l(l(l(s(0,0,0),s(1,0,0),a),l(s(0,1,0),s(1,1,0),a),b),l(l(s(0,0,1),s(1,0,1),a),l(s(0,1,1),s(1,1,1),a),b),c);
}
/* Color de la roca d'un circuit: el del nivell, tenyit per la sala que tens més a prop */
var _cS=new THREE.Color();
function tenyeix(x,z,ci,col){ SALES.forEach(function(s){ if(s.ci!==ci)return; var d=Math.hypot(x-s.x,z-s.z), k=1-Math.max(0,Math.min(1,(d-s.r*0.7)/(s.r+1))); if(k>0)col.lerp(_cS.setHex(s.c),k*0.78); }); return col; }

function fesCova(C){
  var P=0.95, PY=0.85, x0=C.b[0], z0=C.b[2], NX=Math.ceil((C.b[1]-x0)/P)+1, NZ=Math.ceil((C.b[3]-z0)/P)+1;
  var y0=NIVELL_Y[C.n]-2.6, Hm=0; C.S.forEach(function(q){Hm=Math.max(Hm,q.H+q.y-y0);}); var NY=Math.ceil((Hm+2)/PY)+1;
  /* 1. columnes: la part cara només depèn de x i z */
  var cd=new Float32Array(NX*NZ), cy=new Float32Array(NX*NZ), cH=new Float32Array(NX*NZ), cr=new Float32Array(NX*NZ), cp=new Float32Array(NX*NZ), o={}, i,j,k;
  for(i=0;i<NX;i++)for(k=0;k<NZ;k++){ var x=x0+i*P,z=z0+k*P,q=i*NZ+k; campCova(x,z,o,C.i); cd[q]=o.d; cy[q]=o.y; cH[q]=o.H; cr[q]=o.r;
    var pi=9; PILARS.forEach(function(p){ pi=Math.min(pi,Math.hypot(x-p[0],z-p[1])-p[2]); }); cp[q]=pi;
    BASSES.forEach(function(b){ var d=Math.hypot(x-b[0],z-b[1]); if(d<b[2]+0.8)cy[q]-=1.5*Math.min(1,Math.max(0,(b[2]+0.5-d)/1.3)); }); }
  function camp(i,j,k){
    var q=i*NZ+k; if(cd[q]>2.6)return cd[q];
    var h=j*PY+y0-cy[q], t=h/cH[q], ins=t<=0?0:t<1?cr[q]*(1-Math.pow(1-Math.pow(t,2.7),1/2.7)):cr[q]+(t-1)*cH[q];
    var x=x0+i*P,z=z0+k*P,y=y0+j*PY, n=(sorollSuau(x*0.42,y*0.5,z*0.42)-0.5)*1.05+(sorollSuau(x*1.1+9,y*1.1,z*1.1)-0.5)*0.45;
    var f=cd[q]+ins+n*Math.min(1,0.25+Math.max(0,h)*0.4);
    if(cp[q]<4)f=Math.max(f,-(cp[q]+n*0.7-Math.pow(Math.abs(t-0.5)*2,4)*0.8));   /* pilars, més amples a dalt i a baix */
    return Math.max(f,-h);
  }
  var V=new Float32Array(NX*NY*NZ); function I(i,j,k){return (i*NY+j)*NZ+k;}
  for(i=0;i<NX;i++)for(k=0;k<NZ;k++)for(j=0;j<NY;j++)V[I(i,j,k)]=camp(i,j,k);
  /* 2. un vèrtex per cel·la travessada */
  var vx=new Int32Array(NX*NY*NZ).fill(-1), ver=[], E=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
  for(i=0;i<NX-1;i++)for(j=0;j<NY-1;j++)for(k=0;k<NZ-1;k++){
    var v=[],m=0; for(q=0;q<8;q++){ v[q]=V[I(i+(q&1),j+((q>>1)&1),k+(q>>2))]; if(v[q]<0)m|=1<<q; } if(m===0||m===255)continue;
    var sx=0,sy=0,sz=0,n=0; E.forEach(function(e){ var a=v[e[0]],b=v[e[1]]; if((a<0)===(b<0))return; var t=a/(a-b), A=e[0],B=e[1]; sx+=(A&1)+((B&1)-(A&1))*t; sy+=((A>>1)&1)+(((B>>1)&1)-((A>>1)&1))*t; sz+=(A>>2)+((B>>2)-(A>>2))*t; n++; });
    vx[I(i,j,k)]=ver.length; ver.push([x0+(i+sx/n)*P,y0+(j+sy/n)*PY,z0+(k+sz/n)*P]);
  }
  /* 3. cares */
  var roca=new THREE.Color(), clar=new THREE.Color(), gris=new THREE.Color(0x3f3a36);
  function cara(a,b,c,d,inv){
    if(a<0||b<0||c<0||d<0)return; var A=ver[a],B=ver[b],D=ver[c],F=ver[d]; if(inv){ var t=B;B=F;F=t; }
    [[A,B,D],[A,D,F]].forEach(function(T,w){
      var mx=(T[0][0]+T[1][0]+T[2][0])/3,my=(T[0][1]+T[1][1]+T[2][1])/3,mz=(T[0][2]+T[1][2]+T[2][2])/3; if(Math.abs(mx)<4.95)return;
      var ii=Math.max(0,Math.min(NX-1,Math.round((mx-x0)/P))),kk=Math.max(0,Math.min(NZ-1,Math.round((mz-z0)/P))),q=ii*NZ+kk,h=(my-cy[q])/cH[q];
      colorNivell('roca',mz,roca); colorNivell('clar',mz,clar); var s1=soroll(mx*3|0,my*3|0,mz*3|0), s2=soroll(mz*5|0,mx*5|0,my*4|0);
      var pla=Math.abs((T[1][0]-T[0][0])*(T[2][2]-T[0][2])-(T[1][2]-T[0][2])*(T[2][0]-T[0][0]))/(P*P);
      if(h<0.07&&pla>0.55){ colorNivell('terra',mz,_col); if(cd[q]<-cr[q]*0.6&&cr[q]<4.5)_col.lerp(gris,0.32); tenyeix(mx,mz,C.i,_col).multiplyScalar((0.7+s1*0.34)*(cd[q]>-0.9?0.72:1)); }
      else { _col.copy(roca).lerp(clar,s1*s1*0.8); tenyeix(mx,mz,C.i,_col); var ao=0.5+0.55*Math.sin(Math.min(1,Math.max(0,h*1.02))*Math.PI*0.84+0.26); _col.multiplyScalar(ao*(0.84+s2*0.32)); }
      tri(T[0],T[1],T[2],_col);
    });
  }
  for(i=1;i<NX-1;i++)for(j=1;j<NY-1;j++)for(k=1;k<NZ-1;k++){
    var s=V[I(i,j,k)]<0;
    if(s!==(V[I(i+1,j,k)]<0))cara(vx[I(i,j-1,k-1)],vx[I(i,j,k-1)],vx[I(i,j,k)],vx[I(i,j-1,k)],s);
    if(s!==(V[I(i,j+1,k)]<0))cara(vx[I(i-1,j,k-1)],vx[I(i,j,k-1)],vx[I(i,j,k)],vx[I(i-1,j,k)],!s);
    if(s!==(V[I(i,j,k+1)]<0))cara(vx[I(i-1,j-1,k)],vx[I(i,j-1,k)],vx[I(i,j,k)],vx[I(i-1,j,k)],s);
  }
}
CIRCUITS.forEach(fesCova);

/* Vidre d'un fanalet: C i l diuen a quin punt de quina volta és; l'estat el posa 98_fanalets.js */
var FANALETS=[];
function nouFanalet(x,y,z,color,C,l,mida){ var f={x:x,y:y,z:z,color:color,C:C,l:l,mida:mida,t:0,espera:0,ences:false}; FANALETS.push(f); return f; }

/* ---------- El camí: vies, travesses, marcs, llànties i pedres ---------- */
CIRCUITS.forEach(function(C){
  var fusta=new THREE.Color(0x7a5230), fosca=new THREE.Color(0x523620), ferro=new THREE.Color(0x8d8a86), acer=new THREE.Color(0x4c4b50), S=C.S, k;
  function a(l){ for(var k=0;k<S.length-1;k++)if(S[k+1].l>=l){ var p=S[k],q=S[k+1],t=(l-p.l)/(q.l-p.l||1); return {x:p.x+(q.x-p.x)*t,z:p.z+(q.z-p.z)*t,y:p.y+(q.y-p.y)*t,r:p.r+(q.r-p.r)*t,H:p.H+(q.H-p.H)*t,g:Math.atan2(q.x-p.x,q.z-p.z)}; } return Object.assign({g:0},S[S.length-1]); }
  C.a=a;
  /* vies d'una volta a l'altra; als nivells antics no n'hi ha */
  if(C.vies)for(var l=1.5;l<C.llarg-1.5;l+=1){
    var p=a(l),n=a(l+1), g=Math.atan2(n.x-p.x,n.z-p.z), c=Math.cos(g), s=Math.sin(g), L=Math.hypot(n.x-p.x,n.z-p.z)+0.07, pe=-Math.atan2(n.y-p.y,L);
    if(PILARS.concat(BASSES).some(function(q){return Math.hypot(p.x-q[0],p.z-q[1])<q[2]+1.2;}))continue;
    if(soroll(l,C.i,4)<0.06)continue;   /* algun tram arrencat */
    [-0.62,0.62].forEach(function(d){ caixaF(0.1,0.12,L,ferro,(p.x+n.x)/2+c*d,(p.y+n.y)/2+0.12,(p.z+n.z)/2-s*d,{ry:g,rx:pe,varia:0.12}); });
    caixaF(1.8,0.08,0.28,fusta,p.x,p.y+0.05,p.z,{ry:g+atzar(-0.08,0.08),varia:0.4});
  }
  /* un marc cada 8 m on el túnel és estret; fusta, pedra o acer segons el nivell */
  for(l=0.6;l<C.llarg;l+=7.6){
    p=a(l); if(p.r>3.6)continue; var w=p.r-0.28, h=p.H-0.75; c=Math.cos(p.g); s=Math.sin(p.g); var pal=C.n===5?acer:fusta;
    if(C.n===3){ for(k=0;k<=12;k++){ var an=Math.PI*k/12, px=Math.cos(an)*w, py=Math.pow(Math.sin(an),0.7)*(p.H-0.35); colorNivell('clar',p.z,_cB2); posa(GEO.caixa,_cB2.clone().multiplyScalar(0.75),p.x+c*px,p.y+py,p.z-s*px,{sx:0.4,sy:0.86,sz:0.7,ry:p.g,rz:an,varia:0.4}); } continue; }
    [-1,1].forEach(function(e){ caixaF(0.3,h,0.32,pal,p.x+c*w*e,p.y+h/2,p.z-s*w*e,{ry:p.g,rz:atzar(-0.04,0.04),varia:0.3}); caixaF(0.95,0.16,0.18,C.n===5?acer:fosca,p.x+c*(w-0.38)*e,p.y+h-0.42,p.z-s*(w-0.38)*e,{ry:p.g,rz:-e*0.78}); });
    caixaF(w*2+0.7,0.34,0.36,pal,p.x,p.y+h,p.z,{ry:p.g,rz:atzar(-0.03,0.03),varia:0.3});
  }
  /* llànties a cada revolt: les encenen els quadres (98_fanalets.js) */
  for(l=5;l<C.llarg-3;l+=11){
    p=a(l); if(p.r>4)continue; var e=(Math.round(l/11)%2)?1:-1, d=p.r-0.55; c=Math.cos(p.g); s=Math.sin(p.g); var lx=p.x+c*d*e, lz=p.z-s*d*e, ly=p.y+1.95;
    var ac=0xffa63c; caixaF(0.07,0.07,0.7,0x2a2c30,lx,ly+0.56,lz,{ry:p.g+Math.PI/2}); posa(GEO.con,0x2f4038,lx,ly+0.38,lz,{sx:0.3,sy:0.2,sz:0.3}); posa(GEO.cil,0x2a2c30,lx,ly-0.3,lz,{sx:0.21,sy:0.08,sz:0.21});
    zonesLlum.push({x:lx-c*0.4*e,y:ly,z:lz+s*0.4*e,color:ac,i:15,d:13,flama:true,fan:nouFanalet(lx,ly,lz,ac,C,l,1.85)});
  }
  /* pedres a la vora i estalactites */
  var o={};
  for(k=0;k<C.llarg*1.5;k++){ p=a(atzar(1,C.llarg-1)); var t=atzar(0,6.28), rr=p.r-atzar(0.1,0.75), x=p.x+Math.cos(t)*rr, z=p.z+Math.sin(t)*rr; if(Math.abs(x)<5.6)continue; if(campCova(x,z,o,C.i).d<-0.85)continue;
    colorNivell('roca',z,_cB2); tenyeix(x,z,C.i,_cB2).multiplyScalar(atzar(0.75,1.1)); var q=Math.pow(atzar(),2)*0.55+0.15; posa(GEO.roc,_cB2.clone(),x,o.y+q*0.3,z,{sx:q*atzar(0.8,1.3),sy:q*atzar(0.6,1.1),sz:q*atzar(0.8,1.3),ry:atzar(0,3),rx:atzar(0,3),varia:0.3}); }
  for(k=0;k<C.llarg*(C.n===5?0.25:0.8);k++){ p=a(atzar(2,C.llarg-2)); t=atzar(0,6.28); rr=p.r*Math.sqrt(atzar())*0.8; x=p.x+Math.cos(t)*rr; z=p.z+Math.sin(t)*rr; if(Math.abs(x)<6)continue; campCova(x,z,o,C.i); var f=1-Math.pow(1+o.d/o.r,2.7), sy=o.y+Math.pow(Math.max(0,f),1/2.7)*o.H, lo=atzar(0.3,C.n===3||C.n===4?1.6:0.8);
    colorNivell('clar',z,_cB2); tenyeix(x,z,C.i,_cB2).multiplyScalar(atzar(0.5,0.8)); posa(GEO.con,_cB2.clone(),x,sy-lo*0.36,z,{sx:lo*0.2,sy:lo,sz:lo*0.2,rx:Math.PI,varia:0.3}); }
});

/* ---------- Els esfondraments que tallen la galeria principal ---------- */
ESFONDRES.forEach(function(z,e){
  var y=FY(z), H=altSostre(z);
  staticBlockers.push({x0:-4.8,x1:4.8,z0:z+1.35,z1:z-1.35});
  for(var i=0;i<46;i++){ var h=Math.pow(atzar(),1.3)*(H-0.4), am=1.9*(1-h/H*0.55); colorNivell('roca',z,_cB2).lerp(colorNivell('clar',z),atzar()*0.6).multiplyScalar(0.72+h/H*0.35);
    var q=atzar(0.55,1.25); posa(GEO.roc,_cB2.clone(),atzar(-4.6,4.6),y+h,z+atzar(-am,am)*0.8,{sx:q*atzar(0.9,1.3),sy:q*atzar(0.8,1.1),sz:q,ry:atzar(0,3),rx:atzar(0,3),varia:0.35}); }
  for(i=0;i<5;i++)caixaF(0.32,atzar(3,5),0.32,e<3?0x7a5230:0x5a4632,atzar(-3.4,3.4),y+atzar(1,2.4),z+atzar(-1.6,1.6),{rz:atzar(-1.1,1.1),rx:atzar(-0.5,0.5),varia:0.3});
});
/* A cada boca, un tauló amb fletxa pintada: per aquí es passa */
CIRCUITS.forEach(function(C){
  var q=C.boques[0], y=q.y, s=C.s; makeSign(C.nom,s*3.1,y,q.z+q.r+0.9,false,-s*0.6); /* de biaix: es llegeix venint per la galeria */
  C.boques.forEach(function(q){ [-1,1].forEach(function(e){ caixaF(0.42,q.H-0.4,0.42,C.n===5?0x4c4b50:0x7a5230,s*4.75,y+(q.H-0.4)/2,q.z+e*(q.r-0.1),{varia:0.3}); }); caixaF(0.46,0.46,q.r*2+0.6,C.n===5?0x4c4b50:0x7a5230,s*4.75,y+q.H-0.45,q.z,{varia:0.3});
    zonesLlum.push({x:s*3.9,y:y+2.7,z:q.z,color:0xffb45a,i:12,d:12,flama:true,fan:nouFanalet(s*4.38,y+q.H-0.95,q.z,0xffa63c,C,q.l,1.6)}); });
  /* fletxa de llum al terra */
  for(var k=0;k<3;k++)[-1,1].forEach(function(e){ caixaF(0.62,0.03,0.13,0xffc84a,s*(1.9+k*0.62),FY(q.z)+0.05,q.z+e*0.2,{ry:s*e*0.75,brilla:true,varia:0}); });
});
/* Quan un quadre torna a funcionar, s'encén tota la volta i el tros de galeria del costat */
function encenZona(cp){
  var ci=cirDe(cp.x,cp.z);
  zoneLights.forEach(function(zl){ if(zl.galeria!==cp.floor)return; if(ci<0){ if(Math.abs(zl.x)<5&&Math.abs(zl.z-cp.z)<14)zl.on=true; return; }
    var B=CIRCUITS[ci].boques; if(zl.ci===ci||Math.abs(zl.x)<5&&zl.z<B[0].z+7&&zl.z>B[B.length-1].z-9)zl.on=true; });
  /* els fanals de tocar la porta diuen si es pot passar: esperen que s'obri */
  gates.forEach(function(g,i){ var ob=floorCables(i+1).every(function(c){return c.done;}); zoneLights.forEach(function(zl){ if(zl.ci<0&&zl.z>g.z&&zl.z<g.z+6.5)zl.on=ob; }); });
}
