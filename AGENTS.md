# AGENTS.md · La Mina

## Tecnologia i justificació
- **Three.js** (empaquetat dins `src/vendor/three.bundle.js`, versió r186 amb extres) i JavaScript pla, sense framework.
- Lliurament en **un sol fitxer HTML** per poder-lo jugar com a artifact o obrint-lo al navegador, sense servidor ni instal·lació.
- Ve del prototip existent (`Juego de acción en una mina.html`), que s'ha separat en mòduls sense canviar-ne el comportament (verificat byte a byte).

## Estructura de carpetes
- `src/index.html`: HTML i CSS (HUD, pantalles d'inici i final). Marcadors `/*VENDOR*/` i `/*GAME*/`.
- `src/vendor/three.bundle.js`: Three.js. No s'edita.
- `src/game/00_prototip.js`: el joc base (escenari, 5 pisos, cables, portes, trampes, final al llac).
- `src/game/01_tuning.js`: **valors ajustables** de les millores (`TUNING`).
- `src/game/10_millores.js`: les 5 millores del dossier, enganxades al codi base amb embolcalls.
- `src/game/20_tanda2.js`: tanda 2 (2026-12-10): mira mòbil, rètols i avisos a les portes, tutorial del pis 1, models nous d'en Bernat i les criatures. **L'art dels personatges és provisional** (el definitiu es farà amb Pollo): per canviar-lo, substitueix `rebuildBernat()` i les funcions `makeSpider/makeBat/makeBeetle/makeLizard` d'aquest mòdul, mantenint `legL`, `legR`, `BERNAT.armL/armR/head/tool` i els camps de cada criatura (`wl`, `wr`, `legs`, `tail`).
- `src/game/30_estetica.js`: proves d'estètica amb `?estetica=calida|llac|contrast` (llum, boira, tints, pols, vinyeta); sense paràmetre no canvia res.
- `src/game/35_organic.js`: gràfics orgànics (roques, estalactites, còdols, pins) amb InstancedMesh; només visual.
- `src/game/40_hud_gps.js`: HUD mínim amb barra de vida sempre visible, mapa GPS (toca'l per ampliar) i rètols que apareixen en acostar-s'hi.
- `src/game/75_centre_mirador.js`: centre d'interpretació travessable amb botiga de records i mirador-balco amb vistes (v2.4).
- `src/game/80_controls_fona.js`: joystick circular, càmera de casa al costat del casc, mira suau i fona amb arc i trajectòria (v2.5).
- `src/game/85_inici_estil.js`: pantalla d'inici curta amb desplegables (brillantor, so, com es juga) i estil Bíblia d'Art (v2.9).
- `src/game/90_bernat_organic.js`: en Bernat orgànic amb splines (lathe + tubs), sense caixes (v3.2).
- `src/game/95_telescopi.js`: telescopi del mirador, botó a prop i vista del pic 4 segons (v3.5).
- `src/game/96_redisseny.js`: redisseny v3.8 (fora dianes, indicadors de quadre, esvorancs amb punt de control, prestatges de menjar/beure, vagoneta buida, arc des del pis 2, mapa lateral 2D).
- `src/game/99_ganxo_proves.js`: exposa l'estat a `window.__mina` només amb `?proves` a l'URL.
- `tools/build.js`: compila. `tools/smoke.js`, `tools/recorregut.js`, `tools/captures.js`: proves.
- Els mòduls de `src/game/` s'ajunten per ordre alfabètic dins una sola funció; comparteixen variables.

## Com executar-lo
`node tools/build.js` i obrir `dist/mina.html`.

## Com provar-lo
- `node tools/recorregut.js`: recorregut sencer automàtic (29 comprovacions), headless amb Chrome i Playwright.
- `node tools/captures.js`: captures d'escriptori i mòbil per revisar l'aspecte.
- Headless va a uns 9-10 FPS (render per programari): les proves esperen condicions, no temps fixos.

## Convencions
Identificadors en anglès, comentaris i textos en català. Commits petits en català.

## Repositori
GitHub: `marcalmora72/mina` (branca `main`). GitHub Pages publica `index.html` de l'arrel: https://marcalmora72.github.io/mina/. Després de compilar, copia `dist/mina.html` a `index.html`. Còpia de seguretat: `mina.bundle` a la carpeta del projecte.

## Proves bàsiques (han de funcionar sempre)
1. Entrada fluida des de l'aparcament (z=108) fins a la boca, sense bloquejos; els rètols de la ruta queden separats ~18 m perquè no se solapin.
2. Pis 1 sense criatures.
3. Portes tancades informen de quants cables falten i no deixen passar.
4. Taulons sobre tots els forats i trinxeres.
5. Cada pis obre la porta en reparar tots els cables; millores d'equip als pisos 1, 2 i 3.
6. Cuques de llum llançables, aturades per portes tancades.
7. Tret sònic: les criatures fugen i desapareixen, mai no moren.
8. Busseig: avisos al 50, 30 i 15 % d'aire, bossa d'aire que recarrega.
9. Quadern: s'obre amb N, pausa el joc i es tanca.
10. Pis 5: el cable no es pot reparar abans del tap; tap, cable, sortida al llac, barca i epíleg del dic.
11. «Torna a baixar» reinicia tot.
12. La mira es mou amunt i avall (ratolí, R/V, roda, arrossegar) i la pedra petita va on és la mira.
15. La barra de vida es veu sempre (amb número); si arriba a zero, la pantalla ho explica.
16. El GPS marca en Bernat, l'objectiu amb distància i fletxa, cables i portes; tocant-lo s'amplia a tota la ruta.
17. Els rètols de la ruta apareixen en acostar-s'hi, no des de lluny, i desapareixen als 3 segons (tornen si te n'allunyes i hi tornes). El «Com es juga» és plegable i comença plegat.
18. La vagoneta no deixa pujar fins que els cables del pis 1 estan reparats, i ho diu clarament; reparar és acostar-s'hi, que surti el botó REPARA i mantenir-lo premut fins que la barra s'ompli (amb percentatge).
13. En topar amb una porta tancada surt l'avís de quants cables falten i on és el més proper.
19. Vida, set i gana canvien de color i parpellegen als mínims (≤30); el botó del quadern creix uns segons quan hi entra una descoberta.
20. Veu interior d'en Bernat i ràdio de la Marta segons el guió nou de Marçal (GUIO.md): frases curtes, intro en dues càpsules, noms genèrics als rètols, cap nom real, pedra petita (no tret) i tret sònic que espanta; botó 🔊/🔇 silencia veu i sons de gruta alhora, subtítols opcionals 💬, sons de gruta (aire, gotes, cruixits).
21. Mapa gran tocant el GPS o amb G: tota la mina pis a pis, zoom i arrossegar, marques 📌 que es posen/treuen tocant i es veuen també al GPS petit.
22. Estètica segons la Bíblia d'Art (REFERENCIES.md): roca pissarra freda, focus àmbar, bioluminescència cian, Bernat amb casc groc i granota blau marí, portada LA MINA a l'inici, teulada vermella al centre d'interpretació, tanques/herba/marcs de fusta i vagonetes rovellades com a les fotos de referència.
23. Lluminositat graduable amb el lliscador ☀️ Llum de la pastilla (50–210%, es guarda); per defecte més llum que abans, la foscor és ambient, no un obstacle.
14. Tutorial del pis 1 visible des de l'inici; al mòbil només 2 passos i s'aparta quan parla la ràdio.
24. Centre d'interpretació: casa gran que es travessa entrant per una porta i sortint per l'altra, botiga de records dins. Mirador de la vall: balcó obert amb barana i vistes a la vall.
25. Controls mòbils: joystick circular analògic (res de 4 botons); primer pla no subjectiu (càmera darrere del casc a un costat de l'espatlla, miner sempre de referència) dins la casa-botiga i aturat davant d'un rètol; en sortir/allunyar-se torna a tercera persona; punt de mira en dues premudes com el golf (primera surt el punt i la trajectòria, segona tires i desapareix), suau en apuntar; la pedra surt com una fona, amb arc semicircular i punts de trajectòria prevista.
26. Inici sense títol de pisos, text curt, ajustaments i instruccions desplegables; aspecte segons les làmines de la Bíblia d'Art.
27. La càmera no travessa parets: en primer pla i en tercera persona, si cauria dins una paret s'acosta a en Bernat fins a espai lliure.
28. Telescopi del mirador: a prop surt el botó 🔭, i durant 4 segons es veu el pic de ben a prop.
29. Sense dianes; tutorial inicial i indicadors ⚡ als quadres amb avís a prop; esvorancs amb vora groga/negra i ⚠, caiguda = punt de control amb pampallugues i avís de veu; vies desallotjades; menjar i beure junts en prestatge; vagoneta estilitzada i buida, recorregut 5x; tir amb arc només des del pis 2; mapa global lateral 2D amb pis actual marcat i no començats foscos.
