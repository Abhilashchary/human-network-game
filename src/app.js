const $=id=>document.getElementById(id),app=$('app'),modal=$('modal'),toast=$('toast');
const esc=t=>String(t??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const many=(a,f)=>a.map(f).join('');
const btn=(t,a,cls='outline',ic='',disabled=false,label='')=>'<button type="button" class="'+cls+'" data-a="'+a+'" '+(disabled?'disabled ':'')+(label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':'')+'>'+(ic?icon(ic,cls.includes('surprise')?22:20):'')+t+'</button>';
const mainBtn=(t,a,ic='',disabled=false)=>btn(t,a,'btn',ic,disabled),square=(ic,a,title,disabled)=>btn('',a,'square',ic,disabled,title);
const stack=(html,cl='stack')=>'<div class="'+cl+'">'+html+'</div>',p=(t,cl='')=>'<p class="'+cl+'">'+esc(t)+'</p>',h=(t,n=1)=>'<h'+n+'>'+esc(t)+'</h'+n+'>';
const eye=t=>'<div class="eyebrow">'+esc(t)+'</div>',box=(t,v)=>stack(eye(t)+p(v),'panel'),actions=html=>stack(html,'actions'),row=html=>stack(html,'row'),spread=html=>stack(html,'spread');
const details=(title,body,open=false)=>'<details '+(open?'open':'')+'><summary>'+esc(title)+'</summary>'+body+'</details>';
const pick=(title,body,a)=>'<button class="pick" data-a="'+a+'"><span>'+esc(title)+(body?p(body):'')+'</span>'+icon('right',18)+'</button>';
const input=(id,val,ph='',other='')=>'<input autocomplete="off" id="'+id+'" value="'+esc(val)+'" placeholder="'+esc(ph)+'" '+other+'>';
const textField=(id,title,v,ph)=>'<label>'+esc(title)+'<textarea id="'+id+'" placeholder="'+esc(ph)+'" maxlength="2600">'+esc(v)+'</textarea></label>';
const checkBox=(id,title,checked=false)=>'<label class="checks"><input type="checkbox" id="'+id+'" '+(checked?'checked':'')+'><span>'+esc(title)+'</span></label>';
const select=(id,t,a,v,ph='')=>'<label>'+esc(t)+'<select id="'+id+'">'+(ph?'<option value="" '+(v==null?'selected':'')+'>'+esc(ph)+'</option>':'')+many(a,(x,i)=>'<option value="'+i+'" '+(i===v?'selected':'')+'>'+esc(x)+'</option>')+'</select></label>';
const chip=(x,a,on=false,disabled=false)=>'<button type="button" class="chip '+(on?'on':'')+'" data-a="'+a+'" aria-pressed="'+!!on+'" '+(disabled?'disabled':'')+'>'+esc(x)+'</button>';
const symbol=(i,size=46)=>'<span class="symbol" style="--c:'+MODES[i][3]+'">'+icon(MODES[i][2],size)+'</span>';
const modeName=i=>stack(symbol(i,26)+esc(MODES[i][0]),'mode-name');
const seedNow=()=>crypto.getRandomValues(new Uint32Array(1))[0];
const dataKey='human-network.games.v1';
let persistent=true,db={s:structuredClone(DEFAULTS),games:[],seen:[]},page='home',g=null,m=0,s=structuredClone(DEFAULTS),returnPage='home',secret=false,review=-1,busy=false,flash,aiAvailable=false,epoch=0;
try{const v=JSON.parse(localStorage.getItem(dataKey));if(v?.games&&Array.isArray(v.games)&&v.seen&&v.s)db=v;else if(v)throw Error()}catch{persistent=false}
const ongoing=()=>db.games.find(v=>v.phase!=='result');
function save(){
 try{localStorage.setItem(dataKey,JSON.stringify(db));persistent=true}
 catch{persistent=false;notify('Storage unavailable. Keep this tab open to preserve play.')}
}
function notify(message){clearTimeout(flash);toast.textContent=message;flash=setTimeout(()=>toast.textContent='',4000)}
function dialog(title,body){
 modal.innerHTML=spread('<h2 id="dialog-title">'+esc(title)+'</h2>'+square('close','close','Close'))+stack(body);
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function closeModal(){modal.close();modal.innerHTML=''}
function loading(text){busy=true;app.innerHTML='<main class="column"><section class="pass stack"><div class="loader"></div><h2 role="status">'+esc(text)+'</h2></section></main>';window.scrollTo(0,0)}
function header(){
 const brand='<button class="brand" data-a="home" aria-label="Human Network home">'+icon('logo',36)+'<span>HUMAN NETWORK</span></button>';
 return '<header><div class="wrap bar">'+brand+'<nav aria-label="Game menu">'+(page==='game'&&g?.phase!=='result'?btn('<span>Save &amp; exit</span>','exit','','save',false,'Save and exit'):btn('<span>History</span>','history','','history',false,'History'))+btn('<span>How to play</span>','help','','help',false,'How to play')+square('gear','settings','Settings')+'</nav></div></header>'
}
function homeView(){
 const current=ongoing();
 const stats=[['players','2–20 players'],['device','One device'],['infinity','No time limit']].map(([ic,t])=>'<div class="stat">'+icon(ic,19)+t+'</div>').join('<i></i>');
 return '<main class="home"><div class="wrap"><div class="hero"><canvas id="mesh" aria-hidden="true"></canvas><div>'+h('Choose a game')+stack(stats,'stats')+btn('Surprise us','surprise','btn surprise','dice')+'</div></div>'+
 (current?spreadResume(current):'')+
 '<div class="grid">'+many(MODES,([title,desc],i)=>'<button type="button" class="mode" data-a="mode:'+i+'" style="--c:'+MODES[i][3]+'">'+spread(symbol(i)+icon('right',19))+'<span class="title">'+title+'</span><span class="desc">'+desc+'</span></button>')+'</div></div></main>'
}
function spreadResume(v){return stack(stack(h(v.b.title,3)+p(MODES[v.b.m][0]+' · '+v.b.names.length+' players','small'),'compact')+mainBtn('Resume','load:'+db.games.indexOf(v)),'spread resume')}
function shell(body,top='',cls=''){return '<main class="column">'+top+'<section class="stack '+cls+'">'+body+'</section></main>'}
const countStep=(num,a,min,max,label)=>stack(square('minus',a+':-1','Decrease '+label,num<=min)+'<strong>'+num+'</strong>'+square('plus',a+':1','Increase '+label,num>=max),'stepper');
const settingsList=[['difficulty','Difficulty',['Easy','Balanced','Challenging']],['complexity','Scenario complexity',['Simple','Layered','Complex']],['humour','Humour',['Serious','Light','Playful']],['info','Information',['Concise','Standard','Detailed']],['mystery','Mystery intensity',['Gentle','Intriguing','Intense']],['links','Hidden connections',['Few','Some','Many']],['cooperation','Cooperation',['Open floor','In pairs','Round table']],['depth','Discussion depth',['Quick','Thoughtful','Deep dive']]];
function setupView(){
 const top=spread(btn('All games','home','link')+btn('Surprise us','surprise','link','dice'));
 const players=spread(h('Players',3)+countStep(s.count,'count',2,20,'players'))+stack(arr(s.count,i=>row('<small>'+(i+1)+'</small>'+input('name-'+i,s.names[i]||'','Player '+(i+1),'aria-label="Player '+(i+1)+' name" maxlength="24"'))).join(''),'inputs');
 return shell(stack(row(symbol(m,38)+eye('Player setup'))+h(MODES[m][0])+p(MODES[m][4],'lead'),'compact')+players+stack(select('set-difficulty','Difficulty',settingsList[0][2],s.difficulty)+select('adventure','Play style',['Independent rounds','Linked adventure'],Number(s.adventure)),'two')+
  pick('Customise game',s.subjects.length?s.subjects.map(i=>WORLDS[i][0]).join(' · '):'All subjects · More settings','custom')+
  actions(mainBtn('Start game','start','sparkle')),top)
}
function customView(){
 return shell(h('Game settings')+p('Tune the next challenge. Some settings have a bigger effect in particular modes.')+
 stack(many(settingsList,([k,t,a])=>select('set-'+k,t,a,s[k]))+select('adventure','Play style',['Independent rounds','Linked adventure'],Number(s.adventure)),'controls')+
 stack(checkBox('family','Family-friendly content',s.family)+p('Switch off to add debates about money, ownership and public policy.','small'),'compact')+checkBox('ai','Use an installed on-device AI model when available',s.ai)+
 stack(h('Preferred subjects',3)+p('Choose any combination. Leave all unselected for the full mix.','small')+stack(many(WORLDS,([t],i)=>chip(t,'subject:'+i,s.subjects.includes(i))),'fluid'),'compact')+
 actions(btn('Reset settings','defaults')+mainBtn('Done','done')),spread(btn('Back','done','link')+eye('Customisation')))
}
function historyView(){
 return shell(h('Session history')+p('Rounds are saved on this device. Resume a game or revisit a finished explanation.')+
 (db.games.length?many(db.games,(v,i)=>stack(modeName(v.b.m)+h(v.b.title,3)+p(new Date(v.date).toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})+' · '+v.b.names.length+' players · '+(v.result?v.result.verdict:'In progress'),'small')+spread(btn('Delete','delete:'+i,'quiet')+btn(v.result?'View result':'Resume','load:'+i)),'item compact')):box('No rounds yet','Your first game will appear here.'))+actions(mainBtn('Choose a game','home')),spread(btn('All games','home','link')+eye('On this device')))
}
function help(){
 dialog('How to play',[
 ['Choose a game','Gather 2–20 people around one device. Enter names or leave the numbered defaults. Pick a mode or let Surprise us choose.'],
 ['Read the situation together','Only the introduction and the group goal are public.'],
 ['Pass the device','Show your private card only when your name appears. Remember the key detail, hide the card and pass it on.'],
 ['Talk it through','Put the device down. Ask questions, make deals and listen for connections. Ask the game master for a clue or a development whenever you like.'],
 ['Agree on one answer','Explain how you got there. Check the result together and reveal everyone’s contributions. There are no individual scores.']
 ].map(([x,y],i)=>stack(h((i+1)+'. '+x,3)+p(y),'compact')).join('')+actions(mainBtn('Got it','close')))
}
function settings(){
 dialog('Settings',p(persistent?'Rounds save automatically in this browser. The last 40 finished rounds are kept.':'Browser storage is unavailable. Keep this tab open.')+
 box('Game master',aiAvailable&&db.s.ai?'An on-device language model is ready for planning and feedback.':'The built-in game master generates puzzles and checks their rules locally. Players verify creative solutions together.')+
 (page==='game'&&g.phase!=='result'?p('Round settings stay fixed during play.'):btn('Game preferences','preferences','outline full','tune'))+
 details('Privacy and offline play',p('Game data stays in this browser. There is no recording. Private cards are concealed during handovers, but anyone using this device can revisit a card. Download a fresh copy to play offline. Saves stay in the browser where they were made.'))+
 actions(btn('Download offline game','download','outline','download')+mainBtn('Done','close')))
}
function common(b,brief=false){
 const choices=b.kind==='case'?stack(many(b.fields,(x,i)=>'<div><strong>'+x+'</strong>'+p(b.lists[i].join(' · '))+'</div>'),'item compact'):
 ['mission','decision','debate'].includes(b.kind)?box('On the table',b.options.join(' · ')):'';
 const overview=stack((b.narrative?p(b.narrative):'')+p(b.setting)+p(b.story,'lead')+(b.tone?p(b.tone,'small'):''),'compact');
 return (brief?overview:details('Read the situation',overview))+box('Group goal',b.goal)+(b.display?box('Inscription',b.display):'')+(brief?choices:choices?details('Review options',choices):'')
}
function conceal(){secret=false;review=-1}
function handover(b){
 const i=review<0?g.turn:review,card=b.cards[i];
 if(secret)return shell(stack(eye('Private · '+card.name)+h(card.role)+p(card.fact,'statement'),'compact')+box('Ask the group',card.ask)+(card.extra?p(card.extra):'')+
 actions(mainBtn(review>=0?'Hide & return':i===b.cards.length-1?'Hide & start discussion':'Hide & pass','hide','lock')),spread(modeName(m)+btn('Conceal card','conceal','link','lock')),'private');
 return shell(stack(icon('lock',36),'orb')+eye(review<0?'Player '+(i+1)+' of '+b.names.length:'Private review')+stack(p('Pass the device to')+h(card.name),'compact')+p('Make sure only '+card.name+' can see the screen.')+mainBtn('Reveal my card','show','eye')+(review>=0?btn('Back to group','hide','quiet'):''),spread(modeName(m)+p(b.names.length+' players','small')),'pass center')
}
function logBook(){
 return g.log.length?stack(many([...g.log].reverse(),x=>stack('<strong>'+esc(x.label)+'</strong>'+p(x.message),'log')),'compact'):''
}
function investigationMenu(){
 const b=g.b;dialog('Investigate',p((b.budget-g.used.length)+' of '+b.budget+' inquiries left. Choose together.')+stack(many(b.probes,([t,v],i)=>g.used.includes(i)?box(t,v):btn(esc(t),'probe:'+i,'outline full','search',g.used.length>=b.budget)),'compact')+actions(btn('Close','close')))
}
function moreMenu(){
 const b=g.b;
 dialog('Game master',stack(btn('Challenge our theory','draftTheory','outline','talk',g.challenge>=b.challenges.length)+btn('Make it harder','hard','outline','network',g.boost>=b.hard.length)+btn('Make it funnier','fun','outline','sparkle',g.humour>=b.flair.length)+btn('Review a private card','review','outline','lock')+btn('Reveal explanation','reveal','outline','eye')+btn('Save & exit','exit','outline','save'),'two'))
}
function tradeView(){
 const {draft:d,b}=g;
 const list=many(b.names,(name,i)=>{const held=d.stock[i],target=d.needs[i];return stack(h(name,3)+p('Has '+inventory(held,b.options))+p('Needs in total: '+inventory(target,b.options),same(held,target)?'good':'small'),'item compact')});
 return shell(h('Trading table')+p('Make a promise, then record a transfer once both sides agree.')+details('Stocks & requirements',stack(list,'compact'),true)+
 stack(select('from','From',b.names,g.from??0)+select('to','To',b.names,g.to??1)+select('resource','Resource',b.options,g.resource??0)+'<label>Amount'+input('amount',1,'','type="number" min="1" max="99"')+'</label>','controls')+
 actions(btn('Undo last transfer','undo','outline','',!g.tradeLog.length)+mainBtn('Transfer','transfer'))+
 (g.tradeLog.length?details('Agreed transfers ('+g.tradeLog.length+')',many(g.tradeLog,t=>p(b.names[t.from]+' gave '+b.names[t.to]+' '+t.amount+' '+b.options[t.item]+'.'))):'')+
 stack(input('deal',g.deal||'','Record a group agreement','maxlength="230" aria-label="Group agreement"')+btn('Add agreement','agree','outline')+many(g.agreements,a=>p(a)),'compact')+actions(btn('Back to discussion','discuss')+mainBtn('Check allocation','submitView')),spread(modeName(m)+btn('Discussion','discuss','link')))
}
const callToAction={order:'Submit theory',case:'Submit theory',powers:'Test our solution',invention:'Test invention',digits:'Enter code',debate:'Propose agreement',mission:'Submit plan',market:'Check allocation',decision:'Make decision'};
function gameView(){
 const b=g.b;
 if(review>=0||g.phase==='pass')return handover(b);
 if(g.phase==='trade')return tradeView();
 const top=spread(modeName(m)+p(g.phase==='result'?'Round complete':b.names.length+' players','small'));
 if(g.phase==='intro')return shell(stack(eye(b.chapter>1?'Chapter '+b.chapter+' · Read together':'Read together')+h(b.title),'compact')+common(b,true)+p('Next, each person gets a private card. Read yours silently before passing the device.')+actions(mainBtn('Deal private cards','deal','lock')),top);
 if(g.phase==='submit')return submission(b);
 if(g.phase==='result')return results(b,top);
 return shell(stack(eye('Group discussion')+h(b.title)+p('Put the device down. Take as much time as you need.'),'compact')+common(b)+
 stack(p(b.discussion.join(' '),'lead')+logBook(),'compact')+
 (b.kind==='market'?pick('Trading table',g.tradeLog.length+' transfers · '+g.agreements.length+' agreements','trade'):'')+
 stack(h('Game master',3)+stack(btn('Another clue','hint','outline','bulb',g.hint>=b.hints.length)+btn('New development','event','outline','sparkle',g.changes>=b.events.length)+btn('Investigate ('+(b.budget-g.used.length)+')','investigate','outline','search')+btn('More options','more','outline','tune'),'tools'),'compact')+
 actions(btn('Review card','review','quiet','lock')+mainBtn(callToAction[b.kind],'submitView')),top)
}
function submission(b){
 const d=g.draft,k=b.kind;
 const marked=(options,max=Infinity)=>stack(many(options,(v,i)=>chip(v,'choice:'+i,d.choices.includes(i),!d.choices.includes(i)&&d.choices.length>=max)),'fluid');
 const textAnswer=stack(input('answer',d.answer,k==='digits'?'Say it in words or enter numbers':'Type your answer','aria-label="Group answer" maxlength="1400"')+btn('Match to choices','parse','outline'),'compact');
 const policy=stack(many(b.options||[],(v,i)=>chip(v,'policy:'+i,i===d.policy)),'fluid');
 let body='',question='How did you reach this answer?',ph='Explain which clues fit together and why…';
 if(k==='order'||k==='powers'){
  const order=d.order;
  body=(k==='powers'?checkBox('custom','We have a different method to explain',d.custom):details('Use a written answer',textAnswer))+
  (d.custom?'':stack(spread(h(k==='powers'?'Order of abilities':'Build the sequence',3)+btn('Clear','clearOrder','link','',!order.length))+
  (order.length?stack(many(order,(v,i)=>chip((i+1)+'. '+b.options[v]+' ×','order:'+v,true)),'fluid'):p('Tap the pieces in order. Tap a chosen piece to remove it.'))+
  stack(many(b.options,(v,i)=>order.includes(i)?'':chip(v,'order:'+i)),'fluid'),'compact'));
  if(k==='powers'){question='How does your solution work?';ph='Explain where the effects come from and how you meet the limitations…'}
 }
 if(k==='case')body=details('Use a written theory',textAnswer)+stack(many(b.fields,(v,i)=>select('case-'+i,v,b.lists[i],d.choices[i],'Choose '+v.toLowerCase())),'compact');
 if(k==='digits')body=stack(p('In order: '+b.names.join(' · '))+'<label>Combined code'+input('code',d.code||'','One digit per person','inputmode="numeric" maxlength="'+b.names.length+'"')+'</label>'+details('Use number words',textAnswer),'compact');
 if(k==='mission'){body=spread(h('Your features',3)+p(d.choices.length+' / '+b.limit))+marked(b.options,b.limit);ph='Who benefits from these choices?'}
 if(k==='decision'){
  const spent=sum(d.funds);
  body=policy+stack(spread(h('Invest credits',3)+p((b.reserve-spent)+' left'))+many(METRICS,(name,i)=>spread('<strong>'+name+'</strong>'+countStep(d.funds[i],'fund:'+i,0,b.reserve-spent+d.funds[i],name))),'item stack');
  ph='What trade-off did the group accept?'
 }
 if(k==='debate'){
  body=policy+h('Protections · up to '+b.limit,3)+stack(many(b.clauses,([v,desc],i)=>stack(chip(v,'choice:'+i,d.choices.includes(i),!d.choices.includes(i)&&d.choices.length>=b.limit)+p(desc,'small'),'compact')),'two')+
  checkBox('heard','Everyone heard their concern restated fairly.',d.heard)+checkBox('accepted','Everyone can live with the final plan.',d.accepted);
  question='What agreement did you reach?';ph='Describe the policy and a concession that changed the discussion…'
 }
 if(k==='invention'){
  body=h('Materials used · at least two',3)+marked(b.options)+details('Material limits',stack(many(d.choices,i=>p(b.cards[i].fact))||p('Select materials to see their properties.'),'compact'));
  question='How does the invention work?';ph='Describe your prototype, what each material does and how you handle its limits…'
 }
 if(k==='market'){
  const delta=d.needs.flatMap((v,i)=>same(v,d.stock[i])?[]:[b.names[i]]);body=box('Trading summary',delta.length?'Stock still differs from the requested kit for '+phrase(delta)+'.':'All requirements match the final stock.')+btn('Open trading table','trade');
  ph='Which trades or promises made this possible?'
 }
 const tests=evidenceTests(g);
 return shell(h(callToAction[k])+box('Group goal',b.goal)+(b.display?box('Inscription',b.display):'')+
 (g.log.length?details('Game master notes',logBook(),k==='decision'): '')+body+
 textField('proof',question,d.proof,ph)+
 (tests.length?stack(h('Check together',3)+p('Confirm each point out loud. A different solution counts if it passes the same tests.','small')+many(tests,(t,i)=>checkBox('test-'+i,t,d.checks?.[i])),'item compact'):'')+
 '<p class="warning" role="alert" id="issue"></p>'+
 actions(btn('Keep talking','discuss')+mainBtn('Evaluate solution','finish','check'))+btn('Reveal explanation instead','reveal','link'),spread(modeName(m)+btn('Discussion','discuss','link')))
}
function results(b,top){
 const v=g.result,r=g.draft;
 const contribution=many(b.cards,(card,i)=>details(card.name+' · '+card.role,stack(p(card.fact)+(v.contributions[i]?p(v.contributions[i],'lead'):''),'compact')));
 return shell(stack(eye(b.title)+h(v.verdict)+(v.why?p(v.why,'lead'):''),'compact')+
 (v.answer?box('Your answer',v.answer):'')+
 (r.proof&&v.pass!==null?details('Your reasoning',p(r.proof)):'')+
 (v.example&&!(v.answer===v.example&&v.pass)?box(b.kind==='mission'||b.kind==='powers'?'One valid solution':'Reconstructed answer',v.example):'')+
 stack(h('What happened',3)+p(b.explanation)+many(v.details,x=>p(x)),'compact')+
 (v.review?box('On-device AI feedback',v.review):'')+
 details('Player contributions ('+b.cards.length+')',stack(contribution,'compact'))+
 details('Revisit the situation',stack(common(b,true)+logBook()))+
 stack(h('How did that feel?',3)+stack(many(['Too easy','Just right','Too hard'],(t,i)=>chip(t,'feedback:'+i,g.feedback===i)),'fluid')+p('Your choice adjusts the next round’s difficulty.','small'),'compact')+
 actions(btn('All games','home')+mainBtn(b.s.adventure||b.kind==='order'&&m===7?'Continue adventure':'New challenge',b.s.adventure||m===7?'next':'fresh','sparkle'))+
 btn(b.s.adventure||m===7?'Play an independent round':'Continue this adventure',b.s.adventure||m===7?'fresh':'next','link'),top)
}
function paint(keep=false){
 const y=window.scrollY;
 closeModal();document.documentElement.style.setProperty('--accent',page==='home'||page==='history'?'#64f3d1':MODES[m][3]);
 const main=page==='home'?homeView():page==='setup'?setupView():page==='custom'?customView():page==='history'?historyView():gameView();
 app.innerHTML=header()+(!persistent?p('Storage is unavailable. Keep this tab open to keep playing.','center warning'):'')+main;
 if(page==='home')drawNetwork();
 window.scrollTo(0,keep?y:0)
}
function go(v){conceal();page=v;paint()}
function phase(v){conceal();g.phase=v;save();paint()}
function toggle(a,i){if(a.includes(i))a.splice(a.indexOf(i),1);else a.push(i)}
function setup(i,surprise){
 m=i;s=structuredClone(db.s);
 if(surprise){
  const r=random(seedNow()),pick=n=>Math.floor(r()*n);
  const allowed=arr(10).filter(i=>!db.seen.slice(0,3).some(x=>x.m===i));m=allowed[pick(allowed.length)];
  s.complexity=pick(3);s.links=pick(3);s.humour=1+pick(2);s.depth=pick(3);s.mystery=pick(3);
  if(!s.subjects.length)s.subjects=uniq([pick(WORLDS.length),pick(WORLDS.length)])
 }
 go('setup')
}
async function launch(prev=null){
 const names=namesOf(s);
 if(uniq(names.map(t=>t.toLowerCase())).length!==s.count){notify('Give each player a different name.');return}
 db.s=structuredClone(s);loading('Preparing your game…');
 await new Promise(ok=>setTimeout(ok,70));
 const plan=await aiPlan(m,s,db.seen);
 let b;
 try{b=generate(m,s,db.seen,prev,seedNow(),plan)}catch{b=generate(m,s,db.seen,prev,seedNow(),null)}
 const {wi,title,id,format,solutionKey}=b;db.seen.unshift({m,wi,title,id,format,solutionKey});db.seen=db.seen.slice(0,400);
 g=newRound(b);db.games.unshift(g);
 let finished=0;db.games=db.games.filter(v=>!v.result||++finished<=40);
 busy=false;save();go('game')
}
async function finish(skip){
 if(!skip){
  const message=submitted(g);if(message){$('issue').textContent=message;$('issue').scrollIntoView({block:'center'});return}
  if(g.b.kind==='market'&&!same(g.draft.stock,g.draft.needs)){dialog('Some kits are incomplete',p('Continue trading or finish now to review the remaining gaps.')+actions(btn('Continue trading','trade')+mainBtn('Finish now','finishAnyway')));return}
 }
 await complete(skip)
}
async function complete(skip){
 closeModal();loading(skip?'Revealing the explanation…':'Checking your solution…');
 const v=evaluate(g,skip);
 if(!skip)v.review=await aiReview(g);
 g.result=v;busy=false;phase('result')
}
function download(){
 // Export only the original program and its styles. Never export live cards, names or history.
 const cleanHead='<head>'+Array.from(document.head.children).filter(n=>['TITLE','STYLE','META','LINK'].includes(n.tagName)&&(!n.href||n.href.startsWith('data:'))).map(n=>n.outerHTML).join('')+'</head>';
 const contents='<!DOCTYPE html><html lang="en">'+cleanHead+'<body><div id="app"></div><dialog id="modal" aria-labelledby="dialog-title"></dialog><div id="toast" role="status"></div>'+Array.from(document.body.childNodes).filter(n=>n.nodeType===8&&n.textContent.includes('Copyright')).map(n=>'<!--'+n.textContent+'-->').join('')+Array.from(document.scripts).find(n=>n.textContent.startsWith("'use strict'")).outerHTML+'</body></html>';
 const a=document.createElement('a');a.download='Human-Network.html';a.href=URL.createObjectURL(new Blob([contents],{type:'text/html'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function resetChecks(){if(g)g.draft.checks=[]}
async function action(key){
 const [a,x,y]=key.split(':'),i=Number(x),b=g?.b,d=g?.draft;
 if(a==='close')return closeModal();
 if(a==='home'||a==='exit'){save();go('home');if(a==='exit'&&persistent)notify('Game saved on this device.');return}
 if(a==='history')return go('history');
 if(a==='help')return help();
 if(a==='settings')return settings();
 if(a==='download')return download();
 if(a==='mode'||a==='surprise')return setup(i,a==='surprise');
 if(a==='count'){s.count=clamp(s.count+i,2,20);return paint(true)}
 if(a==='custom'||a==='preferences'){
  if(page==='custom')return closeModal();
  returnPage=page;if(page!=='setup')s=structuredClone(db.s);return go('custom')
 }
 if(a==='subject'){toggle(s.subjects,i);return paint(true)}
 if(a==='defaults'){s={...structuredClone(DEFAULTS),count:s.count,names:s.names};return paint(true)}
 if(a==='done'){db.s=structuredClone(s);save();return go(returnPage)}
 if(a==='start')return launch();
 if(a==='load'){g=db.games[i];m=g.b.m;s=structuredClone(g.b.s);return go('game')}
 if(a==='delete')return dialog('Delete this round?',p('The saved game and its private cards will be removed from this device.')+actions(btn('Keep','close')+btn('Delete round','confirmDelete:'+i,'danger')));
 if(a==='confirmDelete'){db.games.splice(i,1);save();return go('history')}
 if(a==='deal')return phase('pass');
 if(a==='show'){secret=true;return paint()}
 if(a==='conceal'){secret=false;return paint()}
 if(a==='hide'){
  secret=false;
  if(review>=0){review=-1;return paint()}
  if(g.turn+1<b.names.length){g.turn++;return phase('pass')}
  return phase('discuss')
 }
 if(a==='review')return dialog('Review a private card',p('Select a name, then hand them the device before revealing the card.')+stack(many(b.names,(name,j)=>chip(name,'revisit:'+j)),'fluid'));
 if(a==='revisit'){review=i;return paint()}
 if(a==='more')return moreMenu();
 if(a==='draftTheory')return dialog('Challenge our theory',textField('tentative','What is your leading idea?',d.proof||d.answer,'Optional. Leave blank for a general challenge…')+actions(btn('Back','more')+mainBtn('Test our thinking','askTheory')));
 if(a==='askTheory'){
  const text=$('tentative').value;
  closeModal();loading('Checking assumptions…');
  await challengeDraft(g,text);busy=false;save();paint();document.querySelector('.log')?.scrollIntoView({block:'center'});return
 }
 if(a==='investigate')return investigationMenu();
 if(['hint','event','probe','hard','fun','challenge'].includes(a)){
  addPrompt(g,a,i);if(a==='event'||a==='hard')resetChecks();
  save();paint(true);document.querySelector('.log')?.scrollIntoView({block:'center'});return
 }
 if(a==='reveal')return dialog('Reveal the explanation?',p('This ends the round and makes all private information visible to the group.')+actions(btn('Keep playing','close')+mainBtn('Reveal now','skip')));
 if(a==='skip')return finish(true);
 if(a==='submitView')return phase('submit');
 if(a==='discuss')return phase('discuss');
 if(a==='trade')return phase('trade');
 if(a==='transfer'){
  const from=+$('from').value,to=+$('to').value,item=+$('resource').value,amt=+$('amount').value;
  if(!transfer(g,from,to,item,amt))return notify('Choose different players and a whole amount the sender holds.');
  Object.assign(g,{from,to,resource:item});notify('Transfer recorded.')
 }else if(a==='undo')undoTransfer(g);
 else if(a==='agree'){if(!g.deal?.trim())return notify('Write the agreement first.');g.agreements.push(g.deal.trim());g.deal=''}
 else if(a==='order'){toggle(d.order,i);resetChecks()}
 else if(a==='clearOrder'){d.order=[];resetChecks()}
 else if(a==='choice'){toggle(d.choices,i);resetChecks();d.accepted=false}
 else if(a==='policy'){d.policy=i;d.accepted=false;resetChecks()}
 else if(a==='fund'){d.funds[i]+=Number(y)}
 else if(a==='parse'){fromWords(b,d);notify('Check the matched answer and adjust it if needed.')}
 else if(a==='finish')return finish(false);
 else if(a==='finishAnyway')return complete(false);
 else if(a==='feedback'){g.feedback=i;db.s.difficulty=clamp(b.s.difficulty+1-i,0,2)}
 else if(a==='next'||a==='fresh'){s=structuredClone(b.s);s.difficulty=clamp(s.difficulty+1-(g.feedback??1),0,2);s.adventure=a==='next';return launch(a==='next'?replay(g):null)}
 save();paint(true)
}
function failure(e){
 console.error(e);busy=false;conceal();
 try{if(!g||page!=='game')page='home';paint()}catch{page='home';paint()}
 dialog('Round interrupted',p('The game could not complete that action. Try again or return to the mode list.')+actions(btn('All games','home')+mainBtn('Try again','close')))
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-a]');if(!button||busy||button.disabled)return;
 const a=button.dataset.a;
 if(a==='show'&&e.detail>1)return;
 action(a).catch(failure)
});
document.addEventListener('input',({target:t})=>{
 const [key,i]=t.id.split('-');
 if(key==='name')s.names[+i]=t.value;
 else if(key==='set')s[i]=Number(t.value);
 else if(key==='family'||key==='ai')s[key]=t.checked;
 else if(key==='adventure')s.adventure=t.value==='1';
 else if(g&&page==='game'){
  const d=g.draft;
  if(['proof','code','answer'].includes(key))d[key]=t.value;
  if(key==='case')d.choices[+i]=t.value===''?null:Number(t.value);
  if(key==='test'){d.checks??=[];d.checks[+i]=t.checked}
  if(key==='deal')g.deal=t.value;
  if(['custom','accepted','heard'].includes(key))d[key]=t.checked;
  if(key==='custom'){resetChecks();paint(true)}
  if($('issue'))$('issue').textContent='';save()
 }
});
function hidePrivate(){if(secret){secret=false;paint()}}
window.addEventListener('pagehide',hidePrivate);
window.addEventListener('blur',hidePrivate);
document.addEventListener('visibilitychange',()=>{if(document.hidden)hidePrivate()});
window.addEventListener('keydown',e=>{if(e.key==='Escape')hidePrivate()});
window.addEventListener('resize',()=>{clearTimeout(epoch);epoch=setTimeout(drawNetwork,90)});
paint();aiReady().then(ok=>aiAvailable=ok)
