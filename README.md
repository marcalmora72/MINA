# Les Mines de Buferrera · Cinc pisos cap avall

Joc d'acció, punteria i exploració en 3D i tercera persona, a la mina real de Buferrera (Llacs de Covadonga). En Bernat baixa 5 pisos reparant cables per tornar la llum, troba el tap que inunda la mina i surt pel llac. **No es dispara mai contra persones**, i les criatures tampoc no moren: s'espanten i fugen.

## Requisits
Un navegador modern amb WebGL (Chrome, Edge, Firefox o Safari). Funciona a l'ordinador i al mòbil.

## Execució
Obre `dist/mina-buferrera.html` (o la còpia `Mina de Buferrera - joc.html` a la carpeta del projecte). No cal instal·lar res.

També es pot jugar en línia amb GitHub Pages: `index.html` a l'arrel del repositori és una còpia del joc compilat.

## Compilació
`node tools/build.js` ajunta `src/` en un sol fitxer a `dist/mina-buferrera.html`. Després de compilar, copia'l a `index.html` (arrel) perquè la versió en línia quedi al dia.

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
