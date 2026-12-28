/* ÉduVision — cartes et quiz, sans réseau ni dépendance au routeur. */
(() => {
  'use strict';
  const names={qcm:'QCM',vrai_faux:'Vrai ou faux'};
  const topics={'N-SPE':'Spécialisation et choix','N-MAR':'Marché et échanges','N-FLX':'Nature et sens des flux','N-CIR':'Circuit économique','N-TRO':'Troc','N-MON':'Fonctions de la monnaie'};
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const library=(data,kind)=>(data.eleve?.activites||[]).filter(a=>a.type===kind);
  const number=(n,label,plural)=>n+' '+(n===1?label:plural);
  const safeIndex=(n,items)=>Number.isInteger(n)?Math.min(Math.max(0,n),Math.max(0,items.length-1)):0;
  const choices=q=>q.type==='vrai_faux'?['Vrai','Faux']:q.options||[];
  const correct=(q,c)=>q.type==='vrai_faux'?(c?.reponse===true?0:1):c?.reponse_auto??c?.reponse;
  const progress=(value,total,label)=>'<progress class="ep-progress" aria-label="'+esc(label)+'" max="'+Math.max(1,total)+'" value="'+value+'"></progress>';
  const svg=(different=false)=>'<svg viewBox="0 0 80 80" class="ep-award-icon" aria-hidden="true"><circle cx="40" cy="40" r="37" fill="'+(different?'#ede7fb':'#fff1c8')+'"/>'+(different?'<path d="M25 51 35 26h10l10 25-15 17z" fill="#5842a4"/><circle cx="40" cy="38" r="16" stroke="#efc071" stroke-width="4" fill="#f3d697"/><path d="m33 38 5 5 9-10" stroke="#704a00" stroke-width="3" fill="none"/>':'<path d="M23 18h34v9h9c0 14-8 22-18 25-2 2-4 3-5 3v7h10v6H27v-6h10v-7l-6-4C18 47 14 38 14 27h9zm0 14h-3c1 6 4 10 8 12zm34 0-5 12c4-2 7-6 8-12z" fill="#b66a03"/><path d="m40 25 2 6 7 .1-5 4 2 6-6-4-6 4 2-6-5-4 7-.1z" fill="#fff0b0"/>')+'</svg>';
  const available=data=>(data.eleve?.activites||[]).filter(q=>Object.hasOwn(names,q.type));
  const catalog=data=>[...available(data),...(data.practiceLegacy||[])];
  const shuffle=(items,random=Math.random)=>{
    const a=items.slice();
    for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}
    return a;
  };
  function draw(data,{exclude=[],random=Math.random}={}){
    const pool=available(data), out=[], seen=new Set(), quota={qcm:6,vrai_faux:4};
    const cap=data.practiceConfig?.capacites||['C-AGT'];
    const layout=q=>[...(q.notions||[]),...(q.capacites||[]).filter(c=>cap.includes(c))];
    const goals=[...Object.keys(data.practiceConfig?.topics||topics),...cap];
    // Representation of the six notions and agents before filling the type quotas.
    // Rare topics first; randomness chooses among equally well-covered options.
    const add=q=>{out.push(q);quota[q.type]--;layout(q).forEach(n=>seen.add(n));};
    const ranked=shuffle(pool,random).sort((a,b)=>Number(exclude.includes(a.id))-Number(exclude.includes(b.id)));
    while(goals.some(n=>!seen.has(n))){
      const options=n=>ranked.filter(q=>quota[q.type]>0&&!out.includes(q)&&layout(q).includes(n));
      const goal=goals.filter(n=>!seen.has(n)&&options(n).length).sort((a,b)=>options(a).length-options(b).length)[0];
      if(!goal)break;
      add(options(goal).sort((a,b)=>{
        const value=q=>layout(q).filter(n=>goals.includes(n)&&!seen.has(n)).length;
        return value(b)-value(a);
      })[0]);
    }
    for(const q of ranked)if(quota[q.type]>0&&!out.includes(q))add(q);
    return shuffle(out,random).map(q=>q.id);
  }
  const newRun=ids=>({ids,index:0,answers:{},done:false});
  const runScore=(run,version='4.2.5')=>{
    if(!run)return null;
    const {ids,answers}=run;
    return {version,total:ids.length,answered:ids.filter(id=>answers[id]).length,correct:ids.filter(id=>answers[id]?.ok).length,complete:!!run.done,ids,answers};
  };
  function priorities(data,attempt){
    if(!attempt)return [];
    return Object.entries(data.practiceConfig?.topics||topics).map(([id,label])=>{
      const qs=catalog(data).filter(q=>attempt.ids.includes(q.id)&&q.notions?.includes(id)&&attempt.answers[q.id]);
      const wrong=qs.filter(q=>!attempt.answers[q.id].ok);
      const lessonIndex=2+Object.keys(topics).indexOf(id);
      return {id,label,missed:wrong.length,seen:qs.length,target:data.practiceConfig?wrong.find(q=>q.remediations?.length)?.remediations[0]||null:wrong.some(q=>q.remediations?.length)?'ECO-C03-M1-0'+lessonIndex:null};
    }).filter(q=>q.missed>0).sort((a,b)=>b.missed-a.missed||b.missed/b.seen-a.missed/a.seen);
  }
  function summary(state,data){
    const p=state.ev424?.practice, m=p?.memoriser;
    const cards=library(data,'flashcard');
    const cardRecords=cards.map(q=>({seen:m?.cards?.[q.id]?.seen||state[q.id]?.seen,status:m?.cards?.[q.id]?.status}));
    const tester=Object.fromEntries(Object.keys(names).map(k=>{
      const questions=library(data,k);
      const answered=questions.map(q=>p?.tester?.series?.[k]?.first?.answers?.[q.id]??state[q.id]).filter(a=>typeof a?.ok==='boolean');
      return [k,{version:p?.tester?.series?.[k]?.first?'4.2.4':'Antérieure',total:questions.length,answered:answered.length,correct:answered.filter(a=>a.ok).length,complete:questions.length>0&&answered.length===questions.length}];
    }));
    const mix=p?.testerMixed, history=mix?.history||[], latest=history.at(-1)||null;
    const active=mix?.full?.done?latest:runScore(mix?.full)||latest;
    tester.mixed={total:10,answered:active?.answered||0,correct:active?.correct||0,complete:active?.complete||false,first:history[0]||null,latest,history,priorities:priorities(data,latest)};
    return {memoriser:{total:cards.length,seen:cardRecords.filter(c=>c.seen).length,mastered:cardRecords.filter(c=>c.status==='mastered').length,review:cardRecords.filter(c=>c.status==='review').length},tester};
  }
  function mount(root,{kind,data,state,save=()=>{},open=()=>{},target}){
    if(!root||!data?.eleve||!state)return;
    const p=(state.ev424??={}).practice??={};
    const active=kind==='memoriser';
    root.classList.add('ep-root');
    root.dataset.epKind=kind;
    const head=(title,desc,eyebrow)=>practiceHeader(data,active,title,desc,eyebrow);
    const focus=(selector)=>root.querySelector(selector)?.focus({preventScroll:true});
    const cardSet=library(data,'flashcard');
    if(active) {
      const m=p.memoriser??={cards:{},run:{ids:[],index:0,back:false,done:false,review:false}};
      const byId=new Map(cardSet.map(q=>[q.id,q]));
      if(!m.run.ids.length)m.run.ids=cardSet.map(q=>q.id);
      for(const q of cardSet){const c=m.cards[q.id]??={};if(state[q.id]?.seen)c.seen=true;}
      if(target==='review'){
        const ids=cardSet.filter(q=>m.cards[q.id]?.status==='review').map(q=>q.id);
        if(ids.length){m.run={ids,index:0,back:false,done:false,review:true};save();}
      }
      if(target&&byId.has(target)){m.run={ids:cardSet.map(q=>q.id),index:cardSet.findIndex(q=>q.id===target),back:false,done:false,review:false};save();}
      function view(focusTo){
        const r=m.run;
        const i=safeIndex(r.index,r.ids), q=byId.get(r.ids[i]);
        const s=summary(state,data).memoriser;
        const judged=s.mastered+s.review;
        const meter='<div class="ep-meter"><strong>'+(r.done?'Bilan':('Carte '+(i+1)+' sur '+r.ids.length))+(r.review?' · À revoir':'')+'</strong>'+progress(r.done?r.ids.length:i+1,r.ids.length,'Position dans les cartes')+'<span class="ep-meter-note">'+number(s.mastered,'maîtrisée','maîtrisées')+' · '+number(s.review,'à revoir','à revoir')+'</span></div>';
        root.innerHTML=head('Mémoriser','Essaie de te souvenir de la réponse, puis retourne la carte pour la vérifier.','FLASHCARDS')+meter+
          (r.done||!q?'<section class="ep-result"><div class="ep-result-head"><span class="ep-result-mark" aria-hidden="true">M</span><div><h2 tabindex="-1" data-ep-focus>Ton bilan des cartes</h2><p>Maîtrise déclarée : ce n’est pas un score vérifié.</p>'+(data.practiceConfig?.chapitre==='01'?'<p>Tu as classé '+judged+' carte'+(judged===1?'':'s')+'. '+(s.review?'Commence par celles que tu as signalées.':'Tu peux vérifier tes acquis dans Tester.')+'</p>':'')+'</div></div><div class="ep-stats"><div><b>'+s.seen+' / '+s.total+'</b>Consultées</div><div><b>'+s.mastered+'</b>Déclarées maîtrisées</div><div><b>'+s.review+'</b>À revoir</div><div><b>'+(judged?Math.round(s.mastered*100/judged)+' %':'Non estimée')+'</b>Parmi les cartes classées</div></div><div class="ep-actions">'+(s.review?'<button class="ep-btn primary" data-ep="review">Revoir mes cartes à revoir</button>':'')+'<button class="ep-btn" data-ep="restart">Recommencer toute la série</button></div></section>':(()=>{
            const a=data.corrections?.[q.id]||{};
            const status=m.cards[q.id]?.status;
            const labelled=r.back?'Recto de la carte':'Verso de la carte';
            return flash(q,a,r,m,status,i,labelled);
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
          turn(root,b,r,c);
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
    const test=p.testerMixed??={mode:'full',full:newRun(draw(data)),history:[],reviews:[]};
    const items=available(data), byId=new Map(catalog(data).map(q=>[q.id,q]));
    const beginReview=ids=>{
      if(!ids.length)return false;
      test.mode='review';test.review=newRun(ids);return true;
    };
    if(target==='review'){
      const last=test.history.at(-1);
      if(last&&(!test.review||test.review.done)&&beginReview(last.ids.filter(id=>!last.answers[id]?.ok)))save();
      else if(test.review&&!test.review.done){test.mode='review';save();}
    }
    const get=()=>test.mode==='review'&&test.review?test.review:test.full;
    function view(focusTo){
      const r=get();
      const i=safeIndex(r.index,r.ids);
      const q=byId.get(r.ids[i]);
      const scores=Object.keys(r.answers).length;
      const good=Object.values(r.answers).filter(a=>a.ok).length;
      const c=q?data.corrections?.[q.id]:null;
      const a=q?r.answers[q.id]:null;
      const review=test.mode==='review';
      const last=test.history.at(-1);
      const strip='<div class="ep-mixed-strip"><strong>'+(review?'Reprise des erreurs':'Quiz mixte · QCM et vrai/faux')+'</strong><span>'+(review?'Ne change pas ton score sur 10.':'10 questions tirées de la banque de '+items.length)+'</span>'+(review?'<button type="button" class="ep-btn" data-ep="show-full">Retour au quiz</button>':'')+'</div>';
      root.innerHTML=head('Tester','Une question à la fois, sans chronomètre. Lis la correction après chaque réponse.','VÉRIFIER SES CONNAISSANCES')+strip+
      '<div class="ep-meter"><strong>'+(r.done?'Bilan':('Question '+(i+1)+' sur '+r.ids.length))+'</strong>'+progress(scores,r.ids.length,'Réponses validées')+(r.done?'':'<span class="ep-meter-note">'+number(good,'bonne réponse','bonnes réponses')+'</span>')+'</div>'+
      (r.done||!q?result(r,good):'<section class="ep-quiz"><div class="ep-attempt">'+(review?'Reprise des erreurs':('Tentative '+(test.history.length+1)))+' · '+names[q.type]+'</div><h2 tabindex="-1" data-ep-focus>'+esc(q.question)+'</h2><div class="ep-options" role="group" aria-label="Propositions">'+choices(q).map((text,n)=>{
        const chip='ABCD'[n];
        const expected=!!a&&n===correct(q,c);
        const selected=a?a.choice===n:r.selected===n;
        const wrong=!!a&&!a.ok&&selected;
        return option(text,n,chip,selected,expected,wrong,a);
      }).join('')+'</div>'+(a?'<aside class="ep-feedback '+(a.ok?'ok':'wrong')+'" tabindex="-1" data-ep-feedback><strong>'+(a.ok?'Bonne réponse':'Réponse incorrecte')+'</strong><p>'+esc(c?.correction)+'</p>'+(c?.reformulation?'<p><b>Phrase corrigée :</b> '+esc(c.reformulation)+'</p>':'')+'</aside>':'')+
      '<div class="ep-actions ep-quiz-nav"><button type="button" class="ep-btn" data-ep="prev" '+(i===0?'disabled':'')+'>← Précédent</button>'+(a?'<button type="button" class="ep-btn primary" data-ep="qnext">'+(i+1===r.ids.length?'Voir mon bilan':'Suivant')+' <span aria-hidden="true">→</span></button>':'<button type="button" class="ep-btn primary" data-ep="validate" '+(!Number.isInteger(r.selected)?'disabled':'')+'>Valider ma réponse</button>')+'</div></section>');
      if(focusTo) focus(focusTo);
    }
    function result(r,good){
      const missed=r.ids.filter(id=>!r.answers[id]?.ok), review=test.mode==='review';
      const wrong=missed.map(id=>byId.get(id)).filter(Boolean);
      const last=test.history.at(-1), first=test.history[0];
      const details=priorities(data,runScore(r));
      const tagList=details.map(t=>t.label);
      const table='<div class="ep-tags">'+tagList.map(t=>'<span>'+esc(t)+'</span>').join('')+'</div>';
      const legacy=summary(state,data).tester;
      const older=Object.entries(names).filter(([k])=>legacy[k]?.answered).map(([k,label])=>{
        const old=legacy[k];
        return '<li>'+esc(label)+' : <b>'+old.correct+' / '+old.total+'</b>'+(old.complete?'':' ('+old.answered+' réponses validées ; série incomplète)')+'</li>';
      });
      const shownHistory=test.history.map((run,i)=>'<li>Tentative '+(i+1)+' : <b>'+run.correct+' / '+run.total+'</b></li>').join('');
      return '<section class="ep-result"><div class="ep-result-head">'+svg(good<r.ids.length)+'<div><h2 tabindex="-1" data-ep-focus>'+(review?'Bilan · reprise des erreurs':'Bilan · quiz mixte')+'</h2><p>'+(missed.length?'Reprends les réponses à consolider.':'Toutes tes réponses sont correctes.')+'</p></div></div><div class="ep-stats"><div><b>'+good+' / '+r.ids.length+'</b>'+(review?'Reprise · hors score':'Score du quiz')+'</div>'+(review&&last?'<div><b>'+last.correct+' / '+last.total+'</b>Dernier quiz conservé</div>':'')+(!review&&first&&test.history.length>1?'<div><b>'+first.correct+' / '+first.total+'</b>Première tentative</div>':'')+'</div>'+
      (missed.length?'<h3>Notions à retravailler</h3>'+table+'<ul class="ep-errors">'+wrong.map(q=>'<li><strong>'+esc(q.question)+'</strong><p><b>Ta réponse :</b> '+esc(choices(q)[r.answers[q.id]?.choice])+'<br><b>Réponse attendue :</b> '+esc(choices(q)[correct(q,data.corrections?.[q.id])])+'</p><p>'+esc(data.corrections?.[q.id]?.correction)+'</p>'+(data.corrections?.[q.id]?.reformulation?'<p><b>Phrase corrigée :</b> '+esc(data.corrections[q.id].reformulation)+'</p>':'')+(q.remediations?.length?'<button type="button" class="ep-btn" data-ep="lesson" data-target="'+esc(q.remediations[0])+'">Revoir la mini-leçon associée</button>':'')+'</li>').join('')+'</ul>':'')+
      '<div class="ep-actions">'+(missed.length?'<button type="button" class="ep-btn primary" data-ep="retry">Retravailler mes erreurs</button>':'')+
      (review?'<button type="button" class="ep-btn" data-ep="show-full">Revoir le dernier bilan sur 10</button>':'<button type="button" class="ep-btn '+(missed.length?'':'primary')+'" data-ep="retake">Refaire un quiz : nouveau tirage</button>')+'</div>'+
      ((!review&&test.history.length>1)||older.length?'<details class="ep-history"><summary>Historique des scores</summary>'+(!review&&shownHistory?'<h3>Quiz mixtes sur 10</h3><ul>'+shownHistory+'</ul>':'')+(older.length?'<h3>Anciennes séries (avant V4.2.5)</h3><ul>'+older.join('')+'</ul>':'')+'</details>':'')+'</section>';
    }
    root.onclick=event=>{
      const b=event.target.closest('button[data-ep]');
      if(!b||!root.contains(b)||b.disabled)return;
      const action=b.dataset.ep, r=get(), i=safeIndex(r.index,r.ids), q=byId.get(r.ids[i]);
      if(action==='lesson'){open(1,b.dataset.target);return;}
      if(action==='show-full'){test.mode='full';save();view('[data-ep-focus]');return;}
      if(action==='retake'&&r.done){
        test.full=newRun(draw(data,{exclude:[...r.ids]}));test.mode='full';delete test.review;
        save();view('[data-ep-focus]');return;
      }
      if(action==='retry'&&r.done){
        if(beginReview(r.ids.filter(id=>!r.answers[id]?.ok))){save();view('[data-ep-focus]');}return;
      }
      if(action==='prev'){r.index=i-1;delete r.selected;save();view('[data-ep-focus]');return;}
      if(action==='choice'&&q&&!r.answers[q.id]){r.selected=Number(b.dataset.n);save();view('[data-n="'+r.selected+'"]');return;}
      if(action==='validate'&&q&&!r.answers[q.id]&&Number.isInteger(r.selected)){
        r.answers[q.id]={choice:r.selected,ok:r.selected===correct(q,data.corrections?.[q.id])};
        delete r.selected;save();view('[data-ep-feedback]');return;
      }
      if(action==='qnext'&&q&&r.answers[q.id]){
        if(i+1<r.ids.length){r.index=i+1;}
        else {
          const missing=r.ids.findIndex(id=>!r.answers[id]);
          if(missing>=0)r.index=missing;
          else if(!r.done){
            r.done=true;
            const score=runScore(r,data.practiceConfig?.version);
            if(test.mode==='review')test.reviews.push(score);
            else test.history.push(score);
          }
        }
        delete r.selected;save();view('[data-ep-focus]');
      }
    };
    save();view();
  }
  const practiceHeader=(data,active,title,desc,eyebrow)=>'<header class="ep-header"><div><p class="ep-kicker">CHAPITRE '+esc(data.practiceConfig?.chapitre||'03')+' · '+esc(eyebrow)+'</p><h1>'+esc(title)+'</h1><p>'+esc(desc)+'</p></div><div class="ep-header-mark" aria-hidden="true">'+(active?'M':'T')+'</div></header>';
  function flash(q,a,r,m,status,i,labelled){
    return '<section class="ep-flash"><button type="button" class="ep-flip '+(r.back?'is-back':'')+'" data-ep="flip" aria-label="'+esc(labelled)+'" aria-describedby="ep-active-face" aria-pressed="'+r.back+'"><span class="ep-flip-inner"><span class="ep-face ep-front" '+(r.back?'aria-hidden="true"':'id="ep-active-face"')+'><span class="ep-chip">RECTO · QUESTION</span><strong>'+esc(q.question)+'</strong><span class="ep-flip-prompt">Retourner la carte <span aria-hidden="true">↻</span></span></span><span class="ep-face ep-back" '+(!r.back?'aria-hidden="true"':'id="ep-active-face"')+'><span class="ep-chip">VERSO · RÉPONSE</span><strong>'+esc(a.reponse)+'</strong>'+(a.correction?'<span class="ep-explain">'+esc(a.correction)+'</span>':'')+(a.exemple?'<span class="ep-example">'+esc(a.exemple)+'</span>':'')+'<span class="ep-flip-prompt">Revenir à la question <span aria-hidden="true">↻</span></span></span></span></button><div class="ep-actions ep-flash-actions"><button class="ep-btn mastered" data-ep="mastered" aria-pressed="'+(status==='mastered')+'" '+(!m.cards[q.id]?.seen?'disabled':'')+'>Je maîtrise</button> <button class="ep-btn review" data-ep="review-status" aria-pressed="'+(status==='review')+'" '+(!m.cards[q.id]?.seen?'disabled':'')+'>À revoir</button><button class="ep-btn primary" data-ep="next">'+(i+1===r.ids.length?'Voir le bilan':'Suivant')+' <span aria-hidden="true">→</span></button></div><p class="ep-tip">Le statut est ton estimation, après avoir consulté la réponse. Tu peux aussi avancer sans classer la carte.</p></section>';
  }
  function option(text,n,chip,selected,expected,wrong,a){
    return '<button type="button" class="ep-choice choice-'+n+(selected?' chosen':'')+(expected?' correct':'')+(wrong?' incorrect':'')+'" data-ep="choice" data-n="'+n+'" aria-pressed="'+selected+'" '+(a?'disabled':'')+'><span class="ep-letter" aria-hidden="true">'+chip+'</span><span>'+esc(text)+(expected?'<small>✓ Bonne réponse</small>':'')+(wrong?'<small>✕ Ta réponse</small>':'')+'</span></button>';
  }
  function turn(root,b,r,c){
          b.classList.toggle('is-back',r.back);
          b.setAttribute('aria-pressed',String(r.back));
          b.setAttribute('aria-label',r.back?'Recto de la carte':'Verso de la carte');
          b.querySelectorAll('.ep-face').forEach(face=>{
            const visible=r.back===face.classList.contains('ep-back');
            if(visible){face.id='ep-active-face';face.removeAttribute('aria-hidden');}
            else {face.removeAttribute('id');face.setAttribute('aria-hidden','true');}
          });
          ['mastered','review-status'].forEach(x=>{root.querySelector('[data-ep="'+x+'"]').disabled=!c.seen;});
  }
  window.EVPractice={turn,practiceHeader,flash,option,progress,mount,summary,draw};
})();
