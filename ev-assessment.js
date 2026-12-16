/* ÉduVision — contrôle autonome, barème explicite et données séparées. */
(() => {
 'use strict';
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
 function trophy(total){
  const [col,title]=total>=16?['#c98a1f','Coupe dorée']:total>=12?['#758baa','Médaille d’argent']:total>=10?['#a85b32','Médaille de bronze']:['#386c9f','Cap sur la suite'];
  return '<figure class="evas-award"><svg viewBox="0 0 90 90" aria-hidden="true" focusable="false"><circle cx="45" cy="45" r="41" fill="'+col+'" opacity=".14"/>'+
   (total>=16?'<path fill="'+col+'" d="M25 21h40v19a20 20 0 0 1-17 20v8h12v7H30v-7h12v-8a20 20 0 0 1-17-20z"/><path d="M26 27H16v6q0 17 13 17m35-23h10v6q0 17-13 17" stroke="'+col+'" stroke-width="4" fill="none"/>':
   total>=10?'<path d="M25 18h14l13 22H37zM65 18H51L38 40h15z" fill="#253b61"/><circle cx="45" cy="55" r="20" fill="'+col+'"/><path d="m45 44 3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="#fff"/>':'<path d="M20 68h14V53h14V39h13V25h13M64 25h10v10" fill="none" stroke="'+col+'" stroke-linecap="round" stroke-linejoin="round" stroke-width="5"/>')+
   '</svg><figcaption>'+title+'</figcaption></figure>';
 }
 function mount(root,{data,state,save,open}){
  const pack=model(data||((typeof c03!=='undefined')?c03:null));
  if(!pack){root.innerHTML='<p>Aucun contrôle disponible pour ce chapitre.</p>';return;}
  state.ev424??={};
  let a=state.ev424.assessment??=defaults();
  const items=pack.items, auto=items.filter(q=>!delta(q)), manual=items.filter(delta);
  const count=items.length;
  const persist=()=>save?.();
  let activeRec=null, speechChecked=false, speechCleanup=null;
  const speech=window.SpeechRecognition||window.webkitSpeechRecognition;
  let speechFeature=false;
  try {speechFeature=Boolean(speech&&typeof speech.available==='function'&&'processLocally' in new speech());}catch{}
  const supportedText=speechFeature?'Dictée locale, si le français est déjà installé sur cet appareil.':'Dictée locale indisponible sur ce navigateur. Tu peux toujours écrire.';
  const answered=q=>{
   const value=a.answers[q.id];
   return q.type==='match'?q.pairs.every((_,j)=>Boolean(value?.[j])):value!==undefined&&value!==null&&String(value).trim()!=='';
  };
  function formatAnswer(q){
   const v=a.answers[q.id]; if(q.type==='match')return q.pairs.map((p,j)=>p.text+' → '+(v?.[j]||'non associé')).join('\n');
   return answered(q)?(q.type==='qcm'?q.options[Number(v)]:v):'Sans réponse.';
  }
  function shell(body){
   root.innerHTML='<section class="evas"><header class="evas-hero"><div><p>ÉDUVISION <span aria-hidden="true">/</span> CHAPITRE 03</p><h2 tabindex="-1" class="evas-title">Évaluer</h2><p class="evas-topic">Les échanges économiques</p></div><div class="evas-hero-label">CONTRÔLE DE FIN DE CHAPITRE</div></header>'+body+'</section>';
  }
  const doc=q=>q.doc===null?'':'<aside class="evas-doc"><h3>'+e(pack.documents[q.doc].titre)+'</h3>'+pack.documents[q.doc].texte.split('\n\n').map(s=>'<p>'+e(s)+'</p>').join('')+'</aside>';
  function confirm(name,msg,button){
   const d=root.querySelector('dialog'); d.querySelector('h3').textContent=name;
   d.querySelector('p').textContent=msg; d.querySelector('[data-action="confirm"]').textContent=button;d.showModal();
  }
  const dialog='<dialog aria-labelledby="evas-confirm-title" class="evas-dialog"><h3 id="evas-confirm-title"></h3><p></p><div class="evas-actions"><button type="button" class="evas-btn" data-action="cancel" autofocus>Annuler</button><button type="button" class="evas-btn primary" data-action="confirm"></button></div></dialog>';
  function action(name,fn){root.querySelector('[data-action="'+name+'"]')?.addEventListener('click',fn);}
  function render(focus=false){
   if(activeRec){try{activeRec.abort();}catch{} activeRec=null;}
   speechCleanup?.();
   if(a.phase==='intro'){
    shell('<div class="evas-card evas-instructions"><span class="evas-tag">Dossier fictif</span><h3>'+e(pack.title)+'</h3><p>Travaille seul, sans aide ni corrigé. Tu pourras revenir à chaque question et reprendre ton contrôle sur cet appareil.</p><div class="evas-kpis"><div><strong>20 pts</strong><span>8 vérifiés + 12 autoévalués</span></div><div><strong>'+count+'</strong><span>questions progressives</span></div><div><strong>'+pack.duration+'</strong><span>durée conseillée, sans minuteur</span></div></div><p>Les réponses corrigées ne sont affichées qu’après la remise. Les réponses rédigées sont comparées à un modèle avec un barème : aucun logiciel ne leur attribue de points.</p><p class="evas-note">Les noms et les données de Grand-Rive sont fictifs.</p><button class="evas-btn primary" type="button" data-action="start">Commencer le contrôle</button></div>');
    action('start',()=>{a.phase='draft';persist();render(true);});
   }else if(a.phase==='draft'){
    a.pos=Math.max(0,Math.min(count-1,Number(a.pos)||0));
    const q=items[a.pos], val=a.answers[q.id], placed=items.filter(answered).length;
    const input= q.type==='match'
     ?'<div class="evas-match">'+q.pairs.map((pair,j)=>'<label>'+e(pair.text)+'<select data-answer-part="'+j+'"><option value="">Choisis une nature</option>'+q.options.map(o=>'<option '+(o===val?.[j]?'selected ':'')+'value="'+e(o)+'">'+e(o)+'</option>').join('')+'</select></label>').join('')+'</div>'
     :q.type==='qcm'?'<fieldset class="evas-choice"><legend class="evas-sr">Sélectionne ta réponse</legend>'+q.options.map((o,i)=>'<label><input type="radio" name="evas-answer" data-answer value="'+i+'" '+(String(val)===String(i)?'checked':'')+'><span>'+e(o)+'</span></label>').join('')+'</fieldset>'
     :q.type==='nombre'?'<label class="evas-num">Ta réponse <span><input type="text" inputmode="decimal" autocomplete="off" data-answer value="'+e(val)+'"> '+e(q.unit)+'</span></label>'
     :'<label class="evas-free">Ta réponse écrite<textarea rows="7" data-answer>'+e(val)+'</textarea></label><div class="evas-speech">'+(speechFeature?'<button class="evas-btn" type="button" data-action="speech" aria-describedby="evas-speech-note">Dicter localement</button>':'')+'<small id="evas-speech-note">'+supportedText+'</small><p class="evas-speech-status" role="status"></p></div>';
    shell('<nav class="evas-progress" aria-label="Questions du contrôle"><strong>Question '+(a.pos+1)+' sur '+count+'</strong><progress data-progress max="'+count+'" value="'+placed+'" aria-label="Questions renseignées"></progress><span data-count>'+placed+'/'+count+' renseignées</span></nav><div class="evas-card evas-question"><p class="evas-meta"><span>'+MODES[q.level]+'</span><span>'+q.points+' pt'+(q.points===1?'':'s')+'</span></p><h3 tabindex="-1">'+e(q.prompt)+'</h3>'+doc(q)+input+'</div><div class="evas-actions evas-nav">'+(a.pos?'<button class="evas-btn" type="button" data-action="prev">← Précédent</button>':'')+(a.pos<count-1?'<button class="evas-btn primary" type="button" data-action="next">Suivant →</button>':'')+'<button class="evas-btn outline" type="button" data-action="submit">Remettre ma copie</button></div>'+dialog);
    function saveVal(){
     const p=items.filter(answered).length;root.querySelector('[data-progress]').value=p;root.querySelector('[data-count]').textContent=p+'/'+count+' renseignées';persist();
    }
    const inp=root.querySelectorAll('[data-answer],[data-answer-part]');
    inp.forEach(x=>x.addEventListener((x.type==='radio'||x.tagName==='SELECT')?'change':'input',()=>{
     const j=x.dataset.answerPart;
     if(j!==undefined){a.answers[q.id]??={};a.answers[q.id][j]=x.value;}
     else a.answers[q.id]=x.value;
     saveVal();
    }));
    action('prev',()=>{a.pos--;persist();render(true);});
    action('next',()=>{a.pos++;persist();render(true);});
    action('submit',()=>{
     const pending=count-items.filter(answered).length;
     confirm('Remettre définitivement ta copie ?', (pending?pending+' question(s) sans réponse complète. ':'')+'Tu pourras consulter la correction, mais plus modifier tes réponses.','Confirmer la remise');
    });
    action('confirm',()=>{a.submittedAt=new Date().toISOString();a.phase='correction';a.pos=0;persist();render(true);});
    action('cancel',()=>root.querySelector('dialog').close());
    action('speech',async()=>{
     const stat=root.querySelector('.evas-speech-status'), btn=root.querySelector('[data-action="speech"]'), field=root.querySelector('textarea');
     if(activeRec){try{activeRec.stop();}catch{}return;}
     if(speechChecked)return;
     speechChecked=true;btn.disabled=true;stat.textContent='Vérification de la dictée locale…';
     try{
      const available=await speech.available({langs:['fr-FR'],processLocally:true});
      if(!root.isConnected||!root.contains(stat)||document.hidden)return;
      if(available!=='available'){stat.textContent='La dictée locale en français n’est pas installée ou disponible. Tu peux continuer par écrit.';return;}
      const rec=new speech(); rec.processLocally=true;
      if(rec.processLocally!==true)throw new Error('Canal local non confirmé');
      rec.lang='fr-FR';rec.interimResults=false;rec.continuous=false;
      rec.onstart=()=>{stat.textContent='Micro actif. Dicte une phrase.';btn.textContent='Arrêter la dictée';btn.disabled=false;};
      rec.onresult=evt=>{
       if(!root.isConnected||!root.contains(field))return;
       const s=Array.from(evt.results).filter(x=>x.isFinal).map(x=>x[0].transcript).join(' ').trim();
       if(s){field.value+=(field.value.trim()?' ':'')+s;field.dispatchEvent(new Event('input',{bubbles:true}));stat.textContent='Relis et corrige la transcription avant de remettre ta copie.';field.focus();}
      };
      rec.onerror=()=>{stat.textContent='Dictée indisponible ou micro refusé. Continue par écrit.';};
      const end=()=>{if(activeRec===rec)activeRec=null;btn.textContent='Dicter localement';btn.disabled=false;cleanup();};
      rec.onend=end;
      const abort=()=>{try{rec.abort();}catch{}end();};
      const onHide=()=>{if(document.hidden)abort();};
      const observer=new MutationObserver(()=>{if(!root.isConnected||!root.contains(field))abort();});
      observer.observe(document.documentElement,{childList:true,subtree:true});
      document.addEventListener('visibilitychange',onHide);
      window.addEventListener('pagehide',abort);
      const cleanup=()=>{observer.disconnect();document.removeEventListener('visibilitychange',onHide);window.removeEventListener('pagehide',abort);if(speechCleanup===cleanup)speechCleanup=null;};
      speechCleanup=cleanup;
      activeRec=rec;rec.start();
     }catch{activeRec=null;speechCleanup?.();stat.textContent='La dictée locale n’est pas utilisable sur cet appareil. Continue par écrit.';}
     finally{speechChecked=false;if(!activeRec)btn.disabled=false;}
    });
   }else if(a.phase==='correction'){
    const q=items[a.pos]||items[0], free=delta(q);const checked=manual.reduce((n,x)=>n+manualScore(a,x).filter(v=>v!==undefined).length,0), all=sum(manual,x=>x.criteria.length);
    let controls='';
    if(free){
     const picks=a.scores[q.id]||{};
     controls='<section class="evas-rubric"><h4>Barème guidé · '+q.points+' points</h4><p>Accepte toute formulation économiquement équivalente. Pour chaque critère, choisis toi-même les points qui correspondent à ta réponse.</p>'+q.criteria.map((c,i)=>'<fieldset><legend>'+e(c.label)+' <small>/ '+fmt(c.levels.at(-1).v)+'</small></legend><div>'+c.levels.map(l=>'<label><input type="radio" name="evas-c'+i+'" data-criterion="'+i+'" value="'+l.v+'" '+(String(l.v)===picks[i]?'checked':'')+'><span><b>'+fmt(l.v)+' pt'+(l.v>=2?'s':'')+'</b> '+e(l.help)+'</span></label>').join('')+'</div></fieldset>').join('')+'</section>';
    }
    shell('<nav class="evas-progress" aria-label="Progression de la correction"><strong>Correction '+(a.pos+1)+' sur '+count+'</strong><progress data-progress max="'+all+'" value="'+checked+'" aria-label="Critères autoévalués"></progress><span data-count>'+checked+'/'+all+' critères renseignés</span></nav><article class="evas-card evas-question"><p class="evas-meta"><span>'+(free?'Autoévaluation guidée':'Correction automatique')+'</span><span>'+(free?' / '+q.points:fmt(objectiveScore(a,q))+' / '+q.points)+' pts</span></p><h3 tabindex="-1">'+e(q.prompt)+'</h3><div class="evas-compare"><section><h4>Ta réponse</h4><p>'+e(formatAnswer(q))+'</p></section><section><h4>Correction modèle</h4><p>'+e(q.answer)+'</p><p>'+e(q.explanation)+'</p></section></div>'+controls+'</article><div class="evas-actions evas-nav">'+(a.pos?'<button class="evas-btn" type="button" data-action="prev">← Précédent</button>':'')+(a.pos<count-1?'<button class="evas-btn primary" type="button" data-action="next">Correction suivante →</button>':'')+'<button class="evas-btn outline" type="button" data-action="result">Voir mon bilan</button></div>');
    root.querySelectorAll('[data-criterion]').forEach(x=>x.addEventListener('change',()=>{
     a.scores[q.id]??={};a.scores[q.id][x.dataset.criterion]=x.value;
     const n=manual.reduce((n,i)=>n+manualScore(a,i).filter(v=>v!==undefined).length,0);
     root.querySelector('[data-progress]').value=n;root.querySelector('[data-count]').textContent=n+'/'+all+' critères renseignés';persist();
    }));
    action('prev',()=>{a.pos--;persist();render(true);});
    action('next',()=>{a.pos++;persist();render(true);});
    action('result',()=>{a.phase='bilan';persist();render(true);});
   }else if(a.phase==='bilan'){
    const sc=summary(state,data);
    const viewed=manual.filter(x=>manualScore(a,x).every(v=>v!==undefined));
    const passes=[...auto.filter(x=>objectiveScore(a,x)===x.points),...viewed.filter(x=>sum(manualScore(a,x),v=>v)===x.points)];
    const fails=[...auto.filter(x=>objectiveScore(a,x)<x.points),...viewed.filter(x=>sum(manualScore(a,x),v=>v)<x.points)];
    const pct=sc.total??0;
    const msg=pct>=16?'Tes points sont solides sur cet essai. Reviens sur une notion moins sûre pour la consolider.':pct>=10?'Tu as des bases sur lesquelles t’appuyer. Choisis une notion à retravailler.':'Appuie-toi sur les corrections pour reprendre une notion à la fois.';
    const remed=fails.length?'<ul class="evas-remed">'+fails.map(q=>'<li><span>'+e(q.topic)+'</span><button type="button" class="evas-btn" data-revise="'+q.lesson+'">Revoir la mini-leçon</button></li>').join('')+'</ul>':'<p>Aucun point à revoir n’a été identifié dans les réponses corrigées.</p>';
    shell('<article class="evas-card evas-instructions"><span class="evas-tag">Copie remise</span><h3 tabindex="-1">Bilan de ton contrôle</h3><div class="evas-kpis"><div><strong>'+fmt(sc.objective)+'/'+sc.objectiveMax+'</strong><span>correction automatique</span></div><div><strong>'+(sc.complete?fmt(sc.self)+'/'+sc.selfMax:'En cours')+'</strong><span>points autoattribués</span></div><div><strong>'+(sc.complete?fmt(sc.total)+'/20':'À compléter')+'</strong><span>résultat indicatif</span></div></div>'+(sc.complete?'<div class="evas-bilan-award">'+trophy(sc.total)+'<p>'+msg+' Ce résultat associe un score vérifié à des points que tu t’es attribués, ce n’est pas une note entièrement vérifiée.</p></div>':'<p>Le résultat sur 20 s’affichera lorsqu’aucun critère d’autoévaluation ne restera vide.</p>')+'<div class="evas-compare"><section><h4>Points forts</h4>'+(passes.length?'<ul>'+passes.map(q=>'<li>'+e(q.topic)+(delta(q)?' (autoévalué)':'')+'</li>').join('')+'</ul>':'<p>Aucun point fort identifié à ce stade.</p>')+'</section><section><h4>Notions à retravailler</h4>'+remed+'</section></div><div class="evas-actions"><button class="evas-btn primary" type="button" data-action="back">Retour à la correction</button><button class="evas-btn outline" type="button" data-action="restart">Nouvelle tentative</button></div></article>'+dialog);
    root.querySelectorAll('[data-revise]').forEach(b=>b.onclick=()=>{
     const n=Number(b.dataset.revise);
     open?.('comprendre',{lesson:n,id:'ECO-C03-M1-'+String(n).padStart(2,'0')});
    });
    action('back',()=>{a.phase='correction';persist();render(true);});
    action('restart',()=>confirm('Commencer un nouvel essai ?','Le bilan de cet essai restera enregistré sur cet appareil. Le nouvel essai ne reprendra pas tes réponses.','Commencer un nouvel essai'));
    action('cancel',()=>root.querySelector('dialog').close());
    action('confirm',()=>{const {history,...archived}=a;state.ev424.assessment=a={...defaults(),history:[...(history||[]),{...archived,summary:sc}]};persist();render(true);});
   }
   if(focus){const heading=root.querySelector('h3[tabindex="-1"],h2[tabindex="-1"]');heading?.focus({preventScroll:true});root.querySelector('.evas')?.scrollIntoView({block:'start',behavior:'instant'});}
  }
  render();
 }
 window.EVAssessment={mount,summary,model};
})();
