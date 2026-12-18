const DISTRICTS=['Night shift','Orchard','Archives','Transit','Workshops','Harbour','Visitors','School','Market','New arrivals','Artists','Caretakers','Builders','Researchers','Outskirts','Gardens','Theatre','Canal','Council','Messengers'];
const POLICY=[
 ['One extra sunrise','A second sun will shine for a season. Its light can be directed only once.','Ripen the orchards|Open a public sun plaza|Study the second sun','The next harvest doubles|Even the darkest streets get daylight|A laboratory learns how to store sunlight'],
 ['The moving island','The island is drifting away. There is enough lift to carry one district along with it.','Move the farms|Move the town hall|Move the observatory','The island has food for years|People stay together through the crossing|The pilots learn to steer the island'],
 ['Last train to tomorrow','One train can take a single kind of cargo into next year.','Send seed banks|Send family letters|Send prototypes','Lost crops return in spring|Separated families hear from home|New tools transform the workshops'],
 ['The sleeping giant','A friendly giant offers one impossible favour before sleeping for a century.','Build a reservoir|Connect the villages|Raise a sky laboratory','The wells refill|Neighbours can walk across the valley|A new field of science opens up'],
 ['Beneath the pavement','A perfect empty city has appeared underground. Only one system can be started this year.','Turn on the kitchens|Open the meeting halls|Activate the archives','The city feeds its visitors|Every neighbourhood gains a gathering place|Lost crafts are rediscovered']
];
const METRICS=['Supplies','Trust','Discovery'];
const delta=x=>x>0?'+'+x:String(x);
function scores(g,policy,funds){
 return g.b.base[policy].map((v,i)=>v+funds[i]+sum(g.b.adjustments.slice(0,g.changes).map(a=>a[i])))
}
function decision(c){
 const {s,shuffle,n,r,names}=c;
 const [title,story,o,results]=c.pick(POLICY),options=o.split('|'),outcomes=results.split('|');
 const target=4,base=arr(3,i=>{let rem=shuffle([2,3]);return arr(3,j=>j===i?5+r(2):rem.pop())});
 const shift=shuffle([0,1,2]),adjustments=shift.slice(0,2).map((x,i)=>arr(3,j=>j===x?-1:j===shift[i+1]?1:0));
 const budget=6-s.difficulty+(c.prev?.credit||0);
 const facts=shuffle(arr(9,i=>[i%3,Math.floor(i/3)])),teams=shuffle(DISTRICTS),portfolios=arr(n,i=>facts[i%9][1]);
 const cards=teams.slice(0,n).map((t,i)=>{
  const m=portfolios[i],info=facts.filter((_,k)=>k%n===i);if(!info.length)info.push(facts[i%9]);
  return {role:t+' delegate',fact:t+' needs '+METRICS[m].toLowerCase()+' at '+(4+(i%2))+' or higher. Forecast: '+info.map(([a,b])=>options[a]+' gives '+base[a][b]+' '+METRICS[b].toLowerCase()).join('. ')+'.',ask:'What would '+c.next(i)+' sacrifice for one extra point of '+METRICS[m].toLowerCase()+'?',extra:'Values are starting totals. Do not add duplicate reports.',metric:m,wish:4+i%2}
 });
 const probes=options.map((o,i)=>['Review “'+o+'”',METRICS.map((m,j)=>m+' '+base[i][j]).join(' · ')+' before investment and events.']);
 for(let a=0;a<3;a++)for(let k=0;k<=2;k++)check(sum(scores({b:{base,adjustments},changes:k},a,[0,0,0]).map(x=>Math.max(0,target-x)))<=budget,'Budget impossible');
 return {title,story,options,cards,base,adjustments,kind:'decision',truth:base,outcomes,target,budget:2,reserve:budget,
 goal:'Choose one plan. Spend up to '+budget+' credits to bring supplies, trust and discovery to at least 4 each. Each credit raises one total by 1. Forecasts are private.',
 tip:'Compare forecasts for one plan at a time. Repeated figures refer to the same forecast.',hints:['Each plan starts with one score of 2 and one of 3.','Set aside three credits to cover those two gaps before considering events.'],probes,
 events:adjustments.map((a,i)=>['A trade route shifts. ','A visiting guild changes local priorities. '][i]+METRICS.map((m,j)=>m+' '+delta(a[j])).join(' · ')+'. Add this change to every forecast.'),
 challenge:'Whose private target would you miss even if the three public targets were met?',hard:'Explain why the runner-up would serve a different district better.',
 explanation:'The public target keeps the settlement working. Private targets show which communities enjoy the benefits. Higher supplies build a buffer, trust brings volunteers and discovery unlocks new tools.',bridge:'the council’s decision has become local policy.'};
}
const DILEMMAS=[
 ['Memories for rent','People can lend a memory for one day. Should strangers be able to borrow each other’s experiences?','A borrowed memory has helped two communities understand the same event differently.','Borrowers keep the emotion after the memory fades.'],
 ['The perfect stand-in','A copy of you can attend gatherings and speak in your voice. When should it be allowed to act for you?','A resident who cannot travel has used a copy to attend a reunion.','Copies have begun inventing their own jokes and asking for credit.'],
 ['A vote for tomorrow','A forecasting machine can speak for people who have yet to be born. Should it get a vote?','It correctly predicted the last three water shortages.','Two equally accurate machines disagree about the next century.'],
 ['A city without prices','Goods can be exchanged for hours of help. Should the city replace money with time?','Some residents can spare skills but have no predictable free time.','A group has begun saving hours for future generations.'],
 ['The last quiet place','A hidden garden makes everyone inside perfectly calm. Should its location be public?','Local carers say that a few minutes there changes their entire day.','The effect fades as the garden fills.'],
 ['Dream broadcasting','A new theatre can show a live dream to an audience. Should it be open to the public?','Forgotten languages have appeared in spectators’ dreams.','People in the audience recognise themselves in strangers’ dreams.']
];
const VALUES=[
 ['Voluntary entry','People can refuse without losing benefits.'],['Equal access','Keep a free route open to everyone.'],['Transparency','Explain every decision in ordinary language.'],['Right of appeal','Let affected people challenge a decision.'],['Trial period','Stop and review after one season.'],['Local control','Let each district set its own boundaries.'],['Privacy','Keep no personal record.'],['Shared costs','Publish how the work and costs are shared.'],['Rotation','Give a different group a turn each week.'],['Independent review','Let outsiders check the promises.']
];
function debate(c){
 const {s,n,shuffle,secondary}=c;
 const [title,story,a,b]=c.pick(DILEMMAS),options=['Allow by default','Try a limited pilot','Pause for now','Write our own policy'];
 const clauses=shuffle(VALUES).slice(0,5+s.complexity),teams=shuffle(DISTRICTS);
 const order=shuffle([0,1,2]),limit=4-s.difficulty;
 const cards=arr(n,i=>{
  const x=order[i%3],v=clauses[Math.floor(i/3)%clauses.length],t=teams[i];
  return {role:t+' advocate',fact:t+' backs “'+options[x]+'”. '+['Delay could exclude the people who need this most.','A small experiment gives us evidence before we commit.','A rushed decision could be hard to undo.'][x]+' Your condition: '+v[1],
   ask:'Ask '+c.next(i)+' to describe a case where your position would be unfair. What could win you over?',extra:'Change your mind freely. Ask someone to explain your concern in their own words.',value:v[0],position:x}
 });
 return {title,kind:'debate',story,goal:'Agree on a policy with up to '+limit+' written protections. Start by explaining another person’s concern. Anyone can change sides.',cards,options,clauses,limit,
  tip:'Separate a person’s initial vote from the harm they want to prevent.',hints:['Ask each advocate to finish “I could live with that if…”','Try writing a policy that can be reversed. Whose worry remains?'],
  probes:[['Interview a neighbour',a],['Ask the implementation team','There are only '+limit+' places for formal protections. Other promises need a willing volunteer.'],['Consult a visitor','Delegates from '+secondary[1]+' want to know whether the same terms apply to newcomers.']],
  events:[b,'The first volunteers ask for permission to change their minds halfway through. How would you handle that?'],
  challenge:'What is the strongest argument against your own proposal? Let someone who holds it check your account.',hard:'Secure a concession for someone whose original position did not prevail.',
  explanation:'Formal protections cover only the conditions named in the charter. An advocate can still accept a different promise after being heard. A workable agreement needs both understanding and consent.',bridge:'a new charter is being tested by its first visitors.'}
}
const FAIRS=[
 ['A festival for two worlds','Design the first festival for visitors from a parallel world.','Lantern walk|Quiet tent|Welcome meal|Floating stage|Story booth|Moon garden|Puzzle trail|Swap stall|Music circle|Sky show'],
 ['The last night train','Plan an overnight train that crosses a whole season between stops.','Glass lounge|Sleep pods|Dining car|Dance floor|Map room|Plant carriage|Game tables|Tea trolley|Quiet seats|Roof deck'],
 ['A tiny new planet','Build a neighbourhood on a planet you can walk around in an hour.','Library|Shared kitchen|Observatory|Repair shop|Playground|Night garden|Workshop|Orchard|Concert hall|Market'],
 ['The curiosity shop','Create a shop where visitors trade a story for an experience.','Listening wall|Dream sampler|Gift desk|Tea room|Wish machine|Secret stairs|Story press|Quiet nook|Puppet booth|Time capsule'],
 ['A museum of ordinary things','Build a museum where every visitor contributes one thing from home.','Repair bench|Photo wall|Kitchen archive|Memory stage|Touch table|Lost objects|Sound room|Swap shelf|Reading den|Mini cinema']
];
function mission(c){
 const {n,s,shuffle,one,level}=c;
 const [title,story,o]=c.pick(FAIRS),options=shuffle(o.split('|')).slice(0,8+s.complexity);
 const limit=4+(s.complexity===2?1:0),permutation=shuffle(arr(options.length)),target=permutation.slice(0,limit),other=permutation.slice(limit);
 const candidates=[];
 for(const a of target)for(const b of other){
  candidates.push({type:'one',a,b,fact:'Arrange for exactly one of '+options[a]+' and '+options[b]+'. Both would split your crew.'});
  candidates.push({type:'either',a,b,fact:'Make room for '+options[b]+' or '+options[a]+'. Either one would suit your visitors.'});
 }
 for(const group of [target,other])group.forEach((a,i)=>group.slice(i+1).forEach(b=>candidates.push({type:'pair',a,b,fact:'Keep '+options[a]+' and '+options[b]+' together. Include both or leave both out.'})));
 for(const a of target)candidates.push({type:'must',a,fact:'Give '+options[a]+' a place. A visiting group has built its trip around it.'});
 for(const a of other)candidates.push({type:'avoid',a,fact:'Keep '+options[a]+' off the plan. Your volunteers need time to prepare it properly.'});
 const priority=shuffle(candidates.filter(t=>t.type===['must','one','pair'][s.difficulty]))[0];
 const draw=[priority,...shuffle(candidates.filter(t=>t!==priority))].slice(0,n);
 const cards=draw.map((t,i)=>({...t,ask:'Make a case without quoting your brief. Ask '+c.next(i)+' which choice they could trade.',extra:'Suggest a package of features so others can negotiate without exposing their brief.'}));
 check(cards.every(t=>missionOK(t,target)),'Conflicting missions');
 return {kind:'mission',title,story,goal:'Choose exactly '+limit+' features. Work everyone’s confidential requests into one plan without reading them aloud.',options,cards,truth:target,limit,
 tip:'Propose a whole package first. Invite each person to ask for one change.',hints:['One workable plan includes '+options[target[0]]+'.','The same plan leaves out '+options[other[0]]+'.'],
 probes:[['Check the floor plan',options[target[1]]+' and '+options[target[0]]+' fit together in a complete solution.'],['Ask the organiser','You can meet everyone’s goal without '+options[other[1]]+'.'],['Check availability','A feasible plan includes '+options[target[2]]+'.']],
 events:['A sponsor offers to connect two features. Identify the pair that would help the most people and describe the link.','Visitors arrive from '+c.secondary[1]+'. Decide which feature they should visit first and why.'],
 challenge:'Who has been quietly agreeing to every proposal? Invite them to suggest a swap.',hard:'Justify every feature to at least two different guests.',
 explanation:'Each private request was tested against the same possible plan. Other combinations count whenever they meet the actual requests.',bridge:'the new venue has received its first unexpected booking.'};
}
function missionOK(t,chosen){
 const a=chosen.includes(t.a),b=chosen.includes(t.b);return {must:a,avoid:!a,pair:a===b,one:a!==b,either:a||b}[t.type]
}
