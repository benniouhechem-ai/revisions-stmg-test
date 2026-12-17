(() => {
  'use strict';
  const base = {
    id:'c03-velotech', title:'Vélotech : se spécialiser et échanger',
    context:[
      'Vélotech est une entreprise fictive implantée à Mulhouse. Elle conçoit ses modèles et assemble les vélos en France. Elle achète ses cadres en aluminium au Portugal, ses batteries en Corée du Sud, ses moteurs en Allemagne et ses roues en Italie. Elle vend ses vélos notamment en France et en Belgique.',
      'L’entreprise choisit de concentrer ses équipes sur la conception, l’assemblage et le contrôle de la qualité. Si elle fabriquait toutes les pièces elle-même, elle devrait disposer d’équipements spécialisés, former ses salariés et répartir son temps entre davantage d’activités. Miser sur des fournisseurs spécialisés lui permet de se concentrer sur ce qu’elle sait faire, mais l’oblige aussi à coordonner les livraisons.',
      'La direction cherche à réduire le coût de fabrication et à produire davantage sans négliger la qualité. Les délais de livraison et la compatibilité des pièces restent importants : une batterie livrée en retard peut ralentir la production même si le reste est prêt. Le tableau compare deux périodes ; d’autres facteurs, comme l’organisation du travail, peuvent aussi expliquer les évolutions.'
    ],
    document:{title:'Évolution des indicateurs de Vélotech', note:'Données fictives à visée pédagogique. Le tableau compare deux périodes ; il n’isole pas l’effet de la spécialisation.', headers:['Indicateur','Avant (N−1)','Après (N)'],rows:[['Coût unitaire d’un vélo','1 000 €','900 €'],['Production annuelle','4 000 vélos','5 000 vélos'],['Productivité annuelle par salarié','40 vélos','50 vélos']]},
    problem:'Pourquoi la spécialisation de Vélotech favorise-t-elle les échanges économiques ?',
    models:[
      'En se spécialisant dans la conception et l’assemblage des vélos, Vélotech multiplie ses échanges avec d’autres entreprises.',
      'Vélotech concentre ses ressources et son savoir-faire sur certaines tâches. Elle ne fabrique pas toutes les pièces nécessaires : elle doit donc acheter les composants à des fournisseurs spécialisés. En retour, elle vend le produit assemblé sur plusieurs marchés. La spécialisation crée ainsi une interdépendance entre les producteurs et favorise les échanges de biens entre pays.',
      'Vélotech achète par exemple des cadres au Portugal et des batteries en Corée du Sud, puis vend des vélos assemblés en France et en Belgique. Sa production passe de 4 000 à 5 000 vélos. Cette hausse accompagne la spécialisation sans prouver qu’elle en est l’unique cause.'
    ],
    criteria:[
      'Mon affirmation répond directement à la question et établit le lien entre spécialisation et échanges.',
      'Mon explication montre le mécanisme : Vélotech concentre ses ressources sur ce qu’elle fait, puis échange pour obtenir les composants qu’elle ne produit pas.',
      'Mon illustration est précise et adaptée : une pièce, un pays ou un chiffre expliqué. Je peux proposer un autre exemple pertinent.'
    ]
  };
  const labels=['Affirmer','Expliquer','Illustrer'];
  const prompts=['Formule une idée qui répond directement à la problématique.','Développe et justifie ton affirmation en mobilisant les notions économiques du cours ou tes connaissances.','Appuie ton explication sur un exemple concret tiré du dossier ou de tes connaissances.'];
  const esc=s=>String(s??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const range=[0,1,2], letter=i=>labels[i][0];
  const badge=i=>`<span aria-hidden="true" class="evr-badge evr-${i}">${letter(i)}</span>`;
  function mount(root,{data={},state={},save=()=>{},open=()=>{},legacyOpen}={}){
    const lesson=data?.atelierAEI||base;
    const bag=((state.ev424 ||= {}).reason ||= {drafts:{}});
    bag.drafts ||= {};
    const rec=(bag.drafts[lesson.id] ||= {text:['','',''],levels:['','',''],screen:'draft'});
    bag.seen=true; save();
    const nav=()=>`<header class="evr-top"><div><p>CHAPITRE 3 · LES ÉCHANGES ÉCONOMIQUES</p><h2 tabindex="-1">${rec.screen==='draft'?'Raisonner':'Comparer et améliorer'}</h2><span>${esc(lesson.title)}</span></div><div class="evr-top-actions"></div></header>`;
    const dossier=()=>`<aside class="evr-doc" aria-label="Dossier documentaire">
      <section><h3>Contexte</h3>${lesson.context.map(s=>`<p>${esc(s)}</p>`).join('')}</section>
      <section class="evr-table"><h3>Document · ${esc(lesson.document.title)}</h3><div><table aria-label="${esc(lesson.document.title)}"><thead><tr>${lesson.document.headers.map(s=>`<th scope="col">${esc(s)}</th>`).join('')}</tr></thead><tbody>${lesson.document.rows.map(row=>`<tr><th scope="row">${esc(row[0])}</th>${row.slice(1).map(s=>`<td>${esc(s)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="evr-note">${esc(lesson.document.note)}</p></section>
    </aside>`;
    const problem=()=>`<section class="evr-problem" aria-labelledby="evr-problem-label"><h3 id="evr-problem-label">Problématique</h3><p>${esc(lesson.problem)}</p></section>`;
    const preview=()=>`<section class="evr-method" aria-label="Méthode AEI"><h3>Méthode AEI</h3><ol>${range.map(i=>`<li>${badge(i)}<strong>${labels[i]}</strong></li>`).join('')}</ol></section>`;
    const form=()=>`<div class="evr-grid">${dossier()}<form class="evr-form">${preview()}
      ${range.map(i=>`<div class="evr-field evr-tone-${i}"><label for="evr-field-${i}">${badge(i)}<span><strong>${labels[i]}</strong><br><span id="evr-instr-${i}">${prompts[i]}</span></span></label><textarea rows="${[3,8,5][i]}" id="evr-field-${i}" aria-describedby="evr-instr-${i}" data-evr-text="${i}">${esc(rec.text[i])}</textarea></div>`).join('')}
      <p class="evr-message" role="status">Brouillon enregistré sur cet appareil.</p>
      <div class="evr-actions"><button type="button" class="evr-soft" data-evr="model">Voir la correction modèle</button><button type="button" class="evr-soft" data-evr="reset">Effacer mes réponses</button><button type="submit" class="evr-primary">Valider et passer à la correction →</button></div>
      <div hidden class="evr-confirm" role="group" aria-label="Confirmer l’effacement"><p>Effacer la rédaction et la grille de cette activité ?</p><button type="button" class="evr-soft" data-evr="cancel">Annuler</button> <button type="button" class="evr-primary" data-evr="erase">Oui, effacer</button></div>
    </form></div>`;
    const correction=()=>`<section class="evr-review"><p class="evr-note">${rec.screen==='model'?'Consulte le modèle puis reviens à ton brouillon.':'Compare tes réponses au modèle, puis repère ce que tu peux améliorer.'} La grille est déclarative : aucune note n’est attribuée par l’application.</p>
    <div class="evr-review-grid"><article><h3>Mon argumentation</h3>${range.map(i=>`<h4>${badge(i)} ${labels[i]}</h4><p class="evr-answer">${esc(rec.text[i])||'Pas encore rédigé.'}</p>`).join('')}</article><article><h3>Proposition de correction</h3>${range.map(i=>`<h4>${badge(i)} ${labels[i]}</h4><p>${esc(lesson.models[i])}</p>`).join('')}</article></div>
    <article class="evr-criteria"><h3>Éléments attendus et autoévaluation</h3>${range.map(i=>`<label class="evr-criterion"><span><strong>${labels[i]}.</strong> ${esc(lesson.criteria[i])}</span><select data-evr-level="${i}"><option value="">Choisis un niveau</option>${['Satisfaisant','Partiellement réussi','À travailler'].map((s,j)=>`<option value="${j}" ${rec.levels[i]===String(j)?'selected':''}>${s}</option>`).join('')}</select></label>`).join('')}<p role="status" class="evr-level-status"></p></article>
    <div class="evr-actions"><button type="button" class="evr-primary" data-evr="edit">← Revenir à ma rédaction</button></div></section>`;
    function render(focus=false){
      root.innerHTML=`<section class="evr">${nav()}${rec.screen==='draft'?problem()+form():correction()}</section>`;
      const legacy=root.querySelector('.evr-top-actions');
      if(typeof legacyOpen==='function'||open){
        legacy.innerHTML='<button type="button" class="evr-soft" data-evr="other">Autres entraînements</button>';
      }
      const fit=el=>{el.style.height='auto';el.style.height=el.scrollHeight+2+'px'};
      root.querySelectorAll('[data-evr-text]').forEach(el=>{
        if(el.scrollHeight)fit(el);
        el.addEventListener('input',()=>{rec.text[+el.dataset.evrText]=el.value;if(rec.validated){rec.levels=['','',''];bag.selfAssessed=false;}delete rec.validated;save();fit(el);const msg=root.querySelector('.evr-message');if(msg)msg.textContent='Brouillon enregistré sur cet appareil.';});
      });
      const updateLevel=()=>{bag.selfAssessed=rec.levels.every(x=>x!=='');const s=root.querySelector('.evr-level-status');if(s)s.textContent=bag.selfAssessed?'Autoévaluation enregistrée sur cet appareil.':'';};
      root.querySelectorAll('[data-evr-level]').forEach(el=>el.addEventListener('change',()=>{rec.levels[+el.dataset.evrLevel]=el.value;updateLevel();save();}));
      updateLevel();
      const transit=(s)=>{rec.screen=s;save();render(true);};
      const act=(k,f)=>root.querySelector('[data-evr="'+k+'"]')?.addEventListener('click',f);
      act('other',()=>typeof legacyOpen==='function'?legacyOpen():open('legacy-reason'));
      act('edit',()=>transit('draft'));
      act('model',()=>transit('model'));
      act('reset',()=>{const p=root.querySelector('.evr-confirm');p.hidden=false;p.querySelector('button').focus();});
      act('cancel',()=>{root.querySelector('.evr-confirm').hidden=true;root.querySelector('[data-evr="reset"]').focus();});
      act('erase',()=>{rec.text=['','',''];rec.levels=['','',''];delete rec.validated;bag.selfAssessed=false;transit('draft');});
      root.querySelector('form')?.addEventListener('submit',e=>{
        e.preventDefault();
        const missing=rec.text.findIndex(t=>!t.trim());
        if(missing!==-1){
          root.querySelector('.evr-message').textContent='Complète les trois parties de ton argumentation avant de la valider.';
          root.querySelector('#evr-field-'+missing).focus(); return;
        }
        rec.validated=true;transit('review');
      });
      if(focus){root.querySelector('h2').focus({preventScroll:true});root.scrollIntoView({block:'start'});}
    }
    render();
  }
  window.EVReason={mount,defaultScenario:base,summary:state=>{const r=state?.ev424?.reason;return {seen:!!r?.seen,completed:Object.values(r?.drafts||{}).some(x=>x.validated),selfAssessed:!!r?.selfAssessed};}};
})();
