/* eslint-disable */
window.TEXTURES=['saturn','earth'];
const beatK=t=>{const p=(t%.9)/.9;return Math.exp(-p*9)+.6*Math.exp(-Math.max(0,p-.18)*11)*(p>.18?1:0)};
function heart(c,x,y,s,col,hi){at(c,x,y,s,0,()=>{P(c,'M0 46 C-92 -14 -50 -72 0 -30 C50 -72 92 -14 0 46Z',col,'rgba(255,255,255,.9)',7);P(c,'M-34 -22 Q-28 -40 -12 -36',null,hi||'rgba(255,255,255,.7)',7)})}
function octopus(c,t,xr=0,sad=0){ // центр головы в (0,0)
 for(const back of[1,0])for(let i=0;i<8;i++){if((i%2)!==back)continue;const s=i<4?-1:1,k=i<4?3-i:i-4,x0=s*(24+k*30),a=s*(.12+k*.36),L=380-k*22;let p=[];
  for(let j=0;j<=16;j++){const q=j/16,w=Math.sin(t*2.6+i*1.3-q*4.5)*46*q,cx=x0+Math.sin(a)*L*q+s*q*q*70+w,cy=120+Math.cos(a)*L*q-(k*46)*q*q;p.push([cx,cy,34*(1-q)+6])}
  c.lineCap='round';for(let j=0;j<16;j++){c.strokeStyle=back?'#c1384f':'#e2566a';c.lineWidth=p[j][2]*2;c.beginPath();c.moveTo(p[j][0],p[j][1]);c.lineTo(p[j+1][0],p[j+1][1]);c.stroke()}
  if(!back)for(let j=2;j<15;j+=1)circ(c,p[j][0]+s*-p[j][2]*.45,p[j][1]+p[j][2]*.3,p[j][2]*.26,'#ffb9b0')}
 const br=Math.sin(t*2.2)*6;P(c,`M-120 150 C-150 90 -205 20 ${-200-br} -110 C${-196-br} -250 -100 ${-320-br} 0 ${-320-br} C100 ${-320-br} ${196+br} -250 ${200+br} -110 C205 20 150 90 120 150 Q0 200 -120 150Z`,rad(c,-60,-190,420,'#ff9c93','#e8586d','#b52f4b'));
 for(let i=0;i<14;i++){c.globalAlpha=.25;ell(c,(rnd(i+3)-.5)*280,-260+rnd(i+30)*170,10+rnd(i)*14,8+rnd(i)*10,'#a5243f')}c.globalAlpha=1;
 if(xr>0){c.globalAlpha=xr;P(c,`M-165 -110 C-160 -225 -85 -285 0 -285 C85 -285 160 -225 165 -110 C165 -45 110 -8 0 -8 C-110 -8 -165 -45 -165 -110Z`,'rgba(20,14,50,.72)','rgba(255,255,255,.5)',5);c.globalAlpha=1}
 for(const s of[-1,1]){ell(c,s*88,62,46,44,'#fff');ell(c,s*88+4,66,30,30,'#2a1230');rr(c,s*88-18,59,44,14,7,'#0b0410');circ(c,s*88+14,54,9,'#fff');if(((t+1.4)%3.1)<.13)ell(c,s*88,62,50,48,'#d94c62')}
 P(c,'M-28 122 Q0 146 28 122',null,'#7d1830',8)}
function banana(c,t,face=1){P(c,'M-190 -120 C-150 60 0 170 190 110 C214 100 216 74 192 70 C50 84 -70 0 -118 -140 C-126 -160 -196 -150 -190 -120Z',grad(c,-150,160,'#ffe863','#ffd22e','#eaa514'),'#a86d10',6);P(c,'M-160 -110 C-110 40 20 130 180 96',null,'rgba(190,120,10,.45)',7);P(c,'M-190 -124 L-204 -186 L-156 -194 L-120 -142Z','#8a6a1c','#5e470f',5);circ(c,198,92,16,'#5e470f');
 if(face){for(const x of[-66,0]){circ(c,x,x?-0:58,15,'#2b1a05');}circ(c,-61,-5,5,'#fff');circ(c,5,53,5,'#fff');P(c,'M-66 50 Q-50 78 -22 76',null,'#2b1a05',7)}}
