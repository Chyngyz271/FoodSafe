/* eslint-disable */
const W=1080,H=1920,TAU=Math.PI*2;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,k)=>a+(b-a)*k;
const pr=(t,a,d)=>cl((t-a)/d), eo=k=>1-Math.pow(1-k,3), eio=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
const back=k=>k<=0?0:k>=1?1:1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2);
const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
const fmt=n=>Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g,'\u00a0');
function grad(c,y0,y1,...st){const g=c.createLinearGradient(0,y0,0,y1);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
function rad(c,x,y,r,...st){const g=c.createRadialGradient(x,y,0,x,y,r);st.forEach((s,i)=>g.addColorStop(i/(st.length-1),s));return g}
function glow(c,x,y,r,col,a=1){c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.fillStyle=rad(c,x,y,r,col,'rgba(0,0,0,0)');c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function at(c,x,y,s,r,f){c.save();c.translate(x,y);c.rotate(r||0);c.scale(s,s);f();c.restore()}
function P(c,d,f,s,w){const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.stroke(p)}}
function circ(c,x,y,r,f){c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=f;c.fill()}
function ell(c,x,y,a,b,f,r=0){c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);c.fillStyle=f;c.fill()}
function rr(c,x,y,w,h,r,f){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill()}
/* текст с обводкой, автоматически ужимается до max */
/* перевод надписей в кадре */
const EN={'Солнце':'Sun','Молния':'Lightning','Вокруг оси':'Spin','Вокруг Солнца':'Orbit around the Sun','СУТКИ > ГОД':'DAY > YEAR','жёсткие участки':'stiff sections','мягкие участки':'soft sections','Акулы':'Sharks','Клеопатра':'Cleopatra','Венера':'Venus','Вомбат':'Wombat','Больше всего: факт №…':'Definitely fact #…','≈ 5 500 °C':'≈ 10,000 °F'};
const comma=s=>(+s.replace(/\D/g,'')).toString().replace(/\B(?=(\d{3})+$)/g,',');
function tr(s){if(!window.TIMELINE||TIMELINE.lang!=='en'||!/[А-Яа-яё]|°C/.test(s))return s;const k=s.replace(/\u00a0/g,' ');if(EN[k])return EN[k];
 return k.replace('Акулы:','Sharks:').replace('Деревья:','Trees:').replace('млн лет','M years').replace(/([\d ]+) лет/,(m,n)=>' '+comma(n)+' years').replace(/([\d ]+) (дней|дня|дн\.)/,(m,n)=>comma(n)+' days')
  .replace(/≈ ([\d ]+) °C/,(m,n)=>'≈ '+comma(String(Math.round(+n.replace(/ /g,'')/28*50/100)*100))+' °F').replace(/  +/g,' ')}
function txt(c,s,x,y,size,col='#fff',o={}){s=tr(s);const {max=940,w=900,st='rgba(8,10,30,.85)',sw=.16,al='center',k=1,a=1}=o;
 if(k<=0||a<=0)return;c.save();c.globalAlpha*=a;c.font=`${w} ${size}px M`;const m=c.measureText(s).width;if(m>max)size*=max/m;
 c.font=`${w} ${size}px M`;c.textAlign=al;c.textBaseline='middle';c.translate(x,y);c.scale(k,k);c.lineJoin='round';
 if(sw){c.strokeStyle=st;c.lineWidth=size*sw;c.strokeText(s,0,0)}c.fillStyle=col;c.fillText(s,0,0);c.restore()}
function stars(c,t,n,yMax,seed=0){for(let i=0;i<n;i++){const x=rnd(i+seed)*W,y=rnd(i+seed+500)*yMax,r=.8+rnd(i+900)*2.4;c.globalAlpha=.35+.6*Math.abs(Math.sin(t*(1+rnd(i)*2)+i));circ(c,x,y,r,'#fff')}c.globalAlpha=1}
/* шум для текстур планет */
function vn(x,y){const xi=Math.floor(x),yi=Math.floor(y),f=x-xi,g=y-yi,u=f*f*(3-2*f),v=g*g*(3-2*g),h=(a,b)=>rnd(a*1.37+b*57.3);
 return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v)}
