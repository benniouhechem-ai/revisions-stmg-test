// Hypothèses fictives M009, variantes A. Calculs sans arrondis intermédiaires.
const M009=(()=>{
  function check(ok){if(!ok) throw new RangeError('Paramètre hors modèle');}
  const natural=x=>Number.isSafeInteger(x)&&x>=0;
  function cycle({cut,assemble,finish,machine,training,stock}){
    check([cut,assemble,finish,stock].every(natural)&&[machine,training].every(x=>typeof x==='boolean'));
    const staff=cut+assemble+finish, cost=80*staff+150*machine+30*training;
    const capacity=[machine?(cut?60:0):20*cut,(training?30:24)*assemble,30*finish,stock];
    const output=Math.min(...capacity), hours=4*staff;
    const sliced=Math.min(stock,capacity[0]), built=Math.min(sliced,capacity[1]);
    return {staff,cost,capacity,output,hours,rate:hours?output/hours:null,
      queues:[sliced-built,built-output],valid:cut>0&&assemble>0&&finish>0&&staff<=6&&cost<=580,
      limits:capacity.map((x,i)=>x===output?i:-1).filter(i=>i>=0)};
  }
  const gain=(a,b)=>a>0&&b!=null?100*(b-a)/a:null;
  const chain=[['Ferme',100,20],['Moulin',180,120],['Boulangerie',300,210]];
  function accounts(){
    const school=25+90+10, values=chain.map(([,p,c])=>p-c);
    const market=values.reduce((a,b)=>a+b), total=market+school-25;
    return {values,market,school,schoolVA:school-25,total,gdp:total+20-5};
  }
  function indicator(kind,gdp,population){
    check(Number.isFinite(gdp)&&gdp>=0);
    if(kind==='total') return gdp;
    check(kind==='person'&&Number.isFinite(population)&&population>0);
    return 1000*gdp/population;
  }
  function share(va,wage){
    check((va===100&&[55,60,65,70,75].includes(wage))||(va===110&&[66,70].includes(wage)));
    const surplus=va-wage-5;
    return {va,wage,surplus,valid:wage>=60&&surplus>=25,percent:wage*100/va};
  }
  // Chaque ligne est indépendante du compte de l’entreprise (€/mois).
  const households=[
    [['Salaire',1200,0],['Prélèvements',100,1],['Transfert',500,2]],
    [['Salaire',1800,0],['Intérêts et dividendes',200,0],['Prélèvements',400,1],['Transfert',200,2]],
    [['Revenu mixte',3000,0],['Loyer',400,0],['Prélèvements',900,1],['Transfert',0,2]]
  ];
  function income(rows){
    const amounts=[0,0,0];
    for(const [,value,index] of rows){
      check(natural(value)&&[0,1,2].includes(index));
      amounts[index]+=value;
    }
    const [primary,tax,transfer]=amounts;
    return {primary,available:primary-tax+transfer};
  }
  const gap=xs=>Math.max(...xs)-Math.min(...xs);
  return {cycle,gain,chain,accounts,indicator,share,households,income,gap};
})();
if(typeof module!=='undefined') module.exports=M009;
