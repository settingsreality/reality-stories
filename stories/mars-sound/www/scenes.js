// ===================== Two Speeds of Sound, scene by scene (v2 vertical explainer) =====================
const T=i=>TL.lines[i].start,E=i=>TL.lines[i].end,W=(i,k)=>lerp(T(i),E(i),k);
const nw=s=>s.replace(/[^A-Za-z0-9']/g,'').toLowerCase();
const wi=(i,s,n=0)=>{const w=TL.lines[i].words||[];let c=0;for(const x of w){if(nw(x.w)===nw(s)){if(c===n)return x.start;c++;}}return W(i,.5);};
const ap=(t,a,d=.35)=>ss(seg(t,a,a+d));
const vcam=(x,y,z)=>({x,y,z});
// a race of two wave packets left->right at speeds vh (high) and vl (low), starting t0
function race(t,t0,y1,y2,vh,vl,o={}){const x0=o.x0??120,xm=o.xm??960;const k=Math.max(0,t-t0);
  wavePacket(x0,Math.min(xm,x0+k*vh),y1,40,46,U.hi,t);wavePacket(x0,Math.min(xm,x0+k*vl),y2,60,120,U.lo,t);
  T2(o.lh||'HIGH NOTE',x0,y1-80,30,U.hi,{align:'left',w:900});T2(o.ll||'LOW NOTE',x0,y2-95,30,U.lo,{align:'left',w:900});}
// cold open: two astronauts on Mars; my shout splits into a fast blue (high) and slower orange (low) wave
function c1(t){const k=seg(t,0,E(0)+.4),tw=wi(0,'two'),fs=wi(0,'faster');
  vl(vcam(540,lerp(1080,1020,k),lerp(1.12,1.0,k)),1,()=>{mars(t);
    astro({x:230,y:1640,h:560,brow:'angry',mouth:'open',look:{x:1,y:0},face:.3,armR:[2.3,.5]});astro({x:900,y:1600,h:460,brow:'worried',mouth:'o',look:{x:-1,y:0},face:-.3,hatCol:'#5b8cff'});
    rings(330,1150,t,-.6,{v:330,lam:50,col:U.hi,arc:[-.6,.6],max:620,w:7});rings(330,1150,t,-.6,{v:300,lam:110,col:U.lo,arc:[-.45,.45],max:560,w:10});});
  popT('2 SPEEDS',540,560,150,U.y,t,Math.min(tw-.05,.15));
  const a=ap(t,fs-.05);if(a>0){chip('HIGH = FASTER',540,760,{size:40,a,bg:'rgba(95,216,255,.95)',col:'#061018'});}}
// Perseverance landed with microphones
function c2(t){const k=seg(t,T(1),E(1)+.4),mc=wi(1,'microphones');
  vl(vcam(lerp(520,460,k),lerp(1000,900,k),lerp(1.0,1.25,k)),1,()=>{mars(t);rover(600,1500,1.4,t,{mic:ap(t,mc-.1)});});
  chip('PERSEVERANCE · LANDED FEB 2021',540,380,{size:34,a:ap(t,T(1)+.3)});
  const a=ap(t,mc-.05);if(a>0){arrow(330,640,250,800,10,U.grn,a);chip('MICROPHONE',400,600,{size:38,a,bg:U.grn,col:'#04140b'});}}
// Earth: 343 m/s for every pitch
function c3(t){const k=seg(t,T(2),E(2)+.3),n=wi(2,'343'),hl=wi(2,'high');
  vl(vcam(540,lerp(980,960,k),lerp(1.04,1.0,k)),1,()=>{space(t,{c0:'#061024',c1:'#0d2340'});});
  T2('EARTH',540,420,70,U.cy,{w:900});popT('343 m/s',540,560,110,U.y,t,n-.05);
  race(t,T(2)+.6,950,1300,343*1.4,343*1.4);
  const a=ap(t,wi(2,'same')-.05);if(a>0)chip('SAME SPEED',540,1560,{size:44,a,bg:U.y,col:'#14110a'});}
// Mars: Ingenuity hums at 84 Hz; low sound at 240 m/s
function c4(t){const k=seg(t,T(3),E(3)+.3),hz=wi(3,'84'),sp=wi(3,'240');
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.06,k)),1,()=>{mars(t);heli(700,820+Math.sin(t*2)*10,1.2,t);rover(300,1560,.8,t,{mic:1,flip:true});
    rings(700,820,t,T(3)+.5,{v:280,lam:120,col:U.lo,max:900,w:10});});
  const a=ap(t,hz-.05);if(a>0)chip('INGENUITY · 84 Hz HUM',540,420,{size:38,a,bg:U.lo,col:'#1a0a04'});
  popT('LOW: 240 m/s',540,1760,96,U.lo,t,sp-.05);}
