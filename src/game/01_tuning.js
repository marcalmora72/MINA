/* ================= TUNING: valors ajustables (millores del dossier) ================= */
var TUNING={
  /* Dinamita: cartutxos per caixa i segons de metxa */
  dinamita:{ perCaixa:3, metxa:2 },
  /* Aire sota l'aigua: avisos progressius, bosses d'aire i visor */
  oxigen:{ consumS:5.5, consumAmbVisorS:3.2, avisos:[50,30,15], bossaRecarregaS:45 },
  /* Tret sònic: espanta les criatures dins un con davant d'en Bernat */
  sonic:{ recarregaS:3.2, abast:11, conGraus:80 },
  /* Criatura espantada: fuig i desapareix a la foscor */
  fugida:{ velocitat:7, durada:2.4 },
  /* Càmera: distància, alçada i camp de visió (vertical = mòbil dret) */
  camera:{ dist:4.9, alt:2.75, mira:1.25, distPrim:2.3, altPrim:2.05, fovVertical:74, fovApaisat:60 },
  /* Millora de la galeria: bateria del focus del casc */
  focus:{ base:{intensitat:2.4,distancia:46,angle:0.66}, millorat:{intensitat:3.8,distancia:66,angle:0.78} }
};
function oxygenDrain(){ return (G.upg&&G.upg.visor)?TUNING.oxigen.consumAmbVisorS:TUNING.oxigen.consumS; }