function strawberry(c,t,hot=0,face=1){P(c,'M0 190 C-120 120 -180 10 -150 -70 C-120 -140 -40 -130 0 -104 C40 -130 120 -140 150 -70 C180 10 120 120 0 190Z',rad(c,-50,-50,300,'#ff7a6b','#ee2f45','#b3132f'),'#8b0d25',6);
 for(let j=0;j<6;j++)for(let i=-3;i<4;i++){const y=-66+j*42,x=i*46+(j%2)*23;if(Math.abs(x)>132-j*20||(face&&Math.abs(x)<74&&y>-40&&y<70))continue;if(hot>0)glow(c,x,y,30,'rgba(255,230,90,.9)',hot);ell(c,x,y,6+3*hot,11+4*hot,'#ffe36b',.1*i)}
 for(let i=0;i<7;i++)at(c,0,-108,1,(i-3)*.46,()=>P(c,'M-18 0 C-30 -40 -12 -66 0 -84 C12 -66 30 -40 18 0Z',i%2?'#4fae3d':'#3a8f2f'));P(c,'M0 -140 Q8 -180 34 -196',null,'#3a8f2f',14);
 if(face){for(const x of[-40,40]){circ(c,x,4,15,'#2b0508');circ(c,x+5,-1,5,'#fff')}P(c,hot<0?'M-24 52 Q0 32 24 52':'M-24 40 Q0 62 24 40',null,'#2b0508',7)}}
function mark(c,x,y,s,ok,k){if(k<=0)return;at(c,x,y,s*k,ok?-.08:.08,()=>{c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=20;circ(c,0,0,64,ok?'#2fbf5b':'#e8273f');c.shadowColor='transparent';P(c,ok?'M-28 2 L-8 24 L32 -22':'M-24 -24 L24 24 M24 -24 L-24 24',null,'#fff',17)})}
function saturn(c,x,y,R,t,tilt=-.28){const ring=(a,b)=>{for(let i=0;i<9;i++){c.beginPath();c.ellipse(0,0,R*(1.32+i*.105),R*(1.32+i*.105)*.27,0,a,b);c.strokeStyle=['#8d7450','#c9ab7a','#e8cf9d','#d8ba86','#f0dcb0','rgba(40,30,30,.25)','#cbb083','#dec697','#a58c63'][i];c.lineWidth=R*.1;c.lineCap='butt';c.stroke()}};
 at(c,x,y,1,tilt,()=>{ring(Math.PI,TAU);sphere(c,'saturn',0,0,R,t*.4);ring(0,Math.PI)})}
function oxford(c){const st=(x,w,h)=>P(c,`M${x-w} 0 V${-h} H${x+w} V0Z`,grad(c,-h,0,'#f0d79c','#c79a58')),sp=(x,w,h,b)=>{P(c,`M${x-w} ${-b} L${x} ${-b-h} L${x+w} ${-b}Z`,'#a87a40');P(c,`M${x} ${-b-h} L${x+w} ${-b} L${x} ${-b}Z`,'#8a6030')};
 const win=(x,y,w,h)=>{P(c,`M${x-w} ${y} V${y-h} Q${x-w} ${y-h-w*1.5} ${x} ${y-h-w*2} Q${x+w} ${y-h-w*1.5} ${x+w} ${y-h} V${y}Z`,'#3a2a4a','#8a6030',4);P(c,`M${x} ${y} V${y-h-w*1.6}`,null,'#c79a58',3)};
 st(-150,75,170);st(150,75,170);for(const x of[-215,-150,-85,85,150,215])sp(x,14,52,170);for(const x of[-180,-125,125,180])win(x,-30,17,70);
 st(0,62,330);sp(0,62,170,330);for(const x of[-58,58]){st(x,12,350);sp(x,14,66,350)}win(0,-215,24,60);win(0,-22,32,90);circ(c,0,-168,22,'#fff');P(c,'M0 -168 V-182 M0 -168 L9 -162',null,'#333',4)}
