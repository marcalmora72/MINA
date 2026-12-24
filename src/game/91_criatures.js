/* ================= CRIATURES CARTOON (v12) =================
   Animals de la mina: rodons, d'ulls grossos i més espantats que en Bernat.
   Fugen sempre, no ataquen ni moren. La forma es fa un sol cop i es comparteix. */
var BESTIES={};
(function(){
  var F=FORMA;
  function ulls(m,sep,y,z,r,iris,s){ [-1,1].forEach(function(e){ m.g(F.bola,0xffffff,e*sep,y,z,[r,r*1.12,r*0.7]).g(F.bola,iris,e*sep*0.92,y,z-r*0.5,[r*0.62,r*0.72,r*0.35]).g(F.bola,0x120c14,e*sep*0.9,y,z-r*0.72,[r*0.36,r*0.45,r*0.2]).g(F.bola,0xffffff,e*sep*0.9+r*0.2,y+r*0.28,z-r*0.86,r*0.14); }); }
  /* ratpenat: una bola de pèl amb orelles més grosses que el cap */
  var m=motlle(), P=0x7a4fa8, C=0xb58ad8;
  m.p(F.bola,P,0,0,0,[0.29,0.28,0.27]).p(F.bola,C,0,-0.07,-0.09,[0.2,0.19,0.2]).p(F.bola,0xf0a0b8,0,0.0,-0.27,[0.045,0.035,0.03]);
  [-1,1].forEach(function(s){ m.p(F.con,P,s*0.17,0.36,-0.02,[0.12,0.34,0.06],[0,0,-s*0.35]).p(F.con,0xf0a0b8,s*0.165,0.34,-0.05,[0.07,0.24,0.04],[0,0,-s*0.35],true).p(F.con,0xffffff,s*0.04,-0.085,-0.27,[0.016,0.05,0.016],[3.14,0,0],true).p(F.bola,0x4a2a6a,s*0.09,-0.28,0,[0.05,0.035,0.07]); });
  for(var i=0;i<5;i++)m.p(F.con,C,(i-2)*0.07,0.24-Math.abs(i-2)*0.02,-0.12,[0.04,0.12,0.04],[-0.5,0,-(i-2)*0.25],true);
  ulls(m,0.115,0.07,-0.2,0.092,0xffc23a); BESTIES.bat=m.geos(0.022);
  [-1,1].forEach(function(s){ var w=motlle(), sh=new THREE.Shape(); sh.moveTo(0,0.1); sh.quadraticCurveTo(0.3,0.36,0.62,0.3); sh.quadraticCurveTo(0.9,0.24,1.02,-0.04); sh.quadraticCurveTo(0.86,-0.02,0.78,-0.22); sh.quadraticCurveTo(0.6,-0.08,0.48,-0.28); sh.quadraticCurveTo(0.34,-0.1,0.18,-0.24); sh.lineTo(0,-0.1);
    var g=new THREE.ExtrudeGeometry(sh,{depth:0.03,bevelEnabled:false,curveSegments:5}); g.scale(s,1,1); if(s<0){ var p=g.toNonIndexed(), a=p.attributes.position; for(var i=0;i<a.count;i+=3){ var x=a.getX(i),y=a.getY(i),z=a.getZ(i); a.setXYZ(i,a.getX(i+2),a.getY(i+2),a.getZ(i+2)); a.setXYZ(i+2,x,y,z); } p.computeVertexNormals(); g=p; }
    w.p(g,0x5a3488,0,0,-0.015); [[0.62,0.3],[0.78,-0.2],[0.48,-0.26]].forEach(function(q){ w.tub([[0,0.05,0.01],[s*q[0]*0.5,q[1]*0.5+0.09,0.015],[s*q[0],q[1],0.01]],0.018,C,true); }); BESTIES[s<0?'ala_e':'ala_d']=w.geos(0.016); });
  /* aranya: peluda, de mitjons ratllats */
  m=motlle(); P=0x3f3a5c; C=0x62e07a;
  m.p(F.bola,P,0,0.5,0.24,[0.34,0.31,0.36]).p(F.bola,0x57507c,0,0.42,-0.16,[0.26,0.23,0.22]); [[0,0.79,0.2,0.09],[-0.17,0.72,0.3,0.065],[0.17,0.72,0.3,0.065],[0,0.7,0.46,0.07]].forEach(function(q){ m.g(F.bola,C,q[0],q[1],q[2],[q[3],q[3]*0.45,q[3]*1.2]); });
  [-1,1].forEach(function(s){ m.p(F.con,0xffffff,s*0.05,0.27,-0.34,[0.022,0.07,0.022],[3.14,0,0],true).g(F.bola,0xffffff,s*0.19,0.52,-0.27,0.04).g(F.bola,0x120c14,s*0.19,0.52,-0.305,0.02); }); ulls(m,0.092,0.46,-0.32,0.088,0xe8503a); BESTIES.spider=m.geos(0.022);
  m=motlle(); m.p(F.cil,P,0,0.19,0,[0.042,0.38,0.042]).p(F.bola,C,0,0.39,0,0.058); BESTIES.pota1=m.geos(0.014);
  m=motlle(); m.p(F.cil,P,0,0.15,0,[0.034,0.3,0.034]).p(F.cil,C,0,0.36,0,[0.036,0.1,0.036]).p(F.cil,P,0,0.46,0,[0.032,0.1,0.032]).p(F.cil,C,0,0.55,0,[0.032,0.08,0.032]).p(F.bola,0x2a2640,0,0.63,0.0,[0.055,0.045,0.055]); BESTIES.pota2=m.geos(0.014);
  /* escarabat: closca de joia, banya i un cristall enganxat */
  m=motlle(); P=0x1f9a94; C=0x2a2440; [-1,1].forEach(function(s){ m.p(F.bola,P,s*0.17,0.42,0.12,[0.32,0.33,0.5],[0,0,-s*0.12]).p(F.bola,0x7af0d0,s*0.25,0.66,0.0,[0.07,0.03,0.17],[0,0,-s*0.5],true); [0,1,2].forEach(function(k){ m.p(F.bola,0xffd23f,s*(0.33-k*0.03),0.56-k*0.03,0.02+k*0.2,[0.05,0.05,0.05],null,true); m.tub([[s*0.3,0.28,-0.18+k*0.27],[s*0.52,0.33,-0.24+k*0.32],[s*0.58,0.03,-0.26+k*0.36]],0.042,C); m.p(F.bola,C,s*0.58,0.04,-0.29+k*0.36,[0.06,0.04,0.08]); });
    m.tub([[s*0.1,0.56,-0.62],[s*0.2,0.8,-0.76],[s*0.32,0.82,-0.92]],0.016,C).p(F.bola,0xffd23f,s*0.32,0.82,-0.93,0.04); });
  m.p(F.bola,0x146c70,0,0.43,-0.36,[0.36,0.28,0.2]).p(F.bola,C,0,0.4,-0.56,[0.25,0.23,0.2]).tub([[0,0.5,-0.7],[0,0.72,-0.86],[0,0.94,-0.82]],0.055,0xf4e4c0).p(F.con,0xf4e4c0,0,1.02,-0.76,[0.055,0.17,0.055],[0.5,0,0]); ulls(m,0.12,0.42,-0.68,0.085,0x36c4ff); BESTIES.beetle=m.geos(0.024);
  m=motlle(); m.g(F.gema,0xff6ac0,0,0,0,[0.13,0.2,0.13]).g(F.gema,0xffa8dc,0.12,-0.05,0.03,[0.07,0.12,0.07],[0,0,-0.5]).g(F.gema,0xd84a9c,-0.11,-0.05,0.05,[0.07,0.12,0.07],[0,0,0.5]); BESTIES.gema=m.geos(0);
  /* salamandra: negra i groga, com les de debò */
  m=motlle(); P=0x2c2a38; C=0xffc81e; m.p(F.bola,P,0,0.24,0.06,[0.22,0.17,0.4]).p(F.bola,P,0,0.3,-0.4,[0.21,0.15,0.23]).p(F.bola,0xf4b858,0,0.21,-0.42,[0.18,0.075,0.2]);
  [[-0.09,0.38,0.1,0.07],[0.11,0.37,-0.08,0.06],[0.02,0.36,0.3,0.075],[-0.1,0.42,-0.38,0.045],[0.09,0.43,-0.33,0.04],[-0.19,0.28,-0.08,0.05],[0.2,0.27,0.16,0.055]].forEach(function(q){ m.p(F.bola,C,q[0],q[1],q[2],[q[3],q[3]*0.6,q[3]*1.3],null,true); });
  [-1,1].forEach(function(s){ [-0.16,0.3].forEach(function(z){ m.tub([[s*0.15,0.2,z],[s*0.31,0.2,z-0.03],[s*0.35,0.05,z-0.06]],0.05,P); [-1,0,1].forEach(function(d){ m.p(F.bola,C,s*0.36+d*0.045,0.035,z-0.12+Math.abs(d)*0.03,[0.028,0.026,0.045],null,true); }); }); }); ulls(m,0.135,0.4,-0.47,0.08,0xff8a2a); BESTIES.lizard=m.geos(0.02);
  m=motlle(); m.tub([[0,0,0],[0,-0.02,0.3],[0.1,-0.07,0.6],[0.22,-0.09,0.8]],0.085,P); m.p(F.bola,P,0.23,-0.09,0.82,[0.06,0.06,0.1],[0,0.7,0]).p(F.bola,C,0.02,0.07,0.2,[0.05,0.03,0.08],null,true).p(F.bola,C,0.09,0.02,0.52,[0.045,0.03,0.07],null,true); BESTIES.cua=m.geos(0.016);
})();
function neixBestia(kind,x,z,dades,dy){
  var g=new THREE.Group(); g.position.set(x,solY(x,z)+(dy||0),z); munta(BESTIES[kind],g); dyn.add(g);
  var e={kind:kind,g:g,x:x,z:z,flap:Math.random()*6,atkCd:0}; for(var k in dades)e[k]=dades[k]; return e;
}
function apunta(e){ tagTargets(e.g,e); enemies.push(e); return e; }
makeBat=function(x,z){ var e=neixBestia('bat',x,z,{hp:1,speed:2.6,dmg:0,score:100},2.3);
  function ala(s){ var b=new THREE.Group(); b.position.set(s*0.2,0.04,0.04); b.rotation.x=-Math.PI/2; e.g.add(b); var p=new THREE.Group(); b.add(p); munta(BESTIES[s<0?'ala_e':'ala_d'],p); return p; }
  e.wl=ala(-1); e.wr=ala(1); return apunta(e); };
