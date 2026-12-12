# La Mina

Un joc que combina 3D amb plataforma 2D: cada nivell canvia de càmera (tercera persona, 2D de costat, foscor amb llanterna, laberint 2D de lluny i final 3D). · Cinc galeries cap avall

Joc d'acció, punteria i exploració en 3D i tercera persona, a una antiga mina de muntanya entre dos llacs. En Bernat baixa galeries reparant cables per tornar la llum, investiga què ha pogut passar i surt pel llac. **No es dispara mai contra persones**, i les criatures fugen i s'amagen.

## Requisits
Un navegador modern amb WebGL (Chrome, Edge, Firefox o Safari). Funciona a l'ordinador i al mòbil.

## Execució
Obre `dist/mina.html` (o la còpia `La Mina - joc.html` a la carpeta del projecte). No cal instal·lar res.

També es pot jugar en línia amb GitHub Pages: `index.html` a l'arrel del repositori és una còpia del joc compilat.

## Compilació
`node tools/build.js` ajunta `src/` en un sol fitxer a `dist/mina.html`. Després de compilar, copia'l a `index.html` (arrel) perquè la versió en línia quedi al dia.

El HUD és mínim: barra de vida sempre visible a dalt a l'esquerra i mapa GPS a dalt a la dreta (toca'l per veure tota la ruta, amb l'objectiu, la distància i una fletxa que hi apunta).

## Controls
| Acció | Teclat | Pantalla tàctil |
|---|---|---|
| Moure's | W/S endavant i enrere, A/D de costat | Fletxes ▲▼ |
| Girar la vista | Fletxes ◀ ▶ o arrossegar | ◀ ▶ o arrossegar |
| Apuntar amunt i avall | Moure el ratolí, R/V o la roda | Arrossegar amunt/avall |
| Ajuda de tecles | H | ❔ Tecles |
| Llançar una pedra petita (barricades, roques, cristalls; atordeix criatures) | Clic o F | 🪨 PEDRA |
| Tret sònic (espanta criatures, detona cristalls) | C | SÒNIC |
| Llançar cuques de llum | Q | LLUM |
| Saltar | Espai | SALT |
| Reparar / interactuar (mantenir) | E | REPARA |
| Dinamita | X | DINAMITA |
| Bussejar / pujar | B | BUSSEJA |
| Quadern de descobertes | N | 📓 Quadern |