// laser zap, high clack at 250
function c5(t){const k=seg(t,T(4),E(4)+.3),zp=wi(4,'zapped'),cl=wi(4,'clack'),n=wi(4,'250');
  vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.05,k)),1,()=>{mars(t);ell(220,1450,150,90,0,'#5a2a18');ell(200,1420,120,70,0,'#7a3a22');
    rover(720,1560,1.0,t,{laser:t>zp&&t<cl+.3?1:0,lx:-300,ly:-110});
    if(t>cl-.1){rings(220,1420,t,cl-.1,{v:500,lam:40,col:U.hi,max:900,w:6});}});
  popT('CLACK!',300,1180,100,U.hi,t,cl-.05);popT('HIGH: 250 m/s',540,1760,96,U.hi,t,n-.05);}
// dividing line ~240 Hz, a little below middle C
function c6(t){const k=seg(t,T(5),E(5)+.3),hz=wi(5,'240'),mc=wi(5,'middle');
  vl(vcam(540,960,lerp(1.0,1.04,k)),1,()=>{space(t);});
  piano(90,1040,900,320,{mark:t>mc?7:null});
  // marker just left of middle C (key 7 = C4); 240 Hz sits a bit below 261.6
  const kw=900/22,mx=90+7*kw-kw*.6;const a=ap(t,hz-.05);if(a>0){line(mx,880,mx,1420,8,U.y);T2('240 Hz',mx,830,70,U.y,{w:900,a});
    T2('◀ SLOWER',mx-30,1500,40,U.lo,{w:900,align:'right',a});T2('FASTER ▶',mx+30,1500,40,U.hi,{w:900,align:'left',a});}
  const b=ap(t,mc-.05);if(b>0){chip('MIDDLE C · 262 Hz',90+7.5*kw,1640,{size:34,a:b});}}
// thin air, mostly CO2
function c7(t){const k=seg(t,T(6),E(6)+.3),th=wi(6,'160'),cd=wi(6,'carbon');
  vl(vcam(540,960,lerp(1.0,1.03,k)),1,()=>{space(t);});
  T2('EARTH AIR',290,520,40,U.cy,{w:900});T2('MARS AIR',790,520,40,U.or,{w:900});
  airBox(60,580,460,760,220,t,{seed:4,dot:'#9fb6ff',r:7,col:U.cy});airBox(560,580,460,760,t>cd?7:7,t,{seed:6,co2:t>cd-.1,dot:U.or,r:9,s:.55,col:U.or});
  popT('160× THINNER',540,1480,100,U.y,t,th-.05);
  const a=ap(t,cd-.05);if(a>0)chip('~95% CARBON DIOXIDE',790,1620,{size:34,a,bg:U.or,col:'#1a0a04'});}
// CO2 reacts differently to fast vs slow vibrations: high notes slip through
function c8(t){const k=seg(t,T(7),E(7)+.3),sl=wi(7,'slip');
  vl(vcam(540,960,lerp(1.0,1.04,k)),1,()=>{space(t);});
  co2(540,560,2.2,Math.sin(t*1.2)*.2,Math.sin(t*20)*8);T2('CO₂',540,720,48,U.ink,{w:900});
  const t0=T(7)+.8;race(t,t0,950,1250,520,470,{lh:'FAST VIBRATION (HIGH)',ll:'SLOW VIBRATION (LOW)'});
  popT('HIGH NOTES SLIP THROUGH',540,1800,66,U.y,t,sl-.05);}