makeSpider=function(x,z){ var e=neixBestia('spider',x,z,{hp:2,speed:3.1,dmg:0,score:150}); e.legs=[];
  for(var i=0;i<4;i++)[-1,1].forEach(function(s){ var hip=new THREE.Group(); hip.position.set(s*0.17,0.42,-0.22+i*0.14); hip.rotation.y=s*(0.55-i*0.36); e.g.add(hip); var up=new THREE.Group(); up.rotation.z=-s*0.85; hip.add(up); munta(BESTIES.pota1,up); var kn=new THREE.Group(); kn.position.y=0.39; kn.rotation.z=-s*1.75; up.add(kn); munta(BESTIES.pota2,kn); e.legs.push({hip:hip,base:hip.rotation.y,ph:i*1.3+(s>0?Math.PI:0)}); });
  return apunta(e); };
makeBeetle=function(x,z){ var e=neixBestia('beetle',x,z,{hp:3,speed:1.7,dmg:0,score:250}); e.gem=new THREE.Group(); e.gem.position.set(0,0.9,0.16); e.g.add(e.gem); munta(BESTIES.gema,e.gem); return apunta(e); };
makeLizard=function(x,z){ var e=neixBestia('lizard',x,z,{hp:2,speed:3.6,dmg:0,score:175}); e.tail=new THREE.Group(); e.tail.position.set(0,0.24,0.4); e.g.add(e.tail); munta(BESTIES.cua,e.tail); return apunta(e); };

