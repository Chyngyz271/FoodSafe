/* eslint-disable */
let SC,RSC,TL,GROUPS=[];
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const HEAD_EN=[['5 FACTS','YOU DIDN’T KNOW'],['FACT #2','CLEOPATRA & THE MOON'],['FACT #3','HOTTER THAN THE SUN'],['FACT #4','DAY LONGER THAN YEAR'],['FACT #5','THE CUBE SECRET'],['YOUR TURN:','WHICH ONE SURPRISED YOU?']];
let HEAD=[['5 ФАКТОВ,','О КОТОРЫХ ТЫ НЕ ЗНАЛ'],['ФАКТ №2','КЛЕОПАТРА И ЛУНА'],['ФАКТ №3','ЖАРЧЕ СОЛНЦА'],['ФАКТ №4','СУТКИ ДЛИННЕЕ ГОДА'],['ФАКТ №5','КУБИЧЕСКИЙ СЕКРЕТ'],['А ТЕПЕРЬ ТЫ:','КАКОЙ ФАКТ УДИВИЛ?']];
const CAPY=[1330,1330,1330,1330,1330,1265];
async function init(){
 TL=window.TIMELINE;RSC=TL.scenes;SC=TL.refScenes||RSC;if(TL.lang==='en')HEAD=HEAD_EN;if(TL.heads)HEAD=TL.heads;await Promise.all([800,900].flatMap(w=>['Жя№','Ab0'].map(s=>document.fonts.load(w+' 50px M',s))));
 const end=w=>/[.,!?:—]$/.test(w.w),cost=g=>{const n=g.reduce((s,w)=>s+w.w.length+1,-1),l=g.at(-1);return n*n+(n>24?1e6:0)+350+(!end(l)&&(l.w.length<=3||/\d/.test(l.w))?400:0)};
 for(const l of TL.lines){let seg=[];const flush=()=>{const n=seg.length,best=[0],from=[0];for(let j=1;j<=n;j++){best[j]=1e12;for(let i=0;i<j;i++){const c=best[i]+cost(seg.slice(i,j));if(c<best[j]){best[j]=c;from[j]=i}}}
   const out=[];for(let j=n;j>0;j=from[j])out.unshift(seg.slice(from[j],j));for(const g of out)GROUPS.push({s:l.scene,w:g,t:g[0].t});seg=[]};
  for(const w of l.words){seg.push(w);if(end(w)&&seg.length>1)flush()}if(seg.length)flush();GROUPS.at(-1).e=l.end+.22}
 GROUPS[0].t=0;GROUPS.at(-1).e=TL.duration+1;
 GROUPS.forEach((g,i)=>g.e=Math.min(g.e??1e9,GROUPS[i+1]?GROUPS[i+1].t-.02:1e9));
 for(const k of window.TEXTURES||['venus','moon'])tex(k);return TL.duration}
/* раскладка субтитра: до двух строк, ширина не больше 900 */
function capLayout(g){const show=g.w.map(w=>w.w.replace(/\.$/,'').replace(/ (\d)/g,'\u00a0$1').toUpperCase());let size=96;ctx.save();
 for(;;size-=2){ctx.font=`900 ${size}px M`;const sp=size*.27,ws=show.map(s=>ctx.measureText(s).width),sum=(a,b)=>ws.slice(a,b).reduce((x,y)=>x+y,0)+sp*(b-a-1);let lines=[[0,ws.length]];
  if(sum(0,ws.length)>830&&ws.length>1){let b=1,bv=1e9;for(let i=1;i<ws.length;i++){const m=Math.max(sum(0,i),sum(i,ws.length))+(show[i-1].length<3?130:0);if(m<bv){bv=m;b=i}}lines=[[0,b],[b,ws.length]]}
  if(lines.every(([a,b])=>sum(a,b)<=830)){ctx.restore();return{show,size,sp,ws,lines:lines.map(([a,b])=>({a,b,w:sum(a,b)}))}}}}
