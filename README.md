# La Mina


Joc d'acció, punteria i exploració en 3D i tercera persona, a una antiga mina de muntanya entre dos llacs. En Bernat baixa galeries reparant cables per tornar la llum, descobreix qui els ha tallat i surt pel llac. **No es dispara mai contra persones**, i les criatures fugen i s'amagen.

## Requisits
Un navegador modern amb WebGL (Chrome, Edge, Firefox o Safari). Funciona a l'ordinador i al mòbil.

## Execució
Obre `dist/mina.html` (o la còpia `La Mina - joc.html` a la carpeta del projecte). No cal instal·lar res.

També es pot jugar en línia amb GitHub Pages: `index.html` a l'arrel del repositori és una còpia del joc compilat.

## Compilació
`node tools/build.js` ajunta `src/` en un sol fitxer a `dist/mina.html`. Després de compilar, copia'l a `index.html` (arrel) perquè la versió en línia quedi al dia.

El HUD és mínim: barra de vida sempre visible a dalt a l'esquerra i mapa GPS a dalt a la dreta (toca'l per veure tota la ruta, amb el camí a peu fins a l'objectiu i una fletxa que hi guia).

## Controls
| Acció | Teclat | Pantalla tàctil |
|---|---|---|
| Moure's | W/S o fletxes ▲▼ endavant i enrere | Joystick amunt/avall |
| Girar | A/D o fletxes ◀ ▶ | Joystick esquerra/dreta |
| Apuntar amunt i avall | Moure el ratolí, R/V o la roda | Arrossegar amunt/avall |
| Ajuda de tecles | H | ❔ Tecles |
| Fona (barricades, roques, cristalls; atordeix criatures) | Clic o F | 🪨 FONA (dues premudes) |
| Tret sònic (espanta criatures, detona cristalls) | C | SÒNIC |
| Llançar cuques de llum | Q | LLUM |
| Saltar | Espai | SALT |
| Reparar / interactuar | E | REPARA |
| Quadres | Fletxes, Retorn i Esc, o clic | Tocar |
| Vagoneta | Espai salta, fletxa avall ajup | SALTA / AJUP-TE |
| Tirolina | Espai salta, fletxa amunt puja les cames | SALTA / PUJA LES CAMES |
| Dinamita | X | DINAMITA |
| Bussejar / pujar | B | BUSSEJA |
| Quadern de descobertes | N | 📓 Quadern |

La partida es guarda sola al navegador; a la portada surt CONTINUA.
