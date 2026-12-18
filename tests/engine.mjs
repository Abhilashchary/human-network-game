import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const source=['engine','cases','council','workshop','judge'].map(k=>readFileSync('src/'+k+'.js','utf8')).join('\n');
const {DEFAULTS,generate,evaluate,addPrompt,transfer,missionOK,newRound,scores,submitted,fromWords,replay}=new Function(source+';return {DEFAULTS,generate,evaluate,addPrompt,transfer,missionOK,newRound,scores,submitted,fromWords,replay}')();
let count=0;
for(let m=0;m<10;m++){
 for(let n=2;n<=20;n++)for(let seed=0;seed<36;seed++){
  const s={...DEFAULTS,count:n,difficulty:seed%3,complexity:Math.floor(seed/3)%3,links:Math.floor(seed/9)%3,info:seed%3,mystery:seed%3};
  const b=generate(m,s,[],null,seed*13331+n),g=newRound(b),d=g.draft;
  assert.equal(b.cards.length,n);
  assert(!JSON.stringify(b).includes('undefined'));
  if(seed%2){addPrompt(g,'event');addPrompt(g,'event')}
  addPrompt(g,'probe',0);addPrompt(g,'probe',0);assert.equal(g.used.length,1);
  addPrompt(g,'hint');addPrompt(g,'challenge');
  assert(evaluate(g,true).verdict);
  d.proof='Agreed';d.checks=Array(20).fill(true);
  if(m===0||m===7||m===2)d.order=b.truth.map(t=>b.options.indexOf(t));
  if(m===1){d.policy=seed%3;d.funds=scores(g,d.policy,[0,0,0]).map(x=>Math.max(0,4-x))}
  if(m===3){d.policy=0;d.heard=d.accepted=true}
  if(m===4||m===5)d.choices=b.truth;
  if(m===6){
   for(let i=0;i<n;i++)for(let j=0;j<b.options.length;j++){
    while(d.needs[i][j]>d.stock[i][j]){
     let giver=d.stock.findIndex((q,k)=>q[j]>d.needs[k][j]);assert(transfer(g,giver,i,j,1));
    }
   }
  }
  if(m===8){d.answer=b.truth.join(' ');fromWords(b,d)}
  if(m===9)d.choices=[0,1];
  assert(!submitted(g),submitted(g));
  g.result=evaluate(g);assert(g.result.pass,JSON.stringify(g));
  if(!seed){let follow=generate(m,s,[b],replay(g),seed+1);assert.notEqual(follow.id,b.id);assert.equal(follow.chapter,2)}
  count++;
 }
 console.log('Mode '+(m+1)+' passed');
}
console.log(count+' rounds');
const cases=generate(4,DEFAULTS,[],null,11);
const draft={answer:cases.truth.map((a,i)=>cases.lists[i][a]).reverse().join(', ').toUpperCase()};
fromWords(cases,draft);assert.deepStrictEqual(draft.choices,cases.truth);
const sequence=generate(0,DEFAULTS,[],null,41);
const typed={answer:sequence.truth.join(' Then ').toLowerCase()};
fromWords(sequence,typed);assert.deepStrictEqual(typed.order.map(i=>sequence.options[i]),sequence.truth);
const digits={answer:'one, three, zero and nine'};fromWords({kind:'digits',names:Array(4)},digits);assert.equal(digits.code,'1309');
for(const mode of [0,1,2,3,4,5,6,7,8,9]){
 const recent=[];
 for(let i=0;i<15;i++){
  const b=generate(mode,DEFAULTS,recent,null,100+i);
  assert(!recent.some(x=>x.id===b.id));recent.unshift(b)
 }
}
console.log('Equivalent phrasing and duplicate checks passed.');