function capBox(g){const l=capLayout(g),m=Math.max(...l.lines.map(x=>x.w))*1.04+l.size*.2,h=l.lines.length*l.size*1.18,y=CAPY[g.s];return{text:l.show.join(' '),size:l.size,x0:540-m/2,x1:540+m/2,y0:y-h/2,y1:y+h/2,t:g.t,e:g.e}}
function captions(t){const g=GROUPS.find(g=>t>=g.t-.03&&t<g.e);if(!g)return;const l=capLayout(g),n=l.lines.length,lh=l.size*1.18;
 const k=lerp(.82,1,back(pr(t,g.t-.03,.2)));ctx.save();ctx.translate(540,CAPY[g.s]);ctx.scale(k,k);
 l.lines.forEach((ln,j)=>{let x=-ln.w/2;const y=(j-(n-1)/2)*lh;for(let i=ln.a;i<ln.b;i++){const on=t>=g.w[i].t-.03&&(i==g.w.length-1||t<g.w[i+1].t-.03);
   txt(ctx,l.show[i],x+l.ws[i]/2,y,l.size,on?'#ffe03a':'#fff',{max:9999,sw:.2,st:'#0a0b22',k:on?1+.04*Math.sin(Math.PI*pr(t,g.w[i].t-.03,.22)):1});x+=l.ws[i]+l.sp}});ctx.restore()}
/* реальное время -> шкала, по которой заданы анимации */
function warp(t){const w=TL.warp;if(!w)return t;let i=1;while(i<w.length-1&&t>w[i][0])i++;const [a,b]=[w[i-1],w[i]];return lerp(a[1],b[1],(t-a[0])/(b[0]-a[0]))}
const A=new OffscreenCanvas(W,H).getContext('2d'),B=new OffscreenCanvas(W,H).getContext('2d');
function full(c,i,t){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.clearRect(0,0,W,H);const L=t-SC[i],z=1+.012*L/4;c.save();c.translate(540,850);c.scale(z,z);c.translate(-540,-850);S[i](c,t);c.restore();
 c.fillStyle=grad(c,0,560,'rgba(5,5,25,.62)','rgba(5,5,25,0)');c.fillRect(0,0,W,560);if(i<5){c.fillStyle=grad(c,1120,1920,'rgba(5,5,25,0)','rgba(5,5,25,.5)','rgba(5,5,25,.62)');c.fillRect(0,1120,W,800)}
 const p=i==0?1:back(pr(L,.12,.45));at(c,540,205,p,0,()=>chip(c,HEAD[i][0],0,0,i?50:64,1,'#ffd83d'));txt(c,HEAD[i][1],540,i?330:335,82,'#fff',{max:900,k:i==0?1:back(pr(L,.25,.45))})}
const TD=.5;
function render(t){const u=warp(t);let i=RSC.findLastIndex(s=>t>=s-TD/2);i=Math.max(0,i);const q=i?(t-(RSC[i]-TD/2))/TD:1;
 if(q<1){full(A,i-1,u);full(B,i,u);const e=eio(q);ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);
  if(i%2){ctx.save();ctx.translate(540,960);ctx.scale(1+e*.25,1+e*.25);ctx.drawImage(A.canvas,-540,-960);ctx.restore();const R=e*1180;ctx.save();ctx.beginPath();ctx.arc(540,850,R,0,TAU);ctx.clip();ctx.drawImage(B.canvas,0,0);ctx.restore();ctx.strokeStyle='#ffd83d';ctx.lineWidth=26*(1-e);ctx.beginPath();ctx.arc(540,850,R,0,TAU);ctx.stroke()}
  else{const n=5,v=Math.sin(Math.PI*q);for(let j=0;j<n;j++){ctx.globalAlpha=1/(j+1);const o=(j-(n-1)/2)*26*v;ctx.drawImage(A.canvas,-e*W+o,0);ctx.drawImage(B.canvas,(1-e)*W+o,0)}ctx.globalAlpha=1}
 }else{full(A,i,u);ctx.drawImage(A.canvas,0,0)}
 captions(t);ctx.fillStyle='rgba(255,255,255,.25)';ctx.fillRect(0,H-10,W,10);ctx.fillStyle='#ffd83d';ctx.fillRect(0,H-10,W*t/TL.duration,10);}
