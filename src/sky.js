// A static projection of a point cloud. Connect local neighbours across the wave.
function drawNetwork(){
 const el=document.getElementById('mesh');if(!el)return;
 const {width:w,height:h}=el.getBoundingClientRect();
 if(!w||!h)return;
 const ratio=Math.min(window.devicePixelRatio||1,2);
 el.width=w*ratio;el.height=h*ratio;
 const p=el.getContext('2d');if(!p)return;
 p.scale(ratio,ratio);const rand=random(12345),pi=Math.PI;
 function hue(u){const t=clamp((u-.12)*1.33,0,1);return t<.52?[61+40*t,246-110*t,207+90*t]:[78+(t-.52)*204,193-(t-.52)*144,255]}
 const color=(u,a)=>'rgba('+hue(u).map(Math.round).join(',')+','+a+')';
 function glow(x,y,r,u,a){const f=p.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,color(u,a));f.addColorStop(.26,color(u,a*.38));f.addColorStop(1,color(u,0));p.fillStyle=f;p.fillRect(x-r,y-r,r*2,r*2)}
 function dot(x,y,r,u,a,white=false){p.beginPath();p.arc(x,y,r,0,pi*2);p.fillStyle=white?'rgba(226,255,255,'+a+')':color(u,a);p.fill()}
 function line(a,b,opacity,width){p.beginPath();p.moveTo(a.x,a.y);p.lineTo(b.x,b.y);p.strokeStyle=color((a.u+b.u)/2,opacity);p.lineWidth=width;p.stroke()}
 const point=(u,v,jitter=0)=>{
  const x=u*w;
  const z=(v-.5);
  const y=h*(.51+.155*Math.sin(u*9-5.9+v*2.85)+.115*Math.cos(u*7.8-2.8-v*3.1)+z*(.41+.18*Math.cos(13*u+1.9))+jitter);
  return {x,y,u}
 };
 for(let i=0;i<550;i++)dot(w*rand(),h*rand(),.3+rand()*.85,rand(),.08+rand()*.5);
 for(let i=0;i<17;i++){const a=point(i/16,.5);glow(a.x,a.y,h*.47,a.u,.1)}
 p.globalCompositeOperation='lighter';
 // Fine cross threads and a bright braided core.
 for(let j=0;j<50;j++){
  let last;
  for(let i=0;i<=100;i++){
   const a=point(i/100,j/49,.006*Math.sin(i/5+j));
   if(last)line(a,last,(.035+.035*Math.cos(j*1.3))*(j%7?1:2),.62);
   last=a
  }
 }
 const nodes=[];
 for(let i=0;i<690;i++){
  const v=rand(),a=point(rand(),v,(rand()-.5)*(i<420?.13:.53));
  a.r=rand();a.t=rand();nodes.push(a)
 }
 const L=Math.min(70,w*.085);
 nodes.forEach((a,i)=>{
  let others=nodes.slice(i+1).map(b=>[b,Math.hypot(a.x-b.x,a.y-b.y)]).filter(x=>x[1]<L).sort((a,b)=>a[1]-b[1]);
  for(const [b,d] of others.slice(0,6))line(a,b,(1-d/L)*(.2+.45*a.r),.35+a.t*.48);
  if(a.r>.86)for(const [b,d] of others.slice(7,15))line(a,b,.22,.65)
 });
 nodes.forEach(({x,y,r,t,u})=>{
  let radius=.45+Math.pow(r,4)*2.5;
  if(r>.8)glow(x,y,radius*5.8,u,.52);
  dot(x,y,radius,u,.34+t*.65);
  if(r>.88)dot(x,y,radius*.6,u,.94,true)
 });
 for(let i=0;i<1250;i++){const {x,y,u}=point(rand(),rand(),(rand()-.5)*.6);dot(x,y,rand()*.85,u,.16+rand()*.46)}
}
