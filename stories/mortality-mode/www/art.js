// ===================== Mortality Mode: places and things (v2, 1080x1920) =====================
const M={red:'#ff3b30',y:'#ffc93c',grn:'#5cf2a2',lamp:'255,190,110',log:'#5a3a24',logD:'#3e2716',dusk0:'#1a1430',dusk1:'#5a3050',dusk2:'#d0704a'};
function me(o){toon(Object.assign({jacket:'#4a6a3a',pants:'#2a2a24',hat:'beanie',hatCol:'#f0683f',skin:'#e9b896',browCol:'#4a2e1f',stripe:false,tag:'TECH\n8'},o));}
function T2(s,x,y,size,col='#e9edf5',o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.font=`${o.w||800} ${size}px ${o.f||'MS'}`;ctx.fillStyle=col;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle='rgba(5,6,10,.9)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillText(s,x,y);ctx.restore();}
function chip(s,x,y,o={}){if((o.a??1)<=0)return;label(s,x,y,Object.assign({font:`800 ${o.size||32}px MS`,h:(o.size||32)*1.8,bg:o.bg||'rgba(12,16,28,.92)',col:o.col||'#e9edf5'},o));}
function popT(s,x,y,size,col,t,t0,o={}){const q=ss(seg(t,t0,t0+.25));if(q<=0)return;ctx.save();ctx.translate(x,y);const k=1.4-.4*q;ctx.scale(k,k);T2(s,0,0,size,col,{w:900,stroke:12,a:q*(o.a??1)});ctx.restore();}
// beep phase: 1 at each pulse, decays. rate = pulses per second
function pulse(t,rate){const p=fract(t*rate);return Math.exp(-p*14);}
// ---------- the receiver (handheld, VHF) ----------
// o.ch '07', o.name, o.rate (pulses/s), o.bars 0..1, o.mode 'MOVING'|'MORTALITY', o.hot, o.lid (draw rules lid open)
function receiver(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(o.rot||0);
  fillRR(-230,-150,460,300,26,'#2a2c30');fillRR(-215,-135,430,270,20,'#35383e');
  const p=pulse(t,o.rate??.7)*(o.on??1);fillRR(-190,-115,250,175,10,o.hot?'#2a0e0c':'#0c2216');glow(-65,-40,260,o.hot?'rgba(255,70,50,1)':'rgba(80,255,160,1)',.18+.25*p);
  T2('CH '+(o.ch||'07'),-175,-80,40,o.hot?'#ff6a55':M.grn,{w:900,f:'PM',align:'left'});T2(o.name||'WOLF 7',-175,-30,26,o.hot?'#ff9a88':'#9af2c2',{w:800,f:'PM',align:'left'});
  for(let i=0;i<5;i++){const on=(o.bars??.5)*5>i;fillRR(-175+i*26,15-(i+1)*6,18,(i+1)*6,2,on?(o.hot?'#ff6a55':M.grn):'#1c3a28');}
  T2(o.mode||'',-175,44,20,o.hot?'#ff6a55':'#9af2c2',{w:900,f:'PM',align:'left'});
  circ(140,-50,48,'#1c1d20');circ(140,-50,36,'#45484e');line(140,-50,140+Math.cos(o.knob||-.6)*30,-50+Math.sin(o.knob||-.6)*30,7,'#d8dce4');
  circ(140,60,22,'#1c1d20');circ(-150,90,16,p>.3?(o.hot?'#ff4d3d':M.grn):'#1c3a28');if(p>.3)glow(-150,90,60,o.hot?'rgba(255,70,50,1)':'rgba(80,255,160,1)',.6*p);
  for(let i=0;i<6;i++)line(-100+i*30,80,-100+i*30,115,6,'#1f2024');
  ctx.restore();}
// Yagi antenna held in a hand, pointing angle a (0 = up)
function yagi(x,y,s,a,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);line(0,80,0,-420,12,'#c8ccd4');for(let i=0;i<3;i++)line(-150+i*20,-140-i*120,150-i*20,-140-i*120,9,'#c8ccd4');fillRR(-22,40,44,120,14,'#1c1d20');ctx.restore();}
// ---------- outside: Montana at dusk ----------
const MST=(()=>{const r=rng(9),a=[];for(let i=0;i<90;i++)a.push([r()*1180-50,r()*700,1+r()*2,.2+r()*.6]);return a;})();
function duskSky(y1,k=.5){ctx.fillStyle=vgrad(-100,y1,[[0,'#0a0c1c'],[.55,lerp(0,1,k)>.5?M.dusk1:'#2a2040'],[1,k>.3?M.dusk2:'#4a3040']]);ctx.fillRect(-400,-400,1880,y1+400);for(const[x,y,r,a]of MST)if(y<y1*.6)circ(x,y,r,'#e8eeff',a*(1-k*.6));}
function ridge(y,amp,col,seed){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-400,y+400);for(let x=-400;x<=1480;x+=40)ctx.lineTo(x,y-Math.abs(Math.sin(x*.003+seed))*amp-hash(x+seed)*amp*.15);ctx.lineTo(1480,y+900);ctx.lineTo(-400,y+900);ctx.fill();}
function pines(y,n,h,col,seed){const R=rng(seed);for(let i=0;i<n;i++){const x=R()*1500-200,hh=h*(.6+R()*.6),yy=y+R()*60;poly([x,yy-hh,x-hh*.22,yy,x+hh*.22,yy],col);}}
function landscape(t,o={}){duskSky(1400,o.dusk??.6);if(o.sun!==false)glow(760,1150,500,'rgba(255,150,80,1)',.3);ridge(1150,260,'#3a2a48',1);ridge(1300,200,'#241c34',3);pines(1360,40,180,'#141420',5);ctx.fillStyle='#0e0f16';ctx.fillRect(-400,1420,1880,900);pines(1520,18,360,'#0a0a10',7);}
// a wolf, side view, facing right. collar on the neck
function wolf(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s*(o.face||1),s);const c=o.col||'#5a5f6a',d=shade(c,-.25);
  ell(0,-150,170,70,0,c);for(const lx of[-120,-80,80,120])fillRR(lx-12,-110,24,110,10,lx<0?d:c);
  poly([-160,-170,-300,-230,-170,-120],c);ell(180,-210,70,55,-.2,c);poly([210,-200,300,-180,215,-160],c);poly([150,-250,175,-320,195,-245],d);poly([190,-250,215,-310,225,-235],d);
  circ(215,-215,7,o.eye||'#f4e08a');if(o.eye)glow(215,-215,40,'rgba(255,230,120,1)',.6);
  fillRR(120,-215,40,80,8,'#2a2c30');fillRR(140,-160,50,40,6,'#3a3c42');if(o.blink)circ(165,-140,7,M.grn);
  ctx.restore();}