function aztec(c){for(let i=0;i<5;i++){const w=230-i*38,y=-i*52;P(c,`M${-w} ${y} L${-w+16} ${y-52} H${w-16} L${w} ${y}Z`,i%2?'#c9824a':'#d99658','#8a4f26',4);c.globalAlpha=.4;for(let j=-6;j<7;j++)if(Math.abs(j*34)<w-20)rr(c,j*34-9,y-34,18,16,2,'#8a4f26');c.globalAlpha=1}
 P(c,'M-52 0 L-34 -260 H34 L52 0Z','#efc07e','#8a4f26',4);for(let i=1;i<17;i++)P(c,`M${-52+i*1.1} ${-i*15} H${52-i*1.1}`,null,'rgba(120,65,30,.55)',4);rr(c,-62,-340,124,82,4,'#c2413a');rr(c,-20,-318,40,60,3,'#3a1712');P(c,'M-76 -338 H76 L58 -372 H-58Z','#2a9d8f','#14564e',4)}
function tree(c,s=1){P(c,'M-9 0 V-40 H9 V0Z','#7a4b24');for(let i=0;i<3;i++)P(c,`M${-46+i*9} ${-28-i*30} L0 ${-94-i*30} L${46-i*9} ${-28-i*30}Z`,['#23803f','#2f9c4e','#47b863'][i])}
function star(c,x,y,r,col){c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,q=i%2?r*.48:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=col;c.fill()}
function galaxy(c,x,y,R,t){at(c,x,y,1,-.35,()=>{c.scale(1,.48);glow(c,0,0,R*1.1,'rgba(150,120,255,.45)');for(let i=0;i<900;i++){const q=Math.pow(rnd(i),.7),arm=(i%4)*TAU/4,a=arm+q*5.2-t*.35+(rnd(i+2000)-.5)*.75,r=q*R,d=(1-q);c.globalAlpha=.35+.65*rnd(i+77);circ(c,Math.cos(a)*r,Math.sin(a)*r,1.6+3.6*rnd(i+5000)*(.5+d),i%5==0?'#ffd6a0':i%3?'#cfd4ff':'#fff')}c.globalAlpha=1;glow(c,0,0,R*.38,'rgba(255,225,170,1)');glow(c,0,0,R*.2,'rgba(255,255,255,1)')})}
function sea(c,t,c0,c1,c2){c.fillStyle=grad(c,0,H,c0,c1,c2);c.fillRect(0,0,W,H)}

const S=[
function(c,t){const C=TL.cues; // осьминог
 sea(c,t,'#0fb3a8','#0a5f86','#081c46');c.save();c.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const x=60+i*170+Math.sin(t*.6+i)*40;c.globalAlpha=.1;c.fillStyle=grad(c,0,1300,'#c8fff0','rgba(0,0,0,0)');c.beginPath();c.moveTo(x-30,-10);c.lineTo(x+60,-10);c.lineTo(x+190,1300);c.lineTo(x-210,1300);c.fill()}c.restore();
 for(let i=0;i<9;i++){const x=40+i*128,h=120+rnd(i)*170,col=['#ff7a59','#ffb347','#d957a8'][i%3];c.globalAlpha=.75;for(let j=-2;j<3;j++)P(c,`M${x} 1920 Q${x+j*20} ${1920-h*.6} ${x+j*36+Math.sin(t*1.5+i+j)*10} ${1920-h+Math.abs(j)*24}`,null,col,20)}c.globalAlpha=1;
 const en=eo(pr(t,-.3,.9)),xr=eio(pr(t,C.h3-.25,.4)),bl=eio(pr(t,C.blue-.5,.6)),b=beatK(t-C.h3+9);
 const y=lerp(1010,862,en)+Math.sin(t*2)*14;
 at(c,540,y,lerp(1.5,.98,en),Math.sin(t*1.2)*.03,()=>{octopus(c,t,xr);
  if(xr>0){const col=bl>.5?'#2f8bff':'#ff2e55',two=pr(t,C.two,.3)*(1-pr(t,C.third-.1,.3)),th=pr(t,C.third,.3)*(1-pr(t,C.blue-.5,.3));
   if(two>0||bl>0)for(const s of[-1,1]){c.globalAlpha=Math.max(two,bl);for(let j=0;j<5;j++)P(c,`M${s*92} ${-170+j*26} q${s*28} -14 ${s*54} ${-4+Math.sin(t*4+j)*4}`,null,bl>.5?'#7db8ff':'#ff9fb0',9);c.globalAlpha=1}
   if(th>0||bl>0){c.globalAlpha=Math.max(th,bl);for(let i=0;i<18;i++){const q=((t*.9+i/18)%1),a=i%6-2.5;glow(c,a*50*q*1.6,-150+q*560,26,bl>.5?'rgba(60,140,255,1)':'rgba(255,70,100,1)');circ(c,a*50*q*1.6,-150+q*560,9,bl>.5?'#8cc4ff':'#ffd0d8')}c.globalAlpha=1}
   const k=back(xr);heart(c,-92,-108,k*(.62+.10*b+.2*two),col);heart(c,92,-108,k*(.62+.10*b+.2*two),col);heart(c,0,-190,k*(.86+.13*b+.24*th),col)}});
 const show=(a,b)=>back(pr(t,a,.35))*(1-pr(t,b,.2));
 chip(c,'2 hearts → gills',540,440,56,show(C.two,C.third-.15),'#ffd83d');chip(c,'1 heart → body',540,440,56,show(C.third,C.blue-.4),'#ffd83d');chip(c,'BLUE BLOOD',540,440,64,back(pr(t,C.blue-.1,.4)),'#58a6ff','#fff');
 for(let i=0;i<30;i++){const y=1920-((t*(90+rnd(i)*130)+rnd(i+9)*2000)%2050),x=rnd(i+70)*W+Math.sin(t*2+i)*18,r=4+rnd(i+33)*14;c.globalAlpha=.4;c.strokeStyle='#e0fff8';c.lineWidth=2.5;c.beginPath();c.arc(x,y,r,0,TAU);c.stroke()}c.globalAlpha=1},
