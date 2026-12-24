# Guió de veu de LA MINA — qui parla, on i quan

Només hi ha **dues veus**. Res més.

## 1. La veu interior d'en Bernat (veu d'home, greu)

És el que en Bernat **pensa**. Parla només en aquests moments:

| Quan | Què pensa |
|---|---|
| Arriba a un rètol del camí | Llegeix el nom del lloc |
| Comença la baixada | La missió: reparar els cables de cada galeria i investigar què ha pogut passar |
| Porta tancada | Quants cables falten per obrir-la |
| Repara un cable | «Cable reparat» i quants en queden |
| Vagoneta bloquejada / en marxa | Per què no es mou, o que ja pot baixar |
| Té set / té gana | «Tinc set…» / «Tinc gana…» |
| Troba clau, dinamita, mineral o flor | Ho comenta en descobrir-ho |
| Criatures a prop | Fugen i s'amagen, sense fer-los mal |
| Pedra contra roca dura | Explica que cal dinamita |
| Nivells 4 i 5 | Galeria negada, transformador, el tap |
| Final | Surt pel llac i la llum torna |

## 2. La Marta per ràdio (veu de dona)

És a fora, a la superfície. Parla només en moments concrets:

| Quan | Què diu |
|---|---|
| Inici | Et guia cap a la boca de la mina |
| Quan baixen set i gana | Com menjar i beure (ampolles 💧 i llaunes 🥫) |
| En arribar a cada galeria | Et presenta la galeria |
| Perill | Riuada, fauna, subministraments en camí |

Subtítols desactivats per defecte (botó 💬). El botó 🔊 silencia veu i sons de gruta.
Si una explicació no t'agrada, digues quina fila és i la reescrivim.

## 3. La història dels rastres (v11, pendent de validar)

Set rastres, amb els diàlegs a `src/game/98_historia.js` (`RASTRES`):

| Rastre | On | Què insinua |
|---|---|---|
| Foto | Botiga del centre | Ermínia i Espurna, torn de nit |
| Gàbia | Nivell 1 | Algú cuida un canari aquí baix |
| Tall net | Nivell 1 | Els cables no s'han cremat |
| Termo tebi | Nivell 2 | Algú hi dorm |
| Ratlles de guix | Nivell 3 | L'aigua puja cada setmana |
| Carta | Nivell 4 | És per a la Marta |
| Paret de l'est | Nivell 5 | Tenia raó |

---

# Guió de la veu interior i ràdio — La Mina

Guió nou passat per Marçal el 2026-12-11 i adaptat al joc (v2.0; noms genèrics des de la v2.3). L'original
és a la carpeta del projecte (`files/guio-nou-veu-interior.txt`).

## Adaptacions fetes en aplicar-lo
- **Cap nom real:** entorn genèric de mina de muntanya entre dos llacs
  (aparcament d'accés, centre d'interpretació, mirador de la vall, túnel,
  pati de vagonetes, llac de l'est i llac de l'oest).
- **Pedra petita, no tret:** on el guió diu «disparo/tret» per a barricades i
  cristalls, el joc diu pedres (decisió anterior de Marçal). El tret sònic sí
  que es manté: espanta les criatures, que fugen i s'amagen.
- **Sense referències de teclat** a les frases (HUD tàctil mòbil).
- **Frases curtes** per a la síntesi de veu, intro de la Marta en dues càpsules.
- Botó 🔊/🔇 silencia **veu i sons de gruta alhora**; 💬 subtítols opcionals.
- Concordança dinàmica: «falta 1 cable» / «falten N cables».

## Línies principals
- **Marta (inici):** «Bernat, et segueixo per ràdio. El transformador s'ha
  negat i tota la mina és a les fosques.» / «Seguint el camí —el centre d'interpretació, el
  mirador de la vall i el túnel de les vies— trobaràs la boca de la mina.
  A la primera galeria tens 2 cables per reparar. I agafa aigua i llaunes pel camí!»
- **Bernat (missió):** «Cinc galeries cap avall. A cada galeria, arreglar els cables;
  al fons, investigar què ha pogut passar.»
- **Rètols:** la veu llegeix cada rètol en acostar-s'hi (noms genèrics).
- **Galeria (sense criatures):** quadre negat, vagoneta aturada, bona punteria
  amb pedres, cuca de llum abans dels taulons, millora del focus.
- **Galeria:** trinxeres i tirolina (Marta), fauna i tret sònic (Marta),
  cristalls, millora de tirolina.
- **Galeria:** túnels amagats (Marta), zona inundada i flors fluorescents,
  visor subaquàtic.
- **Galeria:** galeria negada, ascensor i nius. **Galeria:** transformador,
  «Gira… i fora!», i la llum torna amb la Marta per ràdio.
- **Sistema:** cable reparat amb concordança, galeria il·luminada, porta elèctrica
  sense corrent, set/gana/aire curts, «Vida a zero: la foscor ha guanyat…»,
  nova entrada al quadern, pista dels dos llacs, victòria al llac amb barca i
  dic, derrota amb consells.
