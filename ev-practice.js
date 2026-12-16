/* ÉduVision — cartes et quiz, sans réseau ni dépendance au routeur. */
(() => {
  'use strict';
  const names={qcm:'QCM',vrai_faux:'Vrai ou faux'};
  const topics={'N-SPE':'Spécialisation et choix','N-MAR':'Marché et échanges','N-FLX':'Nature et sens des flux','N-CIR':'Circuit économique','N-TRO':'Troc','N-MON':'Fonctions de la monnaie'};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const library=(data,kind)=>(data.eleve?.activites||[]).filter(a=>a.type===kind);
  const number=(n,label,plural)=>n+' '+(n===1?label:plural);
  const safeIndex=(n,items)=>Number.isInteger(n)?Math.min(Math.max(0,n),Math.max(0,items.length-1)):0;
  const valid=(r,q)=>typeof r?.ok==='boolean'&&Number.isInteger(r.choice)&&r.choice>=0&&r.choice<choices(q).length;
  const choices=q=>q.type==='vrai_faux'?['Vrai','Faux']:q.options||[];
  const correct=(q,c)=>q.type==='vrai_faux'?(c.reponse===true?0:1):c.reponse_auto??c.reponse;
  const progress=(value,total,label)=>'<progress class="ep-progress" aria-label="'+esc(label)+'" max="'+Math.max(1,total)+'" value="'+value+'"></progress>';
  const svg=(different=false)=>'<svg viewBox="0 0 80 80" class="ep-award-icon" aria-hidden="true"><circle cx="40" cy="40" r="37" fill="'+(different?'#ede7fb':'#fff1c8')+'"/>'+(different?'<path d="M25 51 35 26h10l10 25-15 17z" fill="#5842a4"/><circle cx="40" cy="38" r="16" stroke="#efc071" stroke-width="4" fill="#f3d697"/><path d="m33 38 5 5 9-10" stroke="#704a00" stroke-width="3" fill="none"/>':'<path d="M23 18h34v9h9c0 14-8 22-18 25-2 2-4 3-5 3v7h10v6H27v-6h10v-7l-6-4C18 47 14 38 14 27h9zm0 14h-3c1 6 4 10 8 12zm34 0-5 12c4-2 7-6 8-12z" fill="#b66a03"/><path d="m40 25 2 6 7 .1-5 4 2 6-6-4-6 4 2-6-5-4 7-.1z" fill="#fff0b0"/>')+'</svg>';
  function summary(state,data){
    const p=state.ev424?.practice, m=p?.memoriser;
    const cards=library(data,'flashcard');
    const cardRecords=cards.map(q=>({seen:m?.cards?.[q.id]?.seen||state[q.id]?.seen,status:m?.cards?.[q.id]?.status}));
    const tester=Object.fromEntries(Object.keys(names).map(k=>{
      const questions=library(data,k);
      const answered=questions.map(q=>p?.tester?.series?.[k]?.first?.answers?.[q.id]??state[q.id]).filter(a=>typeof a?.ok==='boolean');
      return [k,{total:questions.length,answered:answered.length,correct:answered.filter(a=>a.ok).length,complete:questions.length>0&&answered.length===questions.length}];
    }));
    return {memoriser:{total:cards.length,seen:cardRecords.filter(c=>c.seen).length,mastered:cardRecords.filter(c=>c.status==='mastered').length,review:cardRecords.filter(c=>c.status==='review').length},tester};
  }
  function mount(root,{kind,data,state,save=()=>{},open=()=>{},target}){
    if(!root||!data?.eleve||!state)return;
    const p=(state.ev424??={}).practice??={};
    const active=kind==='memoriser';
    root.classList.add('ep-root');
    root.dataset.epKind=kind;
    const head=(title,desc,eyebrow)=>'<header class="ep-header"><div><p class="ep-kicker">CHAPITRE 03 · '+esc(eyebrow)+'</p><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div><div class="ep-header-mark" aria-hidden="true">'+(active?'M':'T')+'</div></header>';
    const focus=(selector)=>root.querySelector(selector)?.focus({preventScroll:true});
    const cardSet=library(data,'flashcard');
    if(active) {
      const m=p.memoriser??={cards:{},run:{ids:[],index:0,back:false,done:false,review:false}};
      const byId=new Map(cardSet.map(q=>[q.id,q]));
      if(!m.run.ids.length)m.run.ids=cardSet.map(q=>q.id);
      for(const q of cardSet){const c=m.cards[q.id]??={};if(state[q.id]?.seen)c.seen=true;}
      if(target&&byId.has(target)){m.run={ids:cardSet.map(q=>q.id),index:cardSet.findIndex(q=>q.id===target),back:false,done:false,review:false};save();}
      function view(focusTo){
        const r=m.run;
        const i=safeIndex(r.index,r.ids), q=byId.get(r.ids[i]);
        const s=summary(state,data).memoriser;
        const judged=s.mastered+s.review;
        const meter='<div class="ep-meter"><strong>'+(r.done?'Bilan':('Carte '+(i+1)+' sur '+r.ids.length))+(r.review?' · À revoir':'')+'</strong>'+progress(r.done?r.ids.length:i+1,r.ids.length,'Position dans les cartes')+'<span class="ep-meter-note">'+number(s.mastered,'maîtrisée','maîtrisées')+' · '+number(s.review,'à revoir','à revoir')+'</span></div>';
        root.innerHTML=head('Mémoriser','Essaie de te souvenir de la réponse, puis retourne la carte pour la vérifier.','FLASHCARDS')+meter+
          (r.done||!q?'<section class="ep-result"><div class="ep-result-head"><span class="ep-result-mark" aria-hidden="true">M</span><div><h2 tabindex="-1" data-ep-focus>Ton bilan des cartes</h2><p>Maîtrise déclarée : ce n’est pas un score vérifié.</p></div></div><div class="ep-stats"><div><b>'+s.seen+' / '+s.total+'</b>Consultées</div><div><b>'+s.mastered+'</b>Déclarées maîtrisées</div><div><b>'+s.review+'</b>À revoir</div><div><b>'+(judged?Math.round(s.mastered*100/judged)+' %':'Non estimée')+'</b>Parmi les cartes classées</div></div><div class="ep-actions">'+(s.review?'<button class="ep-btn primary" data-ep="review">Revoir mes cartes à revoir</button>':'')+'<button class="ep-btn" data-ep="restart">Recommencer toute la série</button></div></section>':(()=>{
            const a=data.corrections?.[q.id]||{};
            const status=m.cards[q.id]?.status;
            const labelled=r.back?'Recto de la carte':'Verso de la carte';
            return '<section class="ep-flash"><button type="button" class="ep-flip '+(r.back?'is-back':'')+'" data-ep="flip" aria-label="'+esc(labelled)+'" aria-describedby="ep-active-face" aria-pressed="'+r.back+'"><span class="ep-flip-inner"><span class="ep-face ep-front" '+(r.back?'aria-hidden="true"':'id="ep-active-face"')+'><span class="ep-chip">RECTO · QUESTION</span><strong>'+esc(q.question)+'</strong><span class="ep-flip-prompt">Retourner la carte <span aria-hidden="true">↻</span></span></span><span class="ep-face ep-back" '+(!r.back?'aria-hidden="true"':'id="ep-active-face"')+'><span class="ep-chip">VERSO · RÉPONSE</span><strong>'+esc(a.reponse)+'</strong>'+(a.correction?'<span class="ep-explain">'+esc(a.correction)+'</span>':'')+(a.exemple?'<span class="ep-example">'+esc(a.exemple)+'</span>':'')+'<span class="ep-flip-prompt">Revenir à la question <span aria-hidden="true">↻</span></span></span></span></button><div class="ep-actions ep-flash-actions"><button class="ep-btn mastered" data-ep="mastered" aria-pressed="'+(status==='mastered')+'" '+(!m.cards[q.id]?.seen?'disabled':'')+'>Je maîtrise</button> <button class="ep-btn review" data-ep="review-status" aria-pressed="'+(status==='review')+'" '+(!m.cards[q.id]?.seen?'disabled':'')+'>À revoir</button><button class="ep-btn primary" data-ep="next">'+(i+1===r.ids.length?'Voir le bilan':'Suivant')+' <span aria-hidden="true">→</span></button></div><p class="ep-tip">Le statut est ton estimation, après avoir consulté la réponse. Tu peux aussi avancer sans classer la carte.</p></section>';
          })());
        if(focusTo)focus(focusTo);
      }
      root.onclick=event=>{
        const b=event.target.closest('button[data-ep]');
        if(!b||!root.contains(b)||b.disabled)return;
        const r=m.run, id=r.ids[safeIndex(r.index,r.ids)], action=b.dataset.ep;
        if(action==='flip'){
          r.back=!r.back;
          const c=m.cards[id]??={}; if(r.back)c.seen=true;
          b.classList.toggle('is-back',r.back);
          b.setAttribute('aria-pressed',String(r.back));
          b.setAttribute('aria-label',r.back?'Recto de la carte':'Verso de la carte');
          b.querySelectorAll('.ep-face').forEach(face=>{
            const visible=r.back===face.classList.contains('ep-back');
            if(visible){face.id='ep-active-face';face.removeAttribute('aria-hidden');}
            else {face.removeAttribute('id');face.setAttribute('aria-hidden','true');}
          });
          ['mastered','review-status'].forEach(x=>{root.querySelector('[data-ep="'+x+'"]').disabled=!c.seen;});
          save();return;
        }
        if(action==='mastered'||action==='review-status'){
          m.cards[id].status=action==='mastered'?'mastered':'review';
          save();view('[data-ep="'+action+'"]');return;
        }
        if(action==='next'){if(r.index+1>=r.ids.length)r.done=true;else r.index++;r.back=false;}
        if(action==='restart'||action==='review'){
          const ids=cardSet.filter(q=>action==='restart'||m.cards[q.id]?.status==='review').map(q=>q.id);
          m.run={ids,index:0,back:false,done:!ids.length,review:action==='review'};
        }
        save();view(m.run.done?'[data-ep-focus]':'[data-ep="flip"]');
      };
      view();return;
    }
    const test=p.tester??={selected:'qcm',series:{}};
    const sets=Object.fromEntries(Object.keys(names).map(k=>[k,library(data,k)]));
    for(const [k,items] of Object.entries(sets)){
      if(!test.series[k]){
        const answers=Object.fromEntries(items.filter(q=>valid(state[q.id],q)).map(q=>[q.id,{choice:state[q.id].choice,ok:state[q.id].ok}]));
        const firstMissing=items.findIndex(q=>!answers[q.id]);
        test.series[k]={first:{ids:items.map(q=>q.id),index:Math.max(0,firstMissing),answers,done:items.length>0&&firstMissing<0},mode:'first',retryCount:0,retryHistory:[]};
      }
    }
    if(target)for(const [k,items] of Object.entries(sets)){
      const idx=items.findIndex(q=>q.id===target);
      if(idx>=0){test.selected=k;const s=test.series[k];s.mode='first';s.first.index=idx;s.first.done=false;}
    }
    const get=()=>{const k=names[test.selected]?test.selected:'qcm',s=test.series[k],r=s.mode==='retry'&&s.retry?s.retry:s.first;return {k,s,r};};
    function view(focusTo){
      const {k,s,r}=get();
      const items=sets[k];
      const i=safeIndex(r.index,r.ids);
      const q=items.find(item=>item.id===r.ids[i]);
      const scores=Object.keys(r.answers).length;
      const good=Object.values(r.answers).filter(a=>a.ok).length;
      const c=q?data.corrections?.[q.id]:null;
      const a=q?r.answers[q.id]:null;
      const tabs='<nav class="ep-tabs" aria-label="Séries du quiz">'+Object.entries(names).map(([v,n])=>'<button type="button" data-ep="series" data-kind="'+v+'" aria-pressed="'+(k===v)+'">'+n+' <small>'+sets[v].length+'</small></button>').join('')+'</nav>';
      root.innerHTML=head('Tester','Une question à la fois, sans chronomètre. La correction t’aide à comprendre tes erreurs.','VÉRIFIER SES CONNAISSANCES')+tabs+
      '<div class="ep-meter"><strong>'+(r.done?'Bilan':('Question '+(i+1)+' sur '+r.ids.length))+'</strong>'+progress(scores,r.ids.length,'Réponses validées')+'<span class="ep-meter-note">'+number(good,'bonne réponse','bonnes réponses')+'</span></div>'+
      (r.done||!q?result(k,s,r,items,good):'<section class="ep-quiz"><div class="ep-attempt">'+(s.mode==='first'?'Première tentative':'Reprise des erreurs · tentative '+s.retryCount)+'</div><h2 tabindex="-1" data-ep-focus>'+esc(q.question)+'</h2><div class="ep-options" role="group" aria-label="Propositions">'+choices(q).map((text,n)=>{
        const chip='ABCD'[n];
        const expected=!!a&&n===correct(q,c);
        const selected=a?a.choice===n:r.selected===n;
        const wrong=!!a&&!a.ok&&selected;
        return '<button type="button" class="ep-choice choice-'+n+(selected?' chosen':'')+(expected?' correct':'')+(wrong?' incorrect':'')+'" data-ep="choice" data-n="'+n+'" aria-pressed="'+selected+'" '+(a?'disabled':'')+'><span class="ep-letter" aria-hidden="true">'+chip+'</span><span>'+esc(text)+(expected?'<small>✓ Bonne réponse</small>':'')+(wrong?'<small>✕ Ta réponse</small>':'')+'</span></button>';
      }).join('')+'</div>'+(a?'<aside class="ep-feedback '+(a.ok?'ok':'wrong')+'" tabindex="-1" data-ep-feedback><strong>'+(a.ok?'Bonne réponse':'Réponse incorrecte')+'</strong><p>'+esc(c?.correction)+'</p>'+(c?.reformulation?'<p><b>Phrase corrigée :</b> '+esc(c.reformulation)+'</p>':'')+'</aside>':'')+
      '<div class="ep-actions ep-quiz-nav"><button type="button" class="ep-btn" data-ep="prev" '+(i===0?'disabled':'')+'>← Précédent</button>'+(a?'<button type="button" class="ep-btn primary" data-ep="qnext">'+(i+1===r.ids.length?'Voir mon bilan':'Suivant')+' <span aria-hidden="true">→</span></button>':'<button type="button" class="ep-btn primary" data-ep="validate" '+(!Number.isInteger(r.selected)?'disabled':'')+'>Valider ma réponse</button>')+'</div></section>');
      if(focusTo) focus(focusTo);
    }
    function result(k,s,r,items,good){
      const missed=r.ids.filter(id=>!r.answers[id]?.ok);
      const wrong=items.filter(q=>missed.includes(q.id));
      const tagList=[...new Set(wrong.flatMap(q=>(q.notions||[]).map(n=>topics[n]).filter(Boolean)))];
      const first=Object.values(s.first.answers).filter(a=>a.ok).length;
      const topic='<div class="ep-tags">'+tagList.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
      return '<section class="ep-result"><div class="ep-result-head">'+svg(good<r.ids.length)+'<div><h2 tabindex="-1" data-ep-focus>'+(s.mode==='first'?'Bilan · première tentative':'Bilan · reprise '+s.retryCount)+'</h2><p>'+(missed.length?'Reprends les réponses à consolider.':'Toutes les réponses de cette série sont correctes.')+'</p></div></div><div class="ep-stats"><div><b>'+good+' / '+r.ids.length+'</b>Score de la tentative</div><div><b>'+good+'</b>Bonnes réponses</div>'+(s.mode==='retry'?'<div><b>'+first+' / '+s.first.ids.length+'</b>Première tentative conservée</div>':'')+'</div>'+(missed.length?'<h3>Notions à retravailler</h3>'+topic+'<ul class="ep-errors">'+wrong.map(q=>'<li><strong>'+esc(q.question)+'</strong><p>'+esc(data.corrections?.[q.id]?.correction)+'</p></li>').join('')+'</ul>':'')+
      '<div class="ep-actions">'+(missed.length?'<button type="button" class="ep-btn primary" data-ep="retry">Retravailler mes erreurs</button>':'')+
      (s.mode==='retry'?'<button type="button" class="ep-btn" data-ep="show-first">Revoir le premier bilan</button>':'')+
      (wrong.some(q=>q.remediations?.length)?'<button type="button" class="ep-btn" data-ep="lesson" data-target="'+esc(wrong.find(q=>q.remediations?.length).remediations[0])+'">Revoir la mini-leçon associée</button>':'')+'</div></section>';
    }
    root.onclick=event=>{
      const b=event.target.closest('button[data-ep]');
      if(!b||!root.contains(b)||b.disabled)return;
      const action=b.dataset.ep;
      const {k,s,r}=get();
      const i=safeIndex(r.index,r.ids), q=sets[k].find(item=>item.id===r.ids[i]);
      if(action==='lesson'){open(1,b.dataset.target);return;}
      if(action==='series'){test.selected=b.dataset.kind;save();view('[data-kind="'+test.selected+'"]');return;}
      if(action==='prev'){r.index=i-1;delete r.selected;save();view('[data-ep-focus]');return;}
      if(action==='choice'&&q&&!r.answers[q.id]){r.selected=Number(b.dataset.n);save();view('[data-n="'+r.selected+'"]');return;}
      if(action==='validate'&&q&&!r.answers[q.id]&&Number.isInteger(r.selected)){
        r.answers[q.id]={choice:r.selected,ok:r.selected===correct(q,data.corrections[q.id])};
        delete r.selected;save();view('[data-ep-feedback]');return;
      }
      if(action==='qnext'){
        if(i+1<r.ids.length){r.index=i+1;}
        else {
          const missing=r.ids.findIndex(id=>!r.answers[id]);
          if(missing>=0)r.index=missing;
          else {r.done=true;if(s.mode==='retry'&&!r.archived){s.retryHistory.push({ids:[...r.ids],answers:{...r.answers}});r.archived=true;}}
        }
        delete r.selected;save();view('[data-ep-focus]');return;
      }
      if(action==='retry'){
        const ids=r.ids.filter(id=>!r.answers[id]?.ok);
        if(!ids.length)return;
        s.mode='retry';s.retryCount++;s.retry={ids,index:0,answers:{},done:false};
      }
      if(action==='show-first'){s.mode='first';}
      save();view('[data-ep-focus]');
    };
    save();view();
  }
  window.EVPractice={mount,summary};
})();