function(c,t){const C=TL.cues,L=t-RSC[1],k=eio(pr(t,C.true-.15,.55)); // банан и клубника
 c.fillStyle='#ff7fa3';c.fillRect(0,0,W,H);P(c,'M0 0 H1080 L0 1920Z','#36c9b4');for(let i=0;i<60;i++){const x=(i%6)*200+((i/6|0)%2)*100,y=(i/6|0)*200+(t*30)%200-100;c.globalAlpha=.13;circ(c,x,y,34,'#fff')}c.globalAlpha=1;
 const a=back(pr(t,C.ban-.35,.5)),b=back(pr(t,C.str-.3,.5)),no=pr(t,C.no,.3);
 if(k<1){c.globalAlpha=1-k;at(c,330,660+Math.sin(t*3)*10,a*1.25,Math.sin(t*2)*.05,()=>banana(c,t));at(c,740,985+Math.sin(t*3+2)*10,b*1.0,Math.sin(t*2+1)*.05+(t>C.no?Math.sin((t-C.no)*40)*.06*Math.exp(-(t-C.no)*5):0),()=>strawberry(c,t,no>0?-1:0));
  mark(c,630,560,1.15,1,back(pr(t,C.yes,.35)));chip(c,'BERRY',800,660,56,back(pr(t,C.yes+.1,.35)),'#2fbf5b','#fff');mark(c,470,960,1.15,0,back(no));chip(c,'NOT A BERRY',300,1090,48,back(pr(t,C.no+.12,.35)),'#e8273f','#fff');c.globalAlpha=1}
 if(k>0){c.save();c.globalAlpha=k;at(c,0,lerp(140,0,k),1,0,()=>{rr(c,70,440,940,340,56,'rgba(255,255,255,.93)');rr(c,70,810,940,350,56,'rgba(255,255,255,.93)');
   // разрез банана
   at(c,270,610,1,t*.12,()=>{circ(c,0,0,136,'#f2bd22');circ(c,0,0,116,'#fff3c4');for(let i=0;i<3;i++)at(c,0,0,1,i*TAU/3,()=>{P(c,'M0 -8 C-30 -40 -26 -84 0 -98 C26 -84 30 -40 0 -8Z','#fbe08e');const h=pr(t,C.inside-.2,.4);for(const [x,y] of[[-8,-44],[8,-62],[-5,-78]]){if(h>0)glow(c,x,y,24,'rgba(255,170,30,.9)',h);ell(c,x,y,4+2*h,7+3*h,'#6b3f12')}})});
   txt(c,'1 ovary',670,555,66,'#14162e',{sw:0,k:back(pr(t,C.ovary,.35)),max:540});txt(c,'seeds inside',670,650,60,'#1f9d49',{sw:0,k:back(pr(t,C.inside,.35)),max:540});mark(c,940,470,.6,1,back(pr(t,C.inside+.25,.35)));
   at(c,270,975,.78,Math.sin(t*2)*.04,()=>strawberry(c,t,pr(t,C.outside-.5,.4),0));txt(c,'many ovaries',670,935,60,'#14162e',{sw:0,k:back(pr(t,C.wear,.35)),max:540});txt(c,'seeds outside',670,1030,60,'#d3203a',{sw:0,k:back(pr(t,C.outside-.2,.35)),max:540});mark(c,940,840,.6,0,back(pr(t,C.outside+.1,.35)))});c.restore()}},
