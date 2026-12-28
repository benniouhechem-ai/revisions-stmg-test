const Workshops=(()=>{
  const names={4:'L’Atelier des possibles',5:'La Manufacture des chiffres',6:'Le Grand Partage'};
  const fmt=x=>x==null?'—':x.toLocaleString('fr-FR',{maximumFractionDigits:2});
  const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  function hasTrace(text){
    const words=String(text||'').normalize().toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];
    const chars=words.join('');
    return chars.length>=8&&new Set(chars).size>=3&&new Set(words).size>=2&&
      !/(.)\1{4,}|^(.{1,4})\2{2,}$/u.test(chars);
  }
  const key=n=>'eduvision-m009-immersion-v1-'+n;
  const memory=new Map();
  function load(n){
    if(memory.has(n)) return memory.get(n);
    let s;
    try{
      s=JSON.parse(localStorage.getItem(key(n))||'{}');
      if(!s||typeof s!=='object'||Array.isArray(s)) throw Error();
      if(n===4){
        M009.cycle(settings(s));
        for(const plan of s.runs??[]) M009.cycle(plan);
      }
      if(n===6){
        M009.share(100,Number(s.initial||60));
        M009.share(110,Number(s.next||66));
      }
    }catch{s={unreadable:true};}
    memory.set(n,s);
    return s;
  }
  const sprite=k=>'<img alt="" class="m9sprite" src="m009/web/sprites/'+k+'.webp">';
  const vignette=k=>'<img alt="" class="m9thumb" src="m009/web/vignettes/'+k+'.webp">';
  function page(n){
    const d=Lessons009[n],a=d.art;
    const zone=(z,i,point)=>'<button data-zone="'+i+'" aria-label="'+esc(z.label)+'" '+
      (point?'style="left:'+100*z.anchor[0]+'%;top:'+100*z.anchor[1]+'%"':'')+'>'+(i+1)+(point?'':' · '+esc(z.label))+'</button>';
    return '<p>Simulation · Données fictives</p><div class="m9layout"><aside><div class="m9scene"><img src="m009/'+a.scene+'" alt="'+esc(a.alt)+'">'+
      a.zones.map((z,i)=>zone(z,i,true)).join('')+'</div><div class="m9zones">'+a.zones.map((z,i)=>zone(z,i,false)).join('')+'</div>'+
      '<h2>Missions</h2>'+d.immersion.missions.map((m,i)=>'<details><summary>'+(i+1)+' · '+esc(m.goal)+'</summary>'+m.rules.map(t=>'<p>'+esc(t)+'</p>').join('')+'</details>').join('')+'</aside>'+
      '<section class="workshop w'+n+'"><div data-body></div><label>Ma justification<textarea maxlength="1800" data-field="note">'+esc(load(n).note)+'</textarea></label>'+
      '<button data-finish>Terminer les missions</button><p role="status" data-check></p><small role="status" data-storage></small></section></div>';
  }
  function remaining(n,s){
    if(n===4){
      const runs=s.runs||[];
      if(!runs.some(x=>!x.machine&&!x.training&&x.stock===72)) return 'Lance un cycle manuel.';
      if(!runs.some(x=>x.machine&&x.stock===72)) return 'Essaie la machine avant la pénurie.';
      if(!runs.some(x=>x.stock===45)) return 'Lance un cycle avec la pénurie.';
      if(!s.experiment||!s.research) return 'Essaie le banc de recherche.';
    }
    if(n===5){
      if(!M009.chain.every((_,i)=>s['piece'+i])||!s.costs) return 'Classe les pièces et choisis les coûts de l’école.';
      if(!s.checked||!['va0','va1','va2','market','school','schoolVA','total','gdp'].every(k=>s[k]&&Number.isFinite(+s[k]))) return 'Renseigne tous les montants et vérifie ton bilan.';
      if(!s.unit||!s.price||!s.idh) return 'Change les deux indicateurs puis choisis une dimension de l’IDH.';
    }
    if(n===6){
      if(!s.initial||!s.next) return 'Essaie les deux répartitions.';
      if(!s.checked||!M009.households.every((rows,i)=>s['income'+i]&&rows.every((_,j)=>s['h'+i+j]))) return 'Classe les flux et compare les trois revenus.';
      if(!s.denom) return 'Compare les deux graphiques officiels et choisis le dénominateur.';
    }
    return hasTrace(s.note)?'':'Justifie ta comparaison par écrit (deux mots distincts et huit lettres ou chiffres minimum).';
  }
  const panel=(name,body)=>'<section><h2>'+name+'</h2>'+body+'</section>';
  const bar=(value,max)=>'<meter min="0" max="'+max+'" value="'+value+'" aria-label="'+fmt(value)+' sur '+fmt(max)+'"></meter>';
  const number=(s,k,label)=>'<label>'+label+'<input type="number" step="any" data-field="'+k+'" value="'+esc(s[k])+'"></label>';
  const action=(id,label)=>'<button data-action="'+id+'">'+label+'</button>';
  const options=(k,value,list)=>'<select data-field="'+k+'">'+list.map(([v,t])=>'<option value="'+v+'" '+(String(value)===String(v)?'selected':'')+'>'+t+'</option>').join('')+'</select>';
  const stations=['Découpe','Assemblage','Finition','Panneaux'];
  const settings=s=>({cut:s.cut??2,assemble:s.assemble??2,finish:s.finish??2,machine:!!s.machine,training:!!s.training,stock:s.short?45:72});
  // Les quantités restent disponibles sous forme de texte à côté des graphiques.
  function strip(values,max){
    const colors=['#196d64','#d78a29','#47539b','#963c66'];
    let offset=0;
    const blocks=values.map((v,i)=>{
      const x=offset,width=300*v/max;
      offset+=width;
      return '<rect x="'+x+'" width="'+width+'" height="18" fill="'+colors[i]+'"/>';
    });
    return '<svg class="m9-strip" aria-hidden="true" viewBox="0 0 300 18">'+blocks.join('')+'</svg>';
  }
  function queue(value){
    const pieces=Array.from({length:value},(_,i)=>
      '<rect x="'+(i%24*10)+'" y="'+(Math.floor(i/24)*10)+'" width="8" height="8" rx="1"/>');
    return '<svg class="m9-queue" aria-hidden="true" viewBox="0 0 240 30">'+pieces.join('')+'</svg>';
  }
  function factory(s){
    const plan=settings(s), r=M009.cycle(plan);
    const box=(k,label)=>'<label><input type="checkbox" data-field="'+k+'" '+(s[k]?'checked':'')+'> '+label+'</label>';
    const controls=['cut','assemble','finish'].map((k,i)=>'<div>'+sprite(['c04-operateur','c04-operatrice','c04-responsable'][i])+sprite(['c04-pieces-decoupees','c04-pupitre-semi-assemble','c04-pupitre-fini'][i])+'<br><b>'+stations[i]+'</b><p>'+
      action(k+'-', '−')+' '+plan[k]+' '+action(k+'+','+')+'</p>'+bar(r.capacity[i],180)+
      '<br>Capacité '+r.capacity[i]+(r.limits.includes(i)?'<br><b>Poste limitant</b>':'')+(i<2?'<br>En attente '+r.queues[i]+queue(r.queues[i]):'')+'</div>').join('');
    let history='',previous=null;
    for(const p of s.runs||[]){
      const row=M009.cycle(p),delta=M009.gain(previous,row.rate);
      history='<li>'+[p.cut,p.assemble,p.finish].join('/')+(p.machine?' · Machine':' · Manuel')+(p.training?' · Formation':'')+
        ' · '+p.stock+' panneaux → '+row.output+' pupitres · '+row.hours+' h-personnes · '+row.cost+' € · '+fmt(row.rate)+'/h'+
        (delta==null?'':' · '+fmt(delta)+' %')+' · '+row.limits.map(i=>stations[i]).join(', ')+'</li>'+history;
      previous=row.rate;
    }
    return panel('Commande de 58 pupitres','<p>Cycle de 4 h · 80 € par salarié · 1 panneau par pupitre. Cadences manuelles par salarié : 20, 24 et 30.</p>'+
      sprite('c04-machine')+box('machine','Machine · 150 € · découpe 60 avec opérateur')+box('training','Formation · 30 € · assemblage 30 par salarié')+
      sprite('c04-panneaux')+box('short','Pénurie · 45 panneaux au lieu de 72')+'<div class="stations">'+controls+'</div>')+
      panel('Prévision', '<div aria-live="polite">'+r.staff+' / 6 salariés · Coût partiel '+r.cost+' / 580 €<br>'+
        (r.valid?'Stock restant · '+Math.max(0,plan.stock-r.capacity[0])+' panneaux · '+r.hours+' h-personnes<br><strong>'+r.output+' pupitres · '+(r.output>=58?'Commande couverte':'Commande incomplète')+' · '+fmt(r.rate)+' par heure de travail</strong><br>Limite : '+r.limits.map(i=>stations[i]).join(', ')+bar(r.output,72):
        'Prévois au moins une personne par poste, six au plus et respecte le budget.')+'</div>'+action('run','Lancer le cycle').replace('<button','<button '+(r.valid?'':'disabled')))+
      panel('Essais · variation depuis le cycle précédent','<ol reversed>'+history+'</ol><p>Explique le changement de facteur limitant.</p>')+
      panel('Banc de recherche','<label>Heures, plans et matériaux'+options('research',s.research,[['','Choisir…'],['in','Intrants'],['out','Résultats']])+'</label>'+action('experiment','Lancer un essai')+
        (s.experiment?'<p>Heures, plans et matériaux sont des intrants. Résultat possible · '+ (s.experiment%2?'Prototype fonctionnel':'Essai non concluant')+' · Aucun brevet garanti. Compare les résultats en relançant.</p>':''));

  }
  function accounts(s){
    const fields=M009.chain.map(([name,p,c],i)=>vignette(['c05-ferme','c05-moulin','c05-boulangerie'][i])+sprite(['c05-ble','c05-farine','c05-pain'][i])+'<h3>'+name+'</h3><label>Quelle pièce représente les CI ?'+options('piece'+i,s['piece'+i],[['','Choisir…'],...[c,p].sort((a,b)=>i===1?a-b:b-a).map(v=>[v,v+' k€'])])+'</label>'+number(s,'va'+i,'VA · Production '+p+' et CI '+c)).join('');
    const comparisons=s.unit==='person';
    const values=[[345,10],[480,20]].map(([g,p])=>M009.indicator(comparisons?'person':'total',g,p));
    const volume=s.price==='volume', year=volume?362.25:379.5;
    return panel('Chaîne de production · k€','<p>Production − consommations intermédiaires (CI). Le moulin utilise 100 de grain et la boulangerie 180 de farine. Les autres CI sont importées.</p>'+
      fields+number(s,'market','VA de la chaîne'))+
      panel('École gratuite','<p>CI importées 25 · Rémunérations 90 · Consommation de capital fixe 10 · Autres impôts nets sur la production 0.</p>'+
      vignette('c05-ecole')+'<label>Coûts de production'+options('costs',s.costs,[['','Choisir…'],['ci','CI seules'],['all','CI, rémunérations et capital consommé'],['salary','Rémunérations seules']])+'</label>'+(s.costs?strip([25,90,10],125):'')+number(s,'school','Production non marchande')+number(s,'schoolVA','VA de l’école'))+
      panel('Publier le bilan',number(s,'total','Somme des quatre VA')+number(s,'gdp','PIB · Impôts sur les produits 20, subventions 5')+
        action('publish','Vérifier mon bilan')+'<div role="status" data-result></div>')+
      panel('Salle des indicateurs · autre série','<p>A · 345 Md€ pour 10 millions d’habitants<br>B · 480 Md€ pour 20 millions</p><label>Comparer'+
        options('unit',s.unit,[['total','PIB (Md€)'],['person','PIB par habitant (€)']])+'</label>'+
        values.map((v,i)=>'<p>'+['A','B'][i]+' · '+fmt(v)+(comparisons?' €/hab.':' Md€')+bar(v,Math.max(...values))+'</p>').join('')+
        '<label>A en N+1'+options('price',s.price,[['current','Prix courants'],['volume','Prix de N']])+'</label><p>'+fmt(year)+' Md€ · +'+fmt(M009.gain(345,year))+' %'+(volume?' en volume':' en valeur')+'</p><p>Justifie ton choix d’indicateur et précise une limite.</p><label>Dimension de l’IDH'+options('idh',s.idh,[['','Choisir…'],['health','Santé'],['education','Éducation'],['life','Niveau de vie']])+'</label>'+
        (s.idh?'<p>'+esc(Lessons009[5].notions.find(x=>x.term==='IDH').definition)+'</p>':''));

  }
  function distribution(s){
    function chart(va,wage){
      const r=M009.share(va,wage);
      const parts=[wage,5,r.surplus];
      return (r.valid?'':'<p>Ce choix ne respecte pas les deux contraintes.</p>')+'<h3>VA · '+va+' k€</h3>Montants sur 110 k€'+strip(parts,110)+
        'Parts sur 100 %'+strip(parts,va)+['Rémunérations','Autres impôts nets','EBE'].map((label,i)=>{
        const x=parts[i];
        return '<p class="m9-key">'+label+' · '+x+' k€ ('+fmt(100*x/va)+' %)</p>';
      }).join('');
    }
    const choose=(k,xs)=>'<label>Rémunérations en k€'+options(k,s[k],xs.map(x=>[x,x]))+'</label>';
    const margin=Lessons009[6].immersion.data.officialMargin;
    return panel('Négocier le partage','<p>Rémunérations, cotisations employeur incluses, ≥ 60 k€ · EBE ≥ 25 k€. L’EBE n’est pas le bénéfice net.</p>'+
      '<div class="comparison"><div>'+choose('initial',[60,65,70,55,75])+chart(100,Number(s.initial||60))+'</div><div>'+choose('next',[66,70])+chart(110,Number(s.next||66))+'</div></div><p>Que deviennent le montant et la part des rémunérations ?</p>')+
      panel('Trois foyers indépendants · €/mois','<p>Classe chaque montant une seule fois. Ces foyers ne représentent pas un budget public.</p>'+
        sprite('commun-dossier')+M009.households.map((rows,i)=>vignette('c06-foyer-'+'abc'[i])+'<h3>Foyer '+('ABC'[i])+'</h3>'+rows.map(([label,x],j)=>'<label>'+label+' · '+fmt(x)+options('h'+i+j,s['h'+i+j],[['','Choisir…'],[0,'Travail'],[3,'Patrimoine'],[4,'Revenu mixte'],[1,'Prélèvement'],[2,'Transfert']])+'</label>').join('')+number(s,'income'+i,'Revenu disponible')).join('')+
        action('compare','Comparer les écarts')+'<div role="status" data-result></div>')+
      panel('France · Insee',Lessons009[6].immersion.data.officialCharts.map(Course9.chart).join('')+
        '<label>Part des rémunérations des SNF · Quel total en Md€ ?'+options('denom',s.denom,[['','Choisir…'],['all','2 664,9'],['snf','1 543,8']])+'</label>'+
        (s.denom?'<p>'+(s.denom==='snf'?'VA des SNF':'Attention, ce total concerne tous les secteurs')+' · '+esc(Lessons009[6].immersion.missions[3].feedback)+'</p>'+Course9.chart({title:'Taux de marge',kind:'bar',headers:['Année',margin.unit],rows:margin.years.map((year,i)=>[year,margin.values[i]]),note:Lessons009[6].sources.find(x=>x.id===margin.sourceId).title}):''));

  }
  function feedback(n,s){
    if(n===5){
      const a=M009.accounts();
      if(Number(s.market)===580) return '580 additionne les productions. Le grain et la farine sont comptés plusieurs fois et les CI importées restent incluses.';
      if(M009.chain.some(([,p,c],i)=>Number(s['piece'+i])!==c)) return 'Vérifie les consommations intermédiaires de la chaîne.';
      if(s.costs!=='all') return 'Revois les trois coûts de la production non marchande.';
      const check={va0:a.values[0],va1:a.values[1],va2:a.values[2],market:a.market,school:a.school,schoolVA:a.schoolVA,total:a.total,gdp:a.gdp};
      const missing=Object.keys(check).filter(k=>!s[k]||Number(s[k])!==check[k]);
      if(missing.length) return 'À revoir : '+missing.map(k=>({va0:'ferme',va1:'moulin',va2:'boulangerie',market:'chaîne',school:'production de l’école',schoolVA:'VA de l’école',total:'VA totale',gdp:'PIB'})[k]).join(', ')+'.';
      return 'Bilan publié · 705 − 375 = '+a.total+' de VA. PIB = '+a.total+' + 20 − 5 = '+a.gdp+' k€.'+
        strip([...a.values,a.schoolVA],a.total)+'Ferme 80 · Moulin 60 · Boulangerie 90 · École 100';
    }
    const rows=M009.households.map(M009.income);
    for(const [i,items] of M009.households.entries()){
      if(items.some(([label,,type],j)=>s['h'+i+j]!==String(type||({'Revenu mixte':4,'Loyer':3,'Intérêts et dividendes':3}[label]||0)))) return 'Vérifie le classement du foyer '+'ABC'[i]+'.';
      if(Number(s['income'+i])!==rows[i].available) return 'Vérifie le revenu disponible du foyer '+'ABC'[i]+'.';
    }
    return rows.map((r,i)=>'<h3>Foyer '+'ABC'[i]+'</h3>Primaire · '+fmt(r.primary)+' €'+bar(r.primary,3400)+'Disponible · '+fmt(r.available)+' €'+bar(r.available,3400)).join('')+
      'Écart maximal avant redistribution : '+fmt(M009.gap(rows.map(r=>r.primary)))+' €. Après : '+fmt(M009.gap(rows.map(r=>r.available)))+' €. Résultat limité à ces trois foyers.';
  }
  function bind(root,n,complete){
    const s=load(n), body=root.querySelector('[data-body]'), status=root.querySelector('[data-storage]');
    const targets={4:['short','cut+','assemble+','finish+','run'],5:['va0','va1','va2','school','market'],6:['initial','next','compare','h00','h10','h20']};
    root.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>{
      const k=targets[n][b.dataset.zone],el=body.querySelector('[data-field="'+k+'"],[data-action="'+k+'"]');
      el.scrollIntoView({block:'center'});el.focus({preventScroll:true});
    });
    root.querySelector('[data-finish]').onclick=()=>{
      const message=remaining(n,s);
      root.querySelector('[data-check]').textContent=message||'Missions réalisées · Résultat indépendant de la progression.';
      if(!message) complete();
    };
    const save=()=>{
      try{
        if(s.unreadable) throw Error();
        localStorage.setItem(key(n),JSON.stringify(s));
        status.textContent='Essai enregistré sur cet appareil.';
      }catch{status.textContent='Sauvegarde indisponible. Essai conservé en mémoire uniquement.';}
    };
    function paint(){
      body.innerHTML=({4:factory,5:accounts,6:distribution})[n](s);
      body.querySelectorAll('[data-action]').forEach(b=>{
        const id=b.dataset.action, k=id.slice(0,-1);
        if(['cut','assemble','finish'].includes(k)){
          const plus=id.endsWith('+');
          b.setAttribute('aria-label',(plus?'Ajouter à ':'Retirer de ')+stations[['cut','assemble','finish'].indexOf(k)]);
          b.disabled=settings(s)[k]===(plus?6:0);
        }
      });
      if(n!==4&&s.checked) body.querySelector('[data-result]').innerHTML=feedback(n,s);
    }
    const host=body.parentElement;
    host.oninput=event=>{
      const el=event.target,k=el.dataset.field;
      if(!k) return;
      s[k]=el.type==='checkbox'?el.checked:el.value;
      if(k!=='note'&&!['price','unit','initial','next','denom','idh'].includes(k)){
        delete s.checked;
        const result=body.querySelector('[data-result]');
        if(result) result.textContent='';
      }
      save();
    };
    host.onchange=event=>{
      const el=event.target;
      if(!el.matches('select,input[type=checkbox]')) return;
      const k=el.dataset.field;
      if(/^h[0-9]|^piece/.test(k)) return;
      paint();body.querySelector('[data-field="'+k+'"]').focus({preventScroll:true});
    };
    body.onclick=event=>{
      const id=event.target.dataset.action;
      if(!id) return;
      if(n!==4){
        s.checked=true;save();
        body.querySelector('[data-result]').innerHTML=feedback(n,s);
        return;
      }
      const plan=settings(s);
      if(id==='experiment') s.experiment=(s.experiment||0)+1;
      else if(id==='run'){
        if(!M009.cycle(plan).valid) return;
        s.runs=[...(s.runs||[]),plan];
      }else{
        const k=id.slice(0,-1);
        s[k]=plan[k]+(id.endsWith('+')?1:-1);
      }
      save();paint();
      const button=body.querySelector('[data-action="'+id+'"]');
      const fallback=id.slice(0,-1)+(id.endsWith('+')?'-':'+');
      (button.disabled?body.querySelector('[data-action="'+fallback+'"]'):button)?.focus({preventScroll:true});
    };
    paint();
    if(s.unreadable) status.textContent='Ancien essai illisible, conservé sans modification.';
  }
  return {names,page,bind,hasTrace};
})();
