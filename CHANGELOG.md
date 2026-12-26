# Canvis

## v19 · 2026-12-26
- Els fanalets dels passadissos s'encenen en arreglar un quadre, un darrere l'altre. El camí és encès fins al primer quadre que falta i fosc a partir d'allà.
- Dos fanalets nous a cada porta: apagats si és tancada, encesos si s'hi pot passar.
- Fanalets més grossos, tots de color ambre i amb resplendor.

## v18 · 2026-12-26
- En arreglar un quadre, el comptador del HUD batega tres cops en verd, amb una marca i un so de repte complert.
- Tanca de fusta davant de tots els llacs. No es pot saltar. Queden oberts el tram de busseig del nivell 4 i el llac final.
- En Bernat ja no travessa roques, mobles, màquines, baguls ni vagonetes aturades, a cap nivell. La passera del canal es trepitja per sobre.
- La cornisa del nivell 3 aguanta en Bernat quan hi puja, i s'hi passa dret per sota.
- L'escarabat turquesa ja no porta la gemma al dors.
- Les criatures es posen damunt del terra que es veu i no s'enfonsen a la roca.
- Quedar-se sense vida ja no és un final: un avís curt i cap al començament del nivell, amb el cor ple i sense perdre res.

## v17 · 2026-12-26
- Rètols més amunt: la vora de baix queda a 2,75 i en Bernat, amb el casc, fa 2,03. Els que quedaven tapats per la roca s'han corregut cap al mig.
- Els rètols de les voltes es llegeixen venint per la galeria. Cap rètol es posa davant de la càmera.
- Fils tallats: 6 segons des del primer toc, amb barra i compte enrere. Si s'acaben, es torna a començar.
- L'avís de porta tancada ja no diu metres.

## v16 · 2026-12-25
- Quadern i mapa amb l'estil dels botons: fusta fosca, vora daurada i les mateixes dues pestanyes. Configuració i GPS petit, igual.
- El que falta trobar al quadern surt com a monedes buides, no com a línies repetides.
- Mapa: en apaïsat els nivells van de tres en tres, l'ampliació torna a funcionar i les marques queden on es toca.
- Veu apagada d'entrada. S'encén amb l'intercomunicador del HUD (tecla V) i es recorda. Els sons van a part.

## v15 · 2026-12-25
- Indicador de vida amb el mateix estil que els botons: fusta fosca rodona, vora daurada i la bola d'or amb un cor.
- Nivell i cables en una xapa igual. Aigua, menjar i aire són botonets rodons que surten només quan cal.
- Configuració i mòbil, rodons com la resta. El botó de dinamita ja no es toca amb CORRE.

## v14 · 2026-12-25
- Fora la fona i el botó de llançar llum, amb el punt de mira i les seves tecles. El llum del casc es queda.
- Els taulons cauen amb dinamita. Hi ha una caixa de tres cartutxos abans de cada paret, i si s'acaben en torna a sortir.
- A prop d'una paret el cartutx va a parar al peu, i hi ha més temps per apartar-se.
- Quatre fitxes de miner omplen vida, aigua i menjar.
- Portada nova: en Bernat i l'Espurna, en viu, davant de la boca de la mina, amb un títol nou.

## v13 · 2026-12-25
- La boca de la mina queda oberta: la muntanya del davant la tapava.
- Tot suavitzat: roques, terreny, parets, muntanyes i vegetació ja no tenen cares planes. Només els cristalls en conserven.
- Tirolines noves: dos trajectes llargs vistos de costat, dins un túnel. Es pugen les cames per no topar i se salta de cable en cable fins al final. Caure no fa mal.
- Textos davant dels taulons i de la paret esquerdada: què cal prémer i on hi ha dinamita.
- La dinamita també trenca els taulons, i si s'acaba en torna a sortir mentre la paret esquerdada sigui dreta.

## v12 · 2026-12-24
- Recorregut llarg: nou voltes laterals (uns 980 m nous) que surten de la galeria i hi tornen. Els esfondraments obliguen a fer-les; una és opcional.
- 27 sales modelades i diferents, cada una amb la seva llum, els seus objectes i una frase d'en Bernat.
- Coses a trobar: 12 fitxes de miners, aigua i conserves, criatures que hi viuen i una campana.
- Personatges refets en estil cartoon: Bernat, Marta, Ermínia, el canari, ratpenat, aranya, escarabat i salamandra.
- Mapa gran amb la planta real i les sales visitades. El GPS, les pistes i el canari guien pel camí a peu.
- En Bernat ressegueix les cantonades en lloc d'encallar-s'hi.
- El llac de l'est del nivell 1 és més curt, perquè al darrere hi passa una volta.
- Les partides guardades de la v11 no serveixen: el recorregut és un altre.

