/* eslint-disable */
/* ---------- персонажи и предметы ---------- */
function shark(c,t,mouth=0){ // центр в (0,0), длина ~900, смотрит вправо
 const top=[[430,-6],[380,-52],[300,-92],[180,-122],[60,-128],[-80,-108],[-220,-70],[-330,-36],[-400,-22]],bot=[[-400,14],[-320,34],[-200,66],[-60,98],[80,112],[210,104],[310,74],[385,40],[430,-6]];
 const b=x=>Math.sin(t*5+x*.006)*26*Math.pow(cl((260-x)/700),1.3), M=p=>[p[0],p[1]+b(p[0])];
 const curve=(ps,f)=>{ps=ps.map(M);if(f)c.moveTo(...ps[0]);for(let i=1;i<ps.length-1;i++)c.quadraticCurveTo(ps[i][0],ps[i][1],(ps[i][0]+ps[i+1][0])/2,(ps[i][1]+ps[i+1][1])/2);c.lineTo(...ps.at(-1))};
 const ty=b(-400),sw=Math.sin(t*5-2.4)*.16;
 at(c,-392,ty-4,1,sw,()=>P(c,'M20 -18 C-60 -60 -110 -170 -150 -205 C-165 -120 -130 -60 -100 -2 C-118 40 -120 90 -112 128 C-70 100 -30 40 20 18Z',grad(c,-200,130,'#6f8fae','#33506f')));
 at(c,20,b(20)-112,1,0,()=>P(c,'M70 6 C40 -60 -30 -150 -75 -165 C-62 -100 -70 -40 -95 8Z',grad(c,-165,10,'#7d9cba','#4d6c8c')));
 at(c,-255,b(-255)-58,1,0,()=>P(c,'M30 6 C10 -20 -20 -46 -42 -50 C-36 -28 -40 -8 -46 8Z','#5a7997'));
 at(c,-230,b(-230)+52,1,0,()=>P(c,'M30 -4 C10 24 -16 50 -40 56 C-36 34 -38 12 -40 -6Z','#48647f'));
 at(c,110,82,1,Math.sin(t*2.5)*.07-.1,()=>P(c,'M60 -20 C20 70 -90 170 -150 178 C-120 110 -90 40 -70 -10Z',grad(c,-20,180,'#36536f','#5d7d9c')));
 c.beginPath();curve(top,1);curve(bot);c.closePath();c.fillStyle=grad(c,-130,115,'#89a9c7','#5b7c9c','#4b6a88');c.fill();
 c.save();c.clip();c.beginPath();curve([[430,8],[340,18],[220,28],[60,34],[-120,30],[-280,14],[-400,2]],1);c.lineTo(-420,200);c.lineTo(450,200);c.closePath();c.fillStyle=grad(c,0,120,'#f3f8fc','#b7cbdd');c.fill();
 for(let i=0;i<7;i++){c.globalAlpha=.10;ell(c,-260+i*92,b(-260+i*92)-86+(i%2)*22,30,9,'#fff',.2)}c.globalAlpha=1;c.restore();
 for(let i=0;i<5;i++)P(c,`M${196-i*24} -44 q-16 34 -2 72`,null,'#2c4660',6);
 const o=6+mouth*30;P(c,`M398 26 Q350 ${34} 292 24 Q330 ${48+o*1.5} 372 ${40+o} Z`,'#5b1220');
 for(let i=0;i<6;i++)P(c,`M${306+i*15} 27 l7 ${11+mouth*9} l7 -11Z`,'#fff');
 circ(c,322,-28,17,'#0b1622');circ(c,328,-34,5.5,'#fff');P(c,'M296 -46 Q322 -58 346 -40',null,'#3d5a77',7);P(c,'M404 -14 l12 5',null,'#2c4660',5)}
function oldTree(c,k,t){ // каламофитон: ствол и крона веточек
 if(k<=0)return;const h=330*eo(k);P(c,`M-24 0 C-16 ${-h*.4} -13 ${-h*.7} -10 ${-h} L10 ${-h} C13 ${-h*.7} 16 ${-h*.4} 24 0Z`,grad(c,-h,0,'#a87748','#5d3b20'));
 for(let i=1;i<9;i++)if(i*36<h)P(c,`M-15 ${-i*36} q15 9 30 0`,null,'rgba(50,28,12,.55)',4);
 for(let i=0;i<13;i++){const a=(i/12-.5)*2.7,L=165*eo(cl(k*1.6-.6)),s=Math.sin(t*2+i)*.04;at(c,0,-h+6,1,a+s,()=>{P(c,`M0 0 Q${a*22} ${-L*.6} ${a*46} ${-L}`,null,i%2?'#3fae5a':'#2b8d4a',11);for(let j=2;j<7;j++){const q=j/7,x=a*46*q*q,y=-L*q;P(c,`M${x} ${y} l${-24*(1-q*.4)} -20 M${x} ${y} l${24*(1-q*.4)} -20`,null,i%2?'#59c86f':'#3da55a',7)}})}}