function(c,t){const C=TL.cues; // Сатурн
 c.fillStyle=grad(c,0,H,'#07051c','#171244','#3a2468','#0a1430');c.fillRect(0,0,W,H);stars(c,t,170,1100,90);glow(c,880,420,520,'rgba(150,90,255,.28)');
 const f=pr(t,C.float-.55,.55),tub=eio(pr(t,C.tub-.35,.6)),wy=930,since=t-C.float,osc=since>0?Math.sin(since*5)*60*Math.exp(-since*1.6)+Math.sin(since*1.9)*12:0;
 const sy=f<=0?600+Math.sin(t*1.5)*10:lerp(600,968,f*f)+osc,sc=lerp(1,.72,tub),X=540,wave=(x,a,p)=>wy+Math.sin(x*.012+t*p)*a+(since>0?Math.sin(x*.03-since*12)*34*Math.exp(-since*2.2)*Math.exp(-Math.abs(x-540)/420):0);
 const up=eo(pr(t,C.float-1.3,.8));
 at(c,540,930,sc,0,()=>{c.translate(-540,-930);
  const water=(a,p,col,off)=>{let d='M-300 2200 ';for(let x=-300;x<=1400;x+=20)d+=`L${x} ${wave(x,a,p)+off+(1-up)*1100} `;P(c,d+'L1400 2200Z',col)};
  c.save();if(tub>0){c.beginPath();c.moveTo(lerp(-300,40,tub),-600);c.lineTo(lerp(1400,1040,tub),-600);c.lineTo(lerp(1400,1040,tub),lerp(2300,1010,tub));c.quadraticCurveTo(lerp(1400,1010,tub),lerp(2300,1270,tub),lerp(1200,820,tub),lerp(2300,1270,tub));c.lineTo(lerp(-100,260,tub),lerp(2300,1270,tub));c.quadraticCurveTo(lerp(-300,70,tub),lerp(2300,1270,tub),lerp(-300,40,tub),lerp(2300,1010,tub));c.clip()}
  water(12,2.2,'#1f6fd0',-16);saturn(c,X,sy,205,t,-.28+Math.sin(t*1.6)*.05*f);
  c.globalAlpha=.62;water(12,1.7,grad(c,900,1500,'#38a3f5','#0b3d91'),12);c.globalAlpha=1;
  if(since>0&&since<1.2)for(let i=0;i<34;i++){const a=(rnd(i)-.5)*2.2,v=500+rnd(i+9)*600,x=540+Math.sin(a)*v*since+(a>0?170:-170),y=wy-Math.cos(a)*v*since+950*since*since;circ(c,x,y,(5+rnd(i+4)*12)*(1-since/1.2),'#a9dcff')}c.restore();
  if(tub>0){c.globalAlpha=tub;P(c,'M0 905 H1080 Q1100 945 1062 950 Q1056 1290 820 1300 H260 Q24 1290 18 950 Q-20 945 0 905Z','rgba(255,255,255,.16)','#fff',18);P(c,'M250 1310 l-50 60 M830 1310 l50 60',null,'#ffd27a',30);
   at(c,880,885+Math.sin(t*3)*9,1,Math.sin(t*2.4)*.08,()=>{P(c,'M-80 0 C-80 50 60 56 74 8 C84 -20 60 -20 30 -14 C-10 -10 -50 -20 -86 -34Z','#ffd83d','#b98a08',5);circ(c,38,-44,38,'#ffd83d');P(c,'M70 -50 L104 -40 L70 -28Z','#ff8a2b');circ(c,48,-54,6,'#222')});c.globalAlpha=1}});
 const y0=470,o=1-pr(t,C.dens-.5,.2);chip(c,'Hydrogen',300,y0,52,back(pr(t,C.hyd,.35))*o,'#8fd3ff');chip(c,'Helium',780,y0,52,back(pr(t,C.hel,.35))*o,'#ffc4e8');
 chip(c,'Saturn: 0.69 g/cm³',540,460,50,back(pr(t,C.dens-.25,.35)),'#ffd83d');chip(c,'Water: 1.00 g/cm³',540,560,50,back(pr(t,C.dens+.1,.35)),'#58b4ff')},
