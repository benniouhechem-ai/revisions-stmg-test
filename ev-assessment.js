/* ÉduVision — Évaluer : devoir PDF et autoévaluation intégralement déclarative. */
(()=>{
'use strict';
/* BEGIN GRAND-RIVE MODEL */
 const DEFAULT_PACK={"id":"GR425","title":"Grand-Rive prépare la Journée du port","duration":"30 à 45 min","assets":{"subject":"evaluer-grand-rive-sujet.pdf","correction":"evaluer-grand-rive-corrige.pdf","preview":"evaluer-grand-rive-apercu.png","print":{"sujet":["evaluer-grand-rive-sujet-1.webp","evaluer-grand-rive-sujet-2.webp","evaluer-grand-rive-sujet-3.webp","evaluer-grand-rive-sujet-4.webp"],"corrige":["evaluer-grand-rive-corrige-1.webp","evaluer-grand-rive-corrige-2.webp","evaluer-grand-rive-corrige-3.webp","evaluer-grand-rive-corrige-4.webp"]}},"documents":[{"id":"A","title":"Grand-Rive, le port se prépare","subtitle":"Des agents différents autour d’une même fête","lead":"La Journée du port rassemble habitants, commerçants et associations. En coulisses, la mairie et les entreprises s’organisent.","kind":"ARTICLE LOCAL","source":"Le Courrier de Grand-Rive, article simulé","body":"Face à l’affluence attendue, les élus ont maintenu l’accès libre à une visite des quais, animée par deux agents municipaux. Les stands, eux, sont exploités par des entreprises locales. Le kiosque maritime prévoit plus de visiteurs que lors d’un dimanche ordinaire. Le gérant a donc passé une commande à la coopérative Horizon ; il a choisi un paiement par virement. En parallèle, Lina est salariée de l’atelier des Marées, chargé du montage des stands.","table_title":"Pièce commerciale · Extrait de la confirmation de commande","table":[["Article","Quantité commandée","Prix unitaire"],["Caisses de produits marins","6 caisses","24 € / caisse"]],"caption":"Acheteur : kiosque maritime. Vendeur : coopérative Horizon. Aucun frais supplémentaire dans le cas."},{"id":"B","title":"Deux ateliers, deux savoir-faire","subtitle":"Se spécialiser, renoncer et échanger","kind":"TÉMOIGNAGES CROISÉS","source":"Entretiens simulés avec les responsables des ateliers","body":"","quotes":[["Équipe Filets · responsable","« Nous réparons les filets et fabriquons des sacs. Notre équipe n’est pas formée pour intervenir sur la chambre froide : avant la fête, il nous faut un technicien de Frimas. »"],["Atelier Frimas · technicienne","« Nos filets sont en bon état, donc une réparation en retour ne nous servirait pas. Avec un règlement en euros, nous pourrons acheter séparément le produit de nettoyage dont nous avons besoin. »"]],"context":"Sur un même créneau de travail, Équipe Filets peut réaliser l’une ou l’autre des productions. Les rendements restent constants si le créneau est partagé.","chart_title":"Capacité de production sur un même créneau","chart":[["Filets réparés",8],["Sacs fabriqués",4]]},{"id":"C","title":"Du travail au repas","subtitle":"Distinguer ce qui circule et le sens des flux","kind":"CARNET DE BORD","source":"Journal de Lina et relevé de menu simulés","body":"« L’atelier des Marées m’a versé mon salaire après le montage des stands. À midi, je suis allée à la Cantine du Quai, une autre entreprise. J’ai regardé le prix des deux formules avant de choisir. J’ai réglé la formule Quai avec ma carte puis j’ai récupéré mon repas. »","table_title":"Relevé de menu · Cantine du Quai","table":[["Formule Quai","Formule Phare"],["9,50 €","12,00 €"]]},{"id":"D","title":"Deux décisions avant l’ouverture","subtitle":"Comparer et prendre position","kind":"CARNET D’ACHAT","source":"Relevé personnel et devis simulés","body":"Lina a mis 48 € de côté pour acheter des gants de protection. Avant la fête, la paire coûtait 4 € ; elle coûte maintenant 6 €, sans autre frais. Lina dispose toujours de la même somme.","context":"Note de service · Équipe Filets doit faire intervenir un prestataire sous deux jours pour être prête. La disponibilité des prestataires reste à confirmer.","table_title":"Comparatif des devis de maintenance","table":[["Prestataire","Coût d’une intervention","Délai annoncé"],["Frimas (prestataire habituel)","100 €","1 jour"],["Prestataire de secours","125 €","2 jours"]]}],"items":[{"id":"GR425-Q01","group":"A","title":"Agents et fonctions","skill":"Identifier les agents et leurs rôles","topic":"Agents économiques","lesson":1,"prompt":"Classe Lina et la mairie dans deux catégories d’agents économiques. Pour chacun, indique une fonction illustrée par le document A.","answer":"Lina appartient aux ménages ; elle fournit son travail à une entreprise. La mairie appartient aux administrations publiques ; elle fournit un service non marchand, la visite gratuite.","criteria":[{"label":"Lina : 0,5 pt pour ménage ; 0,5 pt pour l’offre de travail.","max":1,"partial":"0,5 pt si seul le groupe ou seul le rôle est correct."},{"label":"Mairie : 0,5 pt pour administration publique ; 0,5 pt pour le service non marchand.","max":1,"partial":"0,5 pt si seul le groupe ou le rôle est correct."}],"points":2,"diagnostic":"Le groupe d’agents et le rôle joué dans la situation sont deux réponses distinctes.","lines":3,"level":"Identifier"},{"id":"GR425-Q02","group":"A","title":"Montant d’un échange","skill":"Quantifier et orienter un flux","topic":"Flux monétaire","lesson":4,"prompt":"À partir de la confirmation de commande, calcule le montant facturé pour les caisses et indique le sens du paiement.","answer":"6 × 24 € = 144 €. Le paiement par virement va du kiosque, acheteur, vers Horizon, vendeur.","criteria":[{"label":"Calcul : 6 × 24 = 144 €.","max":0.5,"partial":null},{"label":"Les deux agents et le sens : kiosque → Horizon.","max":0.5,"partial":null}],"points":1.0,"diagnostic":"Le prix d’une caisse n’est pas le montant de la commande.","lines":3,"level":"Appliquer"},{"id":"GR425-Q03","group":"B","title":"Coût d’opportunité","skill":"Calculer un renoncement","topic":"Spécialisation","lesson":2,"prompt":"À partir du graphique, calcule le coût d’opportunité d’un sac fabriqué. Présente le calcul puis interprète le résultat.","answer":"Le rapport à utiliser est 8 filets réparables ÷ 4 sacs fabricables = 2. À durée de travail constante, produire un sac implique de renoncer à deux réparations de filets.","criteria":[{"label":"Démarche : quantité sacrifiée divisée par quantité obtenue (8 ÷ 4).","max":1,"partial":"0,5 pt si les deux quantités sont correctement repérées mais le rapport inversé ou absent."},{"label":"Résultat et sens : 2 réparations abandonnées par sac.","max":1,"partial":"0,5 pt si la valeur 2 est seule, sans interprétation."}],"points":2,"diagnostic":"Mesure le renoncement en réparations par sac, pas en euros.","lines":5,"level":"Appliquer"},{"id":"GR425-Q04","group":"B","title":"Des ateliers spécialisés qui échangent","skill":"Expliquer un échange","topic":"Spécialisation et troc","lesson":6,"prompt":"Rapproche les deux témoignages : explique pourquoi Équipe Filets fait appel à Frimas et pourquoi le règlement en euros permet un échange là où le troc échoue.","answer":"Équipe Filets répare les filets et ne réalise pas elle-même la maintenance ; elle demande à Frimas, spécialiste, son service. Frimas n’a pas besoin de réparer des filets : il n’y a pas double coïncidence des besoins. La monnaie sert d’intermédiaire : Frimas est payé en euros et peut acheter séparément ses produits de nettoyage.","criteria":[{"label":"Spécialisation de Filets et besoin du service de Frimas reliés.","max":1,"partial":"0,5 pt si un seul élément est donné sans établir le lien."},{"label":"0,5 pt pour le besoin de Frimas absent ; 0,5 pt pour le rôle d’intermédiaire des euros (ou séparation achat / vente).","max":1,"partial":"0,5 pt si un seul des deux mécanismes est explicité."}],"points":2,"diagnostic":"Décris ce que chacun désire ; la monnaie dissocie les deux transactions.","lines":6,"level":"Analyser"},{"id":"GR425-Q05","group":"C","title":"Le circuit de Lina","skill":"Construire un circuit","topic":"Circuit économique","lesson":5,"prompt":"Sur le schéma (ou sur ta copie), représente les quatre flux liés au travail et au repas. Écris sur chaque flèche ce qui circule et précise s’il s’agit d’un flux réel ou monétaire.","answer":"L’atelier et la cantine ne sont pas reliés par un paiement : Lina réalise deux opérations distinctes. Bleu : réel. Vert : monétaire.","criteria":[{"label":"Travail : Lina → Atelier des Marées, travail, flux réel.","max":0.75,"partial":"0,25 pt par élément exact : agents et sens, intitulé, nature."},{"label":"Salaire : Atelier des Marées → Lina, salaire, flux monétaire.","max":0.75,"partial":"0,25 pt par élément exact : agents et sens, intitulé, nature."},{"label":"Repas : Cantine du Quai → Lina, repas, flux réel.","max":0.75,"partial":"0,25 pt par élément exact : agents et sens, intitulé, nature."},{"label":"Paiement : Lina → Cantine du Quai, paiement du repas, flux monétaire.","max":0.75,"partial":"0,25 pt par élément exact : agents et sens, intitulé, nature."}],"points":3.0,"diagnostic":"Pour chaque flèche, demande-toi d’abord qui fournit le produit ou qui verse le paiement.","nodes":["Atelier des Marées","Lina","Cantine du Quai"],"diagram":[["Lina","Atelier des Marées","Travail","Réel"],["Atelier des Marées","Lina","Salaire","Monétaire"],["Cantine du Quai","Lina","Repas","Réel"],["Lina","Cantine du Quai","Paiement du repas","Monétaire"]],"level":"Représenter"},{"id":"GR425-Q06","group":"C","title":"Deux usages de la monnaie","skill":"Distinguer des fonctions de la monnaie","topic":"Fonctions de la monnaie","lesson":7,"prompt":"Quelle fonction de la monnaie est utilisée quand Lina compare deux prix et quand elle paie son repas ? Justifie les deux réponses.","answer":"Comparer les prix mobilise l’unité de compte : une unité commune, l’euro, sert à exprimer et comparer leur valeur. Payer mobilise l’intermédiaire des échanges : Lina règle ce qu’elle doit pour obtenir le repas. La carte est l’instrument de paiement, pas la monnaie.","criteria":[{"label":"Unité de compte et prix exprimés dans une unité commune.","max":1,"partial":"0,5 pt si la fonction est correctement nommée sans justification."},{"label":"Intermédiaire des échanges et règlement du repas.","max":1,"partial":"0,5 pt si la fonction est correctement nommée sans justification."}],"points":2,"diagnostic":"Distingue l’action déjà effectuée (comparer, régler) de l’instrument utilisé.","lines":5,"level":"Analyser"},{"id":"GR425-Q07","group":"D","title":"48 €, combien de paires ?","skill":"Comparer et interpréter des quantités","topic":"Pouvoir d’achat en gants","lesson":7,"prompt":"Explique quelle fonction de la monnaie Lina mobilise en gardant 48 €. Calcule le nombre de paires achetables avant et maintenant. Interprète l’écart.","answer":"Lina utilise la monnaie comme réserve de valeur parce qu’elle garde une somme pour la dépenser plus tard. Avant : 48 ÷ 4 = 12 paires. Maintenant : 48 ÷ 6 = 8 paires. Elle peut acheter 4 paires de moins : le pouvoir d’achat en gants diminue alors que son budget nominal n’a pas changé. On ne peut pas en déduire une hausse générale des prix.","criteria":[{"label":"Réserve de valeur et report de l’achat.","max":1,"partial":"0,5 pt si la fonction seule est nommée."},{"label":"Calcul avant : 48 ÷ 4 = 12 paires.","max":1,"partial":"0,5 pt si le calcul est posé mais le résultat ou l’unité manque ou est erroné."},{"label":"Calcul maintenant : 48 ÷ 6 = 8 paires.","max":1,"partial":"0,5 pt si le calcul est posé mais le résultat ou l’unité manque ou est erroné."},{"label":"4 paires de moins et baisse du pouvoir d’achat malgré les 48 € inchangés.","max":1,"partial":"0,5 pt si seule la baisse de la quantité achetable est expliquée."}],"points":4,"diagnostic":"Compare les quantités accessibles avec le même montant ; il s’agit seulement des gants.","lines":5,"level":"Analyser"},{"id":"GR425-Q08","group":"D","title":"Peut-on dépendre d’un seul fournisseur ?","skill":"Justifier une décision économique","topic":"Interdépendance et limites de la spécialisation","lesson":2,"prompt":"Conseille Équipe Filets dans un paragraphe argumenté : doit-elle dépendre exclusivement de Frimas ? Donne un avantage et un risque du recours à ce spécialiste, appuie-toi sur les devis et la contrainte de délai du dossier D, puis conclus par une décision.","answer":"Je ne dépendrais pas exclusivement de Frimas. Recourir à ce spécialiste permet à Équipe Filets de se concentrer sur la réparation : Frimas annonce 100 € et un jour, contre 125 € et deux jours pour l’autre prestataire. Si Frimas est indisponible, la chambre froide risque de ne pas être prête avant la fête. Je réserverais donc Frimas en priorité mais je vérifierais dès aujourd’hui la disponibilité du prestataire de secours : son délai de deux jours laisse peu de marge. Toute recommandation cohérente, tenant compte du coût et du risque, convient.","criteria":[{"label":"Affirmation : choix explicite répondant à la question.","max":1,"partial":"0,5 pt si le choix n’est qu’implicite."},{"label":"Explication : un avantage pertinent (maîtrise du service, coût, délai) et un risque de dépendance justifié.","max":2,"partial":"1 pt si seul l’avantage ou le risque est expliqué ; 0,5 pt si deux éléments sont seulement nommés."},{"label":"Illustration : une donnée exacte, reliée au choix ou à une précaution réaliste.","max":1,"partial":"0,5 pt si la donnée exacte est citée sans lien avec le choix."}],"points":4,"diagnostic":"Relie une preuve du document à ta décision ; citer un chiffre ne suffit pas.","lines":10,"level":"Argumenter"}],"modes":["Mon devoir","Ma correction","Mon autoévaluation"]};
 /* END GRAND-RIVE MODEL */
const historical=(()=>{
 const CHAPTER_KEY='ECO-C03-M8-01';
 const MODES=['Mémoriser','Comprendre','Appliquer','Analyser','Évaluer','Créer'];
 const matching={id:CHAPTER_KEY+'-A01',type:'match',points:2,doc:null,level:0,
  prompt:'Associe les deux opérations à la bonne nature de flux.',
  pairs:[{text:'Un salarié fournit son travail.',answer:'Flux réel'},{text:'Une entreprise verse un salaire.',answer:'Flux monétaire'}],
  options:['Flux réel','Flux monétaire'], lesson:4, topic:'Nature des flux',
  answer:'Travail fourni : flux réel. Salaire versé : flux monétaire.',
  explanation:'Le travail est une prestation fournie ; le salaire est un transfert de monnaie.'};
 const G=(label,partial,full)=>({label,levels:[{v:0,help:'Absent ou incorrect.'},{v:.5,help:partial},{v:1,help:full}]});
 const fl=(label,full)=>({label,levels:[
  {v:0,help:'Flèche absente ou aucun des trois éléments justes.'},
  {v:.25,help:'Un élément juste : le sens (avec agents), le flux ou sa nature.'},
  {v:.5,help:'Deux éléments justes sur les trois.'},{v:.75,help:full}]});
 const criteria={
  5:[fl('Travail','Lina → atelier ; travail ; flux réel.'),fl('Salaire','Atelier → Lina ; salaire ; flux monétaire.'),
     fl('Repas','Cantine → Lina ; repas ; flux réel.'),fl('Paiement','Lina → cantine ; paiement ; flux monétaire.')],
  6:[G('Spécialisations','Une seule activité correctement reliée à son atelier.','Les deux activités sont correctement reliées aux ateliers.'),
     G('Besoin à satisfaire','Besoin d’un service externe évoqué sans identifier lequel.','Besoin d’entretien de la chambre froide identifié.'),
     G('Lien entre choix et échange','Lien suggéré, sans expliquer ce que l’équipe ne fait pas elle-même.','La concentration sur les filets explique le recours au service d’un autre atelier.')],
  7:[G('Blocage du troc','Troc impossible, mais besoin de Frimas mal explicité.','Frimas n’a pas besoin de réparer un filet : les besoins ne coïncident pas.'),
     G('Fonction de la monnaie','Paiement évoqué sans nommer sa fonction.','Intermédiaire des échanges correctement identifié.'),
     G('Achat séparé','Un achat ultérieur est évoqué sans exemple précis.','Frimas peut acheter du nettoyage à un autre fournisseur, indépendamment de la vente.')],
  8:[G('Réserve de valeur','Fonction nommée sans expliquer le report de la dépense.','Réserve de valeur et possibilité de différer la dépense.'),
     G('Calcul et comparaison','Une seule quantité exacte, ou comparaison correcte sans les deux résultats.','12 paires avant et 8 après, correctement comparées.'),
     G('Conclusion justifiée','La capacité d’achat baisse, sans préciser que le budget reste inchangé.','Avec 48 € inchangés, le prix supérieur réduit la quantité de gants achetable.')]
 };
 function model(d){
  if(!d)return null;
  if(d.assessment?.items?.length)return d.assessment;
  const a=d.eleve?.activites?.find(x=>x.id===CHAPTER_KEY);
  if(!a)return null;
  const order=[2,3,1,4,5,6,7,8], docs=[0,0,1,2,1,2,2,2], levels=[2,1,1,2,3,3,4,5];
  const topics=['Montant d’un flux','Fonctions de la monnaie','Marché du travail','Coût d’opportunité','Circuit économique','Spécialisation et échanges','Troc et monnaie','Pouvoir d’achat'];
  return {id:a.id,title:'Une semaine d’échanges au port de Grand-Rive',duration:'25 à 30 min',documents:a.documents,
   items:[matching,...order.map(n=>{
    const q=a.questions[n-1], c=d.corrections[q.id];
    return {id:q.id,type:q.type_reponse,points:n===2||n===3?1:q.points,options:q.options,doc:docs[n-1],
     level:levels[n-1],lesson:Number(q.remediations[0].slice(-2)), topic:topics[n-1],
     prompt:n===8?'Rédige une courte réponse argumentée à Lina : « J’ai gardé 48 €, donc je peux acheter autant de gants qu’avant. » Cite la fonction de la monnaie en jeu et compare les quantités avant et après.':q.consigne+(n===5?' Tu peux écrire tes flèches sous la forme « origine → destination ».':''),
     unit:n===1?'€':n===4?'réparations par sac':null,
     answer:c.reponse,expected:c.reponse_auto,explanation:c.correction,criteria:criteria[n]};
   })]};
 }
 const sum=(arr,key)=>arr.reduce((s,x)=>s+key(x),0);
 const fmt=x=>String(x).replace('.',',');
 const e=x=>String(x??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
 const assessData=(state)=>state?.ev424?.assessment;
 const defaults=()=>({phase:'intro',pos:0,answers:{},scores:{},submittedAt:null,history:[]});
 const delta=(item)=>item.type==='ouverte';
 function objectiveScore(a,q){
  const v=a.answers[q.id];
  if(q.type==='match')return sum(q.pairs.map((r,j)=>v?.[j]===r.answer?(r.points??1):0),x=>x);
  if(v===undefined||v===null||String(v).trim()==='')return 0;
  if(q.type==='nombre'){
   const raw=String(v).trim().replace(/[   ]/g,'').replace(',','.');
   return /^[+-]?[0-9]+(?:[.][0-9]+)?$/.test(raw)&&Number(raw)===q.expected?q.points:0;
  }
  return Number(v)===q.expected?q.points:0;
 }
 function manualScore(a,q){
  const selections=a.scores[q.id]||{};
  return q.criteria.map((c,i)=>c.levels.find(l=>String(l.v)===selections[i])?.v);
 }
 function summary(state,data){
  const pack=model(data||((typeof c03!=='undefined')?c03:null));
  const a=assessData(state)??defaults();
  if(!pack)return {phase:a.phase,objective:null,objectiveMax:8,self:null,selfMax:12,complete:false,total:null,submittedAt:a.submittedAt};
  const items=pack.items, auto=items.filter(q=>!delta(q)), manual=items.filter(delta);
  const max=sum(auto,q=>q.points), smax=sum(manual,q=>q.points);
  if(!a.submittedAt)return {phase:a.phase,objective:null,objectiveMax:max,self:null,selfMax:smax,complete:false,total:null,submittedAt:null};
  const selected=manual.flatMap(q=>manualScore(a,q));
  const complete=selected.every(x=>typeof x==='number');
  const objective=sum(auto,q=>objectiveScore(a,q));
  const self=complete?sum(selected,x=>x):null;
  return {phase:a.phase,objective,objectiveMax:max,self,selfMax:smax,complete,total:complete?objective+self:null,submittedAt:a.submittedAt};
 }

 return summary;
})();
const defaults=()=>({phase:'devoir',doneAt:null,submittedAt:null,scores:{},history:[]});
const model=data=>data?.pdfAssessment||DEFAULT_PACK;
const fs=x=>String(x).replace('.',',');
const e=x=>String(x??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
const totalOf=(arr,f)=>arr.reduce((s,x)=>s+f(x),0);
const levels=c=>c.values||(c.max===.75?[0,.25,.5,.75]:c.max===.5?[0,.5]:c.max===2?[0,.5,1,2]:[0,.5,1]);
const val=(a,q,i)=>levels(q.criteria[i]).includes(a.scores?.[q.id]?.[i])?a.scores[q.id][i]:null;
const qValue=(a,q)=>q.criteria.every((_,i)=>val(a,q,i)!==null)?q.criteria.reduce((s,_,i)=>s+val(a,q,i),0):null;
function summary(state,data){
 const pack=model(data), a=state?.ev425?.assessment||defaults(), max=totalOf(pack.items,q=>q.points);
 const entries=pack.items.map((q,i)=>({id:q.id,number:i+1,title:q.title,topic:q.topic,lesson:q.lesson,skill:q.skill,value:qValue(a,q),max:q.points,
  criteria:q.criteria.map((c,k)=>({max:c.max,value:val(a,q,k)}))}));
 const items=window.EVIndicators?.forAssessment(pack,entries)||entries;
 const filled=items.filter(q=>q.value!==null).length,allFilled=filled===items.length,complete=allFilled&&Boolean(a.submittedAt);
 const old=state?.ev424?.assessment;
 const legacy=[...(old?.history||[]).map(h=>h.summary),old?.submittedAt?historical(state,data):null].filter(Boolean).map(h=>({total:h.total??null,max:20,submittedAt:h.submittedAt,complete:h.complete,version:'4.2.4',label:'Ancien contrôle hybride'}));
 return {phase:a.phase,total:complete?totalOf(items,q=>q.value):null,max,filled,count:items.length,allFilled,complete,doneAt:a.doneAt,submittedAt:complete?a.submittedAt:null,items,legacy,history:a.history||[]};
}
const trophy=(total,max)=>{const ratio=total/max; const [col,title]=ratio>=.8?['#a16a08','Coupe dorée']:ratio>=.6?['#566d90','Médaille d’argent']:ratio>=.5?['#a45629','Médaille de bronze']:['#205e9d','Cap sur la suite'];
 return '<figure class="evas-award"><svg viewBox="0 0 90 90" aria-hidden="true"><circle cx="45" cy="45" r="41" fill="'+col+'" opacity=".14"/>'+(ratio>=.8?'<path fill="'+col+'" d="M25 21h40v19a20 20 0 0 1-17 20v8h12v7H30v-7h12v-8a20 20 0 0 1-17-20z"/><path d="M26 27H16v6q0 17 13 17m35-23h10v6q0 17-13 17" stroke="'+col+'" stroke-width="4" fill="none"/>':ratio>=.5?'<path d="M25 18h14l13 22H37zM65 18H51L38 40h15z" fill="#253b61"/><circle cx="45" cy="55" r="20" fill="'+col+'"/><path d="m45 44 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fff"/>':'<path d="M20 68h14V53h14V39h13V25h13M64 25h10v10" fill="none" stroke="'+col+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/>')+'</svg><figcaption>'+title+'</figcaption></figure>';
};
function mount(root,{data,state,save,open,target}){
 const pack=model(data);
 const pdfs={sujet:pack.assets?.subject||'evaluer-grand-rive-sujet.pdf',corrige:pack.assets?.correction||'evaluer-grand-rive-corrige.pdf'};
 const apercu=pack.assets?.preview||'evaluer-grand-rive-apercu.png';
 state.ev425??={};
 let a=state.ev425.assessment??=defaults();
 let consultation=false, print=false;
 let printBusy=false;
 const persist=()=>save?.();
 const max=totalOf(pack.items,q=>q.points);
 const qs=(s)=>root.querySelector(s);
 const qsa=(s)=>[...root.querySelectorAll(s)];
 function switchTo(phase){a.phase=phase;consultation=false;print=false;persist();render(true);}
 function criteria(q){return '<ul>'+q.criteria.map(c=>'<li><strong>'+fs(c.max)+' pt</strong> · '+e(c.label)+(c.partial?' '+e(c.partial):'')+' 0 si absent ou faux.</li>').join('')+'</ul>';}
 function sheet(kind){
  const corr=kind==='corrige';
  const heading=corr?'Correction intégrale':'Sujet intégral';
  const blank=q=>q.nodes?'<figure class="evas-sheet-diagram"><figcaption>Schéma à compléter sur ta copie</figcaption><div>'+q.nodes.map(x=>'<span>'+e(x)+'</span>').join('')+'</div><p>Recopie les trois cases, puis trace, nomme et classe les quatre flèches.</p></figure>':'';
  const q=(q,i)=>'<section class="evas-sheet-q" data-sheet-id="'+e(q.id)+'"><h4 tabindex="-1">Question '+(i+1)+' · '+e(q.title)+' / '+q.points+'</h4><p>'+e(corr?q.answer:q.prompt)+'</p>'+(corr?((q.diagram?'<ul class="evas-sheet-solution">'+q.diagram.map(x=>'<li data-type="'+(x[3]==='Réel'?'real':'money')+'"><strong>'+e(x[0])+' → '+e(x[1])+'</strong> : '+e(x[2])+' ('+e(x[3])+')</li>').join('')+'</ul>':'')+'<h5>Attribution des points</h5>'+criteria(q)+(q.diagnostic?'<p><strong>Piège ou conseil : </strong>'+e(q.diagnostic)+'</p>':'')):blank(q))+'</section>';
  const chart=d=>d.chart?'<figure class="evas-sheet-chart"><figcaption>'+e(d.chart_title)+'</figcaption><ul>'+d.chart.map(([label,val])=>'<li><span>'+e(label)+'</span><div aria-hidden="true"><i style="width:'+100*val/Math.max(...d.chart.map(row=>row[1]))+'%"></i></div><b>'+e(val)+'</b></li>').join('')+'</ul></figure>':'';
  const table=d=>d.table?'<div class="evas-tablewrap"><table>'+(d.table_title?'<caption>'+e(d.table_title)+'</caption>':'')+'<thead><tr>'+d.table[0].map(x=>'<th scope="col">'+e(x)+'</th>').join('')+'</tr></thead><tbody>'+d.table.slice(1).map(r=>'<tr>'+r.map((x,j)=>j?'<td>'+e(x)+'</td>':'<th scope="row">'+e(x)+'</th>').join('')+'</tr>').join('')+'</tbody></table>'+(d.caption?'<p>'+e(d.caption)+'</p>':'')+'</div>':'';
  const doc=d=>'<div class="evas-sheet-doc"><small>'+e(d.kind||'Document')+(d.source?' · '+e(d.source):'')+'</small>'+(d.lead?'<p><strong>'+e(d.lead)+'</strong></p>':'')+(d.body?'<p>'+e(d.body)+'</p>':'')+(d.quotes?'<div class="evas-sheet-quotes">'+d.quotes.map(([who,quote])=>'<blockquote><strong>'+e(who)+'</strong><p>'+e(quote)+'</p></blockquote>').join('')+'</div>':'')+(d.context?'<p>'+e(d.context)+'</p>':'')+chart(d)+table(d)+'</div>';
  return '<section class="evas-card evas-sheet" aria-label="'+heading+'"><h3 tabindex="-1">'+heading+' · '+e(pack.title)+'</h3><div class="evas-actions"><a class="evas-btn" href="'+e(pdfs[kind])+'" target="_blank" rel="noopener">Ouvrir le PDF dans un nouvel onglet</a></div>'+(corr?'<p>Accepte toute formulation économiquement équivalente et applique les critères. Toutes les valeurs absentes ou erronées valent zéro sur leur critère.</p>':'<p>Fais le devoir sans aide ni cours. Écris sur une copie personnelle si tu n’imprimes pas le sujet. Détaille les calculs, donne les unités et justifie les réponses demandées. Cas et documents fictifs.</p>')+
   pack.documents.map(d=>'<article data-dossier="'+e(d.id)+'"><h4>Dossier '+e(d.id)+' · '+e(d.title)+'</h4>'+(corr?'':doc(d))+
   pack.items.map((v,i)=>v.group===d.id?q(v,i):'').join('')+'</article>').join('')+'</section>';
 }
 function links(kind){
  const nom=kind==='sujet'?'le devoir':'le corrigé';
  return '<div class="evas-actions"><button type="button" class="evas-btn" data-do="read" aria-expanded="'+consultation+'">'+(consultation?'Masquer l’aperçu intégral':'Consulter '+nom)+'</button><a class="evas-btn" href="'+e(pdfs[kind])+'" download>Télécharger '+(kind==='sujet'?'le PDF':'le corrigé PDF')+'</a><button type="button" class="evas-btn" data-do="print" aria-expanded="'+print+'">Imprimer '+nom+'</button></div>'+(print?'<p class="evas-print-note">Si la boîte d’impression ne s’ouvre pas, ouvre le PDF et utilise son icône d’impression. <a href="'+e(pdfs[kind])+'" target="_blank" rel="noopener">Ouvrir de nouveau le PDF</a>.</p>':'');
 }
 const stepData=[['devoir','Mon devoir'],['correction','Ma correction'],['auto','Mon autoévaluation']];
 function shell(body){
  const steps=stepData.map(([id,label],i)=>'<button type="button" class="evas-step'+(a.phase===id||a.phase==='bilan'&&id==='auto'?' active':'')+'" data-step="'+id+'" '+(a.phase===id||a.phase==='bilan'&&id==='auto'?'aria-current="step" ':'')+(!a.doneAt&&i?'disabled ':'')+'><span aria-hidden="true">'+(i+1)+'</span>'+label+'</button>').join('');
  root.innerHTML='<section class="evas"><header class="evas-hero"><div><p>ÉDUVISION <span aria-hidden="true">/</span> CHAPITRE 03</p><h2 tabindex="-1" class="evas-title">Évaluer</h2><p class="evas-topic">'+e(pack.chapterTitle||'Les échanges économiques')+'</p></div><div class="evas-hero-label">CONTRÔLE DE FIN DE CHAPITRE</div></header><nav class="evas-steps" aria-label="Étapes du devoir">'+steps+'</nav>'+body+'</section>';
 }
 function grad(sc){
  const graded=pack.items.map((q,i)=>{
   const items=q.criteria.map((c,j)=>{
    const v=val(a,q,j);
    return '<label class="evas-crit"><span><strong>'+e(c.label)+'</strong><small>'+(c.partial?e(c.partial)+' ':'')+'0 si absent ou faux.</small></span><select data-i="'+i+'" data-j="'+j+'" aria-label="Question '+(i+1)+', critère '+(j+1)+' : points obtenus"><option value="">Non renseigné</option>'+levels(c).map(n=>'<option value="'+n+'" '+(n===v?'selected ':'')+'>'+fs(n)+' / '+fs(c.max)+' pt</option>').join('')+'</select></label>';
   }).join('');
   return '<fieldset class="evas-grade"><legend>Q'+(i+1)+' · '+e(q.title)+' <strong>/ '+q.points+' pts</strong></legend><p>'+e(q.skill)+' <span class="evas-q-points" data-qscore="'+i+'">'+(sc.items[i].value===null?'Non renseignée':fs(sc.items[i].value)+' / '+q.points)+'</span></p>'+items+'</fieldset>';
  }).join('');
  return '<section class="evas-card"><h3 tabindex="-1">Mon autoévaluation</h3><p>Compare ta copie au corrigé et choisis les points que tu t’attribues. Une question non renseignée n’est pas notée zéro. Le résultat apparaît seulement après avoir rempli et validé toute la grille.</p><div class="evas-progress"><strong data-status role="status">'+sc.filled+' / '+sc.count+' questions renseignées</strong><progress max="'+sc.count+'" value="'+sc.filled+'" aria-label="Grille renseignée"></progress></div>'+graded+'<div class="evas-actions"><button type="button" class="evas-btn" data-step="correction">Revoir le corrigé</button><button type="button" class="evas-btn primary" data-do="save" '+(sc.allFilled?'':'disabled')+'>Valider mon autoévaluation</button></div></section>';
 }
 function bilan(sc){
  const sections=[
   ['yes','Points forts déclarés','Bien maîtrisé selon mon autoévaluation (80 % et plus).'],
   ['doing','À consolider','Acquis en partie : de 50 % à moins de 80 %.'],
   ['review','À retravailler en priorité','Résultat inférieur à 50 % pour cette compétence.'],
   ['none','Non évaluées','Aucun résultat disponible.']
  ];
  const block=(level,title,description)=>{
   const matches=sc.items.filter(x=>(x.level||'none')===level);
   return '<section class="evas-mastery" data-level="'+level+'"><h4>'+title+'</h4><p>'+description+'</p>'+
    (matches.length?'<ul>'+matches.map(x=>'<li><div><strong>'+e(x.skill)+'</strong><span>Question '+x.number+' · '+(x.value===null?'Non évaluée':fs(x.value)+' / '+fs(x.max)+' pts')+'</span></div>'+
     (level==='doing'||level==='review'?'<button type="button" class="evas-btn" data-revise="'+x.lesson+'">Revoir la mini-leçon '+x.lesson+'</button>':'')+'</li>').join('')+'</ul>':'<p class="evas-mastery-empty">Aucune compétence à ce niveau pour cet essai.</p>')+'</section>';
  };
  const archives=[...sc.history.map(h=>({...h,label:'Devoir autoévalué'})),...sc.legacy];
  return '<section class="evas-card evas-instructions"><h3 tabindex="-1">Mon bilan d’autoévaluation</h3><div class="evas-bilan-award">'+trophy(sc.total,sc.max)+'<div class="evas-eval-total"><strong>'+fs(sc.total)+' / '+sc.max+'</strong><p>Note autoévaluée, non vérifiée par un enseignant ni par une intelligence artificielle.</p></div></div><p class="evas-threshold-note">Les niveaux se fondent sur les points déclarés aux critères de chaque compétence, pas sur ta note globale.</p><div class="evas-mastery-grid">'+sections.map(x=>block(...x)).join('')+'</div><div class="evas-actions"><button type="button" class="evas-btn" data-do="edit">Modifier mes points</button><button type="button" class="evas-btn outline" data-do="restart">Nouvelle tentative</button></div>'+(archives.length?'<details><summary>Historique des évaluations</summary><ul>'+archives.map(x=>'<li>'+e(x.label)+' : '+(x.total===null?'non terminé':fs(x.total)+' / '+x.max)+'</li>').join('')+'</ul></details>':'')+'</section>';
 }
 function render(focus=false){
  const sc=summary(state,data);
  if(a.phase==='correction'&&a.doneAt){
   shell('<section class="evas-card evas-instructions"><span class="evas-tag">Corrigé et barème</span><h3 tabindex="-1">Ma correction</h3><p>Relis ton travail, compare-le à la réponse attendue et repère les points gagnés ou manquants pour chaque critère.</p>'+links('corrige')+'<button type="button" class="evas-btn primary" data-step="auto">Renseigner mon autoévaluation</button></section>'+(consultation?sheet('corrige'):''));
  }else if(a.phase==='auto'&&a.doneAt){if(sc.complete){a.phase='bilan';shell(bilan(sc));}else shell(grad(sc));}
  else if(a.phase==='bilan'&&sc.complete){shell(bilan(sc));}
  else{
   a.phase='devoir';
   shell('<section class="evas-card evas-intro"><div class="evas-intro-main"><span class="evas-tag">Devoir de chapitre · Cas fictif</span><h3 tabindex="-1">'+e(pack.title)+'</h3><p>'+e(pack.chapterTitle||'Les échanges économiques • Première STMG')+'</p><div class="evas-kpis"><div><strong>'+max+' pts</strong><span>barème total</span></div><div><strong>'+e(pack.duration)+'</strong><span>durée conseillée</span></div><div><strong>'+pack.items.length+'</strong><span>questions progressives</span></div></div><p>Place-toi dans les conditions d’un devoir : travaille seul, sans aide ni cours, sur le sujet imprimé ou sur ta copie personnelle. Ouvre le corrigé une fois ton devoir terminé.</p>'+links('sujet')+'<button type="button" class="evas-btn primary" data-do="done">J’ai terminé mon devoir</button></div><figure class="evas-preview"><img src="'+e(apercu)+'" alt="Aperçu de la première page du devoir" width="707" height="1000"><figcaption>Aperçu de la première page</figcaption></figure></section>'+(consultation?sheet('sujet'):''));
  }
  qsa('[data-step]').forEach(x=>x.onclick=()=>switchTo(x.dataset.step));
  const on=(cmd,fn)=>{const b=qs('[data-do="'+cmd+'"]');if(b)b.onclick=fn;};
  on('read',()=>{consultation=!consultation;render();if(consultation){const h=qs('.evas-sheet h3');h?.focus({preventScroll:true});h?.scrollIntoView({block:'start'});}else qs('[data-do="read"]')?.focus();});
  on('print',async()=>{
   if(printBusy)return;
   const k=a.phase==='correction'?'corrige':'sujet';
   const files=pack.assets?.print?.[k];
   print=true;render();qs('[data-do="print"]')?.focus();
   if(!files?.length){window.open(pdfs[k],'_blank','noopener');return;}
   printBusy=true;
   const layer=document.createElement('div');layer.className='evas-print-layer';layer.setAttribute('aria-hidden','true');
   document.querySelectorAll('.evas-print-layer').forEach(el=>el.remove());
   const remove=()=>{layer.remove();document.body.classList.remove('evas-printing');printBusy=false;};
   document.body.append(layer);
   try{
    await Promise.all(files.map(src=>new Promise((resolve,reject)=>{
     const img=document.createElement('img');img.alt='';img.onload=resolve;img.onerror=reject;layer.append(img);img.src=src;
    })));
    document.body.classList.add('evas-printing');
    window.addEventListener('afterprint',remove,{once:true});
    window.print();
   }catch{remove();}
  });
  on('done',()=>{a.doneAt??=new Date().toISOString();switchTo('correction');});
  on('edit',()=>{a.submittedAt=null;switchTo('auto');});
  on('save',()=>{if(!summary(state,data).allFilled)return;a.submittedAt=new Date().toISOString();switchTo('bilan');});
  on('restart',()=>{
   if(!window.confirm('Enregistrer ce bilan dans l’historique puis commencer un nouveau devoir ?'))return;
   state.ev425.assessment=a={...defaults(),history:[...a.history,{total:sc.total,max:sc.max,submittedAt:sc.submittedAt,version:'4.2.6',items:sc.items}]};persist();render(true);
  });
  qsa('select[data-i]').forEach(x=>x.addEventListener('change',()=>{
   const q=pack.items[Number(x.dataset.i)], j=Number(x.dataset.j), raw=x.value, n=Number(raw);
   a.scores[q.id]??={};
   if(raw!==''&&levels(q.criteria[j]).includes(n))a.scores[q.id][j]=n;else delete a.scores[q.id][j];
   persist();
   const s=summary(state,data), qv=s.items[Number(x.dataset.i)];
   qs('[data-qscore="'+x.dataset.i+'"]').textContent=qv.value===null?'Non renseignée':fs(qv.value)+' / '+qv.max;
   qs('[data-status]').textContent=s.filled+' / '+s.count+' questions renseignées';qs('progress').value=s.filled;qs('[data-do="save"]').disabled=!s.allFilled;
  }));
  qsa('[data-revise]').forEach(b=>b.onclick=()=>{const n=Number(b.dataset.revise);open?.('comprendre',{lesson:n,id:'ECO-C03-M1-'+String(n).padStart(2,'0')});});
  if(focus){const h=qs('h3[tabindex="-1"]')||qs('h2[tabindex="-1"]');h?.focus({preventScroll:true});qs('.evas')?.scrollIntoView({block:'start',behavior:'instant'});}
 }
 const targetId=typeof target==='string'&&target.startsWith('question:')?target.slice(9):null;
 if(a.doneAt&&pack.items.some(q=>q.id===targetId)){a.phase='correction';consultation=true;persist();}
 render();
 if(consultation&&targetId){const h=qsa('[data-sheet-id]').find(el=>el.dataset.sheetId===targetId)?.querySelector('h4');h?.focus({preventScroll:true});h?.scrollIntoView({block:'start'});}
}
window.EVAssessment={mount,summary,model};
})();
