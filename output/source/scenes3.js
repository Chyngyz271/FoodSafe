/* eslint-disable */
window.TEXTURES=[];
const line=(c,p,w,col)=>{c.lineCap=c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
/* силуэт человека, ноги в (0,0), рост 760 */
function body(c,col,o={}){const a=o.arm||0;line(c,[[-38,-330],[-46,-170],[-48,-22]],72,col);line(c,[[38,-330],[46,-170],[48,-22]],72,col);ell(c,-58,-16,46,18,col);ell(c,58,-16,46,18,col);
 P(c,'M-92 -590 C-100 -480 -78 -420 -76 -320 H76 C78 -420 100 -480 92 -590 C60 -622 -60 -622 -92 -590Z',col);line(c,[[-88,-572],[-138,-455-a*60],[-158-a*30,-345-a*190]],50,col);line(c,[[88,-572],[138,-455-a*60],[158+a*30,-345-a*190]],50,col);rr(c,-24,-650,48,70,20,col);ell(c,0,-700,64,76,col)}
function guy(c,t,o={}){const skin='#f0b98d';body(c,skin,o);rr(c,-84,-398,168,96,26,'#2c5fd6');line(c,[[-40,-330],[-43,-230]],78,'#2c5fd6');line(c,[[40,-330],[43,-230]],78,'#2c5fd6');
 P(c,'M-92 -590 C-100 -480 -82 -420 -84 -380 H84 C82 -420 100 -480 92 -590 C60 -616 -60 -616 -92 -590Z','#ff7a45');line(c,[[-88,-570],[-114,-512]],56,'#ff7a45');line(c,[[88,-570],[114,-512]],56,'#ff7a45');
 P(c,'M-66 -705 C-76 -800 76 -800 66 -705 C50 -745 -20 -742 -66 -705Z','#4a2b1a');const bl=o.sleepy||((t+1)%2.9)<.12;for(const s of[-1,1])bl?P(c,`M${s*26-11} -692 q11 9 22 0`,null,'#2b1a12',6):(circ(c,s*26,-694,9,'#2b1a12'),circ(c,s*26+3,-697,3,'#fff'));P(c,o.sad?'M-18 -652 Q0 -664 18 -652':'M-20 -662 Q0 -642 20 -662',null,'#8a3b22',6)}
/* скелет: h — масштаб головы */
function skeleton(c,t,h=1,col='#fff7e6',ol='#5b6b8c'){const B=(x1,y1,x2,y2,w)=>{const a=Math.atan2(y2-y1,x2-x1);for(const [k,cc] of[[7,ol],[0,col]]){line(c,[[x1,y1],[x2,y2]],w+k,cc);for(const [x,y,s] of[[x1,y1,1],[x2,y2,-1]])for(const q of[-1,1])circ(c,x-Math.sin(a)*q*w*.5,y+Math.cos(a)*q*w*.5,w*.62+k/2,cc)}};
 const sw=Math.sin(t*3)*.12;for(const s of[-1,1]){B(s*44,-318,s*50,-190,20);B(s*50,-160,s*52,-38,17);ell(c,s*64,-14,34,13,ol);ell(c,s*64,-14,30,9,col);const ex=s*(132+sw*60),ey=-448;B(s*92,-560,ex,ey,17);B(ex,ey+22,s*(150+sw*170),-335,15);for(let j=-1;j<2;j++)line(c,[[s*(150+sw*170),-322],[s*(150+sw*170)+j*11,-292]],7,col)}
 for(let i=-1;i<9;i++){rr(c,-17,-596+i*29,34,22,8,ol);rr(c,-14,-593+i*29,28,16,6,col)}
 for(let i=0;i<5;i++){const w=[70,84,88,82,66][i],y=-575+i*34;for(const [lw,cc] of[[18,ol],[11,col]])P(c,`M0 ${y} C${-w} ${y-12} ${-w-14} ${y+26} -22 ${y+34} M0 ${y} C${w} ${y-12} ${w+14} ${y+26} 22 ${y+34}`,null,cc,lw)}
 P(c,'M0 -345 C-46 -372 -88 -352 -76 -306 C-60 -282 -30 -290 0 -308 C30 -290 60 -282 76 -306 C88 -352 46 -372 0 -345Z',col,ol,4);line(c,[[-92,-585],[92,-585]],19,ol);line(c,[[-92,-585],[92,-585]],12,col);
 at(c,0,-640,h,Math.sin(t*2)*.05,()=>{P(c,'M-66 -76 C-70 -160 70 -160 66 -76 C66 -48 44 -42 40 -28 V2 Q0 18 -40 2 V-28 C-44 -42 -66 -48 -66 -76Z',col,ol,5);for(const s of[-1,1]){ell(c,s*28,-72,18,20,'#26324d');circ(c,s*28+4,-78,5,'#fff')}P(c,'M0 -50 l-8 16 h16Z','#26324d');P(c,'M-28 -14 H28 M-14 -22 V-6 M0 -22 V-6 M14 -22 V-6',null,ol,4)})}
function babe(c,t){const s='#f6c6a0';ell(c,0,0,120,16,'rgba(0,0,0,.2)');line(c,[[-40,-60],[-92,-24]],56,s);line(c,[[40,-60],[92,-24]],56,s);const w=Math.sin(t*6)*16;line(c,[[-62,-170],[-118,-190-w]],40,s);line(c,[[62,-170],[118,-190+w]],40,s);rr(c,-76,-210,152,190,70,s);P(c,'M-80 -92 H80 C84 -10 40 -4 0 -4 C-40 -4 -84 -10 -80 -92Z','#fff','#cfd8ea',4);
 ell(c,0,-300,112,104,s);ell(c,-112,-294,20,26,s);ell(c,112,-294,20,26,s);P(c,'M-6 -402 q-30 -40 10 -48 q28 -4 18 20',null,'#8a5a33',9);const bl=((t+.7)%2.4)<.12;for(const q of[-1,1])bl?P(c,`M${q*40-13} -298 q13 9 26 0`,null,'#2b1a12',7):(circ(c,q*40,-298,14,'#2b1a12'),circ(c,q*40+5,-303,5,'#fff')),ell(c,q*68,-264,18,11,'rgba(240,110,110,.4)');P(c,'M-26 -262 Q0 -226 26 -262Z','#b33a3a')}
function bone(c,x,y,L,r,col='#fff7e6'){at(c,x,y,1,r,()=>{for(const [k,cc] of[[8,'#5b6b8c'],[0,col]]){line(c,[[-L/2,0],[L/2,0]],18+k,cc);for(const s of[-1,1])for(const q of[-1,1])circ(c,s*L/2,q*10,13+k/2,cc)}})}
const BC=['#49d17a','#8bdc4b','#28c2a0','#b6e04f'];
function germ(c,x,y,s,i,t,face=1){at(c,x,y,s,Math.sin(t*2+i)*.35+i,()=>{const col=BC[i%4];for(let j=0;j<7;j++){const px=-30+j*10,w=Math.sin(t*9+j+i)*5;P(c,`M${px} -20 q${w} -9 ${w} -17 M${px} 20 q${-w} 9 ${-w} 17`,null,col,4)}rr(c,-46,-24,92,48,24,col);rr(c,-36,-17,54,10,5,'rgba(255,255,255,.35)');if(face){circ(c,10,-2,7,'#14321e');circ(c,30,-2,7,'#14321e');P(c,'M12 9 q8 7 16 0',null,'#14321e',4)}})}
function cell(c,x,y,s,i,t){at(c,x,y,s,0,()=>{const w=1+.05*Math.sin(t*3+i);ell(c,0,0,38*w,38/w,'#ff8fa8');ell(c,0,0,32*w,32/w,'#ffb9c8');circ(c,4,3,14,'#d2466c');circ(c,0,-1,5,'#ff9db6')})}
const LAY=new OffscreenCanvas(W,H).getContext('2d');

const S=[
function(c,t){const C=TL.cues; // свечение
 c.fillStyle=grad(c,0,H,'#04050f','#0a0f26','#10183a','#05060f');c.fillRect(0,0,W,H);
 rr(c,690,430,300,360,18,'#0f1c46');stars(c,t,0,0);for(let i=0;i<26;i++)circ(c,700+rnd(i)*280,440+rnd(i+40)*340,1+rnd(i+9)*2.4,'rgba(255,255,255,.8)');circ(c,900,520,38,'#f3efcf');circ(c,884,510,34,'#0f1c46');P(c,'M690 430 h300 v360 h-300Z M840 430 v360 M690 610 h300',null,'#25315c',12);
 P(c,'M0 1920 V1290 H1080 V1920Z','#0b0f22');rr(c,40,1040,190,250,16,'#141b38');rr(c,64,1070,142,86,10,'#1e2850');rr(c,64,1176,142,86,10,'#1e2850');
 const on=eo(pr(t,-.25,.7))*(1+.08*Math.sin(t*5)),off=eio(pr(t,C.eyes-.35,.8)),g=on*(1-.93*off);
 glow(c,540,870,820,'rgba(90,255,170,.42)',g);glow(c,540,870,440,'rgba(190,255,140,.55)',g);
 {const arm=.5+.2*Math.sin(t*2),l=LAY;l.clearRect(0,0,W,H);l.save();l.translate(540,1255);l.scale(.91,.91);body(l,'#a9ffb8',{arm});l.restore();at(c,540,1255,.91,0,()=>body(c,'#0d1733',{arm}));c.save();c.globalAlpha=cl(g);c.shadowColor='#8dffb0';c.shadowBlur=70;c.drawImage(l.canvas,0,0);c.restore()}
 at(c,540,1255,.91,0,()=>{
  const bl=((t+1.5)%3)<.12;for(const s of[-1,1])bl?line(c,[[s*26-10,-700],[s*26+10,-700]],5,'#0b1430'):(ell(c,s*26,-702,14,15,'#fff'),circ(c,s*26+3,-700,8,'#0b1430'));P(c,off>.5?'M-14 -662 Q0 -670 14 -662':'M-20 -668 Q0 -646 20 -668',null,off>.5?'#cfd8ff':'#0b1430',6)});
 for(let i=0;i<46;i++){const q=(t*(.25+rnd(i)*.3)+rnd(i+7))%1,a=rnd(i+20)*TAU;c.globalAlpha=(1-q)*g;circ(c,540+Math.cos(a)*(110+q*430),850+Math.sin(a)*(240+q*330),3+rnd(i+3)*6,i%2?'#d6ff9a':'#8dffc0')}c.globalAlpha=1;
 chip(c,'REAL LIGHT',540,435,56,back(pr(t,C.real+.2,.35))*(1-pr(t,C.faint-.4,.2)),'#9dffb6');chip(c,'1,000× too faint',540,435,56,back(pr(t,C.faint-.1,.4)),'#ffd83d')},
function(c,t){const C=TL.cues,k=eio(pr(t,C.born-.2,.55)); // кости
 c.fillStyle=grad(c,0,H,'#3b2b8f','#6a4bd0','#a86be0','#3a2570');c.fillRect(0,0,W,H);for(let i=0;i<40;i++){c.globalAlpha=.09;at(c,(i%5)*240+((i/5|0)%2)*120,(i/5|0)*240+(t*26)%240-120,1,.7,()=>bone(c,0,0,60,0))}c.globalAlpha=1;
 const a=back(pr(t,C.baby-.3,.5)),b=back(pr(t,C.adult-.3,.5));
 if(k<1){c.globalAlpha=1-k;if(a>0)at(c,300,1150,1.15*a,Math.sin(t*3)*.03,()=>babe(c,t));if(b>0)at(c,760,1165,.94*b,0,()=>skeleton(c,t));if(b>.5)txt(c,'>',525,760,190,'#ffd83d',{k:back(pr(t,C.adult,.35))});c.globalAlpha=1}
 if(k>0){c.globalAlpha=k;rr(c,70,440,940,725,56,'rgba(18,12,54,.62)');const f=eio(pr(t,C.fuse-.1,1.1)),n=t<C.n300+1?300*eo(pr(t,C.n300-.15,.7)):lerp(300,206,eio(pr(t,C.fuse,C.n206-C.fuse+.2)));
  // половинки костей сходятся попарно
  for(let i=0;i<15;i++){const x=190+(i%5)*175,y=690+(i/5|0)*160,r=(rnd(i)-.5)*1.1,pop1=back(pr(t,C.born+i*.05,.35));if(pop1<=0)continue;const g=lerp(48,0,f),wob=Math.sin(t*4+i)*4*(1-f);at(c,x,y+wob,pop1,r,()=>{if(f>=1){bone(c,0,0,100,0);glow(c,0,0,90,'rgba(255,230,120,.8)',Math.max(0,1-(t-C.fuse-1)*1.6))}else{bone(c,-28-g*.5,0,34,(1-f)*.5);bone(c,28+g*.5,0,34,-(1-f)*.5)}})}
  txt(c,t<C.fuse?'NEWBORN':t<C.n206-.1?'GROWING UP…':'ADULT',330,535,54,'#d9ccff',{sw:0,max:420});if(n>1)txt(c,(t<C.fuse?'≤ ':'')+Math.round(n),760,535,120,'#ffd83d',{max:400,k:1+.12*Math.sin(Math.PI*pr(t,C.n206-.1,.4))});c.globalAlpha=1}},
function(c,t){const C=TL.cues,k=eio(pr(t,C.day-.15,.55)),ev=eio(pr(t,C.eve-.4,.8)),nt=eio(pr(t,C.night-.3,.7)); // рост
 c.fillStyle=grad(c,0,1500,'#4fb7f0','#bfe9ff','#ffeeb0');c.fillRect(0,0,W,H);c.globalAlpha=ev;c.fillStyle=grad(c,0,1500,'#3d2a78','#d1557a','#ffab5e');c.fillRect(0,0,W,H);c.globalAlpha=nt;c.fillStyle=grad(c,0,1500,'#060a28','#15225c','#33407f');c.fillRect(0,0,W,H);if(nt>0)stars(c,t,120,1100,60);c.globalAlpha=1;
 const sx=lerp(200,880,ev),sy=lerp(560,900,ev)+nt*500;glow(c,sx,sy,330,'rgba(255,200,90,.55)');circ(c,sx,sy,78,ev>.5?'#ff9a4d':'#fff0a8');if(nt>0){const my=lerp(900,540,nt);glow(c,880,my,220,'rgba(200,210,255,.5)',nt);circ(c,880,my,64*nt,'#f4f1d8')}
 P(c,'M0 1920 V1190 Q300 1130 560 1180 T1080 1160 V1920Z',nt>.5?'#1b3a35':'#6fae55');P(c,'M0 1920 V1290 Q400 1240 1080 1300 V1920Z',nt>.5?'#10241f':'#3f7f3e');
 const sq=eio(pr(t,C.sq,C.lose-C.sq+.2))*(1-eio(pr(t,C.night,.8))),gx=lerp(540,330,k),stretch=1-sq*.055+(t<C.day?.05*Math.exp(-Math.max(0,t-C.tall)*3)*Math.sin((t-C.tall)*22)*(t>C.tall?1:0):0),z=.94;
 // ростомер
 at(c,gx-235,1190,1,0,()=>{rr(c,-24,-790,48,790,10,'#fff');for(let i=0;i<27;i++)line(c,[[-20,-i*29-10],[i%5?-4:12,-i*29-10]],4,'#c2413a')});
 at(c,gx,1190,1,0,()=>{ell(c,0,0,150,20,'rgba(0,0,0,.25)');c.save();c.scale(z,z*stretch);guy(c,t,{arm:t<C.day?eo(pr(t,C.tall-.2,.4))*1.1:0,sad:sq>.5,sleepy:nt>.5});c.restore();const y=-782*z*stretch-4;line(c,[[-240,y],[110,y]],9,'#ff3d5a');if(sq>.02||k>0){c.setLineDash([14,14]);line(c,[[-240,-782*z-4],[110,-782*z-4]],5,'rgba(255,255,255,.95)');c.setLineDash([])}});
 if(t<C.day+.2)chip(c,'MORNING',800,1010,56,back(pr(t,C.tall,.35))*(1-k),'#ffd83d');
 if(k>0){c.globalAlpha=k;rr(c,590,450,410,710,50,'rgba(16,18,52,.86)');let y=510;const dh=lerp(46,20,sq);for(let i=0;i<6;i++){at(c,795,y+26,1,0,()=>{rr(c,-74,-26,148,52,16,'#fff3dc');rr(c,-116,-10,46,22,10,'#e7d5b4');rr(c,70,-10,46,22,10,'#e7d5b4')});y+=54;if(i<5){rr(c,795-82-sq*14,y,164+sq*28,dh,dh/2,'#4fc3ff');y+=dh+2}}
  if(sq>.05&&t<C.night)for(const s of[-1,1])at(c,795+s*150,560+Math.sin(t*9)*10,1,0,()=>P(c,'M0 -44 V36 M-22 12 L0 40 L22 12',null,'#ff5a6e',13));txt(c,'spinal discs (exaggerated)',795,1118,36,'#8edbff',{sw:0,max:360});c.globalAlpha=1;
  chip(c,'≈ −1 cm',330,1110,60,back(pr(t,C.lose-.1,.4))*(1-pr(t,C.night-.15,.2)),'#ff5a6e','#fff');chip(c,'+1 cm',330,1110,60,back(pr(t,C.night+.35,.4)),'#7dff9a')}},
function(c,t){const C=TL.cues,k=eio(pr(t,C.cor-.35,.6)); // глаз
 c.fillStyle=grad(c,0,H,'#0b6e8f','#19b0b8','#8fe8d0','#0c4a63');c.fillRect(0,0,W,H);for(let i=0;i<18;i++){c.globalAlpha=.10;circ(c,rnd(i)*W,(rnd(i+30)*1920-t*30+1920)%1920,40+rnd(i+5)*90,'#fff')}c.globalAlpha=1;
 const look=Math.sin(t*1.4)*34,op=back(pr(t,C.eye-.45,.55));
 if(k<1&&op>0){c.save();c.globalAlpha=1-k;c.translate(540,790);c.scale(1,cl(op*(((t-C.eye)%2.2>2.05)?.12:1),.02,1.1));
  const lid='M-430 0 C-260 -270 260 -270 430 0 C260 250 -260 250 -430 0Z';P(c,lid,'#fffaf4');c.save();c.clip(new Path2D(lid));for(let i=0;i<16;i++){const s=i%2?1:-1,y=(rnd(i)-.5)*260;P(c,`M${s*430} ${y} q${-s*60} ${20*(rnd(i+3)-.5)} ${-s*100} ${40*(rnd(i+8)-.5)} t${-s*80} ${30*(rnd(i+4)-.5)} m${s*70} 0 l${-s*50} -26`,null,'rgba(220,50,60,.65)',5)}
  circ(c,look,0,176,'#15607a');circ(c,look,0,166,rad(c,look,0,170,'#0c2b45','#2fb6d8','#1c7fae','#0f4a6e'));for(let i=0;i<40;i++){const a=i/40*TAU;line(c,[[look+Math.cos(a)*82,Math.sin(a)*82],[look+Math.cos(a)*150,Math.sin(a)*150]],4,'rgba(190,240,255,.35)')}circ(c,look,0,74+Math.sin(t*2)*6,'#05080f');circ(c,look-56,-60,30,'rgba(255,255,255,.92)');circ(c,look+52,56,13,'rgba(255,255,255,.6)');c.restore();P(c,lid,null,'#0a2f44',18);
  for(let i=-4;i<5;i++)P(c,`M${i*88} ${-196+Math.abs(i)*Math.abs(i)*9} q${i*8} -40 ${i*20} -66`,null,'#0a2f44',14);
  const rg=back(pr(t,C.no-.1,.4));if(rg>0){c.strokeStyle='#ffd83d';c.lineWidth=14;c.setLineDash([30,18]);c.lineDashOffset=-t*60;c.beginPath();c.arc(look,0,194*rg,0,TAU);c.stroke();c.setLineDash([])}c.restore();
  chip(c,'0 blood vessels here',540,1120,54,back(pr(t,C.no,.35))*(1-k),'#ffd83d')}
 if(k>0){c.save();c.globalAlpha=k;const x=400,y=800,R=255; // вид сбоку, роговица справа
  P(c,`M${x-R+20} ${y+30} C40 ${y+60} 20 ${y+90} -40 ${y+100}`,null,'#ffcf9a',64);circ(c,x,y,R+14,'#0a2f44');circ(c,x,y,R,'#fffaf4');circ(c,x,y,R-26,'#ffe3dd');
  c.save();c.beginPath();c.arc(x,y,R-6,0,TAU);c.clip();for(let i=0;i<13;i++){const a=Math.PI*(.55+i*.075);const px=x+Math.cos(a)*R,py=y+Math.sin(a)*R;P(c,`M${px} ${py} q${-Math.cos(a)*50+18} ${-Math.sin(a)*50} ${-Math.cos(a)*86} ${-Math.sin(a)*86-14} m0 0 l${22} ${-24}`,null,'rgba(214,48,62,.75)',7)}c.restore();
  ell(c,x+182,y,38,92,'rgba(150,215,255,.85)');P(c,`M${x+214} ${y-150} L${x+206} ${y-62} M${x+214} ${y+150} L${x+206} ${y+62}`,null,'#1c7fae',24);
  const cg=pr(t,C.cor-.05,.4),pu=.6+.4*Math.sin(t*6);const cor=`M${x+196} ${y-168} C${x+356} ${y-130} ${x+356} ${y+130} ${x+196} ${y+168}`;c.save();c.shadowColor='#7df3ff';c.shadowBlur=50*cg*pu;P(c,cor,'rgba(180,245,255,.38)','#0a2f44',40);P(c,cor,null,'#9ff6ff',26);c.restore();
  chip(c,'CORNEA',560,480,60,back(pr(t,C.cor,.35)),'#9ff6ff');if(cg>0)line(c,[[640,540],[x+306,y-96]],8,'#fff');
  const ox=pr(t,C.oxy-.35,.4);if(ox>0){for(let i=0;i<13;i++){const q=(t*(.5+rnd(i)*.2)+rnd(i+5))%1,yy=y+(rnd(i+11)-.5)*330*(1-q*.35),xx=lerp(1130,x+300,q);c.globalAlpha=k*ox*Math.min(1,q*5,(1-q)*6);circ(c,xx,yy,32,'#fff');circ(c,xx,yy,28,'#ff6b6b');txt(c,'O₂',xx,yy+2,27,'#fff',{sw:0})}c.globalAlpha=k}
  chip(c,'oxygen from the air',540,1120,54,back(pr(t,C.oxy,.35)),'#fff');c.restore()}},
function(c,t){const C=TL.cues,k=eio(pr(t,C.cmp-.2,.55)); // бактерии
 c.fillStyle=grad(c,0,H,'#5e1245','#a12262','#e0567a','#3f0d33');c.fillRect(0,0,W,H);for(let i=0;i<22;i++){c.globalAlpha=.16;germ(c,(rnd(i)*1300+t*20*(rnd(i+2)+.4))%1300-100,rnd(i+60)*1920,.7+rnd(i+4)*.9,i,t,0)}c.globalAlpha=1;
 if(k<1){c.globalAlpha=1-k;const g=LAY;g.clearRect(0,0,W,H);g.save();g.globalCompositeOperation='source-over';g.translate(540,1200);g.scale(1.03,1.03);body(g,'#ffd3dd',{arm:.35});g.globalCompositeOperation='source-atop';
  const hf=eo(pr(t,C.half-.5,1.0));for(let i=0;i<330;i++){const x=(rnd(i)-.5)*460,y=-rnd(i+400)*790,r=rnd(i+900);if(r<.5*hf)germ(g,x,y,.42,i,t,0);else cell(g,x,y,.44,i,t)}g.restore();
  c.save();c.shadowColor='rgba(255,255,255,.9)';c.shadowBlur=30;c.drawImage(g.canvas,0,0);c.restore();
  for(let i=0;i<4;i++){const s=back(pr(t,C.half-.2+i*.1,.4));if(s>0)germ(c,[170,915,160,925][i],[620,700,960,1030][i]+Math.sin(t*3+i)*12,1.35*s,i,t)}chip(c,'≈ 50 / 50',540,1130,64,back(pr(t,C.half,.4))*(1-k),'#ffd83d');c.globalAlpha=1}
 if(k>0){c.save();c.globalAlpha=k;rr(c,70,435,940,415,50,'rgba(20,60,40,.62)');rr(c,70,875,940,290,50,'rgba(70,16,50,.72)');
  const n=19*eo(pr(t,C.b38-.05,.9)),m=15*eo(pr(t,C.h30-.05,.8));for(let i=0;i<19;i++){const s=back(cl(n-i));if(s>0)germ(c,150+(i%10)*87,630+(i/10|0)*118,.72*s,i,t)}for(let i=0;i<15;i++){const s=back(cl(m-i));if(s>0)cell(c,150+(i%10)*87,1000+(i/10|0)*88,.9*s,i,t)}
  txt(c,'BACTERIA: ≈ 38 trillion',540,500,50,'#a5ff9c',{sw:0,max:860});txt(c,'YOUR CELLS: ≈ 30 trillion',540,925,50,'#ffc0d0',{sw:0,max:860});txt(c,'1 icon = 2 trillion',540,815,32,'#fff',{sw:0,a:.8,w:800});c.restore()}},
function(c,t){const C=TL.cues,L=t-RSC[5];c.fillStyle=grad(c,0,H,'#1a1a6e','#6a2bd9','#ff4f8b','#ffb13d');c.fillRect(0,0,W,H);
 for(let i=0;i<14;i++)at(c,540,800,1,i/14*TAU+t*.12,()=>P(c,'M0 0 L-120 -1500 L120 -1500Z','rgba(255,255,255,.06)'));
 for(let i=0;i<24;i++){const y=1920-((t*(110+rnd(i)*120)+rnd(i+5)*2000)%2050);at(c,rnd(i+50)*W,y,.5+rnd(i),Math.sin(t*2+i)*.3,()=>{c.globalAlpha=.28;if(i%2)P(c,'M0 26 C-50 -8 -28 -40 0 -16 C28 -40 50 -8 0 26Z','#fff');else txt(c,'!',0,0,60,'#fff',{sw:0})})}c.globalAlpha=1;
 const lab=['Glow','Bones','Height','Cornea','Bacteria'],bg=['#070b20','#6a4bd0','#bfe9ff','#19b0b8','#a12262'],pos=[[230,640],[540,640],[850,640],[385,945],[695,945]];
 pos.forEach(([x,y],i)=>{const p=back(pr(L,.25+i*.13,.45));if(p<=0)return;const hl=L>1.2?Math.max(0,Math.sin((L-1.2-i*.35)*TAU/1.75))**6:0;
  at(c,x,y+Math.sin(t*2.4+i)*7,p*(1+.07*hl),Math.sin(t*1.5+i*2)*.02,()=>{c.shadowColor='rgba(20,0,60,.45)';c.shadowBlur=36;c.shadowOffsetY=12;rr(c,-138,-138,276,276,46,'#fff');c.shadowColor='transparent';c.save();c.beginPath();c.roundRect(-126,-126,252,252,36);c.clip();c.fillStyle=bg[i];c.fillRect(-126,-126,252,252);
   if(i==0){glow(c,0,-20,150,'rgba(120,255,150,.8)');at(c,0,150,.32,0,()=>body(c,'#b9ffb0',{arm:.6}))}if(i==1)at(c,0,232,.42,0,()=>skeleton(c,t));if(i==2){at(c,-14,72,.24,0,()=>guy(c,t));P(c,'M66 -108 V62 M46 -88 L66 -110 L86 -88 M46 42 L66 64 L86 42',null,'#ff3d5a',11)}
   if(i==3){ell(c,0,-26,104,62,'#fffaf4');circ(c,0,-26,50,'#2388b8');circ(c,0,-26,23,'#05080f');circ(c,-16,-42,10,'#fff')}if(i==4){germ(c,-34,-62,.95,0,t);cell(c,58,-20,1.05,1,t);germ(c,-30,26,.85,1,t)}
   c.fillStyle='rgba(10,8,34,.72)';c.fillRect(-126,74,252,54);c.restore();txt(c,lab[i],0,101,34,'#fff',{sw:0,max:236});circ(c,-112,-112,40,'#ffd83d');txt(c,String(i+1),-112,-110,48,'#14162e',{sw:0})})});
 const b=back(pr(t,C.tell-.1,.45));at(c,500,1500,b*(1+.03*Math.sin(t*8)),0,()=>{c.shadowColor='rgba(20,0,60,.4)';c.shadowBlur=30;P(c,'M-330 -75 h660 q50 0 50 50 v50 q0 50 -50 50 h-560 l-70 62 l12 -62 h-42 q-50 0 -50 -50 v-50 q0 -50 50 -50Z','#fff');c.shadowColor='transparent';const s='The wildest one is #…',n=Math.floor(cl((t-C.tell-.4)/1.2)*s.length);txt(c,s.slice(0,n)+((t*2.5%1)<.5?'|':''),-335,2,48,'#14162e',{sw:0,al:'left',max:680})})}
];