function(c,t){const C=TL.cues,k=eio(pr(t,C.line-.2,.6)); // Оксфорд и ацтеки
 c.fillStyle=grad(c,0,1500,'#1d4f91','#6fa8d6','#ffd9a0');c.fillRect(0,0,W,H);glow(c,860,560,340,'rgba(255,200,100,.5)');circ(c,860,560,64,'#fff2c0');
 for(let i=0;i<5;i++){const x=(i*300+t*24)%1500-200,y=450+rnd(i+2)*170;c.globalAlpha=.7;for(let j=0;j<4;j++)circ(c,x+j*48,y-(j%3?20:0),40,'#fff')}c.globalAlpha=1;
 P(c,'M0 1920 V1130 Q270 1080 540 1140 T1080 1120 V1920Z','#7fae5a');P(c,'M0 1920 V1230 Q300 1180 620 1240 T1080 1210 V1920Z',grad(c,1200,1920,'#5c8f45','#24452a'));
 const a=back(pr(t,C.ox-.2,.55)),b=back(pr(t,C.az-.2,.55));
 at(c,lerp(400,285,k),lerp(1160,850,k),lerp(1.25,.82,k)*Math.max(.001,a),0,()=>oxford(c));at(c,lerp(830,800,k),lerp(1190,850,k),lerp(.82,.8,k)*Math.max(.001,b),0,()=>aztec(c));
 if(k>0){c.globalAlpha=k;const y=925,p=eio(pr(t,C.y1+.4,C.y2-C.y1-.3));c.lineCap='round';c.strokeStyle='rgba(15,20,50,.55)';c.lineWidth=30;c.beginPath();c.moveTo(285,y);c.lineTo(800,y);c.stroke();if(p>0){c.strokeStyle='#ffd83d';c.lineWidth=18;c.beginPath();c.moveTo(285,y);c.lineTo(lerp(285,800,p),y);c.stroke()}for(const x of[285,800]){circ(c,x,y,24,'#fff');circ(c,x,y,13,'#c2413a')}c.globalAlpha=1;
  chip(c,'1096',285,1025,64,back(pr(t,C.y1-.1,.4)),'#ffd83d');chip(c,'1325',800,1025,64,back(pr(t,C.y2-.1,.4)),'#ff9d6b');chip(c,'229 years',542,1125,46,back(pr(t,C.y2+.6,.35)),'#fff')}},
function(c,t){const C=TL.cues,k=eio(pr(t,C.cmp-.2,.55)),m=eio(pr(t,C.milky-.4,.6)); // деревья и звёзды
 c.fillStyle=grad(c,0,H,'#050416','#130d3c','#2b1254','#070616');c.fillRect(0,0,W,H);stars(c,t,200,H,300);
 if(k<1){c.globalAlpha=1-k;const y=lerp(800,650,m),R=lerp(270,175,m)*back(pr(t,C.earth-.45,.6));if(R>2){glow(c,lerp(540,330,m),y,R*1.5,'rgba(80,160,255,.6)');const ex=lerp(540,330,m);for(let i=0;i<16;i++)at(c,ex,y,1,i/16*TAU+t*.25,()=>at(c,0,-R+4,R/270*.95*back(pr(t,C.earth+i*.05,.4)),0,()=>tree(c)));sphere(c,'earth',ex,y,R,-t*.35)}
  if(m>0){c.globalAlpha=(1-k)*m;galaxy(c,lerp(900,690,m),960,300,t)}c.globalAlpha=1}
 if(k>0){c.save();c.globalAlpha=k;rr(c,70,430,940,455,50,'rgba(60,190,100,.2)');rr(c,70,915,940,250,50,'rgba(150,140,255,.2)');
  const n=30*eo(pr(t,C.tr-.05,1.0));for(let i=0;i<30;i++){const s=back(cl(n-i));if(s>0)at(c,135+(i%10)*90,622+(i/10|0)*112,.68*s,Math.sin(t*2+i)*.04,()=>tree(c))}
  txt(c,'TREES: ≈ 3,000 billion',540,478,46,'#8dffab',{sw:0,max:860});
  const q=1+3*eo(pr(t,C.st+.55,.9)),v=pr(t,C.st-.15,.3);for(let i=0;i<4;i++){const s=back(cl(i?q-i:v));if(s>0){const x=405+i*90;glow(c,x,1040,58,'rgba(255,220,110,.6)',s);star(c,x,1040,38*s*(1+.06*Math.sin(t*5+i)),i?'#ffe89a':'#ffd83d')}}
  txt(c,'STARS: 100–400 billion',540,962,46,'#d5d2ff',{sw:0,max:860});txt(c,'1 icon = 100 billion',540,1125,34,'#fff',{sw:0,a:.8,w:800});c.restore()}},
