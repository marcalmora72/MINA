/* ================= TUNING: valors ajustables (millores del dossier) ================= */
var TUNING={
  /* Cuques de llum llançables (referent: bengales de Deep Rock Galactic) */
  llum:{ carregues:3, carreguesAmbPot:5, recarregaS:18, vidaS:16, velocitat:15, impuls:4.5, abast:18, intensitat:3.2 },
  /* Aire sota l'aigua: avisos progressius, bosses d'aire i visor */
  oxigen:{ consumS:5.5, consumAmbVisorS:3.2, avisos:[50,30,15], bossaRecarregaS:45 },
  /* Tret normal: atordeix les criatures uns segons (no les mata) */
  stun:{ shotS:2.2 },
  /* Tret sònic: espanta les criatures dins un con davant d'en Bernat */
  sonic:{ recarregaS:3.2, abast:11, conGraus:80 },
  /* Criatura espantada: fuig i desapareix a la foscor */
  fugida:{ velocitat:7, durada:2.4 },
  /* Tirolines: durada del trajecte i factor amb el ganxo millorat (galeria) */
  zip:{ dur:1.7, hookFactor:0.5 },
  /* Punt de mira mòbil: límits (pantalla -1..1), sensibilitat tàctil i ajuda a la punteria */
  mira:{ inicialY:0.08, minY:-0.85, maxY:0.75, maxX:0.85, tactil:0.004, ajuda:0.09 },
  /* Càmera: distància, alçada i camp de visió (vertical = mòbil dret) */
  camera:{ dist:4.9, alt:2.75, mira:1.25, distPrim:2.3, altPrim:2.05, fovVertical:74, fovApaisat:60 },
  /* Millora de la galeria: bateria del focus del casc */
  focus:{ base:{intensitat:2.4,distancia:46,angle:0.66}, millorat:{intensitat:3.8,distancia:66,angle:0.78} }
};
function oxygenDrain(){ return (G.upg&&G.upg.visor)?TUNING.oxigen.consumAmbVisorS:TUNING.oxigen.consumS; }
