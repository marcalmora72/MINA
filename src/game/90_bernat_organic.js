/* ================= EN BERNAT, CARTOON (v12) =================
   Concepte B · Cartoon, triat per en Marçal: cap gros, casc groc amb focus,
   barba grisa, ulleres, granota blau marí amb tirants de cuir, alicates i
   cable de coure al cinturó, guants, genolleres i botes grosses.
   Es conserven legL/legR i BERNAT.armL/armR/head/tool: l'animació no canvia. */
(function bernatCartoon(){
  player.children.slice().forEach(function(o){ if(o!==headLamp&&o!==headLamp.target)player.remove(o); });
  var F=FORMA, CAMISA=0x3a5c96, GRANOTA=0x23407c, CUIR=0x9a5a2c, CUIRF=0x6a3a1c, PELL=0xf0b088, BARBA=0xb4c8cc, CASC=0xffc81e, ACER=0xa8b4c0, FOSC=0x2a2530, COURE=0xe07a34, GUANT=0xa8683a;

  function cama(s){
    var g=new THREE.Group(); g.position.set(s*0.17,0.66,0); player.add(g); var m=motlle();
    m.p(F.bola,GRANOTA,0,-0.08,0,[0.17,0.2,0.18]).p(F.cil,GRANOTA,0,-0.24,0,[0.145,0.3,0.15]);
    m.p(F.bola,ACER,0,-0.27,-0.11,[0.115,0.12,0.075]).p(F.cil,CUIRF,0,-0.27,0,[0.156,0.05,0.16],null,true);              /* genollera */
    m.p(F.cil,CUIRF,0,-0.42,0,[0.17,0.07,0.17]).p(F.cil,CUIR,0,-0.5,0,[0.15,0.16,0.155]);
    m.p(F.bola,CUIR,0,-0.56,-0.08,[0.165,0.115,0.25]).p(F.bola,CUIRF,0,-0.575,-0.22,[0.14,0.085,0.115]).p(F.dau,FOSC,0,-0.645,-0.08,[0.29,0.045,0.44]);
    [-0.44,-0.49,-0.54].forEach(function(y,i){ m.p(F.dau,0xf0dcb0,0,y+0.01,-0.155-i*0.035,[0.13,0.018,0.03],null,true); });
    m.fes(g); return g;
  }
  legL=cama(-1); legR=cama(1);

  /* tors de barril, tirants creuats a l'esquena, butxaca i cinturó d'eines */
  var m=motlle();
  m.torn([[0.01,0],[0.2,0.01],[0.31,0.09],[0.35,0.22],[0.345,0.34],[0.31,0.4]],GRANOTA,0,0.55,0,[1,1,0.86]);
  m.torn([[0.3,0],[0.345,0.03],[0.35,0.14],[0.31,0.28],[0.22,0.36],[0.01,0.4]],CAMISA,0,0.9,0,[1,1,0.84]);
  m.p(F.dau,GRANOTA,0,1.02,-0.26,[0.36,0.26,0.07],[-0.1,0,0]).p(F.dau,0x3a5c9c,0,1.02,-0.305,[0.2,0.13,0.03],[-0.1,0,0]).p(F.dau,GRANOTA,0,0.98,0.265,[0.34,0.16,0.05],[0.08,0,0]);
  [-1,1].forEach(function(s){
    m.tub([[s*0.14,1.1,-0.29],[s*0.17,1.24,-0.2],[s*0.16,1.29,-0.02],[s*0.12,1.24,0.17],[0,1.1,0.29],[-s*0.12,0.96,0.29]],0.032,CUIR);
    m.p(F.cil,0xffd76a,s*0.14,1.1,-0.32,[0.034,0.025,0.034],[1.57,0,0],true); });
  m.p(F.cil,CUIRF,0,0.75,0,[0.362,0.1,0.315]).p(F.dau,0xffd76a,0,0.75,-0.32,[0.13,0.11,0.03]).p(F.dau,CUIRF,0,0.75,-0.338,[0.07,0.05,0.02],null,true);
  /* alicates a l'esquerra */
  m.p(F.dau,CUIRF,-0.36,0.66,-0.02,[0.07,0.17,0.13]); [-0.035,0.035].forEach(function(d){ m.p(F.cil,0xd8402c,-0.38,0.82,-0.02+d,[0.02,0.17,0.02],[d*4,0,0]); }); m.p(F.bola,ACER,-0.38,0.73,-0.02,[0.035,0.04,0.05]);
  /* rotlle de cable de coure a la dreta */
  [0.15,0.12,0.09].forEach(function(r,i){ m.p(new THREE.TorusGeometry(r,0.024,7,18),i%2?0xb85a22:COURE,0.37+i*0.012,0.63,0.02,1,[0,1.57,0]); });
  /* cantimplora penjada a l'esquena */
  m.p(F.cil,0x4f8a5a,0.02,0.88,0.33,[0.135,0.09,0.135],[1.57,0,0]).p(F.cil,0x376842,0.02,0.88,0.38,[0.09,0.02,0.09],[1.57,0,0],true).p(F.cil,CUIRF,0.02,1.04,0.33,[0.035,0.06,0.035]);
  m.p(F.cil,0xe8483a,0,1.27,0,[0.17,0.07,0.16]).p(F.bola,0xe8483a,0,1.25,-0.15,[0.09,0.06,0.05]);                         /* mocador */
  m.fes(player);

  function brac(s){
    var g=new THREE.Group(); g.position.set(s*0.36,1.17,0); player.add(g); var m=motlle();
    m.p(F.bola,CAMISA,0,-0.02,0,[0.15,0.155,0.15]); m.tub([[0,0,0],[s*0.05,-0.13,0.01],[s*0.055,-0.24,-0.01]],0.115,CAMISA); m.p(F.cil,0x2c4a80,s*0.055,-0.25,-0.01,[0.13,0.065,0.13]);
    m.tub([[s*0.055,-0.24,-0.01],[s*0.05,-0.34,-0.04],[s*0.04,-0.4,-0.06]],0.075,PELL);
    m.p(F.cil,CUIRF,s*0.04,-0.41,-0.06,[0.115,0.09,0.115]).p(F.bola,GUANT,s*0.03,-0.51,-0.08,[0.115,0.125,0.115]).p(F.bola,GUANT,-s*0.06,-0.5,-0.14,[0.05,0.075,0.05],[0.5,0,0]);
    [-0.05,0,0.05].forEach(function(d){ m.p(F.bola,GUANT,s*0.03+d,-0.6,-0.1,[0.036,0.06,0.045]); });
    m.fes(g); return g;
  }
  BERNAT.armL=brac(-1); BERNAT.armR=brac(1); armR=new THREE.Object3D();

  /* cap gros: la mirada, el bigoti i la barba es llegeixen de lluny */
  var h=new THREE.Group(); h.position.set(0,1.32,0); player.add(h); BERNAT.head=h; m=motlle();
  m.p(F.bola,PELL,0,0.2,0,[0.25,0.25,0.24]); [-1,1].forEach(function(s){ m.p(F.bola,PELL,s*0.25,0.17,0.02,[0.05,0.075,0.055]).p(F.bola,0xf08c70,s*0.14,0.12,-0.19,[0.055,0.04,0.035],null,true).p(F.bola,BARBA,s*0.21,0.08,0,[0.07,0.13,0.12]); });
  m.p(F.bola,0xf49a78,0,0.15,-0.26,[0.07,0.062,0.065]);
  m.p(F.bola,BARBA,0,0,-0.12,[0.23,0.16,0.17]).p(F.bola,BARBA,0,-0.13,-0.16,[0.16,0.13,0.12]).p(F.con,BARBA,0,-0.25,-0.17,[0.09,0.14,0.08],[3.14,0,0]); [-1,1].forEach(function(s){ m.p(F.bola,0xd2e0e2,s*0.08,0.075,-0.255,[0.1,0.045,0.05],[0,0,-s*0.35]).p(F.bola,BARBA,s*0.12,-0.1,-0.17,[0.08,0.1,0.08]); });
  m.p(F.bola,0x7a3a30,0,0.02,-0.275,[0.05,0.018,0.02],null,true);
  /* ulleres rodones: el vidre deixa veure els ulls */
  [-1,1].forEach(function(s){ m.p(new THREE.TorusGeometry(0.08,0.015,8,20),0xc9892e,s*0.095,0.235,-0.225,1,null,true); m.p(F.bola,0xffffff,s*0.095,0.235,-0.205,[0.075,0.075,0.035],null,true).p(F.bola,0x3a2618,s*0.085,0.232,-0.237,[0.032,0.037,0.012],null,true).p(F.bola,0xffffff,s*0.085+0.014,0.248,-0.248,0.01,null,true).p(F.bola,0x9ab0b4,s*0.1,0.33,-0.215,[0.075,0.022,0.035],[0,0,-s*0.15]); });
  m.p(F.cil,0x5a4a40,0,0.235,0.0,[0.262,0.035,0.25],null,true);
  m.torn([[0.36,0],[0.37,0.02],[0.3,0.055],[0.29,0.12],[0.25,0.22],[0.16,0.29],[0.01,0.32]],CASC,0,0.31,0.015,[1,1,1.05],[0.06,0,0]);
  m.p(F.bola,CASC,0,0.335,-0.29,[0.22,0.022,0.13]).tub([[0,0.4,0.3],[0,0.57,0.18],[0,0.645,0],[0,0.57,-0.17],[0,0.46,-0.27]],0.033,0xf0a80c); [-0.13,0.13].forEach(function(x){ m.tub([[x,0.42,0.26],[x,0.56,0.14],[x,0.6,0],[x,0.54,-0.14]],0.018,0xf0a80c,true); });
  m.p(F.cil,CUIRF,0,0.385,0.01,[0.307,0.035,0.32],null,true);
  m.p(F.cil,0x4a4e58,0,0.44,-0.33,[0.1,0.1,0.1],[1.57,0,0]).p(new THREE.TorusGeometry(0.095,0.02,7,18),ACER,0,0.44,-0.385,1);
  m.g(F.bola,0xfff2b8,0,0.44,-0.385,[0.082,0.082,0.028]);
  m.tub([[0.08,0.46,-0.28],[0.28,0.42,-0.1],[0.29,0.33,0.16],[0.17,0.08,0.28],[0.1,-0.14,0.27]],0.015,FOSC,true);
  m.fes(h,0.022);

  /* llanterna-llançador: tub d'acer amb el dipòsit ambre a la vista */
  var tool=new THREE.Group(); tool.position.set(0.03,-0.53,-0.1); BERNAT.armR.add(tool); BERNAT.tool=tool; m=motlle(); var E=[1.57,0,0];
  m.p(F.cil,CUIRF,0,0.0,0.03,[0.045,0.15,0.05]).p(F.cil,0x4a4e58,0,0.08,0.02,[0.085,0.1,0.085],E).p(F.cil,0x4a4e58,0,0.08,-0.32,[0.092,0.09,0.092],E).p(F.cil,ACER,0,0.08,-0.4,[0.07,0.08,0.07],E);
  for(var i=0;i<4;i++){ var a=i*1.571+0.78; m.p(F.cil,ACER,Math.cos(a)*0.078,0.08+Math.sin(a)*0.078,-0.15,[0.014,0.28,0.014],E); }
  m.g(F.cil,0xffb52e,0,0.08,-0.15,[0.058,0.26,0.058],E).g(F.bola,0xffe08a,0,0.08,-0.44,[0.05,0.05,0.02]);
  m.fes(tool,0.014);
})();