/* ---------- Gent: la Marta i l'Ermínia ---------- */
function fesPersona(qui,pare,x,z){
  var g=new THREE.Group(); g.position.set(x,0.6,z); pare.add(g); var F=FORMA, m=motlle(), M=qui==='marta', a=M?1.05:0.86, PELL=M?0xe8a880:0xf0c0a0, ROBA=M?0xe05a34:0x4a6f96, CAB=M?0x4a2a1c:0xf0f2f4;
  m.torn([[0.01,0],[0.24,0.01],[0.3,0.12],[0.27,0.4],[0.21,0.62],[0.01,0.7]],ROBA,0,0.12,0,[1,a,0.85]); m.p(F.cil,PELL,0,0.84*a,0,[0.08,0.12,0.08]);
  var h=1.1*a; m.p(F.bola,PELL,0,h,0,[0.24,0.245,0.23]).p(F.bola,0xf08c70,-0.13,h-0.05,0.18,[0.05,0.035,0.03],null,true).p(F.bola,0xf08c70,0.13,h-0.05,0.18,[0.05,0.035,0.03],null,true).p(F.bola,PELL,0,h-0.02,0.24,[0.035,0.04,0.045]).p(F.bola,0x9a3a34,0,h-0.105,0.21,[0.06,0.018,0.02],null,true);
  [-1,1].forEach(function(s){ m.p(F.bola,0xffffff,s*0.09,h+0.04,0.195,[0.05,0.058,0.03],null,true).p(F.bola,M?0x4a2a18:0x3a6a9a,s*0.087,h+0.038,0.22,[0.027,0.034,0.014],null,true).p(F.bola,CAB,s*0.09,h+0.125,0.2,[0.05,0.014,0.02],null,true).p(F.bola,PELL,s*0.235,h,0,[0.035,0.05,0.04]); });
  m.p(new THREE.SphereGeometry(1,16,10,0,6.3,0,1.75),CAB,0,h+0.035,-0.03,[0.262,0.26,0.255],[-0.35,0,0]);
  if(M){ m.p(F.bola,CAB,0,h+0.05,-0.28,[0.09,0.09,0.09]).tub([[0,h+0.05,-0.3],[0,h-0.1,-0.38],[0,h-0.32,-0.34]],0.07,CAB).p(F.bola,CAB,0.09,h+0.2,0.13,[0.15,0.06,0.09],[0,0,-0.3]); m.p(new THREE.TorusGeometry(0.13,0.05,8,16),0xffd23f,0,0.83*a,0,1,[1.57,0,0]).p(F.con,0xffd23f,0.05,0.73*a,0.2,[0.05,0.16,0.03],[3.14,0,0.2]).p(F.dau,0x2a2e38,-0.25,0.52,0.14,[0.09,0.16,0.06]).p(F.cil,0x2a2e38,-0.28,0.67,0.14,[0.01,0.18,0.01]); }
  else { m.p(F.bola,CAB,0,h+0.24,-0.12,[0.12,0.11,0.12]).torn([[0.36,0],[0.33,0.12],[0.25,0.24],[0.12,0.32]],0xb84a44,0,0.42*a,0,[1,1,0.9]).p(F.bola,0xffd76a,0,0.68*a,0.21,0.035); [-1,1].forEach(function(s){ m.p(new THREE.TorusGeometry(0.062,0.01,6,14),0x8a6a3a,s*0.09,h+0.035,0.228,1,null,true); }); m.p(F.cil,0x8a6a3a,0,h+0.045,0.235,[0.008,0.05,0.008],[0,0,1.57],true); }
  m.tub([[-0.25,0.68*a,0],[-0.34,0.48*a,0.05],[-0.27,0.32*a,0.18]],0.075,ROBA).p(F.bola,PELL,-0.26,0.31*a,0.21,0.075); m.fes(g,0.018);
  g.bras=new THREE.Group(); g.bras.position.set(0.25,0.7*a,0); g.add(g.bras); motlle().tub([[0,0,0],[0.02,0.16,0],[0,0.3,0]],0.078,ROBA).p(F.cil,0xf4ecd8,0,0.33,0,[0.082,0.04,0.082]).p(F.bola,PELL,0,0.42,0,[0.08,0.09,0.06]).p(F.bola,PELL,0.07,0.41,0.02,[0.03,0.05,0.03]).fes(g.bras,0.016);
  return g;
}
