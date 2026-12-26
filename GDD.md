# GDD · La Mina

## Concepte
Aventura d'exploració en tercera persona en una mina de muntanya entre dos llacs, per a mòbil en vertical. La mina s'ha quedat sense llum. En Bernat baixa cinc nivells reparant quadres i va trobant senyals que els cables no s'han cremat: algú els ha tallat.

## Història
- **En Bernat**, miner vell, baixa sol. **La Marta** el guia per ràdio.
- **L'Ermínia**, 78 anys, antiga minera i padrina de la Marta, ha tallat els cables: les màquines feien tremolar la paret que aguanta el llac i ningú no se l'escoltava. Ho ha fet sense fer mal a ningú.
- El jugador ho dedueix amb set rastres (foto, gàbia, tall net, termo, ratlles de guix, carta, paret). Mai no s'explica de cop.
- **L'Espurna**, un canari, acompanya en Bernat des del nivell 1 i torna a la mà de l'Ermínia al final.
- Final: obrir el tap, encendre l'últim quadre, sortir pel llac i pujar a la barca.

## Jugador i objectiu
Reparar els 9 quadres dels cinc nivells, girar el tap i sortir al llac.

## Mecàniques
- Regla central: **mai no es dispara contra persones**. No hi ha cap arma: la dinamita obre passos i el sònic espanta.
- Criatures (a partir del pis 2): el **tret sònic** les espanta i fugen. No moren mai.
- **Quadres elèctrics**: tres trencaclosques (fils, circuit, encesa) que creixen de mida. No es perd mai per fallar.
- **Vagoneta**: dos trams en vista lateral; saltar roques i forats, ajupir-se sota les bigues. Es poden passar.
- **Voltes**: a cada nivell l'esfondrament de la galeria obliga a fer un camí llarg per sales laterals i tornar-hi.
- **Fitxes de miner**: 12, amagades a les vores de les sales. Cada quatre, vida, aigua i menjar plens.
- Supervivència: set, gana, aire. Aigua i llaunes fora de la ruta principal.
- **Aire**: avisos sonors i visuals al 50/30/15 %, bosses d'aire i flors subaquàtiques que marquen el camí.
- **Millores d'equip**: pis 1 bateria del focus, pis 2 ganxo de tirolina (agafa el cable encara que es faci curt), pis 3 visor subaquàtic.
- **Quadern visual**: minerals (dades històriques, 1879-1979, sense noms de lloc), flors (pistes de l'aigua), nius, mapes, punts de llum i equip.
- Taulons sobre tots els forats, portes informatives, dinamita, vagoneta, tirolines, escalada, riuada al pis 4.

## Controls
Vegeu README.md.

## Càmera
Tercera persona, darrere d'en Bernat, seguiment suau. Lateral a la vagoneta.

## Progressió i dificultat
Entrada i pis 1 segurs (sense criatures ni despreniments a l'inici). Les criatures apareixen al pis 2. Valors a `src/game/01_tuning.js`.

## Estil visual i so
Escenari suau i arrodonit; personatges cartoon amb contorn fosc i colors vius. Cada nivell té color propi: 1 ocre i gris, 2 violeta, 3 blau fosc, 4 verd aigua, 5 vermell. So sintetitzat.

## Decisions aprovades
- 2026-12-09 · Dossier del projecte (usuari): estructura de 5 pisos, regla no letal, final al llac, ajustos de dificultat del prototip.
- 2026-12-10 · Usuari: la mira ha de moure's amunt i avall; les portes han d'explicar què falta; tutorial de tecles al pis 1; personatges més treballats (l'art definitiu, amb Pollo).
- 2026-12-10 · Usuari: joc per a mòbil en vertical, amb algun nivell en horitzontal (per concretar).
- 2026-12-09 · Les 5 millores del dossier implementades tal com les descriu el dossier (pendents de validació de l'usuari).
- 2026-12-16 · Usuari: sense corbes de nivell.

- 2026-12-11 · Usuari: en Bernat segueix el concepte «B · Cartoon».
- 2026-12-24 · Usuari: refer els personatges i fer el recorregut de les mines llarg i més ben modelat.

## Demanat per l'usuari (2026-12-26, v19)
- Els fanalets dels passadissos s'encenen en arreglar un quadre elèctric, perquè se sàpiga si es pot passar.

## Demanat per l'usuari (2026-12-26, v18)
- Comptador que batega i so de repte complert en arreglar un quadre.
- Tanca davant dels llacs, perquè en Bernat no camini sobre l'aigua.
- No es poden travessar roques ni objectes.
- Cap criatura porta gemmes al cos, i cap no queda enfonsada a la roca.
- Sense vida, es torna al principi del nivell amb el cor ple. No es torna mai a començar la partida.

## Demanat per l'usuari (2026-12-26, v17)
- Els rètols, més amunt: el personatge hi passa per sota sense tocar-los.
- Quadre elèctric, fils tallats: 6 segons o torna a començar.

## Demanat per l'usuari (2026-12-25, v16)
- Quadern i mapa amb el mateix estil que els botons.
- La veu no sona per defecte: només si el jugador deixa encès l'intercomunicador, una icona al HUD. Els textos es veuen sempre.

## Demanat per l'usuari (2026-12-25, v15)
- L'indicador de vida té el mateix estil gràfic que els botons.

## Demanat per l'usuari (2026-12-25, v14)
- Treure l'acció de la fona i la de llançar llum. El llum del casc es queda.
- Portada refeta amb l'estil d'ara.

## Demanat per l'usuari (2026-12-25, v13)
- Boca de la mina sense tapa i tot l'escenari suau.
- La tirolina és un nivell llarg de costat, com la vagoneta: pujar les cames per no topar i saltar de tirolina en tirolina per un túnel fins al final.
- El joc explica amb text com s'obren els taulons i on hi ha dinamita.

## Propostes aplicades, pendents de validar (2026-12-24, v11 i v12)
- Els models cartoon fets per codi, les 27 sales i les fitxes de miner.
- L'Ermínia, l'Espurna i el motiu dels cables tallats.
- Els dos trams de vagoneta com a nivells horitzontals.
- Trencaclosques als quadres i partida guardada.
- Els noms curts dels nivells: La boca, Les trinxeres, Els túnels vells, La galeria negada, El fons.
