// The game engine is pure data. A seed and the last chapter are enough to reproduce a round.
const MODES=[
 ['Everyone Knows Something','Piece together private clues to uncover the truth.','links','#52efd0','Reconstruct a lost sequence. Each person knows only part of the order.'],
 ['The Impossible Decision','Weigh the consequences and choose a way forward.','scale','#bb94ff','Choose a policy and divide a limited reserve between competing needs.'],
 ['The Mind Exchange','Combine extraordinary powers to clear a challenge.','brain','#69b7ff','Link your abilities into a working chain, or defend a clever shortcut.'],
 ['Convince Me','Defend a viewpoint and find common ground.','talk','#ff927a','Trade perspectives, negotiate protections and agree on a new rule.'],
 ['The Human Investigation','Compare evidence and reconstruct what happened.','print','#ffca67','Test competing accounts against confidential records. You have a limited inquiry budget.'],
 ['The Secret Mission','Pursue hidden goals as you shape a shared plan.','mask','#fe83bd','Design something together. Try to satisfy every secret brief without reading it out.'],
 ['The Negotiation Universe','Trade resources and forge agreements to thrive.','planet','#55d9ff','Move supplies between people until every workshop has what it needs.'],
 ['The Evolving Mystery','Decode strange discoveries, one layer at a time.','spiral','#ac9bff','Translate an unknown language, then follow the message into another mystery.'],
 ['The Collective Intelligence','Connect individual puzzles to crack a shared code.','network','#91e49a','Solve a ring of small puzzles. Your result changes a neighbour’s answer.'],
 ['The Impossible Invention','Build something new with imaginary technology.','bulb','#ffa65e','Combine strange materials into a prototype. Test the design against local physics.']
];
const DEFAULTS={count:4,names:[],difficulty:1,complexity:1,humour:1,info:1,mystery:1,links:1,subjects:[],cooperation:1,depth:1,family:true,adventure:false,ai:true};
const WORLDS=[
 ['Science','Prism Laboratory','a liquid telescope','a beam of frozen light','researchers','observe a second sunrise'],
 ['Technology','Switchboard City','a pocket satellite','a trail of scrambled messages','repair crews','reconnect the neighbourhoods'],
 ['Future inventions','Tomorrow Fair','a box of spare hours','a crate of bottled time','inventors','open a market for extra hours'],
 ['Artificial intelligence','the Library of Minds','a dreaming librarian','a memory written by a machine','storytellers','teach a machine to imagine'],
 ['Nature','Rootwater Grove','a walking orchard','a cloud of singing pollen','gardeners','guide the first migrating trees home'],
 ['Space','Relay Station Nine','a moon elevator','a ribbon of starlight','astronauts','welcome the first arrivals from Earth'],
 ['Mythology','the Valley of Oracles','a glass-winged oracle','a prophecy with two endings','pilgrims','negotiate with the north wind'],
 ['History','the Clockwork Archive','a map of vanished streets','a letter from a lost century','historians','restore a forgotten trade route'],
 ['Psychology','the Dream Observatory','a shared dream','an echo of déjà vu','sleep researchers','share a dream across the city'],
 ['Human behaviour','the Neighbourhood of Mirrors','a crowd of doubles','a wave of identical gestures','neighbours','hold a festival without a common language'],
 ['Philosophy','the Republic of Questions','a mirror of possible lives','a promise made by a future self','thinkers','decide who owns an idea'],
 ['Mathematics','the Infinite Hotel','a room inside itself','a spiral of missing numbers','guests','make room for an endless queue'],
 ['Logic','the Puzzle District','a maze that solves itself','a map of one-way streets','cartographers','find a route that visits each door once'],
 ['Everyday life','the Midnight Laundry','a sock-matching machine','a note pinned to a single sock','night workers','return a century of lost things'],
 ['Humour','the Bureau of Ridiculous Affairs','a very serious rubber duck','a letter of complaint from a hat','clerks','host the annual invisible parade'],
 ['Fictional civilizations','the Floating Republic','a city on a kite','a flag sewn from clouds','citizens','join two drifting islands'],
 ['Extraordinary creatures','the Skywhale Nursery','a baby skywhale','a song older than the sea','keepers','guide the pod along a new path'],
 ['Alternative realities','the Other Side of Tuesday','a doorway between Tuesdays','a shadow cast by another world','travellers','bring two timelines into step'],
 ['Abstract concepts','the Gallery of Silence','a statue of an idea','a fragment of pure stillness','artists','put silence on display'],
 ['Social situations','the Hundred-Seat Café','a table that grows','an invitation with no name','hosts','seat strangers who share a secret'],
 ['Creative imagination','the Paper Ocean','a ship made of stories','a page from an unwritten book','illustrators','draw a harbour into existence'],
 ['Business & innovation','the Bazaar of Ideas','a stall selling possibilities','a receipt for a future invention','merchants','open a shop where nobody uses money'],
 ['Engineering','the Upside-Down Aqueduct','a bridge made of mist','a drop of water travelling uphill','builders','connect the valley to the sky'],
 ['Unsolved mysteries','the Fog Museum','a portrait of tomorrow','a footprint inside a sealed case','curators','recover a missing exhibition'],
 ['Impossible scenarios','the Last Day of Winter','a snowflake that never melts','a summer breeze from the ice','explorers','fit a whole season into a day']
];
const ROLES=['Archivist','Navigator','Interpreter','Observer','Curator','Engineer','Cartographer','Analyst','Timekeeper','Recorder','Designer','Scout','Mediator','Surveyor','Linguist','Keeper','Researcher','Pilot','Auditor','Envoy'];
const SEALS='Amber Birch Cedar Dawn Ember Fern Gold Haven Iris Jade Kite Luna Moss Nova Opal Pine Quartz Rose Sky Tide Umber Vale Willow Xenon Yew Zinc'.split(' ');
const FUN=[
 'The official minutes will be taken by a pigeon. It only writes in crumbs.',
 'The mayor has sent a substitute. It is a potato wearing reading glasses.',
 'Someone has already printed the victory mugs. The spelling is spectacular.',
 'A very small orchestra has promised to play whenever you agree.',
 'The local newspaper has reserved its front page. The crossword can wait.',
 'The committee cat has voted twice, both times for a cardboard box.',
 'A committee of ducks has requested a decision in writing, preferably on bread.'
];
const EXTRA=['Explain your proposal as if you were a tour guide with a terrible secret.','Give the plan a name that would look good on a cereal box.','Let someone raise one perfectly serious objection on behalf of a houseplant.','Describe one way a very literal robot could misunderstand you.'];
function random(seed){
 let k=seed>>>0;
 return ()=>{let t=k+=0x6D2B79F5;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}
}
const arr=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),uniq=a=>[...new Set(a)],sum=a=>a.reduce((s,x)=>s+x,0),cap=s=>s[0].toUpperCase()+s.slice(1),clamp=(n,l,h)=>Math.max(l,Math.min(h,n)),same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const phrase=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a.at(-1);
function hash(s){let h=2166136261;for(const c of s) h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0).toString(36)}
function check(test,message){if(!test)throw new Error(message)}
const namesOf=s=>arr(s.count,i=>s.names[i]?.trim()||'Player '+(i+1));
function context(seed,s,m,prev,variant,topic){
 const rand=random(seed),r=n=>Math.floor(rand()*n),one=a=>a[r(a.length)],shuffle=v=>{let a=v.slice();for(let i=a.length-1;i>0;i--){let j=r(i+1);[a[j],a[i]]=[a[i],a[j]]}return a};
 const pool=s.subjects.length?s.subjects:arr(WORLDS.length);
 const wi=prev?prev.wi:(topic??one(pool)),side=one((pool.length>1?pool:arr(WORLDS.length)).filter(x=>x!==wi));
 const [subject,place,object,trace,people,goal]=WORLDS[wi],secondary=WORLDS[side],names=namesOf(s),n=s.count;
 const roles=shuffle(ROLES),ids=shuffle(SEALS);
 const c={seed,s,m,n,prev,rand,r,one,shuffle,names,wi,side,place,object,trace,people,goal,secondary,roles,ids,variant,
 next:i=>names[(i+1)%n],level:s.difficulty+s.complexity,extra:s.links+s.info,
 pick:a=>a[(r(a.length)+variant)%a.length]};
 return c
}
const TALK=[
 ['Ask one other person what they need.','Find a pair of clues or ideas that support each other.','Have each person introduce a neighbour’s idea before their own.'],
 ['Say what you know and what you still need.','What is the strongest alternative? Find one fact that separates it from your favourite.','Choose someone to defend the alternative. What would change the group’s mind?']
];
const BASE_CHALLENGES=['Which assumption is doing the most work? Test the opposite.','If one detail went missing, which other person could restore it?','Ask the quietest voice for a different reading of the evidence.'];
function generate(m,s,seen=[],prev=null,start=Date.now()>>>0,plan=null){
 const registry=[sequence,decision,powers,debate,investigation,mission,market,language,collective,invention];
 let best,penalty=Infinity;
 for(let round=0;round<45;round++){
  const c=context((start+Math.imul(round,3571))>>>0,s,m,prev,plan?.variation||0,plan?.topic);
  const {seed,n,wi,side,place,people,goal,names,one}=c;
  let b=registry[m](c);
  check(b.cards.length===n&&uniq(b.cards.map(v=>v.fact)).length===n,'Card allocation failed');
  const pass=arr(n,i=>({...b.cards[i],name:names[i],role:b.cards[i].role||c.roles[i],ask:b.cards[i].ask||'What can '+c.next(i)+' tell you about this?',extra:s.info===2?b.cards[i].extra||b.tip:''}));
  if(!s.family){
   const stakes=one(['The council wants to make your reasoning a binding precedent. What risk should it disclose?','A sponsor wants exclusive rights to the discovery. Who else has a claim?','The outcome will decide which district gets funded next year. How do you keep that fair?']);
   b.challenger=stakes;
  }
  if(prev){
   b.probes.push(['Consult the last chapter',prev.archive]);
   b.challenge='What can you reuse from “'+prev.title+'”? '+b.challenge;
  }
  if(s.mystery===0)b.story+=' '+b.tip;
  if(s.mystery===2)b.events.push('A second group disputes your leading explanation. Test it against this question before proceeding. '+b.challenge);
  if(s.difficulty===2&&['invention','powers'].includes(b.kind)){
   const test=one(['A new operator must be able to repeat the process without asking anyone for help.','The plan must also work in a noisy room where nobody can hear instructions.','You can never pass a written message. Show how each person knows when to act.']);
   b.story+=' '+test;b.bonusTest=test;
  }
  const narrative=prev?'After “'+prev.title+'”, '+prev.bridge+' '+(prev.legacy||''):'';
  let scenario={
   ...b,seed,m,s:structuredClone(s),wi,side,names,place,chapter:(prev?.chapter||0)+1,narrative,cards:pass,
   setting:'At '+place+', the '+people+' are preparing to '+goal+'.',
   tone:(s.humour?one(FUN):'')+(s.humour===2?' '+one(EXTRA):''),
   discussion:[TALK[0][s.cooperation],TALK[1][s.depth],...(b.challenger?[b.challenger]:[])],flair:c.shuffle(EXTRA.concat(FUN)),model:!!plan,
   hints:uniq([b.tip,...b.hints]),challenges:uniq([b.challenge,...c.shuffle(BASE_CHALLENGES)]),
   id:hash(JSON.stringify([m,wi,b.title,b.truth,b.cards.map(v=>v.fact)])),format:b.format||b.title,
   solutionKey:hash(JSON.stringify([m,b.kind==='case'?b.truth.map((v,i)=>b.lists[i][v]):b.kind==='mission'?b.truth.map(i=>b.options[i]).sort():b.truth||b.title])),
   budget:Math.min(b.probes.length,b.budget??Math.max(1,[4,3,2][s.difficulty]+1-s.mystery)),hard:[b.hard,'Give a counterexample and show why your solution survives it.','Explain a different route to the same outcome.'],
  };
  check(pass.every(x=>x.role&&x.ask&&x.fact)&&scenario.hints.every(Boolean)&&b.events.length&&b.probes.length&&b.explanation&&b.bridge&&b.challenge&&b.hard,'Incomplete round');
  const recent=seen.filter(t=>t.m===m);
  const cost=100*recent.slice(0,150).some(v=>v.id===scenario.id)+40*recent.slice(0,8).some(v=>v.solutionKey===scenario.solutionKey)+6*recent.slice(0,2).some(v=>v.format===scenario.format)+3*recent.slice(0,4).some(v=>v.title===scenario.title)+Number(recent[0]?.wi===wi&&!prev&&s.subjects.length!==1);
  if(cost<penalty){best=scenario;penalty=cost} if(!cost) break;
 }
 check(best&&penalty<100,'Unable to find a fresh round');return best;
}
function newRound(b){return {b,phase:'intro',turn:0,log:[],draft:{order:[],answer:'',proof:'',choices:[],funds:[0,0,0],...structuredClone(b.initial||{})},changes:0,used:[],boost:0,humour:0,hint:0,challenge:0,tradeLog:[],agreements:[],ai:[],date:Date.now()}}
function addPrompt(g,type,index){
 const {b}=g;let label='',message='';
 if(type==='probe'&&g.used.length<b.budget&&!g.used.includes(index)&&b.probes[index]){[label,message]=b.probes[index];g.used.push(index)}
 else if(type==='event'&&g.changes<b.events.length){
  label='New development';message=b.events[g.changes++];
  if(b.kind==='market'){const x=b.moves[g.changes-1];g.draft.needs[x[0]][x[1]]--;g.draft.needs[x[2]][x[1]]++}
 }else if(type==='hint'){label='A clue';message=b.hints[g.hint];if(message)g.hint++}
 else if(type==='hard'){label='Extra challenge';message=b.hard[g.boost];if(message)g.boost++}
 else if(type==='fun'){label='Comic relief';message=b.flair[g.humour];if(message)g.humour++}
 else if(type==='challenge'){label='Test your theory';message=b.challenges[g.challenge];if(message)g.challenge++}
 if(message)g.log.push({label,message,type});
}