function pyramid(c,s=1){c.save();c.scale(s,s);P(c,'M0 -300 L-260 0 L70 0Z','#f0b75e');P(c,'M0 -300 L70 0 L260 0Z','#a8652f');c.save();c.clip(new Path2D('M0 -300 L-260 0 L260 0Z'));
 for(let i=1;i<12;i++){c.strokeStyle='rgba(90,45,15,.28)';c.lineWidth=3;c.beginPath();c.moveTo(-270,-i*25);c.lineTo(270,-i*25);c.stroke();for(let j=0;j<18;j++){const x=-270+j*32+(i%2)*16;c.beginPath();c.moveTo(x,-i*25);c.lineTo(x,-i*25+25);c.stroke()}}c.restore();c.restore()}
function cleo(c,t){const bl=(t%2.7)<.13;
 P(c,'M-215 330 C-210 215 -120 190 -58 172 L58 172 C120 190 210 215 215 330Z','#c98253');
 P(c,'M-165 -40 C-190 -250 190 -250 165 -40 L182 185 C140 212 110 208 82 196 L82 -20 L-82 -20 L-82 196 C-110 208 -140 212 -182 185Z','#14121f');
 for(let i=0;i<6;i++)for(const s of[-1,1]){P(c,`M${s*(94+i*15)} -10 L${s*(97+i*16)} 192`,null,'#2e2a46',4);rr(c,s*(97+i*16)-6,164,12,24,4,'#f5c342')}
 P(c,'M-46 80 L-46 190 Q0 226 46 190 L46 80Z','#b87246');
 P(c,'M-94 -92 C-98 40 -62 122 0 134 C62 122 98 40 94 -92Z','#d99364');P(c,'M-94 -92 C-98 40 -62 122 0 134 C-40 100 -66 30 -62 -92Z','rgba(120,55,25,.16)');
 for(let i=0;i<5;i++){c.beginPath();c.ellipse(0,150,96+i*25,56+i*25,0,.12*Math.PI,.88*Math.PI);c.strokeStyle=['#f5c342','#1c9bb0','#f5c342','#c0392b','#f5c342'][i];c.lineWidth=22;c.stroke()}
 P(c,'M-96 -96 Q0 -70 96 -96 L98 -46 L82 -30 L74 -62 Q0 -44 -74 -62 L-82 -30 L-98 -46Z','#14121f');
 P(c,'M-160 -112 Q0 -76 160 -112 L156 -140 Q0 -108 -156 -140Z','#f5c342');for(let i=-4;i<5;i++)circ(c,i*33,-103+Math.abs(i)*-3.6,7,i%2?'#1c9bb0':'#c0392b');
 P(c,'M-9 -112 C-26 -150 -28 -190 0 -204 C28 -190 26 -150 9 -112Z','#ffd95e','#a87311',4);circ(c,-8,-180,3.5,'#5b1220');circ(c,8,-180,3.5,'#5b1220');
 for(const s of[-1,1]){c.save();c.scale(s,1);P(c,'M18 -34 Q46 -56 84 -34',null,'#14121f',9);
  if(bl)P(c,'M20 0 Q44 10 68 -2 L94 -8',null,'#14121f',8);else{P(c,'M16 2 Q42 -28 70 -2 Q42 18 16 2Z','#fff','#14121f',7);circ(c,44,-4,11,'#3b2413');circ(c,47,-8,3.5,'#fff');P(c,'M68 -2 L98 -10',null,'#14121f',7)}
  P(c,'M22 -22 Q44 -38 72 -20',null,'#1c9bb0',8);c.restore();rr(c,s*112-7,20,14,46,7,'#f5c342');circ(c,s*112,76,12,'#1c9bb0')}
 P(c,'M-4 6 Q-16 44 -10 52 Q0 60 12 52',null,'#a8623a',5);P(c,'M-30 82 Q-12 70 0 77 Q12 70 30 82 Q0 106 -30 82Z','#b3263a');P(c,'M-28 82 Q0 88 28 82',null,'#7a1526',3)}
function lander(c){P(c,'M-40 20 L-92 92 M40 20 L92 92 M-14 30 L-20 88 M14 30 L20 88',null,'#c9ced8',8);for(const x of[-92,92])ell(c,x,95,22,6,'#aab');
 P(c,'M-62 -14 L62 -14 L72 34 L-72 34Z','#e0a838','#8f6414',4);P(c,'M-48 -14 L-56 -62 L-26 -96 L26 -96 L56 -62 L48 -14Z','#dfe4ec','#8791a3',4);P(c,'M-34 -52 L-10 -58 L-14 -34Z M34 -52 L10 -58 L14 -34Z','#1d2738');P(c,'M0 -96 L0 -124 M-14 -124 L14 -124',null,'#dfe4ec',5);
 P(c,'M118 96 L118 -20',null,'#dfe4ec',5);rr(c,118,-20,66,42,3,'#dfe6f5');for(let i=0;i<3;i++)rr(c,118,-20+i*14,66,7,0,'#c0392b');rr(c,118,-20,28,21,0,'#27408b')}