function(c,t){const C=TL.cues,L=t-RSC[5];c.fillStyle=grad(c,0,H,'#0b4bd8','#0aa3c9','#13c48a','#ffd23d');c.fillRect(0,0,W,H);
 for(let i=0;i<14;i++)at(c,540,800,1,i/14*TAU+t*.12,()=>P(c,'M0 0 L-120 -1500 L120 -1500Z','rgba(255,255,255,.06)'));
 for(let i=0;i<24;i++){const y=1920-((t*(110+rnd(i)*120)+rnd(i+5)*2000)%2050);at(c,rnd(i+50)*W,y,.5+rnd(i),Math.sin(t*2+i)*.3,()=>{c.globalAlpha=.28;if(i%2)P(c,'M0 26 C-50 -8 -28 -40 0 -16 C28 -40 50 -8 0 26Z','#fff');else txt(c,'?',0,0,60,'#fff',{sw:0})})}c.globalAlpha=1;
 const lab=['Octopus','Banana','Saturn','Oxford','Trees'],bg=['#0a6f8f','#ff8fb0','#1b1450','#6fa8d6','#130d3c'],pos=[[230,640],[540,640],[850,640],[385,945],[695,945]];
 pos.forEach(([x,y],i)=>{const p=back(pr(L,.25+i*.13,.45));if(p<=0)return;const hl=L>1.2?Math.max(0,Math.sin((L-1.2-i*.35)*TAU/1.75))**6:0;
  at(c,x,y+Math.sin(t*2.4+i)*7,p*(1+.07*hl),Math.sin(t*1.5+i*2)*.02,()=>{c.shadowColor='rgba(0,20,60,.45)';c.shadowBlur=36;c.shadowOffsetY=12;rr(c,-138,-138,276,276,46,'#fff');c.shadowColor='transparent';c.save();c.beginPath();c.roundRect(-126,-126,252,252,36);c.clip();c.fillStyle=bg[i];c.fillRect(-126,-126,252,252);
   if(i==0)at(c,0,-10,.3,0,()=>octopus(c,t));if(i==1)at(c,0,-20,.5,0,()=>banana(c,t));if(i==2)saturn(c,0,-22,46,t);if(i==3)at(c,0,74,.36,0,()=>oxford(c));if(i==4){at(c,-30,66,1.05,0,()=>tree(c));star(c,62,-60,30,'#ffd83d')}
   c.fillStyle='rgba(10,8,34,.72)';c.fillRect(-126,74,252,54);c.restore();txt(c,lab[i],0,101,34,'#fff',{sw:0,max:236});circ(c,-112,-112,40,'#ffd83d');txt(c,String(i+1),-112,-110,48,'#14162e',{sw:0})})});
 const b=back(pr(t,C.tell-.1,.45));at(c,500,1500,b*(1+.03*Math.sin(t*8)),0,()=>{c.shadowColor='rgba(0,20,60,.4)';c.shadowBlur=30;P(c,'M-330 -75 h660 q50 0 50 50 v50 q0 50 -50 50 h-560 l-70 62 l12 -62 h-42 q-50 0 -50 -50 v-50 q0 -50 50 -50Z','#fff');c.shadowColor='transparent';const s='Got fooled by #…',n=Math.floor(cl((t-C.tell-.4)/1.2)*s.length);txt(c,s.slice(0,n)+((t*2.5%1)<.5?'|':''),-335,2,50,'#14162e',{sw:0,al:'left',max:680})})}
];
