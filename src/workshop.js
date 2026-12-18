const SIGNALS=['birdsong','moonlight','a shadow','a spark','a breeze','a ripple','mist','a whistle','a blue glow','a heartbeat','a scent of rain','a warm stone','an echo','a drumbeat','a drop of dew','a chime','a flash of green','a spiral of dust','a soap bubble','a snowflake','a silver thread','a hum','a footprint','a sunbeam'];
const GIFTS=['Lightweaver','Echo thief','Cloud sculptor','Time folder','Dream catcher','Moon gardener','Wave walker','Star caller','Shadow tailor','Mist singer','Dew spinner','Wind painter','Dawn shaper','Rain keeper','Frost dancer','Wish maker','Spark shepherd','Sky writer','Scent reader','Sound bender'];
function powers(c){
 const {n,shuffle,s,names,secondary}=c,signals=shuffle(SIGNALS),roles=shuffle(GIFTS),order=shuffle(arr(n));
 const [title,story,task]=c.pick([
  ['The silent lighthouse','A lighthouse in a sea of fog has gone dark. There is no keeper and no fuel.','wake the beacon'],
  ['A whale in the clouds','A lost skywhale is following its own reflection instead of its family.','call the pod home'],
  ['The long winter','A garden has fallen asleep halfway between two seasons. A single tree can wake the others.','start spring'],
  ['The city in a bottle','An entire city is dreaming inside a glass bottle. The only way in is through a tiny cork.','send the city a wake-up call']
 ]);
 const branching=s.complexity===2&&n>=4,split=Math.floor(n/2);
 const steps=order.map((x,i)=>({player:x,input:signals[i===split&&branching?0:i],output:signals[i+1]}));
 const cards=arr(n,i=>{const p=steps.find(x=>x.player===i);return {role:roles[i],fact:'You can turn '+p.input+' into '+p.output+'. You need the original input and can use your power only once.',ask:'Who needs '+p.output+'? Who could provide '+p.input+'?',extra:'The source can be shared. An unused output can be kept for later.',...p}});
 const goals=branching?[signals[split],signals[n]]:[signals[n]];
 const law='The steady source supplies '+signals[0]+'. Each ability works once. An output can wait or be passed on.';
 let end=new Set([signals[0]]);steps.forEach(v=>{check(end.has(v.input),'Broken power chain');end.add(v.output)});
 return {kind:'powers',title,story:story+' '+law,goal:'Produce '+phrase(goals)+' to '+task+'. Combine your gifts in a working order or prove another method using the same rules.',cards,truth:order.map(i=>names[i]),steps,signals,goals,options:names,
 tip:'Work backwards from the required effect. Who can make it and what do they need?',hints:['Start with '+names[order[0]]+'.',names[order[n-2]]+' can supply '+names[order[n-1]]+'.'],
 probes:[['Test the source','The source feeds '+names[order[0]]+(branching?' and '+names[order[split]]:'')+' directly.'],['Check the last link',names[order.at(-1)]+' produces '+signals[n]+'.'],['Read the transfer log',names[order[1]]+' can receive '+signals[1]+' from '+names[order[0]]+'.']],
 events:['Nobody can speak during the transfer. Choose a visible signal for each handover.','The last effect must be delivered at '+secondary[1]+'. How will you move the group or carry the effect there?'],
 challenge:'Walk through the chain in slow motion. Does anyone depend on an effect that has not happened yet?',hard:'Make a handover protocol that still works if two people cannot see one another.',
 explanation:'One valid handover uses '+steps.map(v=>names[v.player]+' ('+v.input+' to '+v.output+')').join(', ')+'. '+(branching?'The two branches can work simultaneously.':'Every output supplies the next input.'),bridge:'the new source of '+signals[n]+' has attracted curious visitors.'}
}
const PARTS=[
 ['Whisper glass','turns sound into visible patterns','it shatters in direct sunlight'],
 ['Memory silk','records and repeats one motion','it erases itself when wet'],
 ['Cloud clay','floats with any load','it sinks in silence'],
 ['Reverse moss','pulls heat out of the air','it needs shade'],
 ['Pocket spring','stores a whole day of movement','it releases everything in one burst'],
 ['Echo paint','repeats the last sound it heard','it works only on a flat surface'],
 ['Gravity thread','pulls two objects together','the ends must stay in sight of each other'],
 ['Singing brass','hums when anything moves nearby','it cannot tell people from objects'],
 ['Folded paper','makes its contents pocket-sized','it works for one object at a time'],
 ['Dawn crystal','glows when a question is asked','it dims in a crowd'],
 ['Time cork','slows whatever touches it','it affects the holder too'],
 ['Map wax','takes the shape of a remembered path','only one person can mould it'],
 ['Mist wheel','condenses fog into drops','it needs a steady breeze'],
 ['Compass leaf','points at a chosen sound','it loses track when the sound stops'],
 ['Soft lightning','turns static into a gentle push','it must be recharged by rubbing'],
 ['Mirror sand','copies a nearby colour','it loses that colour in wind'],
 ['Lantern ice','stores light and releases it in the dark','it melts in warmth'],
 ['Moon rubber','bounces back to its starting point','it must rest between trips'],
 ['Sleep wood','grows around empty spaces','it stops growing when watched'],
 ['Invisible ink','becomes visible under pressure','the marks last only a minute']
];
const DESIGNS=[
 ['The wandering post office','Invent a way to deliver letters to houses that move every night.','Locate the right house|Carry the letter|Confirm delivery','Two houses swap their appearances.'],
 ['A library for dreams','Build a library that lets visitors borrow a dream without taking it from its owner.','Capture a copy|Keep the original intact|Return the borrower to wakefulness','The library must work while the owner is asleep.'],
 ['The airborne orchard','Design a harvester for fruit that floats away when ripe.','Detect ripeness|Catch the fruit gently|Bring it back to the ground','The orchard drifts into a cloud.'],
 ['The quiet parade','Make a music festival that sleeping neighbours cannot hear.','Receive a performance|Share the rhythm|Contain the sound','A second audience joins from the next street.'],
 ['A bridge for shadows','Invent a crossing that takes a traveller’s shadow to the opposite bank while they stay put.','Trace the shadow|Move the outline|Recreate it on the far bank','The river doubles in width.']
];
function invention(c){
 const {shuffle,s,n,secondary}=c;
 const [title,story,list,twist]=c.pick(DESIGNS),functions=list.split('|'),parts=shuffle(PARTS).slice(0,n);
 const law=c.pick(['No electricity is available.','Everything must pack into one suitcase.','The operator has only one hand free.','It must work without a written instruction manual.']);
 const cards=parts.map(([role,x,y],i)=>({role,fact:role+' '+x+', but '+y+'.',ask:'Ask '+c.next(i)+' to help with the limitation. Could your material also serve as a safeguard?',extra:'You may use ordinary tools and people. The only extraordinary properties are those on your cards.'}));
 const tests=[...functions,law,'Account for each material you use, including its limitation.'];
 return {title,kind:'invention',story:story+' '+law+' Ordinary tools and people are available. All extraordinary properties come from your cards.',
 goal:'Build one prototype using at least two materials. Give every inventor a part in the design or a test. Explain how to '+functions.map(x=>x.toLowerCase()).join(', then ')+'.',
 cards,tests,truth:parts.map(p=>p[0]),options:parts.map(p=>p[0]),functions,law,
 tip:'Describe the input and output of each stage. A person can connect two materials.',hints:['Try using '+parts[0][0]+' as a signal or a control instead of the main mechanism.','A test can be as valuable as a component. Who can make the prototype fail safely?'],
 probes:[['Open the tool chest','Ordinary rope, sheets, mirrors and hand tools are available.'],['Ask the first user','The user will operate a manual switch but needs to know when to do it.'],['Visit the workshop','The makers at '+secondary[1]+' offer to build ordinary enclosures around fragile parts.']],
 events:[twist,'The prototype must be reset by a single operator. Explain the reset.'],
 challenge:'Remove the most magical component for one moment. What fails first, and how do you know it will work when restored?',hard:'Run the design twice and explain how to recover from one failure.',
 explanation:'A working prototype satisfies all three functions and the local rule. Each extraordinary effect needs a source and a way around its limitation. Different designs can pass the same tests.',bridge:'the first prototype has been requested by a neighbouring community.'}
}
function market(c){
 const {n,s,r,names,shuffle}=c;
 const [title,story,goods]=c.pick([
  ['The cloud exchange','A fleet of cloud farms is about to drift apart. Each farm must finish its own growing kit.','Water|Seeds|Light|Wind|Compost'],
  ['A city in transit','Every district is relocating to a walking city. Finish the supplies for every moving team.','Fuel|Maps|Food|Rope|Tools'],
  ['The last night market','Each stall can open only with a complete set of supplies.','Spice|Fabric|Glass|Fruit|Tea'],
  ['The orbital commons','A chain of habitats must become self-sufficient before the supply ship leaves.','Air|Water|Power|Soil|Parts']
 ]);
 const options=shuffle(goods.split('|')).slice(0,Math.min(n+1,3+s.complexity)),k=options.length,stock=arr(n,()=>arr(k,()=>0)),needs=structuredClone(stock);
 const cycle=shuffle(arr(n)),rounds=1+s.difficulty;
 // A cyclic gift per player ensures all are initially short. Extra lots add options.
 const colors=arr(n,i=>i%2);if(n%2)colors[n-1]=2;
 const moves=[];
 cycle.forEach((i,p)=>{
  const j=cycle[(p+1)%n],good=colors[p];stock[i][good]+=rounds;needs[j][good]+=rounds;
  if(s.links){const t=(p+2)%k;stock[i][t]++;needs[i][t]++}
  if(s.links===2){const t=r(k);stock[i][t]++;needs[i][t]++}
 });
 const copy=structuredClone(needs);
 for(let x=0;x<2;x++){
  const from=cycle[x],to=cycle[(x+1)%n],item=c.one(arr(k).filter(j=>copy[from][j]>0));
  moves.push([from,item,to]);copy[from][item]--;copy[to][item]++;
 }
 const cards=arr(n,i=>({role:c.ids[i]+' steward',fact:c.ids[i]+' starts with '+inventory(stock[i],options)+'. You need '+inventory(needs[i],options)+' in total.',ask:'Who can provide '+options[stock[i].findIndex((v,j)=>v<needs[i][j])]+'? Explain what you could give in exchange.',extra:'Promises can form a circle. Record transfers only after everyone involved agrees.'}));
 check(stock.every((p,i)=>p.some((v,j)=>v<needs[i][j]))&&arr(k).every(j=>sum(stock.map(p=>p[j]))===sum(needs.map(p=>p[j]))),'Unbalanced market');
 return {title,story,kind:'market',truth:needs,options,cards,moves,initial:{stock,needs},
 goal:'Meet every player’s requirements. Negotiate out loud, then record agreed transfers. A surplus for one player means a shortage for another.',
 tip:'Start with someone who has more of one resource than they need. Find a neighbour who needs it.',hints:['Try a three-way agreement when a direct swap fails.','Everyone together holds exactly the required supply. A gift can complete the chain.'],
 probes:options.map((o,i)=>['Audit '+o.toLowerCase(),'There are '+sum(stock.map(a=>a[i]))+' units of '+o.toLowerCase()+' in circulation.']),
 events:moves.map(([from,a,to])=>'An order changes hands. Move a requirement of 1 '+options[a]+' from '+names[from]+' to '+names[to]+'. Stock is unchanged.'),
 challenge:'If the largest supplier held back, which other transfers could still go through?',hard:'Explain how you could reduce the number of trips without changing the final allocation.',
 explanation:'The available supply exactly matches the combined requirements. Moving spare units to a player who needs them closes the gap without creating extra stock.',bridge:'the new trade route has brought an unfamiliar shipment.'};
}
const inventory=(v,labels)=>v.map((x,i)=>x?x+' '+labels[i]:'').filter(Boolean).join(', ')||'nothing';
