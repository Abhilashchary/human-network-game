// Run the shipped script with in-memory storage, test view output and event transitions.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const code=readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0].split('(()=>{').slice(1).join('(()=>{').replace(/\}\)\(\);\s*$/,'');
const memory=new Map();
function start(){
 const localStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
 const elements={app:{},modal:{close(){this.open=false},showModal(){this.open=true}},toast:{},issue:{scrollIntoView(){}}};
 const events={};const document={getElementById:id=>elements[id],addEventListener:(id,f)=>events[id]=f,documentElement:{style:{setProperty(){}}},querySelector:()=>null};
 const window={addEventListener:document.addEventListener,scrollTo(){}};
 return new Function('document','window','localStorage','events',code+'\nreturn {act:action,read:()=>app.innerHTML,status:()=>g,events,db,modal,settings:()=>s};')(document,window,localStorage,events)
}
for(let mode=0;mode<10;mode++){
 memory.clear();
 let game=start();
 assert.match(game.read(),/Choose a game/);
 await game.act('mode:'+mode);await game.act('custom');await game.act('subject:0');await game.act('done');
 game.events.input({target:{id:'name-0',value:'River <button>'}});
 await game.act('start');
 assert.match(game.read(),/Read together/);assert(!game.read().includes('River <button>'));
 await game.act('deal');await game.act('show');
 assert.match(game.read(),/Private ·/);
 game.events.blur();assert(!game.read().includes('Private ·'));
 await game.act('show');game=start();await game.act('load:0');assert.match(game.read(),/Reveal my card/);
 const g=game.status();
 for(let i=0;i<4;i++){
  assert(!game.read().includes('Private ·'));
  await game.act('show');assert.match(game.read(),/Hide &/);
  await game.act('hide');assert(!game.read().includes('Private ·'));
 }
 assert.match(game.read(),/Group discussion/);
 await game.act('review');await game.act('revisit:2');await game.act('show');await game.act('hide');
 await game.act('investigate');assert(game.modal.open);await game.act('probe:0');assert.equal(g.used.length,1);
 await game.act('event');await game.act('hint');await game.act('challenge');await game.act('fun');await game.act('hard');
 if(mode===6){await game.act('trade');await game.act('discuss')}
 await game.act('submitView');
 assert(!game.read().includes('undefined'),game.read().slice(-500));await game.act('finish');assert(!g.result);
 await game.act('discuss');await game.act('reveal');await game.act('skip');
 assert.match(game.read(),/Explanation revealed/);
 await game.act('feedback:0');await game.act('next');assert.equal(game.status().b.chapter,2);
 await game.act('exit');await game.act('history');await game.act('load:0');assert.equal(game.status().b.chapter,2);
 console.log('Mode',mode+1,'passed UI transitions')
}
for(let mode=0;mode<10;mode++){
 memory.clear();const game=start();
 await game.act('mode:'+mode);await game.act('start');await game.act('deal');
 for(let i=0;i<4;i++){await game.act('show');await game.act('hide')}
 const {b,draft:d}=game.status();
 await game.act('submitView');
 if([0,7,2].includes(mode))for(const v of b.truth)await game.act('order:'+b.options.indexOf(v));
 if(mode===1){
  await game.act('policy:0');for(let i=0;i<3;i++)for(let j=b.base[0][i];j<4;j++)await game.act('fund:'+i+':1')
 }
 if(mode===3){
  await game.act('policy:1');await game.act('choice:0');
  game.events.input({target:{id:'heard',checked:true}});game.events.input({target:{id:'accepted',checked:true}})
 }
 if(mode===4)b.truth.forEach((x,i)=>game.events.input({target:{id:'case-'+i,value:String(x)}}));
 if(mode===5)for(const x of b.truth)await game.act('choice:'+x);
 if(mode===6)d.stock=structuredClone(d.needs);
 if(mode===8)game.events.input({target:{id:'code',value:b.truth.join('')}});
 if(mode===9){await game.act('choice:0');await game.act('choice:1');b.tests.forEach((_,i)=>game.events.input({target:{id:'test-'+i,checked:true}}))}
 game.events.input({target:{id:'proof',value:'A group explanation.'}});
 await game.act('finish');assert.equal(game.status().result?.pass,true);
 assert.match(game.read(),/Player contributions/);
 console.log('Mode',mode+1,'submitted');
}
