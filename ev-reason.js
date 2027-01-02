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
  const micIcon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v1a7 7 0 0 0 14 0v-1M12 18v4m-3 0h6"/></svg>';
  const dictation=i=>`<div class="evr-voice" data-evr-voice="${i}">
    <button type="button" class="evr-soft evr-vtoggle" aria-controls="evr-field-${i}" aria-describedby="evr-vstate-${i}" aria-pressed="false" aria-label="Dicter : ${labels[i]}">${micIcon}<span>Dicter</span></button>
    <p id="evr-vstate-${i}" class="evr-vstate" role="status" aria-atomic="true"></p>
    <div hidden class="evr-vask" role="group" aria-label="Choix de la dictée en ligne : ${labels[i]}">
      <p>La dictée hors connexion n’est pas disponible sur ce navigateur ou pour le français sur cet appareil. La dictée en ligne nécessite Internet et peut envoyer ta voix au service de reconnaissance du navigateur. ÉduVision ne conserve aucun enregistrement audio. Tu peux continuer au clavier.</p>
      <button type="button" class="evr-soft evr-vonline">Démarrer en ligne</button><button type="button" class="evr-soft evr-vcancel">Annuler</button>
    </div></div>`;

  function bindDictation(form){
    const lang='fr-FR';
    const Recognition=[window.SpeechRecognition,window.webkitSpeechRecognition].find(x=>typeof x==='function');
    const supported=!!Recognition&&window.isSecureContext;
    const fields=[...form.querySelectorAll('[data-evr-voice]')].map(box=>{
      const i=+box.dataset.evrVoice;
      return {i,box,editor:form.querySelector('#evr-field-'+i),button:box.querySelector('.evr-vtoggle'),caption:box.querySelector('.evr-vtoggle span'),status:box.querySelector('.evr-vstate'),ask:box.querySelector('.evr-vask'),online:box.querySelector('.evr-vonline'),cancel:box.querySelector('.evr-vcancel')};
    });
    let active=null,disposed=false;
    const online=()=>navigator.onLine!==false;
    const message=(f,s,live=false)=>{
      f.status.toggleAttribute('data-live',live); f.status.textContent=s;
    };
    const sync=()=>fields.forEach(f=>{
      const own=active?.field===f;
      const phase=own?active.phase:'';
      const caption=({check:'Annuler',start:'Annuler',live:'Arrêter',stop:'Arrêt…'})[phase]||'Dicter';
      f.button.disabled=!supported||!!(active&&!own)||phase==='stop';
      f.button.setAttribute('aria-pressed',String(phase==='live'));
      f.button.setAttribute('aria-label',`${caption} : ${labels[f.i]}`);
      f.caption.textContent=caption;
      f.ask.hidden=phase!=='consent';
    });
    const current=s=>!disposed&&active===s&&form.isConnected;
    const finish=(s,label)=>{
      if(active!==s)return;
      window.clearTimeout(s.timer);
      active=null;
      message(s.field,label);
      sync();
      if(s.field.box.contains(document.activeElement)&&document.activeElement!==s.field.editor)s.field.button.focus({preventScroll:true});
    };
    const abort=(s,label)=>{
      if(active!==s)return;
      finish(s,label);
      try{s.rec?.abort();}catch{}
    };
    const errorText=(error,isLocal)=>({
      'not-allowed':'Accès au micro refusé. Vérifie les autorisations du site dans ton navigateur, ou continue au clavier.',
      'service-not-allowed':'La reconnaissance vocale est bloquée par ton navigateur. Tu peux continuer au clavier.',
      'audio-capture':'Aucun microphone utilisable. Vérifie le micro et les réglages, ou continue au clavier.',
      'no-speech':'Aucune parole détectée. Tu peux réessayer ou continuer au clavier.',
      'network':'Le service vocal en ligne est inaccessible. Vérifie ta connexion, ou continue au clavier.',
      'language-not-supported':isLocal?'La dictée locale en français est indisponible sur cet appareil. Tu peux continuer au clavier.':'La dictée en français est indisponible sur ce navigateur. Tu peux continuer au clavier.',
      'aborted':'Dictée annulée. Ton texte est conservé.'
    })[error]||'La dictée a été interrompue. Ton texte est conservé ; tu peux continuer au clavier.';
    function start(s,local){
      if(!current(s))return;
      const f=s.field;
      if(!local&&!online()){finish(s,'Dictée en ligne indisponible hors connexion. Tu peux continuer au clavier.');return;}
      let rec;
      try{
        rec=new Recognition(); s.rec=rec; s.local=local;
        rec.lang=lang; rec.continuous=true; rec.interimResults=false; rec.maxAlternatives=1;
        if('processLocally' in rec)rec.processLocally=local;
        if(local&&rec.processLocally!==true){finish(s,errorText('language-not-supported',true));return;}
        s.phase='start'; sync();
        message(f,'Activation du microphone… Autorise son accès si le navigateur te le demande.');
        rec.onstart=()=>{
          if(!current(s)||s.phase!=='start')return;
          s.phase='live'; sync();
          message(f,local?'Microphone actif · dictée locale.':'Microphone actif · dictée en ligne.',true);
        };
        rec.onresult=e=>{
          if(!current(s)||!['live','stop'].includes(s.phase))return;
          const parts=[];
          for(let index=e.resultIndex;index<e.results.length;index++){
            const result=e.results[index];
            if(!result.isFinal||s.final.has(index))continue;
            s.final.add(index);
            const fragment=result[0]?.transcript?.trim();
            if(fragment)parts.push(fragment);
          }
          if(!parts.length)return;
          const prior=f.editor.value;
          const piece=parts.join(' ');
          f.editor.value=prior+(prior&&!/\s$/.test(prior)&&!/^\s*[.,)]/.test(piece)?' ':'')+piece;
          // Use the existing manual-input path to persist exactly the editable draft.
          f.editor.dispatchEvent(new Event('input',{bubbles:true}));
          s.added=true;
        };
        rec.onerror=e=>{
          if(current(s))abort(s,errorText(e.error,local));
        };
        rec.onend=()=>{
          if(current(s))finish(s,s.added?'Dictée terminée. Relis et modifie ton texte au clavier.':'Dictée terminée. Ton texte est conservé.');
        };
        rec.start();
      }catch(e){abort(s,errorText(e?.name==='NotAllowedError'?'not-allowed':e?.name==='NotFoundError'?'audio-capture':'',local));}
    }
    async function prepare(field){
      const s={field,phase:'check',final:new Set(),added:false};
      active=s; sync();
      message(field,'Vérification de la dictée locale…');
      // Unknown configurations are never treated as local and never start the mic.
      const Local=[window.SpeechRecognition,window.webkitSpeechRecognition].find(x=>typeof x?.available==='function'&&'processLocally' in x.prototype);
      let local=false;
      if(Local===Recognition){
        try{local=(await Local.available({langs:[lang],processLocally:true}))==='available';}catch{}
      }
      if(!current(s))return;
      if(local){start(s,true);return;}
      if(!online()){finish(s,'Dictée hors connexion indisponible sur cet appareil. Tu peux continuer au clavier.');return;}
      s.phase='consent'; sync();
      message(field,'La dictée en ligne n’a pas démarré.');
      field.online.focus({preventScroll:true});
    }
    fields.forEach(f=>{
      if(!supported)message(f,Recognition?'La dictée nécessite une page sécurisée (HTTPS ou une adresse locale). Le clavier reste disponible.':'Dictée non prise en charge par ce navigateur. Tu peux continuer au clavier.');
      f.button.addEventListener('click',()=>{
        if(!active){void prepare(f);return;}
        if(active.field!==f)return;
        const s=active;
        if(s.phase==='live'){
          s.phase='stop'; sync(); message(f,'Arrêt du microphone…');
          s.timer=window.setTimeout(()=>abort(s,'Dictée arrêtée. Ton texte est conservé.'),2200);
          try{s.rec.stop();}catch{abort(s,'Dictée arrêtée. Ton texte est conservé.');}
        }else if(s.phase!=='stop')abort(s,'Dictée annulée. Ton texte est conservé.');
      });
      f.online.addEventListener('click',()=>{if(active?.field===f&&active.phase==='consent'){f.button.focus({preventScroll:true});start(active,false);}});
      f.cancel.addEventListener('click',()=>{if(active?.field===f){f.button.focus({preventScroll:true});abort(active,'Dictée annulée. Ton texte est conservé.');}});
    });
    const disconnected=new MutationObserver(()=>{if(!form.isConnected)dispose();});
    disconnected.observe(document.body,{childList:true,subtree:true});
    const stopWhenLeaving=()=>{if(active)abort(active,'Dictée arrêtée. Ton texte est conservé.');};
    const changeVisibility=()=>{if(document.visibilityState==='hidden')stopWhenLeaving();};
    window.addEventListener('pagehide',stopWhenLeaving);
    document.addEventListener('visibilitychange',changeVisibility);
    function dispose(){
      if(disposed)return;
      disposed=true;
      disconnected.disconnect();
      window.removeEventListener('pagehide',stopWhenLeaving);
      document.removeEventListener('visibilitychange',changeVisibility);
      stopWhenLeaving();
    }
    sync();
    return dispose;
  }
  function mount(root,{data={},state={},save=()=>{},open=()=>{},legacyOpen}={}){
    const lesson=data?.atelierAEI||base;
    const bag=((state.ev424 ||= {}).reason ||= {drafts:{}});
    bag.drafts ||= {};
    const rec=(bag.drafts[lesson.id] ||= {text:['','',''],levels:['','',''],screen:'draft'});
    bag.seen=true; save();
    const nav=()=>`<header class="evr-top"><div><p>${esc(data.chapterLabel||'CHAPITRE 3 · LES ÉCHANGES ÉCONOMIQUES')}</p><h2 tabindex="-1">${rec.screen==='draft'?'Raisonner':'Comparer et améliorer'}</h2><span>${esc(lesson.title)}</span></div><div class="evr-top-actions"></div></header>`;
    const dossier=()=>`<aside class="evr-doc" aria-label="Dossier documentaire">
      <section><h3>Contexte</h3>${lesson.context.map(s=>`<p>${esc(s)}</p>`).join('')}</section>
      ${lesson.documents ? lesson.documents.map((doc,i)=>`<article class="evr-table"><h3>${esc(doc.title)}</h3><p>${esc(doc.text)}</p>${doc.visual?.rows?lesson.renderChart(doc.visual):""}<p class="evr-note">${/^Source\s*:/i.test(doc.source||'')?esc(doc.source):'Source : '+esc(doc.source)}</p></article>`).join('') : `<section class="evr-table"><h3>Document · ${esc(lesson.document.title)}</h3><div><table aria-label="${esc(lesson.document.title)}"><thead><tr>${lesson.document.headers.map(s=>`<th scope="col">${esc(s)}</th>`).join('')}</tr></thead><tbody>${lesson.document.rows.map(row=>`<tr><th scope="row">${esc(row[0])}</th>${row.slice(1).map(s=>`<td>${esc(s)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="evr-note">${esc(lesson.document.note)}</p></section>`}
    </aside>`;
    const problem=()=>`<section class="evr-problem" aria-labelledby="evr-problem-label"><h3 id="evr-problem-label">Problématique</h3><p>${esc(lesson.problem)}</p></section>`;
    const preview=()=>`<section class="evr-method" aria-label="Méthode AEI"><h3>Méthode AEI</h3><ol>${range.map(i=>`<li>${badge(i)}<strong>${labels[i]}</strong></li>`).join('')}</ol></section>`;
    const form=()=>`<div class="evr-grid">${dossier()}<form class="evr-form">${preview()}
      ${range.map(i=>`<div class="evr-field evr-tone-${i}"><label for="evr-field-${i}">${badge(i)}<span><strong>${labels[i]}</strong><br><span id="evr-instr-${i}">${esc(lesson.hints?.[i]||prompts[i])}</span></span></label><textarea rows="${[3,8,5][i]}" id="evr-field-${i}" aria-describedby="evr-instr-${i}" data-evr-text="${i}">${esc(rec.text[i])}</textarea>${dictation(i)}</div>`).join('')}
      <p class="evr-message" role="status">Brouillon enregistré sur cet appareil.</p>
      <div class="evr-actions"><button type="button" class="evr-soft" data-evr="model">Voir la correction modèle</button><button type="button" class="evr-soft" data-evr="reset">Effacer mes réponses</button><button type="submit" class="evr-primary">Valider et passer à la correction →</button></div>
      <div hidden class="evr-confirm" role="group" aria-label="Confirmer l’effacement"><p>Effacer la rédaction et la grille de cette activité ?</p><button type="button" class="evr-soft" data-evr="cancel">Annuler</button> <button type="button" class="evr-primary" data-evr="erase">Oui, effacer</button></div>
    </form></div>`;
    const correction=()=>`<section class="evr-review"><p class="evr-note">${rec.screen==='model'?'Consulte le modèle puis reviens à ton brouillon.':'Compare tes réponses au modèle, puis repère ce que tu peux améliorer.'} La grille est déclarative : aucune note n’est attribuée par l’application.</p>
    <div class="evr-review-grid"><article><h3>Mon argumentation</h3>${range.map(i=>`<h4>${badge(i)} ${labels[i]}</h4><p class="evr-answer">${esc(rec.text[i])||'Pas encore rédigé.'}</p>`).join('')}</article><article><h3>Proposition de correction</h3>${range.map(i=>`<h4>${badge(i)} ${labels[i]}</h4><p>${esc(lesson.models[i])}</p>`).join('')}</article></div>
    <article class="evr-criteria"><h3>Éléments attendus et autoévaluation</h3>${range.map(i=>`<label class="evr-criterion"><span><strong>${labels[i]}.</strong> ${esc(lesson.criteria[i])}</span><select data-evr-level="${i}"><option value="">Choisis un niveau</option>${['Satisfaisant','Partiellement réussi','À travailler'].map((s,j)=>`<option value="${j}" ${rec.levels[i]===String(j)?'selected':''}>${s}</option>`).join('')}</select></label>`).join('')}<p role="status" class="evr-level-status"></p></article>
    <div class="evr-actions"><button type="button" class="evr-primary" data-evr="edit">← Revenir à ma rédaction</button></div></section>`;
    let disposeVoice;
    function render(focus=false){
      disposeVoice?.(); disposeVoice=null;
      root.innerHTML=`<section class="evr">${nav()}${rec.screen==='draft'?problem()+(data.documentFirst?'<p class="evr-note evr-read-first"><strong>1.</strong> Lis le contexte. <strong>2.</strong> Consulte le document et repère une preuve. <strong>3.</strong> Rédige avec la méthode AEI.</p>':'')+form():correction()}</section>`;
      const legacy=root.querySelector('.evr-top-actions');
      if(data.attemptFirst) root.querySelector('[data-evr=model]')?.remove();
      if(typeof legacyOpen==='function'||open){
        legacy.innerHTML='<button type="button" class="evr-soft" data-evr="other">Autres entraînements</button>';
      }
      const fit=el=>{el.style.height='auto';el.style.height=el.scrollHeight+2+'px'};
      root.querySelectorAll('[data-evr-text]').forEach(el=>{
        if(el.scrollHeight)fit(el);
        el.addEventListener('input',()=>{rec.text[+el.dataset.evrText]=el.value;if(rec.validated){rec.levels=['','',''];bag.selfAssessed=false;}delete rec.validated;save();fit(el);const msg=root.querySelector('.evr-message');if(msg)msg.textContent='Brouillon enregistré sur cet appareil.';});
      });
      const voiceForm=root.querySelector('.evr-form');
      if(voiceForm)disposeVoice=bindDictation(voiceForm);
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
        const parts=rec.text.map(t=>t.toLocaleLowerCase('fr').match(/[\p{L}\p{N}]+/gu)||[]);
        const missing=parts.findIndex((words,i)=>{
          return !(data.trace||Workshops.hasTrace)(rec.text[i]) ||
            parts.slice(0,i).some(other=>other.join(' ')===words.join(' '));
        });
        if(missing!==-1){
          root.querySelector('.evr-message').textContent='Rédige trois parties différentes, avec au moins deux mots distincts et huit lettres ou chiffres par partie. Ce contrôle ne juge pas la qualité de ta réponse.';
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