// the dropped collar on a rock, pulsing
function collar(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const p=pulse(t,o.rate??1.4);
  for(let k=0;k<3;k++){const q=fract(t*(o.rate??1.4)*.5+k/3);ctx.strokeStyle=`rgba(92,242,162,${(1-q)*.5})`;ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,-30,40+q*260,0,7);ctx.stroke();}
  ctx.strokeStyle='#2a2c30';ctx.lineWidth=26;ctx.beginPath();ctx.ellipse(0,-30,110,48,0,0,7);ctx.stroke();fillRR(-50,-20,100,70,10,'#3a3c42');T2(o.lbl||'7',0,16,34,'#c8ccd4',{w:900});
  circ(60,0,10,p>.3?M.grn:'#1c3a28');glow(60,0,60,'rgba(80,255,160,1)',.6*p);ctx.restore();}
// ---------- inside: my cabin, the front door ----------
function cabin(t,o={}){const dk=o.dark??0;ctx.fillStyle=M.logD;ctx.fillRect(-400,-400,1880,2600);for(let i=0;i<30;i++){fillRR(-400,-400+i*80,1880,70,34,i%2?M.log:shade(M.log,-.08));}
  ctx.fillStyle=vgrad(1500,2300,[[0,'#3a2818'],[1,'#1a120a']]);ctx.fillRect(-400,1500,1880,900);
  // door
  const dx=380,dy=480,dw=460,dh=1020;fillRR(dx-30,dy-30,dw+60,dh+30,6,'#2a1a0e');fillRR(dx,dy,dw,dh,4,'#6a4a2a');for(let i=0;i<6;i++)line(dx+i*dw/6+38,dy,dx+i*dw/6+38,dy+dh,4,'#4a3018');
  fillRR(dx+120,dy+120,220,180,6,'#3a5280');glow(dx+230,dy+210,160,'rgba(180,200,255,1)',.25);line(dx+230,dy+120,dx+230,dy+300,6,'#2a1a0e');line(dx+120,dy+210,dx+340,dy+210,6,'#2a1a0e');
  if(o.window)o.window(dx+120,dy+120,220,180);
  fillRR(dx+dw-80,dy+500,40,60,8,'#b89a50');fillRR(dx+20,dy+dh-10,dw-40,14,2,'#05060a');
  if(o.feet){const p=pulse(t,o.rate??1.4);ctx.fillStyle=`rgba(120,255,180,${.35+.5*p})`;ctx.fillRect(dx+20,dy+dh-14,dw-40,16);glow(dx+dw/2,dy+dh,320,'rgba(80,255,160,1)',.25+.35*p);fillRR(dx+120,dy+dh-16,90,20,4,'#000');fillRR(dx+250,dy+dh-16,90,20,4,'#000');}
  if(o.shape){const p=pulse(t,o.rate??1.4);ctx.save();rr(dx+120,dy+120,220,180,6);ctx.clip();ell(dx+235,dy+260,80,110,0,'#020204');poly([dx+175,dy+200,dx+190,dy+130,dx+210,dy+190],'#020204');poly([dx+260,dy+190,dx+280,dy+130,dx+295,dy+200],'#020204');circ(dx+235,dy+290,9,p>.3?M.grn:'#0c3a20');glow(dx+235,dy+290,70,'rgba(80,255,160,1)',.6*p);ctx.restore();}
  // lantern, left
  if(!o.noLamp){line(150,700,150,860,5,'#1a1a1a');fillRR(110,860,80,120,12,'#2a2418');fillRR(122,875,56,90,8,'#ffd890');glow(150,920,700,`rgba(${M.lamp},1)`,.35*(1-dk*.6));}
  if(dk)blackout(.45*dk,'#04050a');
  if(o.me)o.me();
  const vg=ctx.createRadialGradient(540,1000,300,540,1000,1300);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(2,3,8,.6)');ctx.fillStyle=vg;ctx.fillRect(-400,-400,1880,2600);}
// ---------- the rules, handwritten inside the receiver lid ----------
const RULES=[["CHECK EVERY COLLAR","AT DUSK."],["IF A DEAD COLLAR MOVES,","DON'T GO GET IT."],["IF A COLLAR COMES TO YOU,","TURN THE RECEIVER OFF."]];
function rulesCard(t,o={}){const cy=o.cy??800,s=o.s??1;fillAll('#0a0c10');glow(540,1700,700,'rgba(80,255,160,1)',.08);
  ctx.save();ctx.translate(540,cy);ctx.scale(s,s);ctx.rotate(-.02+(o.tilt||0));
  fillRR(-440,-500,880,1000,30,'#2a2c30');fillRR(-400,-460,800,920,8,'#e8e2cc');for(let k=0;k<16;k++)line(-370,-320+k*50,370,-320+k*50,2,'rgba(90,120,170,.14)');
  for(const[x,y]of[[-370,-430],[370,-430],[-370,430],[370,430]])circ(x,y,10,'#8a8a90');
  T2('RULES',-330,-370,80,'#1b1d23',{w:900,align:'left'});line(-330,-325,-60,-332,6,'#1b1d23');
  for(let r=0;r<3;r++){const k=o.reveal?o.reveal[r]:1;if(k<=0)continue;const y0=-230+r*210;ctx.save();ctx.beginPath();ctx.rect(-390,y0-50,780*clamp(k*1.15),200);ctx.clip();
    T2(`${r+1}.`,-340,y0,50,'#1b1d23',{w:900,align:'left'});RULES[r].forEach((s2,j)=>T2(s2,-270,y0+j*56,36,j===1?'#a3261b':'#1b1d23',{w:800,align:'left'}));ctx.restore();
    const c=o.circle?o.circle[r]:0;if(c>0){ctx.strokeStyle='#e0362a';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();ctx.ellipse(10,y0+30,420,110,-.03,-1.4,-1.4+6.6*clamp(c));ctx.stroke();}}
  T2('— Dana',260,390,40,'#3b3d44',{w:800});ctx.restore();}
// ---------- the pulse chart: slow beeps vs double-time ----------
function pulseChart(t,o={}){fillAll('#081210');for(let i=0;i<30;i++){line(i*60-200,-200,i*60-200,2200,2,'rgba(92,242,162,.06)');line(-200,i*80-200,1300,i*80-200,2,'rgba(92,242,162,.06)');}
  const row=(y,rate,lbl,col,a)=>{if(a<=0)return;ctx.save();ctx.globalAlpha=a;T2(lbl,90,y-130,46,col,{w:900,align:'left'});ctx.strokeStyle=col;ctx.lineWidth=7;ctx.beginPath();
    for(let x=80;x<=1000;x+=4){const ph=fract((x-80)/920*rate*4-t*rate*.5);const v=ph<.05?-110*Math.sin(ph/.05*Math.PI):0;x===80?ctx.moveTo(x,y+v):ctx.lineTo(x,y+v);}ctx.stroke();ctx.restore();};
  row(700,2,'MOVING: SLOW BEEPS',M.grn,o.a1??1);row(1200,4,'STILL FOR HOURS: DOUBLE',M.red,o.a2??0);
  if((o.a3??0)>0)T2('= MORTALITY MODE',540,1450,64,M.red,{w:900,a:o.a3});}
// ---------- the topo map with the signal's track ----------
function topo(t,o={}){fillAll('#1a2218');for(let k=0;k<16;k++){ctx.strokeStyle=`rgba(200,190,140,${.10+(k%4===0?.08:0)})`;ctx.lineWidth=k%4===0?4:2;ctx.beginPath();
    for(let a=0;a<=6.3;a+=.1){const r=60+k*70+Math.sin(a*3+k)*30;const x=300+Math.cos(a)*r*1.2,y=1350+Math.sin(a)*r*.8;a===0?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();}
  // ravine, trail, cabin
  ctx.strokeStyle='#0a0f0a';ctx.lineWidth=40;ctx.beginPath();ctx.moveTo(150,1700);ctx.quadraticCurveTo(300,1350,250,1100);ctx.stroke();T2('RAVINE',250,1780,34,'#c8c0a0',{w:900});
  const P=[[260,1360],[420,1200],[380,980],[560,860],[700,700],[760,520]];ctx.setLineDash([18,16]);ctx.strokeStyle='#e8d8a0';ctx.lineWidth=6;ctx.beginPath();P.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();ctx.setLineDash([]);
  fillRR(720,440,90,70,6,'#e8d8a0');poly([710,445,765,400,820,445],'#e8d8a0');T2('MY CABIN',765,370,36,'#fff',{w:900});
  // the moving dot
  const k=clamp(o.k||0),f=k*(P.length-1),i=Math.min(P.length-2,Math.floor(f)),q=f-i;const x=lerp(P[i][0],P[i+1][0],q),y=lerp(P[i][1],P[i+1][1],q);
  const p=pulse(t,o.rate??.7);glow(x,y,160,'rgba(255,70,50,1)',.3+.4*p);circ(x,y,22,M.red);T2('7',x,y+2,24,'#fff',{w:900});}
// ---------- the techs roster (pinned at base) ----------
function roster(t,o={}){fillAll('#0d0f14');glow(540,900,900,'rgba(80,255,160,1)',.08);ctx.save();ctx.translate(540,880);ctx.rotate(.015);
  fillRR(-380,-500,760,1000,10,'#efe9db');T2('FIELD TECHS',0,-420,58,'#1b1d23',{w:900});line(-260,-380,260,-380,5,'#1b1d23');
  const L=[['TECH 5','reassigned'],['TECH 6','reassigned'],['TECH 7','—'],['TECH 8','YOU']];L.forEach(([a,b],i)=>{const y=-280+i*170;const v=clamp((o.n??4)-i);if(v<=0)return;ctx.globalAlpha=v;
    T2(a,-300,y,52,i===3?'#a3261b':'#1b1d23',{w:900,align:'left'});T2(b,300,y,40,i===3?'#a3261b':'#5a5f6a',{w:800,align:'right'});
    if(i===2&&(o.cross??0)>0){ctx.strokeStyle='#e0362a';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(-320,y);ctx.lineTo(-320+640*o.cross,y);ctx.stroke();}ctx.globalAlpha=1;});
  ctx.restore();}
