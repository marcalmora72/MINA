# Guió de la veu interior — Les Mines de Buferrera

Aquest fitxer és el guió escrit de la veu interior d'en Bernat, perquè el puguis
llegir i millorar. Si canvies alguna frase, digue-m'ho i l'aplico al joc
(els textos viuen a les crides `story(...)` del codi; aquest fitxer n'és el mirall).

## Com funciona al joc

- **Veu interior:** en Bernat pensa en veu alta. Llegeix els rètols que veu,
  diu el que ha de fer i per què. És la guia mental de la història.
- **Botó 🔊/🔇** (a la pastilla del HUD): silencia o reactiva la veu.
  La tecla **M** silencia veu i sons de gruta alhora.
- **Botó 💬** (subtítols): mostra o amaga el text del que diu la veu,
  a baix al centre de la pantalla. Opcional, com demanaves.
- **Sons de gruta:** aire de cova de fons, gotes que cauen amb eco i
  cruixits llunyans, generats amb WebAudio (sense fitxers d'àudio).
- La veu fa servir la síntesi del navegador (`speechSynthesis`), amb veu
  catalana si el dispositiu en té; si no, la més propera.

## La història en una frase

El transformador de les Mines de Buferrera s'ha inundat, la mina ha quedat a
les fosques, i en Bernat —el miner més veterà— baixa cinc pisos reparant els
cables de la llum de cada pis per arribar al tap del fons, buidar l'aigua i
tornar la llum a tota la mina. Les criatures no es maten: fugen i s'amagen.

## Línies del guió (quan es diuen i què diuen)

### Inici, a l'aparcament
- **Ràdio · Marta — L'entrada real de Buferrera:** «Et segueixo per ràdio des
  del centre de visitants. Ara ets a l'aparcament: segueix la ruta real
  —Pedro Pidal, el mirador del Príncipe, el túnel de les vies, la zona de la
  mina i els llacs— i al final del recorregut comença la baixada al pis 1.
  Allà: 2 cables per reparar. I recorda: beu i menja pel camí, que la mina
  és llarga.»
- **En Bernat — La missió:** «5 pisos cap avall. A cada pis, els cables. Al
  fons, el tap. I la llum, a la tornada de cada reparació.»

### Rètols de la ruta (la veu llegeix el que veu)
- «Aparcament de Buferrera» · «Centre de visitants Pedro Pidal» ·
  «Mirador del Príncipe» · «Túnel d'entrada, uns 20 metres, per les vies» ·
  «Zona de la mina, vagonetes antigues» · «Baixada al Pis 1, la galeria de
  la boca».

### Pis 1 — La galeria de la boca
- **El quadre elèctric, negat:** «El quadre fumeja dins un bassal. L'aigua no
  ve de la pluja: puja del fons. Si el tap de baix està mogut, hauré de
  baixar els 5 pisos per trobar-lo… i sense llum no hi arribaré. Primer: els
  cables d'aquest pis.»
- **Vagoneta tancada:** «La vagoneta, sense llum, no va enlloc. Primer he de
  reparar els cables del pis 1: són els quadres amb la bombeta vermella. M'hi
  acosto, surt el botó REPARA i el mantinc premut fins que la barra s'ompli.
  El GPS em marca on són.»
- **Bona punteria:** «Amunt, avall i al mig: ja sé apuntar. Amb la mira on
  vull, cap aranya s'escaparà de la pedra… ni del sònic.»

### Pis 2 — Les trinxeres
- **Ràdio · Marta:** «Bernat, aquí baix hi ha les trinxeres de l'antiga
  explotació: són fondes, salta-les o busca els taulons. I vigila les aranyes
  de cova, que amb la foscor surten dels nius.»

### Pis 3 — Els túnels dels antics
- **Ràdio · Marta:** «Els plànols vells marquen dos túnels laterals que no
  surten als nous. Si hi ha cables allà dins, estaran darrere de taulons
  vells: trenca'ls amb pedres per obrir pas.»

### Pis 4 — La galeria inundada
- **En Bernat:** «Aigua fins als turmells. Aquí l'aigua ja cobreix el terra i
  amaga els forats. El transformador és un pis més avall… i el tap també.
  Gairebé hi sóc.»

### Pis 5 — La cambra del transformador
- **En Bernat:** «El transformador, mig negat, escup espurnes. I allà, a la
  paret: la vàlvula vermella. EL TAP. Si el giro, l'aigua baixarà i podré
  reparar l'últim cable sense perill.»
- **EL TAP ÉS FORA:** «La vàlvula gira, el tap surt d'un cop i l'aigua comença
  a baixar rugint pel desguàs. El transformador queda al descobert: ara sí,
  l'últim cable.»
- **LA LLUM HA TORNAT:** «El transformador brunz, les làmpades dels 5 pisos
  s'encenen una a una i, a la superfície, la Marta crida: "Bernat, ho has
  fet! La mina torna a brillar!"»

### Reparacions i portes
- **Cable reparat:** «Bona feina, Bernat. Aquest tros de galeria ja té llum.
  Et falta 1 cable en aquest pis.»
- **Pis il·luminat:** «Tota la llum d'aquest pis torna a funcionar i la porta
  del pis següent s'ha obert. Baixa, i vigila: cada pis és més fondo i més
  estrany.»
- **Porta tancada:** «Les portes de la mina són elèctriques: sense llum al pis
  no s'obren. Primer he de reparar els quadres de cables d'aquest pis, els
  que tenen la bombeta vermella. Quan tots estiguin verds, la porta s'obrirà
  sola.»

### Avisos de vida, set i gana
- **Tinc set…:** «La boca se m'asseca. He de trobar aigua dolça aviat: sense
  beure no podré continuar.»
- **Tinc gana…:** «Les forces em fallen. Una llauna dels antics torns em
  tornaria la vida.»
- **Vida baixa:** la barra de vida canvia de color i parpelleja; si arriba a
  zero, la pantalla ho diu clar: «💔 Vida a zero: la foscor ha guanyat…»

### Quadern de descobertes
- Cada entrada nova fa créixer el botó del quadern uns segons i la veu la
  llegeix: «Nova entrada al quadern: …». Les pistes de l'aigua (flors
  fluorescents i mapes) expliquen d'on ve la inundació: dels llacs Enol i
  Ercina, per les galeries velles, fins al tap mal tancat del pis 5.

### Final
- **Victòria:** en Bernat surt pel conducte inundat al llac, una barca el
  rescata i s'hi construeix un dic de contenció perquè la mina no es torni a
  inundar.
- **Derrota:** «La barra de vida d'en Bernat ha arribat a zero i ha hagut de
  retrocedir cap a la boca de la mina. La pròxima vegada: vigila la barra de
  dalt a l'esquerra, beu i menja pel camí, i espanta les criatures amb el
  sònic abans que t'arribin.»
