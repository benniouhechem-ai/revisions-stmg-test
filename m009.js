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
    if(n===4) return Atelier.markup();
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
  // ── DÉDALE · C04 « L’Atelier des possibles » ───────────────────────────────
  // Interface de jeu seulement : les calculs viennent de M009.cycle, la règle de
  // validation de remaining(4), la sauvegarde conserve la clé et le format v1.
  const Atelier=(()=>{
    const MISSIONS=[
      {name:'Prise de poste',who:'Inès, cheffe d’équipe',
        say:'Six personnes, des outils à main, 72 panneaux. Montre-moi combien de pupitres tu peux sortir en 4 heures.',
        goal:'Sortir 40 pupitres sans machine ni formation.',
        won:p=>!p.machine&&!p.training&&p.stock===72&&M009.cycle(p).output>=40,
        hint:'Regarde où les pièces s’entassent et qui attend. Déplace une personne vers le poste qui freine les autres.',
        lesson:'La production suit le poste le plus lent. À moyens donnés, la façon de répartir le travail change le résultat.'},
      {name:'La grosse commande',who:'M. Weber, proviseur',
        say:'La rentrée approche : il me faut 58 pupitres. Votre budget pour ce cycle est de 580 €.',
        goal:'Livrer au moins 58 pupitres sans dépasser 580 €.',
        won:p=>p.stock===72&&M009.cycle(p).valid&&M009.cycle(p).output>=58,
        hint:'La découpeuse accélère un poste. Que devient alors le poste suivant ? Une équipe formée assemble plus vite.',
        lesson:'La machine remplace une partie du travail de découpe (substitution). Elle a aussi besoin d’un opérateur et d’un assemblage capable de suivre (complémentarité).'},
      {name:'Le camion en retard',who:'Sami, magasinier',
        say:'Mauvaise nouvelle : seulement 45 panneaux sont arrivés. Le client accepte 45 pupitres, mais il faut dépenser le moins possible.',
        goal:'Sortir 45 pupitres pour 550 € au maximum.',
        won:p=>p.stock===45&&M009.cycle(p).output===45&&M009.cycle(p).cost<=550,
        hint:'Aucune technique ne fabrique un panneau manquant. Quelle dépense ne sert plus à rien quand la matière limite tout ?',
        lesson:'La matière devient la contrainte : payer pour de la capacité que l’on ne peut pas utiliser augmente le coût sans augmenter la production.'},
      {name:'Le labo',who:'Lina, conceptrice',
        say:'Je veux essayer un nouveau système d’assemblage. J’ai besoin d’heures, de plans et de matériaux.',
        goal:'Qualifier les moyens engagés, puis lancer un essai.'}
    ];
    const POSTS=[
      {k:'cut',name:'Découpe',color:'#196d64',verb:'découpés'},
      {k:'assemble',name:'Assemblage',color:'#b9671a',verb:'assemblés'},
      {k:'finish',name:'Finition',color:'#47539b',verb:'terminés'}
    ];
    const CSS=`
.dd4{--ink:#14213a;max-width:980px;margin:0 auto;color:var(--ink);text-align:left}
.dd4 *{box-sizing:border-box}
.course9 .dd4 button{min-height:44px;min-width:44px;border:2px solid #243a5e;border-radius:12px;background:#fff;color:#14213a;font:inherit;font-weight:700;padding:8px 12px;cursor:pointer;margin:0}
.course9 .dd4 button:disabled{opacity:.4;cursor:default}
.course9 .dd4 button.dd-go{background:#c2410c;border-color:#c2410c;color:#fff;font-size:1.1rem;width:100%}
.course9 .dd4 label{display:block;background:none;padding:0;margin:8px 0}
.course9 .dd4 select,.course9 .dd4 textarea{width:100%}
.dd4 h2{font-size:1.15rem;margin:0 0 8px}
.course9 .dd4 svg{display:block;width:100%;height:auto;max-width:100%}
.course9 .dd4 .dd-brief svg{width:64px;height:64px}
.dd-card{background:#fff;border:1px solid #cdd8e4;border-radius:18px;padding:14px;margin:12px 0}
.dd-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
.course9 .dd4 .dd-tabs button{font-size:.82rem;padding:6px 3px;border-width:1px;line-height:1.2;overflow-wrap:anywhere}
.course9 .dd4 .dd-tabs button[aria-pressed=true]{background:#14213a;color:#fff}
.dd-brief{display:grid;grid-template-columns:64px 1fr;gap:12px;align-items:start}
.dd-brief svg{width:64px;height:64px}
.dd-brief p{margin:2px 0}
.dd-goal{background:#fff3d6;border-radius:10px;padding:8px 10px;font-weight:700}
.dd-hud{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;background:#14213a;color:#fff;border-radius:16px;padding:10px;text-align:center}
.dd-hud b{display:block;font-size:1.2rem}.dd-hud span{font-size:.75rem}
.dd-hud .over b{color:#ffb4a2}
.dd-floor{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin-top:8px}
.dd-post{background:#eef3f8;border:3px solid transparent;border-radius:16px;padding:6px;text-align:center;min-width:0}
.dd-post h3{margin:2px 0;font-size:1rem}

.dd-post.slow{border-color:#c2410c;background:#fff0e8}
.dd-state{min-height:2.7em;margin:4px 0;font-size:.85rem;font-weight:700}
.dd-cap{font-size:.8rem;margin:2px 0}
.dd-step{display:flex;justify-content:center;align-items:center;gap:10px}
.dd-step output{font-size:1.4rem;font-weight:800;min-width:1.4em}
.dd-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:8px}
.course9 .dd4 .dd-options button{text-align:left}
.course9 .dd4 .dd-options button[aria-pressed=true]{background:#dff3ee;border-color:#196d64}
.dd-options small{display:block;font-weight:400}
.dd-clock{display:flex;align-items:center;gap:10px;margin:10px 0}
.dd-clock progress{flex:1;height:14px;margin:0}
.dd-result{border-left:6px solid #c2410c}.dd-result.ok{border-left-color:#196d64}
.dd-stars{letter-spacing:2px}
.dd-log{list-style:none;padding:0;margin:0}
.dd-log li{border-top:1px solid #dde5ee;padding:8px 0;font-size:.9rem}
.dd-bar{display:block;height:10px;border-radius:5px;background:#196d64;margin:3px 0}
.dd-compare{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.dd-check{list-style:none;padding:0}.dd-check li{padding:3px 0}
.dd-arm,.dd-blade{transform-box:fill-box}
.running .work .dd-arm{animation:dd-arm .5s ease-in-out infinite alternate;transform-origin:top left}
.running .work .dd-blade{animation:dd-spin .4s linear infinite;transform-origin:center}
@keyframes dd-arm{from{transform:rotate(-25deg)}to{transform:rotate(30deg)}}
@keyframes dd-spin{to{transform:rotate(360deg)}}
@media(max-width:700px){.dd-floor{grid-template-columns:repeat(2,minmax(0,1fr))}.dd-hud b{font-size:1rem}.dd-options,.dd-compare{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){.dd4 *{animation:none!important}}`;

    const person=(x,y,color,scale=1)=>'<g transform="translate('+x+' '+y+') scale('+scale+')">'+
      '<circle cx="10" cy="7" r="7" fill="#e8b48c"/><path d="M2 6q8-12 16 0z" fill="#f2b705"/>'+
      '<rect x="3" y="15" width="14" height="18" rx="5" fill="'+color+'"/><rect x="5" y="31" width="4" height="10" fill="#243a5e"/><rect x="11" y="31" width="4" height="10" fill="#243a5e"/>'+
      '<g class="dd-arm"><rect x="15" y="17" width="12" height="4" rx="2" fill="#e8b48c"/></g></g>';
    const panel=(x,y)=>'<rect x="'+x+'" y="'+y+'" width="22" height="5" rx="1" fill="#c99355" stroke="#8a5a2b" stroke-width=".7"/>';
    const desk=(x,y)=>'<g transform="translate('+x+' '+y+')"><path d="M0 3h18l-2-3H2z" fill="#c99355"/><rect y="3" width="18" height="3" fill="#8a5a2b"/><path d="M2 6v7M16 6v7" stroke="#243a5e" stroke-width="2"/></g>';
    const stack=(count,x,y,cols,draw,dx,dy,max)=>Array.from({length:Math.min(count,max)},(_,i)=>draw(x+(i%cols)*dx,y-Math.floor(i/cols)*dy)).join('');
    const scene=body=>'<svg viewBox="0 0 160 130" aria-hidden="true"><rect width="160" height="130" rx="10" fill="#f8fafc"/><rect y="104" width="160" height="26" fill="#d9e1ea"/>'+body+'</svg>';
    function postArt(i,plan,queue){
      const n=plan[POSTS[i].k];
      let art=Array.from({length:n},(_,w)=>person(6+(w%3)*32+(i?18:0),w<3?54:4,POSTS[i].color,1.3)).join('');
      if(i===0&&plan.machine) art+='<g><rect x="100" y="62" width="54" height="44" rx="6" fill="#43546f"/><rect x="106" y="68" width="24" height="10" rx="2" fill="#8ff0c4"/><g class="dd-blade"><circle cx="128" cy="92" r="11" fill="#cbd5e1"/><path d="M128 79v26M115 92h26M119 83l18 18M137 83l-18 18" stroke="#64748b" stroke-width="2"/></g></g>';
      else art+='<rect x="'+(i?18:100)+'" y="96" width="'+(i?124:52)+'" height="7" rx="2" fill="#8a5a2b"/>';
      // Pièces en attente à l’entrée du poste (une vignette = 3 pièces).
      if(i) art+=stack(Math.ceil(queue/3),2,122,6,panel,26,6,24);
      return scene(art);
    }
    const stockArt=left=>scene('<path d="M8 20h144M8 20v84M152 20v84" stroke="#64748b" stroke-width="4" fill="none"/>'+stack(Math.ceil(left/3),14,98,5,panel,27,9,24));
    const doneArt=out=>scene('<g transform="translate(4 8)"><rect width="92" height="46" rx="4" fill="#dbe7f3" stroke="#243a5e"/><path d="M92 14h30l18 18v14H92z" fill="#c2410c"/><circle cx="24" cy="50" r="8" fill="#14213a"/><circle cx="112" cy="50" r="8" fill="#14213a"/></g>'+stack(Math.ceil(out/3),6,112,7,desk,22,16,24));
    const face=i=>'<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="20" fill="'+['#cdeee6','#dbe4ff','#ffe6c7','#f3ddff'][i]+'"/>'+person(10,7,['#196d64','#243a5e','#b9671a','#963c66'][i])+'</svg>';

    const planText=p=>p.cut+'/'+p.assemble+'/'+p.finish+' · '+(p.machine?'découpeuse':'à la main')+(p.training?' · formation':'')+' · '+p.stock+' panneaux';
    function explain(p){
      const r=M009.cycle(p), out=[];
      const names=r.limits.map(i=>['la découpe','l’assemblage','la finition','le stock de panneaux'][i]);
      if(r.limits.filter(i=>i<3).length===3) out.push('Les trois postes sont équilibrés : aucun ne freine les autres.'+(r.limits.includes(3)?' Le stock est aussi entièrement utilisé.':''));
      else out.push('Ce qui limite la production : '+names.join(' et ')+'.');
      if(r.limits.includes(3)) out.push('Une capacité technique supplémentaire ne créerait aucun panneau.');
      if(p.machine&&p.cut>1) out.push('La découpeuse reste à 60 avec un ou plusieurs opérateurs : '+(p.cut-1)+' personne(s) pourraient servir ailleurs.');
      if(p.machine&&!p.training&&r.limits.includes(1)) out.push('La machine découpe plus vite que l’équipe n’assemble.');
      if(r.queues[0]>0) out.push(r.queues[0]+' pièces découpées attendent l’assemblage.');
      if(r.queues[1]>0) out.push(r.queues[1]+' pupitres assemblés attendent la finition.');
      return out.join(' ');
    }
    const attempts=(s,m)=>(s.runs||[]).filter(p=>p.stock===(m===2?45:72)&&(m!==0||(!p.machine&&!p.training)));
    const starred=(s,m)=>m===3?!!(s.experiment&&s.research):(s.runs||[]).some(MISSIONS[m].won);

    function markup(){
      return '<div class="dd4"><style>'+CSS+'</style><p>Simulation · Données fictives · 1 panneau = 1 pupitre · cycle de 4 h</p><div data-body></div>'+
        '<section class="dd-card"><h2>Mon rapport à la direction</h2><div data-todo></div>'+
        '<label>Compare deux de tes essais et justifie ton meilleur choix<textarea rows="4" maxlength="1800" data-field="note">'+esc(load(4).note)+'</textarea></label>'+
        '<button data-finish>Terminer les missions</button><p role="status" data-check></p><small role="status" data-storage></small></section></div>';
    }

    function bind(root,s,save,complete){
      const host=root.querySelector('.dd4'), body=host.querySelector('[data-body]');
      const calm=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      let mission=[0,1,2,3].includes(s.mission)?s.mission:0, last=null, frame=0, running=false, hint=false;
      let plan=settings(s);
      plan.stock=mission===2?45:72;
      const $=q=>body.querySelector(q);
      const todo=()=>{
        const runs=s.runs||[];
        const items=[
          ['Un cycle à la main avec 72 panneaux',runs.some(x=>!x.machine&&!x.training&&x.stock===72)],
          ['Un cycle avec la découpeuse et 72 panneaux',runs.some(x=>x.machine&&x.stock===72)],
          ['Un cycle avec la pénurie (45 panneaux)',runs.some(x=>x.stock===45)],
          ['Un essai au labo, moyens qualifiés',!!(s.experiment&&s.research)],
          ['Une justification écrite',hasTrace(s.note)]
        ];
        host.querySelector('[data-todo]').innerHTML='<ul class="dd-check">'+items.map(([t,ok])=>'<li>'+(ok?'✅':'⬜')+' '+t+'</li>').join('')+'</ul>';
      };
      // Affiche l’atelier à l’instant t (0 à 1) : chaque poste avance à sa capacité.
      function floor(t){
        const r=M009.cycle(plan), c=r.capacity;
        const cut=Math.min(c[3],c[0]*t), built=Math.min(cut,c[1]*t), out=Math.min(built,c[2]*t);
        const made=[cut,built,out].map(x=>Math.floor(x+1e-9)), input=[c[3],made[0],made[1]];
        $('[data-stock]').innerHTML=stockArt(c[3]-made[0]);
        $('[data-stock-text]').textContent=(c[3]-made[0])+' panneaux en réserve';
        POSTS.forEach((post,i)=>{
          const box=$('[data-post="'+i+'"]'), n=plan[post.k], queue=i?input[i]-made[i]:0;
          const before=i?[cut,built][i-1]:c[3], now=[cut,built,out][i];
          let state='Prêt', work=false, slow=false;
          if(!n) state='Personne à ce poste';
          else if(t>0){
            if(i===0&&cut>=c[3]) state='Arrêt : plus de panneaux';
            else if(i>0&&before-now<1e-6&&c[i]*t>now+1e-6) state='Attend des pièces 💤';
            else {work=true; state='Au travail';}
            if(queue>=3){state='Débordé : '+queue+' en attente';slow=true;}
            if(t===1){work=false;state=made[i]+' '+post.verb+(queue?' · '+queue+' en attente':'');slow=r.limits.includes(i)&&r.limits.filter(x=>x<3).length<3;}
          }
          box.classList.toggle('slow',slow);
          box.querySelector('[data-art]').innerHTML=postArt(i,plan,queue);
          box.querySelector('[data-art] svg').classList.toggle('work',work);
          box.querySelector('[data-state]').textContent=state;
        });
        $('[data-done]').innerHTML=doneArt(made[2]);
        $('[data-done-text]').textContent=made[2]+' pupitres prêts à charger';
        const minutes=Math.round(t*240);
        $('[data-time]').textContent=(8+Math.floor(minutes/60))+' h '+String(minutes%60).padStart(2,'0');
        $('progress').value=t;
      }
      function hud(){
        const r=M009.cycle(plan);
        $('[data-hud]').innerHTML='<div><span>Équipe affectée</span><b>'+r.staff+' / 6</b></div>'+
          '<div class="'+(r.cost>580?'over':'')+'"><span>Coût partiel / 580 €</span><b>'+r.cost+' €</b></div>'+
          '<div><span>Heures de travail</span><b>'+r.hours+'</b></div><div><span>Panneaux livrés</span><b>'+plan.stock+'</b></div>';
      }
      function lab(){
        const n=s.experiment||0, ok=n%2===1;
        const drawing=scene(person(14,60,'#963c66',1.1)+'<rect x="54" y="90" width="94" height="8" fill="#8a5a2b"/>'+
          (n?(ok?'<g transform="translate(80 50) scale(2.4)">'+desk(0,2)+'</g><path d="M130 26l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z" fill="#f2b705"/>':'<path d="M70 88l22-24M96 89l30-8M120 70l10 18" stroke="#8a5a2b" stroke-width="7"/>'):'<rect x="70" y="56" width="50" height="32" fill="#dbe7f3" stroke="#243a5e"/><path d="M78 66h34M78 74h24" stroke="#243a5e"/>'));
        return '<section class="dd-card"><h2>Banc d’essai</h2><div style="max-width:320px;margin:auto">'+drawing+'</div>'+
          '<label>Dans cet essai, les heures, les plans et les matériaux sont…<select data-field="research">'+
          [['','Choisir…'],['in','des intrants (ce que l’on engage)'],['out','des résultats (ce que l’on obtient)']].map(([v,t])=>'<option value="'+v+'" '+(s.research===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label>'+
          (s.research?'<p role="status">'+(s.research==='in'?'Oui : ce sont des intrants. Le résultat, lui, n’est pas garanti.':'Pas tout à fait : on les consomme ou on les mobilise pour essayer. Ce sont des intrants ; le résultat est ce qui sort de l’essai.')+'</p>':'')+
          '<button class="dd-go" data-action="experiment">'+(n?'Relancer un essai':'Lancer un essai')+'</button>'+
          (n?'<p role="status"><b>Essai '+n+' : '+(ok?'prototype fonctionnel.':'essai non concluant.')+'</b> Mêmes types de moyens, résultat incertain : engager des ressources en recherche ne garantit ni prototype ni brevet. S’il est ensuite utilisé dans l’atelier, un prototype réussi peut devenir une innovation, une forme de progrès technique.</p>':'')+'</section>';
      }
      function result(){
        if(!last) return '';
        const r=M009.cycle(last), won=MISSIONS[mission].won(last);
        const before=(s.runs||[]).at(-2), gain=before?M009.gain(M009.cycle(before).rate,r.rate):null;
        return '<section class="dd-card dd-result '+(won?'ok':'')+'" tabindex="-1" data-result><h2>'+(won?'⭐ Objectif atteint !':'Objectif pas encore atteint')+'</h2>'+
          '<p><b>'+r.output+' pupitres</b> pour '+r.cost+' € · productivité du travail : '+r.output+' ÷ '+r.hours+' h = <b>'+fmt(r.rate)+(r.rate>=2?' pupitres':' pupitre')+' par heure</b>'+
          (gain==null?'':' ('+(gain>=0?'+':'')+fmt(gain)+' % par rapport à l’essai précédent)')+'</p><p>'+esc(explain(last))+'</p>'+
          (won?'<p><b>Ce que tu viens de montrer :</b> '+MISSIONS[mission].lesson+'</p>'+
            (mission===1?'<p>Ici l’atelier paie un service de découpe à chaque cycle. S’il achetait la machine, un bien durable, ce serait un <b>investissement</b>. La formation développe le capital humain.</p>':'')+
            '<button data-go="'+(mission+1)+'">Mission suivante →</button>':
            '<button data-action="hint">Un coup de pouce</button>'+(hint?'<p>'+MISSIONS[mission].hint+'</p>':''))+'</section>';
      }
      function log(){
        const runs=s.runs||[];
        if(!runs.length) return '';
        const item=(p,i)=>{
          const r=M009.cycle(p);
          return '<li><b>Essai '+(i+1)+'</b> · '+planText(p)+'<span class="dd-bar" style="width:'+Math.max(2,r.rate/3*100)+'%"></span>'+
            r.output+' pupitres · '+r.cost+' € · '+fmt(r.rate)+' par heure</li>';
        };
        const rows=runs.map(item), best=runs.reduce((a,p,i)=>M009.cycle(p).rate>M009.cycle(runs[a]).rate?i:a,0);
        const compare=runs.length>1&&best!==runs.length-1?'<div class="dd-compare"><div><h3>Ton plus productif</h3><ul class="dd-log">'+rows[best]+'</ul></div><div><h3>Ton dernier essai</h3><ul class="dd-log">'+rows.at(-1)+'</ul></div></div>':'';
        return '<section class="dd-card"><h2>Carnet de production</h2>'+compare+'<details><summary>Tous mes essais ('+runs.length+')</summary><ol class="dd-log" reversed>'+rows.reverse().join('')+'</ol></details></section>';
      }
      function paint(){
        const m=MISSIONS[mission];
        let html='<nav class="dd-tabs" aria-label="Missions">'+MISSIONS.map((x,i)=>'<button data-go="'+i+'" aria-pressed="'+(i===mission)+'">'+(starred(s,i)?'⭐':i+1)+'<br>'+x.name+'</button>').join('')+'</nav>'+
          '<section class="dd-card dd-brief">'+face(mission)+'<div><h2 tabindex="-1" data-title>Mission '+(mission+1)+' · '+m.name+'</h2><p><b>'+m.who+' :</b> « '+m.say+' »</p><p class="dd-goal">🎯 '+m.goal+'</p></div></section>';
        if(mission===3) html+=lab();
        else {
          const tools=mission>0;
          html+='<div data-workshop><div class="dd-hud" data-hud></div><div class="dd-clock"><b data-time>8 h 00</b><progress max="1" value="0" aria-label="Avancement du cycle de 4 heures"></progress></div><div class="dd-floor"><div class="dd-post"><h3>Réserve</h3><div data-stock></div><p class="dd-state" data-stock-text></p></div>'+
            POSTS.map((p,i)=>'<div class="dd-post" data-post="'+i+'"><h3>'+p.name+'</h3><div data-art></div><p class="dd-state" data-state></p><p class="dd-cap">Capacité : '+M009.cycle(plan).capacity[i]+' par cycle</p>'+
              '<div class="dd-step"><button data-action="'+p.k+'-" aria-label="Retirer une personne : '+p.name+'">−</button><output aria-label="Personnes : '+p.name+'">'+plan[p.k]+'</output><button data-action="'+p.k+'+" aria-label="Ajouter une personne : '+p.name+'">+</button></div></div>').join('')+
            '</div>'+(tools?'<div class="dd-options"><button data-action="machine" aria-pressed="'+plan.machine+'">'+(plan.machine?'✅':'➕')+' Découpeuse assistée · 150 €<small>Capacité de découpe : 60, avec au moins un opérateur</small></button>'+
              '<button data-action="training" aria-pressed="'+plan.training+'">'+(plan.training?'✅':'➕')+' Formation de l’équipe · 30 €<small>Assemblage : 30 au lieu de 24 par personne</small></button></div>':'<p class="dd-cap">Outils à main. Par personne et par cycle : découpe 20, assemblage 24, finition 30. Salaire : 80 € par personne affectée.</p>')+
            '<div class="dd-done"><div style="max-width:280px;margin:8px auto 0;text-align:center"><div data-done></div><p class="dd-state" data-done-text></p></div></div>'+
            '<button class="dd-go" data-action="'+(running?'skip':'run')+'">'+(running?'Aller à la fin du cycle':'▶ Lancer le cycle')+'</button><p role="status" data-why></p></div>';
        }
        body.innerHTML=html+'<div data-after>'+result()+'</div>'+log();
        if(mission!==3){
          hud();
          floor(last?1:0);
          const r=M009.cycle(plan);
          body.querySelectorAll('[data-action]').forEach(b=>{
            const k=b.dataset.action.slice(0,-1);
            if(POSTS.some(p=>p.k===k)) b.disabled=running||(b.dataset.action.endsWith('+')?r.staff>=6:plan[k]<=0);
            if(['machine','training'].includes(b.dataset.action)) b.disabled=running;
          });
          if(!r.valid){
            $('[data-action="run"]').disabled=true;
            $('[data-why]').textContent=r.cost>580?'Budget dépassé de '+(r.cost-580)+' € : revois ton plan.':r.staff>6?'Six personnes au maximum.':'Place au moins une personne à chaque poste.';
          }
        }
        todo();
      }
      function finishRun(){
        cancelAnimationFrame(frame);
        running=false;
        paint();
        $('[data-result]')?.focus();
      }
      function run(){
        if(!M009.cycle(plan).valid) return;
        const done={...plan};
        s.runs=[...(s.runs||[]),done];
        save();
        last=null; hint=false; running=true;
        paint();
        last=done;
        if(calm) return finishRun();
        $('[data-workshop]').classList.add('running');
        $('[data-action="skip"]').focus({preventScroll:true});
        $('.dd-clock').scrollIntoView({block:'start',behavior:'smooth'});
        let start=null, drawn=0;
        const tick=now=>{
          if(!host.isConnected) return;
          start??=now;
          const t=Math.min(1,(now-start)/6000);
          if(t===1) return finishRun();
          if(now-drawn>180){drawn=now;floor(t);}
          frame=requestAnimationFrame(tick);
        };
        frame=requestAnimationFrame(tick);
      }
      function go(i){
        cancelAnimationFrame(frame);
        running=false; last=null; hint=false; mission=i;
        plan.stock=i===2?45:72;
        if(i===0){plan.machine=false;plan.training=false;}
        s.mission=i; s.short=i===2;
        save(); paint();
        $('[data-title]').focus({preventScroll:true});
        $('.dd-tabs').scrollIntoView({block:'start'});
      }
      host.oninput=event=>{
        const el=event.target,k=el.dataset.field;
        if(!k) return;
        s[k]=el.value; save();
        if(k==='research'){paint();$('[data-field="research"]').focus({preventScroll:true});}
        else todo();
      };
      host.onclick=event=>{
        const b=event.target.closest('button');
        if(!b||b.disabled) return;
        if(b.hasAttribute('data-finish')){
          const message=remaining(4,s);
          host.querySelector('[data-check]').textContent=message||'Missions réalisées · Résultat indépendant de la progression.';
          if(!message) complete();
          return;
        }
        if(b.dataset.go!==undefined) return go(+b.dataset.go);
        const id=b.dataset.action;
        if(id==='run') return run();
        if(id==='skip') return finishRun();
        if(id==='hint'){hint=true;paint();return;}
        if(id==='experiment') s.experiment=(s.experiment||0)+1;
        else if(id==='machine'||id==='training'){plan[id]=!plan[id];s[id]=plan[id];last=null;}
        else {const k=id.slice(0,-1);plan[k]+=id.endsWith('+')?1:-1;s[k]=plan[k];last=null;}
        save(); paint();
        const again=$('[data-action="'+id+'"]');
        (again&&!again.disabled?again:$('[data-action="'+id.slice(0,-1)+(id.endsWith('+')?'-':'+')+'"]'))?.focus({preventScroll:true});
      };
      // La mission 1 se joue toujours à la main.
      if(mission===0){plan.machine=false;plan.training=false;}
      paint();
      if(s.unreadable) host.querySelector('[data-storage]').textContent='Ancien essai illisible, conservé sans modification.';
    }
    return {markup,bind};
  })();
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
    const targets={5:['va0','va1','va2','school','market'],6:['initial','next','compare','h00','h10','h20']};
    const save=()=>{
      try{
        if(s.unreadable) throw Error();
        localStorage.setItem(key(n),JSON.stringify(s));
        status.textContent='Essai enregistré sur cet appareil.';
      }catch{status.textContent='Sauvegarde indisponible. Essai conservé en mémoire uniquement.';}
    };
    if(n===4) return Atelier.bind(root,s,save,complete);
    root.querySelectorAll('[data-zone]').forEach(b=>b.onclick=()=>{
      const k=targets[n][b.dataset.zone],el=body.querySelector('[data-field="'+k+'"],[data-action="'+k+'"]');
      el.scrollIntoView({block:'center'});el.focus({preventScroll:true});
    });
    root.querySelector('[data-finish]').onclick=()=>{
      const message=remaining(n,s);
      root.querySelector('[data-check]').textContent=message||'Missions réalisées · Résultat indépendant de la progression.';
      if(!message) complete();
    };
    function paint(){
      body.innerHTML=({5:accounts,6:distribution})[n](s);
      if(s.checked) body.querySelector('[data-result]').innerHTML=feedback(n,s);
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
      s.checked=true;save();
      body.querySelector('[data-result]').innerHTML=feedback(n,s);
    };
    paint();
    if(s.unreadable) status.textContent='Ancien essai illisible, conservé sans modification.';
  }
  return {names,page,bind,hasTrace};
})();