// Mars is quiet: they thought the mic was broken
function c9(t){const k=seg(t,T(8),E(8)+.3),q=wi(8,'quiet'),br=wi(8,'broken');
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.05,k)),1,()=>{space(t);me2({x:780,y:1820,h:620,brow:t>br-.3?'worried':'flat',mouth:t>br?'o':'flat',look:{x:-.8,y:-.4},armL:[2.4,.3]});});
  scope(80,520,920,360,t,{fn:(x,tt)=>Math.sin(x*60+tt*20)*.04*(1+Math.sin(x*7))});
  T2('MARS MICROPHONE',540,480,34,U.dim,{w:900});popT('SO QUIET',540,1000,110,U.y,t,q-.05);
  const a=ap(t,br-.05);if(a>0)chip('BROKEN?',330,1250,{size:60,a,bg:U.red});}
// 65 m on Earth vs 8 m on Mars
function c10(t){const k=seg(t,T(9),E(9)+.3),e=wi(9,'65'),m=wi(9,'8');
  vl(vcam(540,960,lerp(1.0,1.03,k)),1,()=>{space(t);});
  const ke=ss(seg(t,e-.4,e+.4)),km=ss(seg(t,m-.3,m+.3));
  bar(90,700,900,60,ke,U.cy,'EARTH: A SOUND CARRIES','65 m');bar(90,1000,900,60,km*8/65,U.or,'MARS: FADES OUT AT','8 m');
  me2({x:200,y:1700,h:440,brow:'flat',mouth:'open',look:{x:1,y:0},face:.3});astro({x:200+ (8/65)*800+120,y:1700,h:440,brow:'flat',mouth:'smile',look:{x:-1,y:0},face:-.3});
  line(300,1760,1000,1760,4,'rgba(255,255,255,.3)');T2('8 m',380,1810,32,U.or,{w:900});
  popT('8 m',780,1300,140,U.or,t,m-.05);}
// by then, the high-pitched sounds are gone completely
function c11(t){const k=seg(t,T(10),E(10)+.3),gn=wi(10,'gone');const f=ap(t,gn-.4,.9);
  vl(vcam(540,960,lerp(1.0,1.04,k)),1,()=>{space(t);});
  T2('WHAT REACHES 8 m',540,480,44,U.dim,{w:900});
  for(let i=0;i<12;i++){const hi=i>=5;const h=(hi?(1-f)*(240-i*10):260-i*12)*(.8+.2*Math.sin(t*3+i));const x=110+i*74;fillRR(x,1300-h*2,56,h*2,10,hi?U.hi:U.lo);}
  T2('LOW',260,1370,36,U.lo,{w:900});T2('HIGH',780,1370,36,U.hi,{w:900});
  popT('HIGHS: GONE',540,1560,100,U.red,t,gn-.05);}
// a friend shouting across a parking lot: nothing
function c12(t){const k=seg(t,T(11),E(11)+.3),nt=wi(11,'nothing');
  vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.06,k)),1,()=>{mars(t);for(let i=0;i<5;i++)line(100+i*220,1300,40+i*260,1900,6,'rgba(255,240,220,.35)');
    astro({x:820,y:1300,h:260,brow:'angry',mouth:'open',look:{x:-1,y:0},face:-.3,armR:[2.4,.6],hatCol:'#5b8cff'});
    rings(800,1110,t,T(11)+.2,{v:220,lam:60,col:U.lo,max:260,w:6,arc:[Math.PI-.7,Math.PI+.7]});
    astro({x:250,y:1800,h:560,brow:'worried',mouth:'flat',look:{x:1,y:-.3},face:.3});});
  chip('~50 m AWAY',820,880,{size:34,a:ap(t,T(11)+.4)});popT('NOTHING.',540,560,130,U.y,t,nt-.05);}
