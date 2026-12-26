# AGENTS.md · La Mina

## Tecnologia i justificació
- **Three.js** (empaquetat dins `src/vendor/three.bundle.js`, versió r186 amb extres) i JavaScript pla, sense framework.
- Lliurament en **un sol fitxer HTML** per poder-lo jugar com a artifact o obrint-lo al navegador, sense servidor ni instal·lació.
- Ve del prototip existent (`Juego de acción en una mina.html`), que no es toca.

## Estructura de carpetes
- `src/index.html`: HTML i CSS (HUD, pantalles d'inici i final). Marcadors `/*VENDOR*/` i `/*GAME*/`.
- `src/vendor/three.bundle.js`: Three.js. No s'edita.
- `00_a_circuits.js` (v12): **les voltes laterals** (`CIRCUITS`: punts x, z, radi, alçada, desnivell), els esfondraments que obliguen a fer-les, l'alçada del terra `solY(x,z)` i el camí a peu `rutaCap(x,z)`. Per moure o afegir una volta, toca la taula i passa `recorregut.js`.
- `00_prototip.js`: base del joc (moviment, criatures, trampes, interaccions, HUD). La geometria ja no és aquí.
- `01_tuning.js`: **valors ajustables** (`TUNING`).
- `02_corba.js` (v11): les corbes en S. **La lògica és recta** (x, z); només es corba el dibuix, als shaders. No moguis col·lisions per seguir la corba.
- `10_millores.js` quadern, aire, tret sònic i millores d'equip · `20_tanda2.js` portes i criatures · `30_estetica.js`, `35_organic.js` decorat.
- `36_galeries.js` (v11): **tot l'escenari**. Volta, terra, cambres, ramalls, vies, fanals, muntanyes i riba del llac. Es "cou" en trossos de 12 m amb colors de vèrtex. Els colors, la boira i la llum de cada nivell són a `NIVELLS`.
- `36_h_coves.js` (v12): modela les voltes i les 27 sales (`SALES`). `36_s_sales.js`: què hi ha a cada sala (`MOBLES`, `CONTINGUT`).
- El paisatge de fora i el del llac es couen amb `fornOn='vall'` o `'riba'`: si no, es veuen a través de les voltes.
- `40_hud_gps.js`, `60_mapa_gran.js`, `97_hud_mobil.js`: HUD, mapa i mòbil. `50_veu_avisos.js`: veu i avisos.
- `70_biblia_art.js`, `85_inici_estil.js`, `90_bernat_organic.js`: portada i Bernat (cartoon, concepte B; conserva `legL`, `legR` i `BERNAT.armL/armR/head/tool` si el canvies).
- `89_motlle.js` (v12): `motlle()`, l'eina per fer personatges cartoon (peces foses, ombra a esglaons i contorn). `91_criatures.js`: les quatre criatures, la Marta i l'Ermínia. `96_z_mapa.js`: mapa gran.
- `75_centre_mirador.js`, `95_telescopi.js`: exterior. `80_controls.js`: joystick i càmera. `96_redisseny.js`: indicadors, prestatges i mapa lateral.
- `98_quadres.js` (v11): els trencaclosques dels quadres (taula `QUADRES`: tipus i mida de cada un).
- `98_historia.js` (v11): rastres (`RASTRES`), final i epíleg. `98_canari.js`: l'Espurna. `98_guio_marta.js`: guió dictat per l'usuari.
- `98_historia_troballes.js` (v12): sales, 12 fitxes de miner (`FITXES`), provisions, criatures de cada sala i campana.
- `98_vagoneta.js` (v11): els dos trams horitzontals (`VIATGES`).
- `36_0_suau.js` (v13): `rocaGeo`, `natural`, `suavitzaForn`: roca i terreny amb normals suaus. No hi tornis a posar `flatShading`.
- `98_tirolina.js` (v13): els dos trajectes de tirolina (`TUNING_TIR`, `TIROLINES`). `98_pistes.js` (v13): textos davant dels taulons i la paret esquerdada, i reposició de dinamita. `98_portada.js` (v14): la portada és una escena en viu del joc, amb el títol en SVG. `98_vida.js` (v15): indicador de vida, xapa de nivell i avisos d'aigua, menjar i aire. `98_quadern_mapa.js` (v16): estil del quadern, el mapa, el GPS i la configuració, i l'intercomunicador (`veuOn`; els sons són `soOn`). El dibuix del mapa és a `96_z_mapa.js`. Rètols: alçada `RETOL_PAS` i correccions `RETOL_MOU`, a `00_prototip.js`. Temps dels fils: `FILS_SEGONS`, a `98_quadres.js`.
- `98_so.js`: ambient, passos i portes. `98_musica_mobil.js`: música. `98_desat.js`: partida guardada (`mina.partida.v12` a localStorage).
- `98_exploracio.js`: córrer i premis dels ramalls. `98_estetica2.js`: vinyeta i pols.
- `98_fanalets.js` (v19): fanalets dels passadissos i de les portes (`FANALETS`, `TUNING_FANALET`). L'estat surt de `cablePoints`; no es desa a part.
- `98_tanques.js` (v18): tanques dels llacs. `98_torna.js` (v18): sense vida, retorn al principi del nivell (`TUNING_TORNA`).
- `98_z_llums.js` (v11): fusió de malles, 5 llums reals que segueixen en Bernat i visibilitat. Després només hi va `98_z_solids.js`.
- `98_z_solids.js` (v18): col·lisió llegida de la geometria visible (`TUNING_SOLID`, `solids.cap(x,z)`), per a en Bernat i les criatures. Un objecte nou del decorat ja és sòlid sol; el que es mogui ha d'anar a `dyn` o marcar-se `userData.mobil`.
- La v11 va retirar 16 mòduls de pegats. Per recuperar-ne un: `git show 813a3bc:src/game/<fitxer>`.
- `99_ganxo_proves.js`: exposa l'estat a `window.__mina` només amb `?proves` a l'URL.
- `tools/build.js`: compila. `tools/smoke.js`, `tools/recorregut.js`, `tools/captures.js`: proves.
- Els mòduls de `src/game/` s'ajunten per ordre alfabètic dins una sola funció; comparteixen variables.

## Com executar-lo
`node tools/build.js` i obrir `dist/mina.html`. Abans de pujar, comprova que `dist/mina.html` i `index.html` són idèntics (`cmp dist/mina.html index.html`) un cop copiat: el codi de `src/` ha de generar exactament el joc publicat.

## Com provar-lo
- `node tools/recorregut.js`: 32 comprovacions de cap a cap (cal `playwright`). Variables: `CHROME=/camí/al/chrome`, `PLAYWRIGHT=/camí/a/playwright-core` i `GPU=1` (targeta gràfica real a Windows, uns 60 s; sense GPU va a 5-10 FPS i triga molt més).
- `node tools/smoke.js` arrencada; `node tools/captures.js` captures.
- Amb `?proves` a l'URL hi ha `window.__mina` i `__quadreSol()`, que resol el quadre obert (circuit i encesa).

## Convencions
Identificadors en anglès, comentaris i textos en català. Commits petits en català.

## Repositori
GitHub: `marcalmora72/MINA` (branca `main`). GitHub Pages publica `index.html` de l'arrel: https://marcalmora72.github.io/MINA/ (amb majúscules). Després de compilar, copia `dist/mina.html` a `index.html`. Còpia de seguretat: `mina.bundle` a la carpeta del projecte.

## Proves bàsiques (han de funcionar sempre)
1. Entrada fluida des de l'aparcament (z=108) fins a la boca, sense bloquejos.
2. Nivell 1 sense criatures. Les criatures fugen, mai no moren.
3. Les portes tancades diuen quants quadres falten i no deixen passar.
4. Cada quadre s'obre, es pot deixar a mitges, es resol amb dit, ratolí o teclat, i obre la porta en acabar els del nivell.
5. Les dues vagonetes: saltar, ajupir-se, «Passa-ho» i tornar a la galeria al lloc correcte. Les dues tirolines igual: pujar cames, saltar, caure i continuar, arribar al final.
6. Dinamita: obre els taulons del nivell 3 i la paret esquerdada. Un text ho explica al davant i mai se'n pot quedar sense mentre quedi una paret dreta. No hi ha fona ni botó de llum (trets a petició de l'usuari).
7. Busseig: avisos al 50, 30 i 15 %, bossa d'aire que recarrega.
8. Nivell 5: el quadre no es repara abans del tap; després, sortida al llac, barca i epíleg.
9. Els 7 rastres queden al quadern; amb 6 o més, epíleg complet.
10. CONTINUA recupera posició, quadres, portes, rastres i canari. «Torna a baixar» ho reinicia tot.
11. La càmera no entra a la roca, tampoc a les cambres.
12. Les nou voltes es poden fer a peu i no hi ha drecera pels esfondraments. El mapa i el GPS en marquen el camí.
13. Controls de mòbil vertical i apaïsat sense botons que tapin textos.
14. Cap nom real a rètols ni diàlegs. Cap corba de nivell (tretes a petició de l'usuari).
15. Botó de so silencia veu i ambient; subtítols opcionals; lliscador de llum que es guarda.
