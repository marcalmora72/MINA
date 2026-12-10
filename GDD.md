# GDD · Les Mines de Buferrera

## Concepte
Acció, punteria i exploració 3D en tercera persona a la mina real de Buferrera, entre els llacs Enol i Ercina. El transformador s'ha inundat; en Bernat baixa 5 pisos reparant cables per tornar la llum, troba el tap del pis 5 i surt per sota l'aigua cap al llac, on el rescata una barca. Epíleg: dic de contenció. Font: `Dossier del projecte — Joc d'acció i exploració a la mina de Buferrera.txt`.

## Jugador i objectiu
En Bernat, miner. Objectiu: reparar els 9 cables dels 5 pisos, girar el tap i sortir al llac.

## Mecàniques
- Regla central: **mai no es dispara contra persones**. El tret trenca barricades, desvia roques i detona cristalls.
- Criatures (a partir del pis 2): el tret les atordeix; el **tret sònic** les espanta i fugen. No moren mai.
- **Cuques de llum llançables**: 3 càrregues (5 en alliberar el pot del pis 2), es recarreguen soles.
- Supervivència: set, gana, aire. Aigua i llaunes fora de la ruta principal.
- **Aire**: avisos sonors i visuals al 50/30/15 %, bosses d'aire i flors subaquàtiques que marquen el camí.
- **Millores d'equip**: pis 1 bateria del focus, pis 2 ganxo de tirolina (×2 de velocitat; tirolina nova al pis 4), pis 3 visor subaquàtic.
- **Quadern visual**: minerals (dades de Buferrera 1879-1979), flors (pistes de l'aigua), nius, mapes, punts de llum i equip.
- Taulons sobre tots els forats, portes informatives, dinamita, vagoneta, tirolines, escalada, riuada al pis 4.

## Controls
Vegeu README.md.

## Càmera
Tercera persona, darrere i per sobre d'en Bernat, seguiment suau.

## Progressió i dificultat
Entrada i pis 1 segurs (sense criatures ni despreniments a l'inici). Les criatures apareixen al pis 2. Valors a `src/game/01_tuning.js`.

## Estil visual i so
Formes simples (low-poly de blocs), llum càlida de mina, so sintetitzat. Per definir amb més detall.

## Decisions aprovades
- 2026-12-09 · Dossier del projecte (usuari): estructura de 5 pisos, regla no letal, final al llac, ajustos de dificultat del prototip.
- 2026-12-10 · Usuari: la mira ha de moure's amunt i avall; les portes han d'explicar què falta; tutorial de tecles al pis 1; personatges més treballats (l'art definitiu, amb Pollo).
- 2026-12-10 · Usuari: joc per a mòbil en vertical, amb algun nivell en horitzontal (per concretar).
- 2026-12-09 · Les 5 millores del dossier implementades tal com les descriu el dossier (pendents de validació de l'usuari).