function bolt(c,x0,y0,x1,y1,seed,w,a=1,br=1){let p=[[x0,y0],[x1,y1]];for(let d=Math.hypot(x1-x0,y1-y0)*.2,k=0;k<6;k++,d*=.52){const q=[p[0]];for(let i=1;i<p.length;i++){const r=(rnd(seed+k*31+i*7.7)-.5)*2*d;q.push([(p[i-1][0]+p[i][0])/2+r,(p[i-1][1]+p[i][1])/2+r*.2],p[i])}p=q}
 c.save();c.globalAlpha*=a;c.lineJoin=c.lineCap='round';c.globalCompositeOperation='lighter';for(const [k,col] of[[6,'rgba(90,110,255,.16)'],[3,'rgba(130,160,255,.35)'],[1,'#fff']]){c.strokeStyle=col;c.lineWidth=w*k;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}c.restore();
 if(br)for(let i=1;i<5;i++){const q=p[Math.floor(p.length*i/6)],s=rnd(seed+i)>.5?1:-1;bolt(c,q[0],q[1],q[0]+s*(110+rnd(seed+i*3)*150),q[1]+150+rnd(seed+i*5)*140,seed+i*50,w*.45,a*.8,0)}}
function sun(c,x,y,R,t){glow(c,x,y,R*2.3,'rgba(255,150,30,.75)');for(let i=0;i<14;i++)at(c,x,y,1,i/14*TAU+t*.15,()=>P(c,`M${-R*.12} ${-R*1.05} Q0 ${-R*(1.38+.1*Math.sin(t*3+i*2))} ${R*.12} ${-R*1.05}Z`,'rgba(255,170,40,.75)'));
 circ(c,x,y,R,rad(c,x-R*.2,y-R*.2,R*1.25,'#fffbd8','#ffd447','#ff8a14'));for(let i=0;i<9;i++){c.globalAlpha=.16;circ(c,x+(rnd(i+3)-.5)*R*1.2,y+(rnd(i+13)-.5)*R*1.2,R*(.07+rnd(i)*.13),'#e65a00')}c.globalAlpha=1}
function wombat(c,t,push=0){ // смотрит вправо
 const br=Math.sin(t*3)*4;ell(c,10,168,310,26,'rgba(20,40,10,.35)');
 for(const x of[-140,120])rr(c,x-20,80,72,86,26,'#59402f');
 P(c,`M-250 60 C-275 -70 -190 ${-160-br} -20 ${-160-br} C130 ${-162-br} 235 -90 235 25 C235 110 160 128 0 128 C-150 130 -240 130 -250 60Z`,grad(c,-165,130,'#a47e60','#7f5d45','#644733'));
 P(c,'M-170 100 C-60 132 90 130 180 92 C120 142 -100 146 -170 100Z','#8f6e54');
 for(let i=0;i<46;i++){const a=rnd(i)*TAU,q=Math.sqrt(rnd(i+60)),x=-20+Math.cos(a)*q*200,y=-20+Math.sin(a)*q*115;P(c,`M${x} ${y} q-9 5 -20 4`,null,i%2?'rgba(60,38,22,.28)':'rgba(220,185,150,.25)',4)}
 for(const x of[-205,60]){rr(c,x-5,72,84,96,30,'#735440');for(let j=0;j<3;j++)rr(c,x+38+j*15,152,11,17,5,'#2d2019')}
 at(c,205,-42+br*.5,1,Math.sin(t*1.7)*.04+push*.1,()=>{
  for(const [x,f] of[[-38,'#6d4f3b'],[48,'#8a6850']])at(c,x,-92,1,x*.006,()=>{P(c,'M-34 22 C-36 -30 -14 -56 4 -58 C28 -50 38 -10 34 24Z',f);P(c,'M-17 16 C-18 -16 -6 -32 3 -34 C16 -28 20 -4 17 18Z','#d9a08d')});
  P(c,'M-112 8 C-116 -82 -56 -112 12 -110 C88 -108 134 -56 138 2 C142 62 86 92 10 92 C-66 92 -110 70 -112 8Z',grad(c,-110,92,'#b38c6c','#8a674d'));
  ell(c,72,32,72,50,'#c4a084');P(c,'M38 0 Q76 -26 112 0 Q112 34 76 38 Q40 34 38 0Z','#2b1f1c');ell(c,64,2,12,6,'rgba(255,255,255,.4)',-.3);
  const s=push>.3;P(c,s?'M46 62 Q76 52 104 62':'M40 52 Q56 72 76 54 Q94 72 112 50',null,'#4b3428',6);
  if((t%2.9)<.12||s){for(const x of[-14,92])P(c,`M${x-13} -34 q13 ${s?-12:10} 26 0`,null,'#1c1310',7)}else for(const x of[-14,92]){circ(c,x,-34,15,'#1c1310');circ(c,x+5,-39,5,'#fff')}
  ell(c,-42,22,22,13,'rgba(230,110,90,.28)')})}
