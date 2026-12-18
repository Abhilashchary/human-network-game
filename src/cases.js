function sequence(c){
 const {s,n,shuffle,r,one,next,ids,secondary,level,place}=c;
 const [title,story,item,ending]=c.pick([
  ['The missing echo','A call from '+secondary[1]+' bounced through a series of listening posts. Its last echo contains the return address.','post','The last echo carries a map home. A delay at each relay made the call sound like several different voices.'],
  ['The midnight relay','A courier passed '+secondary[3]+' between a chain of vaults. The last vault still holds it.','vault','The courier left a replica seal behind at every stop. That explains the rumours of several deliveries.'],
  ['The disappearing colours','A ribbon of light lit a chain of lanterns. Each went dark as the next lit up. Only the last holds the original colour.','lantern','The last lantern releases all the colours in order, revealing a portrait of the town.'],
  ['A minute out of order','A machine shuffled the moments of a parade. Put its floats back in order to learn which float closed the show.','float','The last float carried the parade clock. Its winding key was turning the whole procession backwards.']
 ]);
 const size=Math.min(23,Math.max(4,n+1)+Math.floor((level+s.links)/2));
 const truth=ids.slice(0,size),options=shuffle(truth);if(same(truth,options))options.reverse();
 const tree=level>1&&r(2)?shuffle(arr(size)):arr(size);
 const edges=shuffle(tree.slice(1).map((b,i)=>[tree[i],b]));
 const parts=arr(n,()=>[]);
 edges.forEach(([a,b],i)=>{
  const lo=Math.min(a,b),hi=Math.max(a,b),d=hi-lo;
  const forward=d===1?'immediately before':d+' places before';
  const reverse=d===1?'immediately after':d+' places after';
  const st=r(2)?truth[lo]+' was '+forward+' '+truth[hi]+'.':truth[hi]+' came '+reverse+' '+truth[lo]+'.';
  parts[i%n].push([st,truth[lo],truth[hi]]);
 });
 const cards=parts.map((p,i)=>({fact:p.map(x=>x[0]).join(' '),ask:'Who has a record mentioning '+p[0][1]+' or '+p[0][2]+'? Compare how far apart they are.',extra:'A gap of two places means one '+item+' between the pair.'}));
 check(uniq(tree).length===size&&edges.length===size-1,'Invalid chain');
 return {title,kind:'order',format:item+(tree[0]===0?' linked':' jumps'),story,goal:'Name the last '+item+' and reconstruct the full order, first to last. Each appears once.',options,truth,cards,
  tip:'Find a shared name. Treat it as zero and count places in both directions.',
  hints:['The first half includes '+truth[1]+' and '+truth[0]+'.',truth[0]+' comes first.'],
  probes:[['Inspect the start','The opening '+item+' was either '+truth[0]+' or '+truth[2]+'.'],['Compare two seals',truth[1]+' and '+truth.at(-1)+' were not neighbours.'],['Read the midpoint','Position '+(Math.floor(size/2)+1)+' belongs to '+truth[Math.floor(size/2)]+'.'],['Check the final pair','One of the last two was '+truth.at(-2)+'.']],
  events:['A witness counted from the end. Their second entry reads “'+truth.at(-2)+'”. The private records all count from the start.','A second log places '+truth[1]+' directly between '+truth[0]+' and '+truth[2]+'.'],
  challenge:'Try swapping your two possible endings. Whose account would that contradict?',hard:'Identify the one report that rules out your runner-up for last place.',
  explanation:'The final '+item+' was '+truth.at(-1)+'. Every relative distance fits in just one chain. '+ending,bridge:'a signal from '+truth.at(-1)+' leads to the next discovery.'}
}
const INCIDENTS=[
 ['The glass snowfall','Tiny glass stars have appeared on every windowsill. Three devices can produce them.','Prism mill|Cloud press|Mirror kiln','split one beam into thousands of solid sparks|froze a passing cloud into beads|shook loose a layer of silver glass','a bell ringing|a power dip|a flash of blue light','the clock tower|the greenhouse|the old ferry'],
 ['The phantom choir','At noon the empty concert hall sang a lullaby in thirty voices. Only three exhibits can make sound.','Memory shell|Echo vine|Wind organ','replayed the first tune it ever heard|copied the song of a nearby bird|turned a current of air into a chord','a door opening|a tuning fork|a change in heat','the loft|the orchestra pit|the west balcony'],
 ['A borrowed shadow','Everyone woke up with the same little shadow following them. One installation came on overnight.','Silhouette loom|Twin projector|Pocket sun','stitched a visitor’s outline onto every coat|repeated a single outline across the streets|cast the tiny statue at its core on every wall','the moon setting|the lamps dimming|an early alarm','the station|the courtyard|the attic'],
 ['The upside-down rain','The fountains sent water into the clouds. There are three prototypes that could reverse the flow.','Gravity sail|Sky pump|Tide stone','inverted the local pull of gravity|drew water into a cloud reservoir|summoned a tide above the rooftops','a passing tram|a gust of wind|a burst of static','the pier|the observatory|the garden'],
 ['The missing hour','All the public clocks skipped an hour together. Only one time service sent a correction.','Festival clock|Dream dial|Lunar counter','loaded tomorrow’s parade schedule|subtracted an hour of collective sleep|mistook a reflection for a second moonrise','the chimes sounding|a sensor restart|an opening shutter','the plaza|the library|the bakery'],
 ['The paper migration','Every book shed its final page, and the pages flew in formation. One experiment caused the flight.','Ink compass|Folding engine|Story magnet','turned the last full stops into tiny sails|folded the final leaves into gliders|attracted every ending to a single reader','a child reading aloud|a page turning|a whistle','the bindery|the market|the post office']
];
function investigation(c){
 const {r,n,shuffle,s,level,roles,secondary}=c;
 const [title,story,device,effect,trigger,location]=c.pick(INCIDENTS),fields=['Device','Trigger','Origin'],lists=[device,trigger,location].map(x=>x.split('|'));
 const truth=arr(3,()=>r(3)),dims=shuffle([0,1,2]),corners=[];
 // Partition the 26 false cases into non-overlapping boxes. Every record removes
 // at least one alternative that all other players would otherwise have to keep.
 dims.forEach((d,i)=>{for(let j=0;j<3;j++)if(j!==truth[d]){let a=[-1,-1,-1];a[d]=j;dims.slice(0,i).forEach(k=>a[k]=truth[k]);corners.push(a)}});
 const min=Math.min(26,Math.max(n,6)+2*Math.floor((level+s.links)/3));
 while(corners.length<min){
  const k=c.one(arr(corners.length).filter(i=>corners[i].includes(-1))),a=corners.splice(k,1)[0],col=c.one(arr(3).filter(i=>a[i]===-1));
  corners.push(...arr(3,j=>a.map((v,i)=>i===col?j:v)));
 }
 const groups=arr(n,()=>[]);shuffle(corners).forEach((a,i)=>groups[i%n].push(a));
 const matches=(a,v)=>a.every((x,i)=>x===-1||x===v[i]),all=arr(27,i=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)]);
 check(same(all.filter(v=>!corners.some(a=>matches(a,v))),[truth])&&groups.every(g=>g.length),'Unsolved case');
 const records=['Witness interview','Technician’s notes','Dispatch record','Site survey','Calibration slip','Audio transcript','Inspector’s report'];
 const describe=a=>{
  const l=a.map((x,i)=>x<0?'':lists[i][x]).filter(Boolean);
  if(l.length===1)return 'Rule out '+l[0]+'.';
  if(s.info===0||!r(2))return 'Impossible together: '+l.join(' + ')+'.';
  return 'If the case involved '+phrase(l.slice(0,-1))+', it could not involve '+l.at(-1)+'.'
 };
 const cards=groups.map((g,i)=>({role:roles[i]+' · '+records[i%records.length],fact:g.map(describe).join(' '),ask:'Which other record would make your exclusion decisive? Ask about '+lists[g[0].findIndex(x=>x>=0)][g[0].find(x=>x>=0)]+'.',extra:'A forbidden combination does not rule out its parts separately.'}));
 const exclude=d=>lists[d].filter((x,i)=>i!==truth[d]),tip='Start with any single exclusions. Cross out a combination only when all of its parts match.';
 const probes=[['Recheck the floor plan','There is no trace at '+exclude(2)[0]+'.'],['Play the recording','The sound rules out '+exclude(1)[1]+'.'],['Audit the devices','The '+exclude(0)[0]+' never switched on.'],['Call the caretaker','The caretaker confirms the origin was '+lists[2][truth[2]]+'.']];
 return {title,story:story+' All three devices are portable and accept any of the three triggers. Each private record is reliable.',kind:'case',fields,lists,truth,cards,goal:'Identify the device, what set it off and where it happened. Explain how the evidence eliminates a competing account.',
  budget:s.mystery===2?1:2,tip,hints:['Try assuming the device was the '+exclude(0)[1]+'. Which locations and triggers survive?','The actual trigger was '+lists[1][truth[1]]+'.'],probes,
  events:['A time-stamped message from '+secondary[1]+' places the '+exclude(0)[1]+' in storage during the event.','A local witness retracts an earlier rumour. The origin could not have been '+exclude(2)[1]+'.'],
  challenge:'Can the same device and trigger fit a different location? Name the record that prevents that.',hard:'Reconstruct the best rival account and identify its first contradiction.',
  explanation:'At '+lists[2][truth[2]]+', '+lists[1][truth[1]]+' activated the '+lists[0][truth[0]]+'. It '+effect.split('|')[truth[0]]+'. The private records together exclude all 26 other combinations.',bridge:'the '+lists[0][truth[0]]+' has left a second trace at '+lists[2][truth[2]]+'.'};
}
function language(c){
 const {n,s,shuffle,one,secondary,place,prev}=c;
 const [title,source,why]=c.pick([
  ['A song beneath the ice','A colony beneath the ice is singing through the floor.','The colony uses old routes as a musical map.'],
  ['The sleeping atlas','A map only shows words when everyone looks away.','The atlas is a courier’s log, written for travellers who navigate in dreams.'],
  ['The sky is writing','A constellation changes its shape each evening.','The stars are relaying a message from a migrating city.'],
  ['The doorway in the rain','A door of falling water speaks in pulses.','The door is a record of the last people to cross it.']
 ]);
 const count=Math.max(6,n+1)+Math.min(2,s.links);
 const alphabet=shuffle('Aru Ben Coi Dai Eno Fae Gor Hiu Ila Jun Kai Lun Mio Nal Oru Pax Qui Rei Sol Tui Ura Vex Wei Xen Yra Zun'.split(' ')).slice(0,count);
 const sender=one(['The last cartographer','A visitor from '+secondary[1],'The lighthouse keeper','A family of moon moths']);
 const action=one(['hid','found','rescued','borrowed']),obj=one([secondary[2],secondary[3],c.trace]),where=one(['under the red stairs','inside a clock','at the north gate','beside the frozen lake']);
 const tail=shuffle(['to save the orchard','to wake the city','to guide us home','to remember the sea']);
 const path=shuffle(['river','arch','garden','quay','bridge','tower','square','beacon','window','dome','stairs','canal','vault','terrace','cave','tram','gate','hill','mill','path','statue','museum']);
 const truth=[sender,action,obj,where];
 if(count>4)truth.push(tail[0]);
 if(count>5)truth.push('Follow the '+path.shift());
 while(truth.length<count)truth.push('then the '+path.shift());
 const dict=shuffle(arr(count)),pairs=shuffle(arr(count-1)),hands=arr(n,()=>[]);
 pairs.forEach((i,k)=>{const a=dict[i],b=dict[i+1];hands[k%n].push(shuffle([alphabet[a],alphabet[b]]).join(' + ')+' mean '+shuffle([truth[a],truth[b]]).map(x=>'“'+x+'”').join(' and ')+', in some order.')});
 const mirror=s.difficulty===2&&c.r(2);
 const glyphs=mirror?alphabet.slice().reverse():alphabet;
 const cards=hands.map((h,i)=>({fact:h.join(' '),ask:'Who shares one of your syllables? Which meaning appears in both records?',extra:'Record order carries no information. A shared word fixes both of its neighbours.'}));
 const read=i=>alphabet[i]+' means “'+truth[i]+'”.';
 check(uniq(truth).length===count&&uniq(alphabet).length===count,'Ambiguous translation');
 return {kind:'order',title,format:source,story:source+' Fragments from an old dictionary survive. Each syllable stands for exactly one phrase. Pairs in the dictionary are unordered.',goal:'Translate the inscription '+(mirror?'from right to left':'from left to right')+'. Explain the discovery and what the sender intended.',display:glyphs.join(' · '),truth,options:shuffle(truth),cards,
 tip:'Ask for two records sharing a syllable. Their shared meaning is the key.',hints:[read(dict[1]),read(dict.at(-2))],
 probes:[['Compare the oldest record',read(dict[0])],['Read the margin',read(dict.at(-1))],['Test a repeated sound',read(dict[2])],['Ask a translator',read(1)]],
 events:['A newly found fragment confirms that '+alphabet[2]+' refers to a thing, not a location.','A second inscription pairs '+alphabet[0]+' with a portrait of the sender. '+read(0)],
 challenge:'If two phrases were exchanged, which dictionary fragment would become impossible?',hard:'Translate the first two phrases back into syllables with no help from the screen.',
 explanation:why+' The decoded first sentence is “'+truth.slice(0,Math.min(5,count)).join(' ')+'.” Overlapping translations fix each remaining syllable.',bridge:sender+' has left a second inscription '+where+'.'};
}
function collective(c){
 const {r,n,s,shuffle,ids,one,names,level}=c;
 const [title,verb]=c.pick([['The living combination','reopen a library that stores its books as memories'],['The last constellation','restart a dark constellation'],['Orchestra of numbers','tune a machine that plays the weather'],['The neighbour code','reunite two halves of a mirrored town']]);
 const diff=s.difficulty,step=s.links===2&&n>3?n-1:1;
 const rule=c.pick(diff===0?['add']:['add','difference','double']);
 const compute=(a,b)=>rule==='add'?(a+b)%10:rule==='double'?(a*2+b)%10:Math.abs(a-b)%10;
 const op=rule==='add'?'Add your number to your partner’s and keep the last digit.':rule==='double'?'Double your number, add your partner’s, then keep the last digit.':'Subtract the smaller number from the larger one and keep the last digit (zero for a tie).';
 const word=shuffle('owl moss grain bottle lantern notebook submarine lighthouse caterpillar sun moon apple jacket rainbow mountain butterfly earthquake watermelon river cloud candle door paper train'.split(' '));
 const types=shuffle(arr(6));const clues=arr(n,i=>{
  const a=r(5)+2,b=r(4)+1,d=r(3)+3;
  return [
   ['A row of '+a+' mirrors doubles its length in each of '+(diff+1)+' steps. How many mirrors are in the row?',a*2**(diff+1)],
   ['A parade of '+a+' ducks and '+b+' three-legged stools goes by. How many legs pass?',a*2+b*3],
   ['Count the letters in “'+word[i]+'”. '+(diff?'Count each different letter only once.':'Include repeated letters.'),diff?uniq([...word[i]]).length:word[i].length],
   ['The '+ids[i]+' sequence adds the same amount each time: '+[a,a+b,a+2*b].join(', ')+'. What comes next?',a+3*b],
   ['There are '+a+' friends. Each pair swaps exactly one joke. How many jokes change hands?',a*(a-1)/2],
   ['A '+d+'-sided sign has '+a+' lights along each edge, including both corners. Each corner has one light. How many distinct lights?',d*(a-1)]
  ][types[i%6]]
 });
 const partner=i=>(i+step)%n,raw=clues.map(x=>x[1]),truth=raw.map((a,i)=>compute(a,raw[partner(i)]));
 const cards=clues.map(([q],i)=>({role:ids[i]+' keeper',fact:ids[i]+' puzzle: '+q,ask:'Ask '+names[partner(i)]+' for their raw number. '+op,extra:'Share the starting number with anyone who asks. Do not give them your combined digit.'}));
 return {title,kind:'digits',format:rule,story:'To '+verb+', each person must supply one digit. Each digit depends on two private puzzles.',goal:op+' Read the digits in player order. Use original numbers, never a combined digit, as inputs.',cards,truth,raw,step,
 tip:'Solve everyone’s original puzzle first. Then make a second pass for the combinations.',hints:['The raw number for '+names[0]+' is '+raw[0]+'.','The first combined digit is '+truth[0]+'.'],
 probes:arr(Math.min(n,5),i=>['Check '+names[i]+'’s puzzle','The raw number is '+raw[i]+'.']),
 events:['A checksum arrives. All the final digits add up to '+sum(truth)+'.','A second check says the original numbers add up to '+sum(raw)+'.'],
 challenge:'Which two digits would change if one raw number were off by one?',hard:'Predict the new code if each original number grew by one.',
 explanation:'The original numbers were '+raw.join(', ')+'. '+op+' The code restores the connection.',bridge:'the code '+truth.join('')+' opens a hidden chamber.'}
}