// up close: muffled; low part arrives a hair behind the high part (~1 ms at 8 m)
function c13(t){const k=seg(t,T(12),E(12)+.3),hb=wi(12,'hair');
  vl(vcam(540,960,lerp(1.0,1.03,k)),1,()=>{mars(t);ctx.fillStyle='rgba(5,7,15,.55)';ctx.fillRect(-300,-300,1680,2600);
    astro({x:230,y:1820,h:520,brow:'flat',mouth:'open',look:{x:1,y:0},face:.3,armR:[2.0,.4]});astro({x:860,y:1820,h:520,brow:'worried',mouth:'flat',look:{x:-1,y:0},face:-.3,hatCol:'#5b8cff'});});
  const d=ap(t,hb-.3,.8);
  scope(80,520,920,250,t,{col:U.hi,fn:(x)=>{const s=x-.18;return s>0?Math.sin(s*120)*.5*Math.exp(-s*3):0;}});
  scope(80,800,920,250,t,{col:U.lo,fn:(x)=>{const s=x-.18-.12*d;return s>0?Math.sin(s*40)*.8*Math.exp(-s*3):0;}});
  T2('HIGH PART',110,550,28,U.hi,{w:900,align:'left'});T2('LOW PART',110,830,28,U.lo,{w:900,align:'left'});
  if(d>0){arrow(250,1100,250+110*d,1100,8,U.y,d);T2('≈1 ms LATER at 8 m',540,1160,40,U.y,{w:900,a:d});}}
// end: a speaker on Mars playing a song, notes split blue and orange
function c14(t){const k=seg(t,T(13),TL.total);
  vl(vcam(540,lerp(1000,1040,k),lerp(1.0,1.06,k)),1,()=>{mars(t);fillRR(440,1260,200,300,24,'#2a2d36');circ(540,1350,60,'#14161c');circ(540,1480,40,'#14161c');circ(540,1350,24,'#3a3d46');
    for(let i=0;i<6;i++){const ph=(t*.5+i/6)%1;T2('♪',540+(i%2?1:-1)*(60+ph*360),1300-ph*500,70,i%2?U.hi:U.lo,{w:900,a:1-ph});}
    astro({x:200,y:1820,h:480,brow:'flat',mouth:'smile',look:{x:1,y:-.3},face:.3});});}
const SCENES={c1,c2,c3,c4,c5,c6,c7,c8,c9,c10,c11,c12,c13,c14};
const FADES={};
const CAPY={c1:.2,c2:.62,c3:.85,c4:.62,c5:.46,c6:.3,c7:.88,c8:.77,c9:.68,c10:.12,c11:.12,c12:.47,c13:.15,c14:.2};
const END_AT=null;
function hud(t){const sc=sceneAt(t).id;const chips=[];
  const pl=sc==='c3'?'EARTH':['c6','c8','c11'].includes(sc)?'MARS':(sc==='c7'||sc==='c10')?'EARTH vs MARS':'MARS';chips.push({k:'PLANET',v:pl});
  const sp={c1:'240 / 250',c3:'343',c4:'240',c5:'250',c6:'240 | 250',c8:'240 | 250',c13:'240 | 250',c14:'240 | 250'}[sc];if(sp)chips.push({k:'SOUND m/s',v:sp,hot:sc!=='c3'});
  const hz={c4:'84 Hz',c5:'> 2,000 Hz',c6:'240 Hz',c11:'> 240 Hz',c13:'≈1 ms'}[sc];if(hz)chips.push({k:sc==='c13'?'DELAY':'PITCH',v:hz});
  const dist={c10:'8 m',c11:'8 m',c12:'~50 m',c13:'8 m'}[sc];if(dist)chips.push({k:'DISTANCE',v:dist,hot:sc==='c12'});
  return{chips,tag:sc==='c1'?'REAL PHYSICS':sc==='c2'?'NASA · 2021':sc==='c9'?'NATURE · 2022':'REAL PHYSICS'};}