function cube(c,s,col=['#8a5a2f','#6b4220','#4d2d13']){const h=s/2,d=s*.3;P(c,`M${-h} ${-h} h${s} v${s} h${-s}Z`,col[1]);P(c,`M${-h} ${-h} l${d} ${-d} h${s} l${-d} ${d}Z`,col[0]);P(c,`M${h} ${-h} l${d} ${-d} v${s} l${-d} ${d}Z`,col[2]);
 for(let i=0;i<5;i++)circ(c,(rnd(i+s)-.5)*s*.75,(rnd(i+9)-.5)*s*.75,s*.045,'rgba(190,145,80,.55)');P(c,`M${-h+4} ${-h+3} h${s-8}`,null,'rgba(255,220,170,.35)',4)}
function chip(c,s,x,y,size,k,bg='#fff',fg='#14162e',max=880){if(k<=0)return;s=tr(s);c.save();c.font=`900 ${size}px M`;const w=Math.min(max,c.measureText(s).width)+size*1.1;c.translate(x,y);c.scale(k,k);c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=24;c.shadowOffsetY=8;rr(c,-w/2,-size*.85,w,size*1.7,size*.85,bg);c.shadowColor='transparent';txt(c,s,0,size*.04,size,fg,{sw:0,max});c.restore()}

