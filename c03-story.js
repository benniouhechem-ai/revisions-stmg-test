/* Scénarios fictifs : une flèche représente uniquement un flux réalisé dans l’hypothèse affichée. */
(() => {
  'use strict';
  const f=(from,to,type,label,why)=>({from,to,type,label,why});
  const step=(title,text,highlights,flows=[],conditional=false)=>({title,text,highlights,flows,conditional});
  const data=[
    {id:'velo',agent:'h',title:'Acheter un vélo électrique',summary:'Les Martin financent un achat avec leur épargne et un crédit.',steps:[
      step('Décider et établir son budget','M. et Mme Martin souhaitent acheter un vélo électrique à 1 800 €. Ils disposent de 800 € ; il leur manque donc 1 000 €. À ce stade, aucune monnaie n’a circulé.',['h']),
      step('Obtenir un crédit de 1 000 €','Après étude de leur demande, la banque accepte le crédit à la consommation et verse les fonds sur leur compte. Le crédit crée une dette : il ne s’agit pas d’un revenu.',['b','h'],[f('b','h','m','Crédit versé : 1 000 €','La banque verse les fonds aux ménages ; les ménages devront rembourser.')]),
      step('Commander le vélo','Avec 800 € disponibles et les 1 000 € empruntés, les Martin peuvent commander le vélo à 1 800 € TTC. Dans cet exemple, ils paient à la livraison : la commande seule ne donne pas encore lieu à un flux.',['h','e']),
      step('Vérifier le stock et, si nécessaire, s’approvisionner','Si le vélo est déjà en stock, le magasin peut préparer la livraison sans nouvel achat à l’étranger. Dans le cas représenté, le vélo n’est pas en stock : le magasin le commande à un fournisseur non résident. Il règle le fournisseur à réception du vélo, puis prépare la livraison aux Martin.',['r','e'],[f('r','e','r','Vélo importé','Dans cette hypothèse, le bien entre dans l’économie nationale avant la livraison aux Martin.'),f('e','r','m','Règlement du fournisseur','Dans ce scénario, le magasin paie le fournisseur non résident à réception du vélo.')],true),
      step('Recevoir et payer le vélo','Le magasin remet le vélo aux Martin, qui règlent le prix convenu. Le bien et le paiement circulent en sens opposés.',['e','h'],[f('e','h','r','Livraison du vélo','Le bien passe du magasin aux ménages.'),f('h','e','m','Paiement : 1 800 € TTC','Le paiement va des ménages au magasin.')]),
      step('Distinguer prix TTC et TVA','Si la vente est soumise à TVA, le prix TTC déjà payé inclut cette taxe. Le vendeur la collecte et reverse à l’administration la TVA éventuellement due, après déduction de la TVA récupérable selon les règles applicables. Ce flux n’est pas un nouveau paiement des Martin.',['e','a'],[f('e','a','m','Versement de la TVA si due','L’entreprise reverse la TVA nette due, le cas échéant.')],true),
      step('Rembourser ultérieurement le crédit','Les Martin remboursent les 1 000 € de capital selon l’échéancier et paient les intérêts prévus au contrat. Le montant des intérêts n’est pas donné. L’épargne initiale et le crédit financent le vélo ; le remboursement pèse sur le budget futur.',['h','b'],[f('h','b','m','Remboursement du capital','Les ménages remboursent le capital emprunté.'),f('h','b','m','Intérêts prévus au contrat','Les intérêts représentent un coût du crédit pour les ménages.')])
    ]},
    {id:'atelier',agent:'e',title:'Équiper un atelier',summary:'Une entreprise investit pour pouvoir effectuer d’autres réparations.',steps:[
      step('Décider d’investir','L’atelier veut acheter un banc de réparation durable. Il espère gagner du temps et rendre de nouveaux services. L’intention ne crée pas encore de flux.',['e']),
      step('Faire financer une partie du projet','Dans ce scénario, une banque accorde et verse un crédit d’équipement. L’emprunt donne lieu à une dette, indépendamment du succès du projet.',['b','e'],[f('b','e','m','Crédit d’équipement','La banque verse les fonds à l’atelier.')]),
      step('Commander, recevoir et régler l’équipement','L’atelier passe commande auprès d’un fournisseur non résident. Le bien d’équipement est livré, puis l’atelier règle le fournisseur dans ce scénario.',['e','r'],[f('r','e','r','Banc de réparation importé','Le fournisseur non résident livre le bien à l’atelier.'),f('e','r','m','Paiement de la machine','L’atelier règle le fournisseur.')]),
      step('Répondre à une demande supplémentaire','Une fois le banc installé, si des ménages commandent de nouvelles réparations, l’atelier fournit les services puis reçoit les paiements. La demande supplémentaire et une éventuelle embauche ne sont pas garanties.',['e','h'],[f('e','h','r','Nouveaux services de réparation','L’atelier réalise les prestations commandées.'),f('h','e','m','Règlement des réparations','Les clients paient l’atelier.')],true)
    ]},
    {id:'credit',agent:'b',title:'Financer un ménage',summary:'Un crédit soutient une dépense mais crée aussi une obligation de remboursement.',steps:[
      step('Examiner la demande','Une banque décide, après étude, d’accorder un prêt à un ménage qui veut financer des travaux. L’accord seul n’est pas le versement des fonds.',['b','h']),
      step('Mettre les fonds à disposition','Dans ce scénario, la banque crédite le compte du ménage. Ce dernier dispose de moyens de paiement, mais contracte une dette.',['b','h'],[f('b','h','m','Crédit travaux versé','La banque met les fonds à disposition du ménage.')]),
      step('Commander, faire réaliser et régler les travaux','Le ménage commande une prestation à une entreprise du bâtiment. L’entreprise réalise les travaux, puis le ménage règle la facture dans cet exemple.',['h','e'],[f('e','h','r','Travaux réalisés','L’entreprise fournit une prestation.'),f('h','e','m','Règlement de la facture','Le ménage paie l’entreprise.')]),
      step('Honorer les échéances','Le ménage rembourse le capital et les intérêts selon le contrat. Le remboursement mobilise son budget futur ; une baisse d’autres dépenses est possible, mais pas systématique.',['h','b'],[f('h','b','m','Échéances du crédit','Le ménage rembourse la banque et verse les intérêts prévus.')])
    ]},
    {id:'commune',agent:'a',title:'Rénover une médiathèque',summary:'Une dépense publique bénéficie à une entreprise et peut améliorer un service.',steps:[
      step('Décider d’engager des travaux','Une commune décide de rénover la médiathèque pour rendre ses locaux plus faciles d’accès. La décision et le vote du budget ne constituent pas encore un paiement.',['a']),
      step('Faire exécuter et régler le chantier','Une fois le budget voté et l’entreprise choisie, cette dernière réalise les travaux. Dans ce scénario, la commune règle la facture après leur réalisation.',['a','e'],[f('e','a','r','Travaux de rénovation','L’entreprise fournit les travaux à la commune.'),f('a','e','m','Paiement des travaux','La commune règle l’entreprise.')]),
      step('Rouvrir la médiathèque','Le prêt gratuit de livres reprend après la rénovation. Le ménage reçoit un service public, sans prix individuel facturé dans cet exemple.',['a','h'],[f('a','h','r','Service public de prêt','La commune fournit un service aux ménages.')]),
      step('Évaluer les effets','La fréquentation peut augmenter si les nouveaux aménagements répondent aux besoins des habitants. On ne peut pas déduire une hausse du nombre de prêts de la seule décision de rénover.',['a','h'],[],true)
    ]},
    {id:'export',agent:'r',title:'Passer une commande depuis l’étranger',summary:'Une commande non résidente peut soutenir l’activité d’un fabricant français.',steps:[
      step('Commander des vélos français','Un distributeur non résident choisit de commander des vélos à un fabricant français, qui accepte. La commande n’est ni la livraison ni le règlement.',['r','e']),
      step('Préparer la commande','Si le fabricant n’a pas les composants nécessaires en stock, il peut les commander à un fournisseur non résident. Dans l’hypothèse représentée, il les reçoit, les règle et fabrique les vélos avant de les exporter. Cet achat de composants est une importation distincte de l’exportation des vélos.',['e','r'],[f('r','e','r','Composants importés','Le fournisseur livre les composants au fabricant français.'),f('e','r','m','Règlement des composants','Le fabricant règle son fournisseur.')],true),
      step('Livrer et être payé','Le fabricant expédie les vélos au distributeur non résident, qui les règle. Du point de vue de la France, les vélos sont exportés.',['e','r'],[f('e','r','r','Vélos exportés','Les vélos quittent l’économie nationale.'),f('r','e','m','Paiement de l’exportation','Le distributeur non résident règle le fabricant.')]),
      step('Adapter la production si nécessaire','Pour des commandes durables, l’entreprise pourrait mobiliser davantage d’heures de travail, réorganiser la production ou recruter. Une commande ponctuelle ne suffit pas à conclure qu’elle embauchera.',['e','h'],[],true)
    ]}
  ];
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  function mount(host,ctx){
    let scenario=0,index=0;
    const name=key=>ctx.agents[key].name;
    function render(animate=true,focus=null){
      const current=data[scenario], point=current.steps[index];
      host.innerHTML=`<section class="ec3s">
      <label class="ec3s-choice">Décision de départ<select data-story-select>${data.map((s,i)=>`<option value="${i}" ${i===scenario?'selected':''}>${escape(name(s.agent))} · ${escape(s.title)}</option>`).join('')}</select></label>
      <p class="ec3s-summary">${escape(current.summary)}</p>
      <ol class="ec3s-progress" aria-label="Étapes du scénario">${current.steps.map((s,i)=>`<li><button type="button" class="${i<index?'is-past':''}" data-story-step="${i}" title="${escape(s.title)}" aria-label="Étape ${i+1} : ${escape(s.title)}"${i===index?' aria-current="step"':''}>${i+1}</button></li>`).join('')}</ol>
      <div class="ec3s-step">
        <p class="ec3s-kicker">ÉTAPE ${index+1}/${current.steps.length} ${point.conditional?'<span>Hypothèse</span>':''}</p>
        <h2 tabindex="-1">${escape(point.title)}</h2><p>${escape(point.text)}</p>
        <div class="ec3s-agents"><b>Agents concernés</b><span>${point.highlights.map(name).map(escape).join(' · ')}</span></div>
        ${point.flows.length?`<ul class="ec3s-flows" aria-label="Sens et nature des flux">${point.flows.map(flow=>`<li data-nature="${flow.type}"><b>Flux ${flow.type==='r'?'réel':'monétaire'} · ${escape(flow.label)}</b><span>${escape(name(flow.from))} → ${escape(name(flow.to))}</span><small>${escape(flow.why)}</small></li>`).join('')}</ul>`:'<p class="ec3s-noflow">Pas de nouveau flux représenté à cette étape.</p>'}
      </div>
      <div class="ec3s-actions">${index>0?'<button type="button" data-story-prev>← Étape précédente</button>':''}${index<current.steps.length-1?'<button type="button" class="ec3s-main" data-story-next>Étape suivante →</button>':'<button type="button" class="ec3s-main" data-story-restart>Rejouer le scénario ↻</button>'}${point.flows.length?'<button type="button" data-story-replay aria-label="Rejouer les flux sur la carte">↻ Rejouer les flux</button>':''}</div>
      </section>`;
      ctx.draw({flows:point.flows,highlights:point.highlights,sequential:true,animate});
      if(focus)host.querySelector(focus)?.focus({preventScroll:true});
    }
    const seen=new Set([0]);
    function advance(i,focus){
      index=i;render(true,focus);
      seen.add(i);
      if(i===data[scenario].steps.length-1 && seen.size===i+1) ctx.onBilan?.();
      if(data[scenario].steps[i].flows.length&&matchMedia('(max-width:730px)').matches)ctx.showMap?.({keepFocus:true});
      ctx.announce?.('Étape '+(index+1)+' : '+data[scenario].steps[index].title);
    }
    const change=e=>{
      if(!e.target.matches('[data-story-select]'))return;
      seen.clear();scenario=Number(e.target.value);advance(0,'[data-story-select]');
    };
    const click=e=>{
      const b=e.target.closest('button');
      if(!b||!host.contains(b))return;
      if(b.hasAttribute('data-story-step')) {const i=Number(b.dataset.storyStep);advance(i,`[data-story-step="${i}"]`);}
      else if(b.hasAttribute('data-story-prev'))advance(index-1,'.ec3s-step h2');
      else if(b.hasAttribute('data-story-next'))advance(index+1,'.ec3s-step h2');
      else if(b.hasAttribute('data-story-restart'))advance(0,'.ec3s-step h2');
      else if(b.hasAttribute('data-story-replay')){render(true,'[data-story-replay]');ctx.showMap?.();ctx.announce?.('Animation des flux relancée.');}
    };
    host.addEventListener('change',change);host.addEventListener('click',click);render(false);
    return ()=>{host.removeEventListener('change',change);host.removeEventListener('click',click);};
  }
  window.C03CityStory={mount,data};
})();