## v11 · 2026-12-24
- Galeries refetes: corbes en S, roca, colors, boira i llum propis a cada nivell, quatre ramalls opcionals i la vall de fora.
- Història nova: qui talla els cables i per què. Set rastres per trobar, un canari que acompanya i un final a la barca.
- Nou quadres amb trencaclosques (fils, circuit, encesa) en lloc de mantenir premut.
- Dos trams de vagoneta en horitzontal, amb salts i ajupides.
- So d'ambient, passos i portes. Partida guardada amb CONTINUA.
- Botons que surten quan fan falta i avisos que no tapen res.
- Rendiment: de 2.885 a menys de 600 crides de dibuix per fotograma, i de 62 llums a 6.
- Arreglats: taulons del nivell 3 que la fona no tocava, cova del nivell 3 tapada, càmera dins la roca, el cinquè mineral que hauria trencat el quadern.
- Retirats: ascensor remodelat, títols de nivell penjats i dinamita de recanvi.

## Fins a la v10.2 · 2026-12-16
v10.2: tretes les corbes dels nivells —s'esborra `98_zcorbes.js`, que ja no era al joc publicat des de la v10.0—; el codi torna a compilar exactament el joc publicat. Arreglat: la pantalla final (victòria o derrota) no sortia mai perquè estava dins la portada sense tancar; les tecles A/D no feien res (ara giren com les fletxes); la veu dels guions es tallava perquè cada frase cancel·lava l'anterior i els avisos del quadern la tapaven (ara fan cua i el quadern només surt en subtítol); a l'ordinador el ratolí ja no desapareix (només s'amaga mentre s'apunta amb la fona; si no, es veu com una mà per arrossegar la vista); la frase de la missió ja no parla de «cinc galeries» ni del tap. Documentació i proves posades al dia (recorregut 29/29). v10.1: remesh suau. v10.0: refet low-poly amb roques octaedres i col·lisions. v9.7: nivell 1 segons el dibuix de Marçal. v9.6: portada 80% opaca. v9.4: parets fora de la via. v9.3: salt «pro» a la primera galeria. v9.2: laberint a tots els nivells i brúixola al mòbil. v9.1: vagoneta més lluny i profunditat. v9.0: telescopi sense text sota el negre. v8.9: vies sense pedres i ascensor clar. v8.8: presentació 80% transparent. v8.7: botó desencalla i càmera lliure. v8.6: totes les propostes de l'estudi. v8.5: ambient de gruta sintetitzat. v8.4: vinyeta i pols daurada. v8.3: torna el mapa d'abans i fils llargs als rètols. v8.0–8.2: zones dels plans de Marçal, botó MAPA, rètols penjats. v7.0–7.9: gemes més petites, quadres fora de les pedres, col·lisió, túnels més amples i lliures de roques, fora les punxes, nivells numerats amb rètols de fusta, mapa en planta. v6.0–6.9: fora esvorancs i anti-encallada, nivells separats amb càmeres diferents, 3D combinat amb plataforma 2D, les sis millores de mòbil, ascensor al mapa gran. v5.3–5.9: pastilla de vida sense solapar, final nedant al llac, córrer i galeries laterals, circuit en S amb fanals, estil spline, repàs d'estudi, botó contextual. v5.2: tret el rètol «Aparcament» de la ruta dins la galeria (ara «Entrada de la mina»). v5.1: interruptors vermells si no funcionen i verds un cop reparats (quadre sencer + bombeta grossa); al mapa gran s’indiquen tots, vermell pendent i verd fet, amb llegenda. v5.0: corregit el bloqueig als llacs —el pla d’aigua girava i envaïa la galeria i les vies. v4.9: música com una playlist al mòbil (▶/⏸ i ⏭ amb 3 peces), fora els sons de gruta de l’inici. v4.8: llacs de la primera galeria grans, amb degradat que s’enfosqueix amb la distància i muntanyes fosques al fons com al mirador; el rètol torna cada cop que trepitges la zona. v4.7: el mòbil GPS comença minimitzat en icona petita 📱; tocar-la l’obre com ara, tocar-lo obert el fa gran (mapa), i el botó – el torna a minimitzar. v4.6: fora el «Com es juga» del HUD; queviures recollibles dins la botiga del centre (aigua i llaunes). v4.5: subtítols als ajustaments de l’inici; error de veu corregit; guió de la Marta dictat per Marçal (presentació a l’aparcament, centre/aliments, mirador/queviures, telescopi amb resposta, boca d’entrada, pati de vagonetes, set/queviures, cable reparat amb resposta). v4.4: veu, subtítols i llum a Configuració ⚙️, fora del HUD; vida neta amb menys icones; el GPS és un mòbil que s’obre amb el mapa i el quadern a dins. v4.3: fora totes les referències a la distància (GPS sense metres, rètol del túnel i epíleg). v4.1: eliminada qualsevol referència al 5 i als pisos —ara són galeries amb nom, sense números. v4.0: les aranyes i totes les criatures ja no ataquen ni atrapen: si en Bernat s’acosta, fugen i s’amagen. v3.9: estalagmites fora de les vies (obstruïen la vagoneta, foto de Marçal); avís de menjar/beure al pis 1 com als quadres; avisos més petits, a dalt i al 80% d’opacitat; en Bernat assegut a la vagoneta. v3.8: fora dianes; tutorial i indicadors als quadres amb avís; esvorancs clars amb punt de control i pampallugues; vies desallotjades; menjar/beure junts en prestatge; vagoneta buida i estilitzada, recorregut 5x; arc només des del pis 2; mapa global lateral 2D amb progrés. v3.7: la missió ja no diu «troba el tap del fons» sinó «investiga què ha pogut passar» (inici, guió i README). v3.6: pel telescopi es veu la punta de la muntanya amb la silueta d’algú al cim saludant, amb bandereta vermella. v3.5: telescopi del mirador usable —a prop surt 🔭 MIRA i durant 4 segons es veu el pic nevat de ben a prop amb vinyeta de telescopi. v3.4: veu interior d’home (greu) i Marta de dona; amb la pedra activada el joystick mou la punta de l’arc i en Bernat no es mou fins tirar; impacte de la pedra a qualsevol punt de l’arc; guió reescrit clar, qui parla i on. v3.3: explicació de menjar/beure (ampolles 💧 i llaunes 🥫 caminant-hi a sobre), arc de fona més suau amb la creu al mig de la curvatura, paisatge de muntanyes tornat ben assentat, rètol de la botiga a fora la casa, subtítols desactivats per defecte. v3.2: en Bernat orgànic amb splines —torso i barba de revolució, braços/cames/tirants de tub seguint corbes, res de caixes. v3.1: fora el rebot constant de la càmera (posició desitjada única i suau, sense sistemes que es barallin) i fora les roques/muntanyes flotants del mirador. v3.0: la càmera no travessa parets mai —si la posició cau dins una paret o fora de l’espai transitable, com la paret del darrere del mirador en el primer pla del rètol, s’acosta a en Bernat fins a quedar en espai lliure. v2.9: pantalla d’inici sense el títol «Cinc pisos cap avall», presentació curta i desplegables d’ajustaments (brillantor i so) i de com es juga; estil de les làmines de la Bíblia d’Art —Bernat amb barba grisa, ulleres al casc i genolleres, arc de roca amb molsa, cristalls vermells, flors cian en espiral, cofre i cuques de llum. v2.8: primer pla no subjectiu —càmera darrere del casc a un costat de l’espatlla amb el miner sempre de referència— dins la casa i quan s’atura davant d’un rètol. v2.7: correccions de la prova en navegador —portada sense marca d’aigua, teulada de la casa sense encastar-se a la roca, rètol de la botiga visible, mapa gran més ample amb etiquetes grans alternant costat, capçalera opaca i vista sencera (tots els pisos) cada cop que s’obre. v2.6: punt de mira en dues premudes com el golf —primera premuda surt el punt i la trajectòria, apuntes, segona premuda tires i desapareix. v2.5: controls circulars amb joystick analògic en lloc dels 4 botons; càmera al costat del casc dins la casa-botiga i tercera persona en sortir; punt de mira sempre actiu i suau; pedra com una fona amb arc semicircular tipus bàsquet i trajectòria prevista en punts. v2.4: centre d’interpretació com a casa gran travessable (porta sud → porta nord) amb botiga de records dins; mirador de la vall com a balcó obert amb barana, bancs, telescopi i vistes a vessant, llac i muntanyes. v2.3: trets tots els noms relacionats amb el lloc real; entorn genèric de mina de muntanya entre dos llacs. v2.2: correccions de la prova en navegador —portada sencera, rètols sense retallar i només al seu pis, tanques visibles, cristalls a la paret, pedra més grossa, quadern sense solapar l'ajuda. v2.1: més llum per defecte i lliscador ☀️ per graduar la foscor. v2.0: guió nou de veu interior i ràdio de Marçal adaptat —frases curtes, intro en dues càpsules, concordança de cables, botó de veu que silencia veu i gruta; pedra petita conservada. v1.9: Bíblia d'Art i fotos de referència de Marçal aplicades —paleta pissarra/àmbar/cian, portada LA MINA, granota blau marí, teulada vermella, tanques, marcs de fusta, vagonetes rovellades, bioluminescència; resum a REFERENCIES.md. v1.8: avisos de vida/set/gana amb color i parpelleig, quadern que creix en descobrir, veu interior d'en Bernat amb subtítols opcionals i sons de gruta (guió a GUIO.md), i mapa gran des del GPS amb marques 📌. v1.7: recorregut d'entrada allargat de ~60 a ~106 m perquè els rètols quedin separats ~18 m i no se solapin. v1.6: «Com es juga» plegable i plegat d'inici, rètols que desapareixen als 3 segons, i «les criatures fugen i s'amagen». v1.4: vagoneta tancada fins reparar els cables del pis 1, amb avís clar; reparar = acostar-s'hi, botó REPARA gran que batega i mantenir-lo premut amb percentatge. v1.3: pedra petita en lloc de tret, intro de 4 línies amb botó JUGA, HUD mínim amb barra de vida sempre visible, mapa GPS ampliable, rètols que apareixen en acostar-s'hi i gràfics orgànics amb roques, estalactites, còdols i pins. v1.1: botó «BAIXA AL PIS 1» sempre visible al panell d'inici; cel de l'entrada enganxat a les parets, sense falques negres; parets del túnel d'entrada amb bloqueig i càmera que s'acosta en lloc d'entrar dins la roca; rètols sense quedar tallats per la paret