/* ---------- сцены: t — глобальное время ---------- */
const S=[
function(c,t){ // 0 акула и дерево
 c.fillStyle=grad(c,0,H,'#12a5c9','#0b5f9c','#062a5a','#041433');c.fillRect(0,0,W,H);
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=80+i*170+Math.sin(t*.6+i)*40;c.globalAlpha=.09+.05*Math.sin(t*1.2+i*2);c.fillStyle=grad(c,0,1300,'#bff4ff','rgba(0,0,0,0)');c.beginPath();c.moveTo(x-30,-10);c.lineTo(x+60,-10);c.lineTo(x+190,1300);c.lineTo(x-210,1300);c.fill()}c.restore();
 for(let i=0;i<16;i++){const x=(rnd(i)*1500-t*70+3000)%1300-100,y=520+rnd(i+40)*560+Math.sin(t*3+i)*8;at(c,x,y,.6+rnd(i+3)*.5,0,()=>{c.globalAlpha=.38;P(c,'M-22 0 Q0 -14 24 0 L36 -11 L36 11 L24 0 Q0 14 -22 0Z','#8fd7ee')});}c.globalAlpha=1;
 for(let j=0;j<2;j++)P(c,`M0 1920 L0 ${1590+j*110} C200 ${1520+j*130} 380 ${1650+j*90} 600 ${1585+j*110} S940 ${1530+j*130} 1080 ${1600+j*110} L1080 1920Z`,['#0a2c52','#061c3a'][j]);
 for(let i=0;i<9;i++){const x=30+i*130;let d=`M${x} 1920`;for(let k=1;k<7;k++)d+=` Q${x+Math.sin(t*1.6+k+i)*34} ${1920-k*52+26} ${x+Math.sin(t*1.6+k*.8+i)*16} ${1920-k*(38+rnd(i)*20)}`;P(c,d,null,i%2?'#0e4a58':'#0b3a4d',16)}
 const k=eio(pr(t,1.95,.8)),en=eo(pr(t,-.35,1.0));
 const shake=t<.9?Math.sin(t*60)*9*(1-t/.9):0;
 at(c,lerp(lerp(120,560,en),500,k)+Math.sin(t*.9)*16+shake,lerp(840,585,k)+Math.sin(t*1.7)*14,lerp(lerp(1.75,1.12,en),.74,k),lerp(.08,-.03,k),()=>shark(c,t,t<2?.5+.5*Math.sin(t*9):.15));
 if(k>0){at(c,0,lerp(900,0,k),1,0,()=>{ // остров с деревом
   P(c,'M190 1165 C260 1085 400 1072 540 1072 S820 1085 890 1165 Q540 1215 190 1165Z',grad(c,1072,1200,'#7bbf5a','#3f7a3a','#2b4a2e'));
   at(c,690,1092,.68,0,()=>oldTree(c,pr(t,6.35,1.3),t));
   if(t<6.5)txt(c,'?',690,985+Math.sin(t*4)*10,150,'#fff',{a:.9*(1-pr(t,6.2,.3))});});
  chip(c,`Акулы: ${fmt(450*eo(pr(t,3.95,1.2)))} млн лет`,310,835,46,back(pr(t,3.85,.4)),'#ffd83d');
  chip(c,`Деревья: ${fmt(390*eo(pr(t,7.75,.7)))} млн лет`,340,975,46,back(pr(t,7.65,.4)),'#7dff9a')}
 for(let i=0;i<34;i++){const y=1920-((t*(90+rnd(i)*130)+rnd(i+9)*2000)%2050),x=rnd(i+70)*W+Math.sin(t*2+i)*18,r=4+rnd(i+33)*14;c.globalAlpha=.45;c.strokeStyle='#d6f8ff';c.lineWidth=2.5;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();circ(c,x-r*.35,y-r*.35,r*.22,'#fff')}c.globalAlpha=1;
},
function(c,t){ // 1 Клеопатра
 const L=t-SC[1],k=eio(pr(t,14.75,.7));
 c.fillStyle=grad(c,0,1650,'#140c3c','#47206f','#c2456b','#ff9a4d','#ffc870');c.fillRect(0,0,W,H);stars(c,t,110,800);
 const mk=eo(pr(t,11.75,.7));
 glow(c,lerp(840,850,k),lerp(650,640,k),330,'rgba(255,240,200,.4)',mk);
 if(mk>0)sphere(c,'moon',lerp(1300,lerp(850,865,k),mk),lerp(650,650,k)+Math.sin(t*2)*6*k,lerp(130,125,k),t*.05);
 if(k>0){c.globalAlpha=k;ell(c,205,808,190,26,'#d98544');c.globalAlpha=1}at(c,lerp(250,205,k)-L*3*(1-k),lerp(1180,810,k),lerp(1.15,.6,k),0,()=>pyramid(c));
 if(k<1){c.globalAlpha=1-k;at(c,800-L*3,1190,.72,0,()=>pyramid(c));c.globalAlpha=1}
 for(let j=0;j<3;j++){const o=j*170-L*(5+j*6);P(c,`M-200 1920 L-200 ${1200+j*150} C${100+o} ${1110+j*150} ${330+o} ${1270+j*140} ${620+o} ${1180+j*150} S${1000+o} ${1120+j*160} 1500 ${1210+j*150} L1500 1920Z`,['#d98544','#a85a35','#6b3430'][j])}
 at(c,lerp(540,560,k),lerp(lerp(1100,860,back(pr(L,.7,.6))),720+Math.sin(t*2.6)*9,k),lerp(1.12,.56,k),Math.sin(t*1.3)*.015,()=>cleo(c,t));
 if(mk>.5&&k<1)at(c,850,538-(1-eo(pr(t,12.1,.7)))*110,.62*(1-k),0,()=>lander(c));
 if(k>0){c.globalAlpha=k;at(c,865,545+Math.sin(t*2)*6,.5,0,()=>lander(c));c.globalAlpha=1;
  const y=965,seg=(a,b,p,col,lab,on)=>{c.lineCap='round';c.strokeStyle='rgba(20,10,40,.55)';c.lineWidth=30;c.beginPath();c.moveTo(a,y);c.lineTo(b,y);c.stroke();if(p>0){c.strokeStyle=col;c.lineWidth=18;c.beginPath();c.moveTo(a,y);c.lineTo(lerp(a,b,p),y);c.stroke()}chip(c,lab,(a+b)/2,y+92,46,back(on),col)};
  c.globalAlpha=k;seg(120,562,eio(pr(t,15.2,1.6)),'#ffd83d',`≈ ${fmt(2500*eo(pr(t,16.7,.9)))} лет`,pr(t,16.6,.4));seg(562,925,eio(pr(t,18.4,1.2)),'#6ff0ff',`≈ ${fmt(2000*eo(pr(t,19.7,.6)))} лет`,pr(t,19.6,.4));
  for(const x of[120,562,925]){circ(c,x,y,24,'#fff');circ(c,x,y,13,'#c2456b')}c.globalAlpha=1}
},
function(c,t){ // 2 молния
 const L=t-SC[2],k=eio(pr(t,23.05,.6));
 const hits=[SC[2]+.25,22.24,22.62,25.6,27.2],fl=Math.max(...hits.map(h=>t>=h?Math.exp(-(t-h)*7):0));
 c.fillStyle=grad(c,0,H,'#0b0d26','#1d2150','#3a2f6b','#17132f');c.fillRect(0,0,W,H);
 glow(c,540,500,900,'rgba(120,130,255,.8)',.25+fl*.8);
 const clouds=(y,s,col,sp,n)=>{for(let i=0;i<n;i++){const x=((i*W*1.4/n+t*sp)%(W*1.4))-W*.2;circ(c,x,y+rnd(i+s)*70,95+rnd(i*3+s)*85,col)}};
 clouds(330,2,'#23264f',14,14);
 if(k<1){hits.slice(0,3).forEach((h,i)=>{const a=t>=h?Math.exp(-(t-h)*(i==1?1.9:3.4)):0;if(a>.03)bolt(c,[300,560,800][i],380,[210,540,890][i],1390,[11,42,77][i]+Math.floor(t*14),[8,14,8][i],a*(1-k))})}
 clouds(250,7,'#2e3265',22,13);clouds(140,17,'#3d4280',32,12);
 P(c,'M0 1920 L0 1420 '+[...Array(19)].map((_,i)=>`L${i*60} ${1420-rnd(i+5)*130} L${i*60+60} ${1420-rnd(i+5)*130}`).join(' ')+' L1080 1920Z','#0a0a1e');
 for(let i=0;i<70;i++)if(rnd(i+8)>.35)rr(c,rnd(i)*1060,1440+rnd(i+99)*440,12,18,2,rnd(i+4)>.5?'rgba(255,214,110,.55)':'rgba(255,214,110,.2)');
 c.strokeStyle='rgba(170,190,255,.28)';c.lineWidth=3;c.beginPath();for(let i=0;i<120;i++){const x=rnd(i)*1200,y=(rnd(i+50)*1920+t*1900)%2000-60;c.moveTo(x,y);c.lineTo(x-14,y+62)}c.stroke();
 if(k>0){c.save();c.globalAlpha=k;rr(c,90,470,900,690,56,'rgba(10,12,40,.72)');
  const base=1075,u=94,h1=u*eo(pr(t,23.4,.6)),h2=u*5*eio(pr(t,23.5,1.2));
  rr(c,200,base-h1,190,h1,18,grad(c,base-u,base,'#ffe36b','#ff8a14'));
  c.shadowColor='#8fa2ff';c.shadowBlur=50;rr(c,620,base-h2,190,h2,18,grad(c,base-u*5,base,'#ffffff','#9fb4ff','#5a4dff'));c.shadowBlur=0;
  sun(c,295,base-h1-150,82,t);bolt(c,690+Math.sin(t*30)*3,base-h2+20,740,base,Math.floor(t*12)+5,6,pr(t,24.2,.5),0);
  txt(c,'Солнце',295,1118,42,'#ffe08a',{sw:0});txt(c,'Молния',715,1118,42,'#c9d4ff',{sw:0});
  txt(c,'×5',300,610,170,'#ffd83d',{k:back(pr(t,22.95,.45))*(1+.04*Math.sin(t*6))});
  chip(c,'≈ 5 500 °C',295,base-42,38,back(pr(t,25.4,.4)),'#ffb52e');
  chip(c,`≈ ${fmt(28000*eo(pr(t,27.1,1)))} °C`,715,base-h2+70,42,back(pr(t,27.0,.4)),'#fff');c.restore()}
 if(fl>.02){c.fillStyle=`rgba(225,230,255,${fl*.5})`;c.fillRect(0,0,W,H)}
},
function(c,t){ // 3 Венера
 const L=t-SC[3],k=eio(pr(t,32.8,.7));
 c.fillStyle=grad(c,0,H,'#07051c','#1a0d3a','#3d1440','#120722');c.fillRect(0,0,W,H);stars(c,t,190,H,40);glow(c,200,1500,700,'rgba(255,90,60,.22)');glow(c,900,300,600,'rgba(110,80,255,.25)');
 const D=243*eio(pr(t,33.6,4.6)),yr=Math.min(1,D/225),rot=-t*.5;
 if(k<1){glow(c,540,790,620,'rgba(255,160,60,.55)',1-k)}
 const cx=540,cy=725,rx=330,ry=190,a=-Math.PI/2-yr*TAU;
 const vx=lerp(540,cx+Math.cos(a)*rx,k),vy=lerp(790,cy+Math.sin(a)*ry,k),vr=lerp(lerp(120,275,back(pr(L,.1,.7))),66,k);
 if(k>0){c.save();c.globalAlpha=k;c.strokeStyle='rgba(255,255,255,.28)';c.lineWidth=5;c.setLineDash([14,16]);c.beginPath();c.ellipse(cx,cy,rx,ry,0,0,TAU);c.stroke();c.setLineDash([]);
  c.strokeStyle='#6ff0ff';c.lineWidth=10;c.lineCap='round';c.beginPath();if(yr>.002)c.ellipse(cx,cy,rx,ry,0,-Math.PI/2,a,true);c.stroke();c.restore();
  const drawV=()=>sphere(c,'venus',vx,vy,vr,-D/243*TAU,(cx-vx)/rx*.7,(cy-vy)/ry*.5);
  if(vy<cy)drawV();c.globalAlpha=k;sun(c,cx,cy,lerp(20,92,k),t);c.globalAlpha=1;if(vy>=cy)drawV();
  const bar=(y,lab,p,col,num,on)=>{c.globalAlpha=k;rr(c,100,y,880,84,42,'rgba(255,255,255,.14)');c.save();c.beginPath();c.roundRect(100,y,880,84,42);c.clip();c.fillStyle=col;c.fillRect(100,y,880*p,84);c.restore();txt(c,lab,140,y+43,36,'#fff',{al:'left',max:520,sw:.2});txt(c,num,945,y+43,46,'#fff',{al:'right',k:1+.16*Math.sin(Math.PI*pr(t,on,.6)),sw:.2});c.globalAlpha=1};
  bar(975,'Вокруг оси',D/243,'#ff8a2b',`${fmt(t>34.6?243:D)} дня`.replace(/^(\d+) дня$/,(m,n)=>+n===243?m:n+' дн.'),34.7);
  bar(1075,'Вокруг Солнца',yr*225/243,'#1fb6d6',t>37.8||yr>=1?'225 дней':`${fmt(yr*225)} дн.`,37.9);
 }else{sphere(c,'venus',vx,vy,vr,rot);
  c.save();c.strokeStyle='#ffd83d';c.lineWidth=12;c.lineCap='round';const q=eo(pr(L,1.4,1.2));if(q>0){c.beginPath();c.ellipse(540,790,385,92,-.12,.15*Math.PI,.15*Math.PI+q*.7*Math.PI);c.stroke();const e=.15*Math.PI+q*.7*Math.PI;at(c,540,790,1,-.12,()=>at(c,385*Math.cos(e),92*Math.sin(e),1,Math.atan2(92*Math.cos(e),-385*Math.sin(e)),()=>P(c,'M-14 -30 L34 0 L-14 30Z','#ffd83d')))}c.restore();
  chip(c,'СУТКИ > ГОД',540,1138,62,back(pr(t,31.3,.45)),'#ffd83d')}
},
function(c,t){ // 4 вомбат
 const L=t-SC[4],k=eio(pr(t,42.65,.6));
 c.fillStyle=grad(c,0,1300,'#38b6e8','#9be3f0','#ffe9b0');c.fillRect(0,0,W,H);
 glow(c,860,520,300,'rgba(255,190,70,.38)');circ(c,860,520,80,'#fff6c8');
 for(let i=0;i<5;i++){const x=(i*300+t*22)%1500-200,y=470+rnd(i+2)*200;c.globalAlpha=.85;for(let j=0;j<4;j++)circ(c,x+j*48,y-(j%3?22:0),44,'#fff');c.globalAlpha=1}
 P(c,'M0 1920 L0 1010 C200 900 380 960 560 1000 S900 880 1080 980 L1080 1920Z','#d98f4e');P(c,'M0 1920 L0 1090 C260 1010 520 1090 760 1060 S1000 1040 1080 1070 L1080 1920Z','#8fb552');
 at(c,90,1100,1,0,()=>{P(c,'M-16 0 C-6 -150 -40 -260 10 -400 M-6 -210 Q60 -280 110 -330',null,'#e8ddc9',26);for(const [x,y,r] of[[10,-420,110],[120,-350,80],[-70,-370,85]])circ(c,x,y,r,'#5f9150')});
 P(c,'M0 1920 L0 1210 C300 1150 700 1235 1080 1170 L1080 1920Z',grad(c,1170,1920,'#6ea043','#2c5a2a'));
 for(let i=0;i<70;i++){const x=rnd(i)*W,y=1230+rnd(i+20)*640,s=Math.sin(t*2+i)*6;P(c,`M${x} ${y} q${s-6} -26 ${s-14} -44 M${x} ${y} q${s} -30 ${s+3} -52 M${x} ${y} q${s+6} -24 ${s+16} -40`,null,i%2?'#86bd52':'#3f7a34',6)}
 const pushing=pr(t,41.1,.25)*(1-pr(t,42.4,.25));
 c.save();c.globalAlpha=1-k;at(c,lerp(1500,620,eo(pr(L,.2,1.0)))+(pushing?Math.sin(t*50)*3:0),1005+Math.abs(Math.sin(pr(L,.2,1)*12))*-22,1.12,0,()=>wombat(c,t,pushing));
 for(let i=0;i<5;i++){const a=41.3+i*.23,p=pr(t,a,.55);if(p<=0)continue;const tx=[90,185,280,140,235][i],ty=i<3?1172:1094,y=lerp(1050,ty,p)-Math.sin(p*Math.PI)*170+(p>=1?-Math.abs(Math.sin((t-a-.55)*12))*20*Math.exp(-(t-a-.55)*6):0);at(c,lerp(345,tx,p),y,back(cl(p*2)),(1-p)*-5,()=>cube(c,76))}c.restore();
 if(k>0){c.save();c.globalAlpha=k;at(c,540,lerp(1000,830,k),1,0,()=>{rr(c,-480,-330,960,650,60,'rgba(70,16,40,.94)');
   c.save();c.beginPath();c.roundRect(-480,-330,960,650,60);c.clip();glow(c,0,0,600,'rgba(255,90,120,.35)');
   const wall=(x,s)=>{const q=cl((x+480)/960);return s*(150-26*Math.pow(Math.sin(x*.008-t*3),2)*(.4+q))};
   for(const s of[-1,1]){let d=`M-500 ${s*340} `;for(let x=-500;x<=500;x+=20)d+=`L${x} ${wall(x,s)} `;d+=`L500 ${s*340}Z`;P(c,d,s<0?'#e8697f':'#d9566f');
    for(let i=0;i<9;i++){const x=-440+i*110,st=i%2;let e='';for(let u=-40;u<=40;u+=10)e+=`${u==-40?'M':'L'}${x+u} ${wall(x+u,s)+s*14} `;P(c,e,null,st?'#ffd83d':'#ffb3c0',st?24:16)}}
   for(let i=0;i<5;i++){const x=((t-42.6)*150+i*225)%1125-560,q=cl((x+330)/520),r=lerp(70,8,q),z=150;c.save();c.translate(x,Math.sin(t*3+i)*5);if(q>=.97)cube(c,136);else{rr(c,-z/2,-z/2,z,z,r,grad(c,-75,75,'#94602f','#5c3819'));for(let j=0;j<5;j++)circ(c,(rnd(j+i)-.5)*90,(rnd(j+i+9)-.5)*90,6,'rgba(210,165,95,.55)')}c.restore()}
   c.restore();
   chip(c,'жёсткие участки',-235,-262,36,back(pr(t,44.8,.4)),'#ffd83d');chip(c,'мягкие участки',235,262,36,back(pr(t,45.3,.4)),'#ffb3c0')});c.restore()}
},
function(c,t){ // 5 призыв
 const L=t-SC[5];c.fillStyle=grad(c,0,H,'#5b2bff','#a52bd8','#ff4d7d','#ff9a3d');c.fillRect(0,0,W,H);
 for(let i=0;i<14;i++)at(c,540,800,1,i/14*TAU+t*.12,()=>P(c,'M0 0 L-120 -1500 L120 -1500Z','rgba(255,255,255,.055)'));
 for(let i=0;i<26;i++){const y=1920-((t*(110+rnd(i)*120)+rnd(i+5)*2000)%2050);at(c,rnd(i+50)*W,y,.5+rnd(i),Math.sin(t*2+i)*.3,()=>{c.globalAlpha=.28;if(i%2)P(c,'M0 26 C-50 -8 -28 -40 0 -16 C28 -40 50 -8 0 26Z','#fff');else txt(c,'?',0,0,60,'#fff',{sw:0})})}c.globalAlpha=1;
 const lab=['Акулы','Клеопатра','Молния','Венера','Вомбат'],bg=['#0b7fb4','#8a3a78','#2b2f77','#2a1140','#79b84f'];
 const pos=[[230,640],[540,640],[850,640],[385,945],[695,945]];
 pos.forEach(([x,y],i)=>{const p=back(pr(L,.25+i*.13,.45));if(p<=0)return;const hl=Math.max(0,Math.sin((L-1.2-i*.35)*TAU/1.75))**6*(L>1.2?1:0);
  at(c,x,y+Math.sin(t*2.4+i)*7,p*(1+.07*hl),Math.sin(t*1.5+i*2)*.02,()=>{c.shadowColor='rgba(40,0,60,.45)';c.shadowBlur=36;c.shadowOffsetY=12;rr(c,-138,-138,276,276,46,'#fff');c.shadowColor='transparent';c.save();c.beginPath();c.roundRect(-126,-126,252,252,36);c.clip();c.fillStyle=bg[i];c.fillRect(-126,-126,252,252);
   if(i==0)at(c,8,-18,.27,-.1,()=>shark(c,t,.4));if(i==1)at(c,0,-14,.4,0,()=>cleo(c,t));if(i==2){glow(c,0,-20,150,'rgba(130,150,255,.7)');P(c,'M20 -112 L-52 6 L-6 6 L-24 72 L56 -34 L8 -34Z','#ffd83d','#fff',6)}if(i==3)sphere(c,'venus',0,-22,82,-t*.6);if(i==4)at(c,-14,-14,.36,0,()=>wombat(c,t));
   c.fillStyle='rgba(10,8,34,.72)';c.fillRect(-126,74,252,54);c.restore();txt(c,lab[i],0,101,34,'#fff',{sw:0,max:236});
   circ(c,-112,-112,40,'#ffd83d');txt(c,String(i+1),-112,-110,48,'#14162e',{sw:0})})});
 const b=back(pr(t,49.5,.45));at(c,500,1500,b*(1+.03*Math.sin(t*8)),0,()=>{c.shadowColor='rgba(40,0,60,.4)';c.shadowBlur=30;P(c,'M-330 -75 h660 q50 0 50 50 v50 q0 50 -50 50 h-560 l-70 62 l12 -62 h-42 q-50 0 -50 -50 v-50 q0 -50 50 -50Z','#fff');c.shadowColor='transparent';const s=tr('Больше всего: факт №…'),n=Math.floor(cl((t-49.9)/1.3)*s.length);txt(c,s.slice(0,n)+((t*2.5%1)<.5?'|':''),-335,2,46,'#14162e',{sw:0,al:'left',max:680})});
}];