function fbm(x,y){let s=0,a=.5;for(let i=0;i<5;i++){s+=a*vn(x,y);x*=2;y*=2;a*=.5}return s}
const TEX={};
function tex(kind){if(TEX[kind])return TEX[kind];const w=1024,h=512,X=160,F=w+X,d=new Uint8Array(w*h*3),e=new Uint8Array(F*h*3);
 const craters=[...Array(130)].map((_,i)=>[rnd(i+7)*w,40+rnd(i+77)*(h-80),4+Math.pow(rnd(i+177),4)*46]);
 for(let y=0;y<h;y++)for(let x=0;x<F;x++){const u=x/16,v=y/16;let c;
  if(kind==='venus'){const q=fbm(u,v*2),n=fbm(u*.5+q*3.2,v*1.6+q*1.5),k=cl((n-.25)*1.9);
   c=k<.5?[lerp(120,214,k*2),lerp(52,128,k*2),lerp(18,48,k*2)]:[lerp(214,255,k*2-1),lerp(128,226,k*2-1),lerp(48,160,k*2-1)]}
  else if(kind==='saturn'){const b=v/32,w2=Math.sin(b*34+Math.sin(b*13)*2.2)*.5+.5,n=fbm(u*.6,v*3)*.35,k=cl(w2*.6+n);c=[lerp(196,250,k),lerp(150,218,k),lerp(92,160,k)]}
  else if(kind==='earth'){const n=fbm(u*.17+3,v*.17+8)*.75+fbm(u*.7,v*.7)*.25,cd=fbm(u*.5+30,v*.9+40),lat=Math.abs(v/32-.5)*2;
   c=n>.5?[lerp(46,120,cl((n-.5)*6)),lerp(140,160,cl((n-.5)*6)),lerp(62,80,cl((n-.5)*6))]:[lerp(14,40,cl(n*2)),lerp(70,140,cl(n*2)),lerp(150,205,cl(n*2))];if(lat>.86)c=[235,245,250];const q=cl((cd-.55)*5)*.85;c=c.map(z=>lerp(z,255,q))}
  else{let k=.62+.5*(fbm(u,v)-.5);const m=fbm(u*.25+9,v*.25+3);if(m>.5)k-=cl((m-.5)*5)*.24;
   for(const [cx,cy,r] of craters){const dx=x-cx,dy=y-cy;if(Math.abs(dx)<r*1.3&&Math.abs(dy)<r*1.3){const q=Math.hypot(dx,dy)/r;if(q<1)k-=.1*(1-q*q)-(dx/r)*.12;else if(q<1.25)k+=.12*(1.25-q)*4}}
   k=cl(k)*255;c=[k,k*.98,k*.93]}
  const i=(y*F+x)*3;e[i]=c[0];e[i+1]=c[1];e[i+2]=c[2]}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++)for(let q=0;q<3;q++){const k=x<X?x/X:1,a=e[(y*F+x)*3+q];d[(y*w+x)*3+q]=k<1?lerp(e[(y*F+x+w)*3+q],a,k):a}
 return TEX[kind]={d,w,h}}
const SB={};
function sphere(c,kind,x,y,R,rot,lx=-.55,ly=-.45){const n=Math.min(620,Math.ceil(R*2)),cv=SB[n]||(SB[n]=new OffscreenCanvas(n,n)),g=cv.getContext('2d'),im=g.createImageData(n,n),{d,w,h}=tex(kind);
 const lz=Math.sqrt(Math.max(.05,1-lx*lx-ly*ly));
 for(let j=0;j<n;j++){const py=(j+.5)/n*2-1;for(let i=0;i<n;i++){const px=(i+.5)/n*2-1,q=px*px+py*py;if(q>=1)continue;const z=Math.sqrt(1-q);
  let u=((Math.atan2(px,z)+rot)/TAU%1+1)%1*w,v=Math.acos(-py)/Math.PI;v=(1-v)*0+v*(h-1);
  const k=((v|0)*w+(u|0))*3,o=(j*n+i)*4,s=.1+1.05*Math.max(0,px*lx+py*ly+z*lz);
  im.data[o]=d[k]*s;im.data[o+1]=d[k+1]*s;im.data[o+2]=d[k+2]*s;im.data[o+3]=255*cl((1-Math.sqrt(q))*n/2)}}
 g.putImageData(im,0,0);c.drawImage(cv,x-R,y-R,2*R,2*R)}
function chip(c,s,x,y,size,k,bg='#fff',fg='#14162e',max=880){if(k<=0)return;s=tr(s);c.save();c.font=`900 ${size}px M`;const w=Math.min(max,c.measureText(s).width)+size*1.1;c.translate(x,y);c.scale(k,k);c.shadowColor='rgba(0,0,0,.4)';c.shadowBlur=24;c.shadowOffsetY=8;rr(c,-w/2,-size*.85,w,size*1.7,size*.85,bg);c.shadowColor='transparent';txt(c,s,0,size*.04,size,fg,{sw:0,max});c.restore()}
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
