
/* Guió de la Marta per zones (v4.5, dictat per Marçal):
   centre -> aliments; mirador -> queviures; boca -> avís d'entrada;
   pati de vagonetes -> segueix, avituallament pel camí. */
(function guioMarta(){
  /* Queviures per recollir dins la botiga del centre */
  if(typeof addPickup==='function'){
    addPickup('water',-2.2,84.5); addPickup('can',-1.4,84.5);
    addPickup('water',2.4,83); addPickup('can',3.1,83);
    addPickup('water',-2.2,79.5); addPickup('can',2.6,79.5);
  }
  var dit={};
  var ZONES=[
    {id:'centre', z:92, titol:'Entra al centre, Bernat',
     text:'Bernat, entra dins el centre d\u2019interpretació, que hi trobaràs aliments per emportar-te dins la cova.'},
    {id:'mirador', z:72, titol:'Pel mirador de la vall',
     text:'Si tot ha anat bé i has recollit els queviures, ara has de passar pel mirador de la vall. Mira-hi pel telescopi, si vols.'},
    {id:'boca', z:50, titol:'La boca d\u2019entrada',
     text:'Bernat, ja estàs a la boca d\u2019entrada de la mina. A partir d\u2019aquí, amb compte i seguint les vies.'},
    {id:'pati', z:30, titol:'Cap al pati de vagonetes',
     text:'Segueix endavant, que trobaràs el pati de vagonetes. No t\u2019aturis, tira endavant: segurament trobaràs avituallament per recuperar forces.'}
  ];
  setInterval(function(){
    if(typeof G==='undefined'||G.mode!=='playing')return;
    ZONES.forEach(function(zn){
      if(!dit[zn.id]&&G.pz<zn.z){
        dit[zn.id]=true;
        if(typeof story==='function')story('Ràdio · Marta',zn.titol,zn.text,6);
      }
    });
  },600);
})();
