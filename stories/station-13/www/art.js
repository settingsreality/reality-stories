// ===================== Station 13: places and things (v2) =====================
const K={red:'#ff3b30',y:'#ffc93c',grn:'#5cf2a2',wall:'#2f5a5a',wallD:'#244848',tile:'#3a6a68',warm:'255,236,200',coat:'#e4e9ee',led:'#ff4d3d',ledG:'#5cf2a2',blood:'#8a1010'};
function me(o){toon(Object.assign({jacket:K.coat,pants:'#3a4a6a',hat:'beanie',hatCol:'#f0683f',skin:'#e9b896',browCol:'#4a2e1f',stripe:false,tag:'SAM'},o));}
function carol(o){toon(Object.assign({jacket:'#4a6a9a',pants:'#4a6a9a',hat:'helm',hatCol:'#6a4a3a',skin:'#c98a64',browCol:'#3a2a20',stripe:false,tag:'CAROL'},o));}
function nurse(o){toon(Object.assign({jacket:'#4fa0a0',pants:'#4fa0a0',hat:'cap',hatCol:'#3f8a8a',skin:'#efc3a0',stripe:false},o));}
function T2(s,x,y,size,col='#e9edf5',o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.font=`${o.w||800} ${size}px ${o.f||'MS'}`;ctx.fillStyle=col;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle='rgba(5,6,10,.9)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillText(s,x,y);ctx.restore();}
function chip(s,x,y,o={}){if((o.a??1)<=0)return;label(s,x,y,Object.assign({font:`800 ${o.size||32}px MS`,h:(o.size||32)*1.8,bg:o.bg||'rgba(12,16,28,.92)',col:o.col||'#e9edf5'},o));}
function popT(s,x,y,size,col,t,t0,o={}){const q=ss(seg(t,t0,t0+.25));if(q<=0)return;ctx.save();ctx.translate(x,y);const k=1.4-.4*q;ctx.scale(k,k);T2(s,0,0,size,col,{w:900,stroke:12,a:q*(o.a??1)});ctx.restore();}
// the carrier: a clear plastic capsule with coloured end caps. length ~300*s, drawn along its axis (rot)
function carrier(x,y,s,rot,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);const c=o.col||'#3a7ad8';
  if(o.glow)glow(0,0,260,o.glow,.4);
  fillRR(-150,-55,300,110,50,'rgba(200,230,255,.55)');fillRR(-150,-55,300,110,50,'rgba(255,255,255,.08)');
  if(o.inside)o.inside();
  fillRR(-160,-60,60,120,24,c);fillRR(100,-60,60,120,24,c);fillRR(-110,-58,14,116,4,shade(c,-.3));fillRR(96,-58,14,116,4,shade(c,-.3));
  line(-90,-38,90,-38,8,'rgba(255,255,255,.5)');if(o.n!=null)T2(String(o.n),-130,0,40,'#fff',{w:900});ctx.restore();}
// a blood tube with a label
function bloodTube(x,y,s,rot,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  fillRR(-40,-260,80,500,38,'rgba(220,235,245,.6)');fillRR(-34,-60,68,290,30,K.blood);fillRR(-48,-300,96,80,14,o.cap||'#7a3ad8');
  fillRR(-46,-200,92,300,6,'#f6f4ee');if(o.name){ctx.save();ctx.translate(0,-50);ctx.rotate(-Math.PI/2);T2(o.name,0,-14,o.nameSize||30,o.hot?'#a3261b':'#14161b',{w:900});T2(o.sub||'',0,22,20,'#4b5160',{w:800});ctx.restore();}
  for(let i=0;i<8;i++)fillRR(-40+i*10,60,i%2?4:7,36,1,'#14161b');ctx.restore();}
// LED board above the station. lines = [text, col]
function ledBoard(x,y,w,h,lines,o={}){fillRR(x-w/2-14,y-h/2-14,w+28,h+28,12,'#1a1d22');fillRR(x-w/2,y-h/2,w,h,6,'#07090b');
  const n=lines.length;lines.forEach(([s,c],i)=>{const yy=y-h/2+(i+.5)*h/n;ctx.save();ctx.shadowColor=c;ctx.shadowBlur=18;T2(s,x,yy,o.size||Math.min(70,h/n*.62),c,{w:900,f:'PM'});ctx.restore();});
  if(o.flash){ctx.save();ctx.globalAlpha=o.flash;fillRR(x-w/2,y-h/2,w,h,6,'rgba(255,77,61,.25)');ctx.restore();}}
// the tube station on the lab wall: pipe from the ceiling into a box with a clear door and a bin. o.open 0..1, o.board lines, o.pile = carriers in the bin
function station(t,x,y,o={}){ // x,y = centre of the station box
  fillRR(x-34,-400,68,y-260+400,10,'#b8c0c8');line(x-18,-400,x-18,y-260,6,'rgba(255,255,255,.4)');
  if(o.pipeRun){for(let i=0;i<5;i++){const k=fract(t*2.2+i*.2);fillRR(x-30,lerp(-400,y-260,k)-40,60,80,20,'rgba(58,122,216,.8)');}}
  fillRR(x-190,y-260,380,460,22,'#d8dde3');fillRR(x-170,y-240,340,300,14,'#9aa3ad');
  // clear door
  const op=o.open||0;ctx.save();ctx.translate(x,y-90);ctx.scale(1,1-op*.9);fillRR(-150,-130,300,260,12,'rgba(30,40,50,.85)');fillRR(-150,-130,300,260,12,'rgba(160,210,240,.18)');line(-120,-100,-40,100,6,'rgba(255,255,255,.25)');ctx.restore();
  if(op>0){ctx.save();ctx.globalAlpha=op;fillRR(x-150,y-220,300,260,12,'#020304');for(let i=0;i<6;i++){const r=(1-fract(t*1.6+i/6))*140;ctx.strokeStyle=`rgba(120,160,200,${.5*(1-r/140)})`;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(x,y-90,r,r*.8,0,0,7);ctx.stroke();}ctx.restore();}
  // bin
  fillRR(x-170,y+80,340,100,14,'#8a939d');fillRR(x-150,y+90,300,70,10,'#5a636d');
  if(o.pile)for(let i=0;i<o.pile;i++){const R=rng(i+3);carrier(x-90+R()*180,y+150-Math.floor(i/3)*40,.32,R()*.6-.3,{col:i===o.pile-1&&o.hotLast?'#c02a20':'#3a7ad8'});}
  if(o.drop)carrier(x+10,y+100,.8,-.12,{col:'#c02a20',glow:'rgba(255,60,40,1)',n:13});
  // keypad + label
  fillRR(x+200,y-200,90,160,10,'#c8ced6');for(let r=0;r<3;r++)for(let c=0;c<2;c++)circ(x+228+c*34,y-160+r*40,11,'#7a838d');
  T2('STATION 7 · LAB',x,y+235,26,'#e9edf5',{w:900});
  if(o.board)ledBoard(x,y-440,520,200,o.board,{flash:o.flash,size:o.bsize});}
// the night lab: teal tile, fluorescent tubes, counter, analyser
function lab(t,o={}){ctx.fillStyle=K.wall;ctx.fillRect(-400,-400,1880,2400);for(let i=0;i<30;i++)line(-400,-400+i*80,1480,-400+i*80,2,'rgba(0,0,0,.12)');for(let i=0;i<26;i++)line(-400+i*80,-400,-400+i*80,2000,2,'rgba(0,0,0,.08)');
  // fluorescent strip (flickers)
  const fl=o.flicker?(.4+.6*(Math.sin(t*37)>-.6?1:0)):1;fillRR(140,-60,800,40,10,`rgba(240,250,255,${.6+.4*fl})`);glow(540,0,900,'rgba(220,255,250,1)',.25*fl);
  ctx.fillStyle=vgrad(1420,2300,[[0,'#3a3f46'],[1,'#1e2226']]);ctx.fillRect(-400,1420,1880,900);
  // counter
  fillRR(-400,1180,1880,260,0,'#5a636d');fillRR(-400,1160,1880,36,4,'#c8ced6');
  // analyser + rack
  if(o.analyser!==false){fillRR(-60,880,330,290,16,'#dfe3e8');fillRR(-30,910,200,120,8,'#123');T2('READY',70,970,26,K.ledG,{w:900,f:'PM'});for(let i=0;i<6;i++)fillRR(-30+i*32,1080,20,60,6,['#7a3ad8','#d83a3a','#3a7ad8'][i%3]);}
  if(o.station)station(t,o.sx??760,o.sy??760,o.station);
  if(o.me)o.me();
  const g=ctx.createRadialGradient(540,900,400,540,900,1400);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(2,6,8,.6)');ctx.fillStyle=g;ctx.fillRect(-400,-400,1880,2600);}
// the hospital cut open: brick front, floors, tubes running through the walls, carriers moving
const TUBE=[[160,1500],[160,1250],[420,1250],[420,900],[160,900],[160,560],[700,560],[700,1250],[920,1250],[920,1500]];
function tubePt(k){let L=0;const seglen=[];for(let i=0;i<TUBE.length-1;i++){const d=Math.hypot(TUBE[i+1][0]-TUBE[i][0],TUBE[i+1][1]-TUBE[i][1]);seglen.push(d);L+=d;}
  let r=fract(k)*L;for(let i=0;i<seglen.length;i++){if(r<=seglen[i]){const q=r/seglen[i];return[lerp(TUBE[i][0],TUBE[i+1][0],q),lerp(TUBE[i][1],TUBE[i+1][1],q)];}r-=seglen[i];}return TUBE[0];}
function hospital(t,o={}){ctx.fillStyle=vgrad(-200,1300,[[0,'#060a1a'],[1,'#1a2240']]);ctx.fillRect(-400,-400,1880,2400);
  for(let i=0;i<80;i++){const R=rng(i);circ(R()*1300-100,R()*400,1.5,'#e8eeff',.6);}
  fillRR(40,300,1000,1300,6,'#6a3a2e');for(let r=0;r<40;r++)for(let c=0;c<14;c++)fillRR(40+c*72+(r%2)*36,300+r*33,68,29,2,r%3?'#7a4434':'#6e3e30');
  poly([20,310,540,120,1060,310],'#3a2a26');T2('SAINT AGNES',540,250,54,'#e9d9b0',{w:900});
  // cutaway panel
  fillRR(100,450,880,1100,8,'rgba(14,20,26,.88)');for(const fy of[790,1140])line(100,fy,980,fy,6,'#2a3640');
  for(let f=0;f<3;f++)for(let c=0;c<4;c++)fillRR(230+c*190,500+f*350,90,120,6,'rgba(255,220,150,.75)');
  // the tube
  ctx.strokeStyle='#b8c0c8';ctx.lineWidth=26;ctx.lineJoin='round';ctx.beginPath();TUBE.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=6;ctx.beginPath();TUBE.forEach(([x,y],i)=>i?ctx.lineTo(x-6,y-6):ctx.moveTo(x-6,y-6));ctx.stroke();
  for(let i=0;i<(o.n??4);i++){const[x,y]=tubePt(t*.09+i/(o.n??4));circ(x,y,16,'#3a7ad8');glow(x,y,60,'rgba(120,180,255,1)',.5);}
  // east wing bricked up
  if(o.east!==false){fillRR(1000,700,360,900,4,'#4a2a22');for(let r=0;r<27;r++)for(let c=0;c<6;c++)fillRR(1000+c*62+(r%2)*31,700+r*33,58,29,2,'#563026');}
  fillAll('rgba(0,0,0,0)');}
// hospital blueprint with the east wing
function blueprint(t,o={}){ctx.fillStyle='#123a6a';ctx.fillRect(-400,-400,1880,2400);for(let i=0;i<40;i++){line(-400+i*60,-400,-400+i*60,2000,1.5,'rgba(255,255,255,.08)');line(-400,-400+i*60,1480,-400+i*60,1.5,'rgba(255,255,255,.08)');}
  ctx.strokeStyle='#dce8f8';ctx.lineWidth=6;ctx.strokeRect(80,500,560,900);ctx.strokeRect(640,700,380,620);
  for(let i=1;i<5;i++)line(80,500+i*180,640,500+i*180,3,'rgba(220,232,248,.6)');
  T2('MAIN',360,560,34,'#dce8f8',{w:900});T2('EAST WING',830,760,34,'#dce8f8',{w:900});
  // tube line to the east wing, station markers
  ctx.save();ctx.setLineDash([16,12]);ctx.strokeStyle=K.y;ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(200,1300);ctx.lineTo(200,900);ctx.lineTo(560,900);ctx.lineTo(830,1100);ctx.stroke();ctx.restore();
  for(const[x,y,n]of[[200,1300,'7'],[200,900,'4'],[560,900,'9']]){circ(x,y,30,'#dce8f8');T2(n,x,y,30,'#123a6a',{w:900});}
  const h=o.hatch??1;if(h>0){ctx.save();ctx.beginPath();ctx.rect(640,700,380,620);ctx.clip();ctx.globalAlpha=h;for(let i=-20;i<30;i++)line(640+i*40,700,640+i*40+620,1320,8,'rgba(255,77,61,.7)');ctx.restore();}
  circ(830,1100,44,K.red);T2('13',830,1100,40,'#fff',{w:900});}
// a big forearm, inner elbow up, with the cotton ball and tape
function elbow(t,o={}){fillAll('#1a2a2c');glow(540,960,900,'rgba(200,255,250,1)',.12);
  ctx.save();ctx.translate(540,1000);ctx.rotate(-.12);fillRR(-700,-170,1400,340,170,'#e9b896');fillRR(-700,-170,1400,60,40,'rgba(255,255,255,.18)');
  fillRR(-760,-200,320,400,60,K.coat);fillRR(-460,-200,40,400,10,'#c8ced6'); // sleeve rolled up
  line(-80,-20,240,30,12,'rgba(150,110,160,.35)'); // vein
  const c=o.cotton??1;if(c>0){ctx.save();ctx.globalAlpha=c;fillRR(-10,-90,320,64,10,'rgba(240,230,200,.95)');fillRR(-10,40,320,64,10,'rgba(240,230,200,.95)');
    for(let i=0;i<9;i++){const R=rng(i);circ(150+(R()-.5)*90,10+(R()-.5)*70,40,'#ffffff');}circ(160,4,10,'#b01818',.9*(o.dot??1));ctx.restore();}
  ctx.restore();}
// a rack of tubes, each with a name
const NAMES=['REYES','OKAFOR','DIAZ','PATEL','NGUYEN','KOWAL','BRANDT','OSEI','LINDQVIST','MORAN','HALE','CAROL'];
function tubeRack(t,n,o={}){fillAll('#1c2c2e');glow(540,900,900,'rgba(200,255,250,1)',.12);fillRR(40,1240,1000,90,12,'#c8ced6');fillRR(40,1320,1000,40,8,'#8a939d');
  for(let i=0;i<12;i++){if(i>=n)continue;const x=110+i*78,last=i===11;const a=ap2(t,o.t0+i*.15);if(a<=0)continue;ctx.save();ctx.globalAlpha=a;
    bloodTube(x,1100,.62,0,{name:last?'CAROL':NAMES[i],sub:'',nameSize:last?34:26,hot:last&&o.hot,cap:last?'#c02a20':'#7a3ad8'});ctx.restore();}}
const ap2=(t,a,d=.3)=>ss(seg(t,a,a+d));
// phone call card
function callUI(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillRR(-220,-440,440,880,58,'#0d0f14');ctx.save();rr(-200,-420,400,840,44);ctx.clip();ctx.fillStyle=vgrad(-420,420,[[0,'#1a2a3a'],[1,'#0a1018']]);ctx.fillRect(-200,-420,400,840);
  circ(0,-200,90,'#4a6a9a');T2('C',0,-200,90,'#fff',{w:900});T2('Carol (Supervisor)',0,-60,30,'#fff',{w:900});T2(o.time||'00:14',0,-15,26,'#aab3c6',{w:700});
  waveform(0,120,260,80,t,1,'#5cf2a2',13);circ(0,320,46,'#ff3b30');ctx.restore();ctx.restore();}
// rules card taped to the station
const RULES=[["LOG EVERY","CARRIER."],["NEVER SEND ANYTHING","TO STATION 13."],["IF 13 SENDS YOU SOMETHING,","SEND IT BACK EMPTY."]];
function rulesCard(t,o={}){const cy=o.cy??800,s=o.s??1;ctx.fillStyle=vgrad(0,1920,[[0,'#d8dde3'],[1,'#9aa3ad']]);ctx.fillRect(-300,-300,1680,2520);
  ctx.save();ctx.translate(540,cy);ctx.scale(s,s);ctx.rotate(-.02+(o.tilt||0));
  ctx.fillStyle='rgba(0,0,0,.25)';rr(-400,-430,820,880,16);ctx.fill();fillRR(-410,-440,820,880,8,'#fbfbf6');fillRR(-120,-460,240,50,6,'rgba(230,220,180,.75)');
  fillRR(-410,-440,820,110,8,'#2f5a5a');T2('TUBE STATION — NIGHT RULES',0,-385,36,'#fff',{w:900});
  for(let r=0;r<3;r++){const k=o.reveal?o.reveal[r]:1;if(k<=0)continue;const y0=-240+r*215;ctx.save();ctx.beginPath();ctx.rect(-390,y0-50,780*clamp(k*1.15),200);ctx.clip();
    T2(`${r+1}.`,-340,y0,52,'#1b1d23',{w:900,align:'left'});RULES[r].forEach((s2,j)=>T2(s2,-260,y0+j*58,r===2?36:40,j===1?'#a3261b':'#1b1d23',{w:800,align:'left'}));ctx.restore();}
  T2('— CAROL',250,380,38,'#3b3d44',{w:800});ctx.restore();}
// air rushing into the open station: streaks and paper
function suction(t,cx,cy,a=1){for(let i=0;i<26;i++){const R=rng(i+40);const ang=R()*6.28,k=fract(t*(.8+R()*.6)+R());const d=lerp(900,40,k);const x=cx+Math.cos(ang)*d,y=cy+Math.sin(ang)*d*.9;
  ctx.save();ctx.globalAlpha=a*.5*Math.sin(k*Math.PI);line(x,y,x+(cx-x)*.12,y+(cy-y)*.12,4,'#dfe8f0');ctx.restore();}
  for(let i=0;i<5;i++){const R=rng(i+90);const k=fract(t*.5+R());const x=lerp(R()*1000,cx,k*k),y=lerp(600+R()*1000,cy,k*k);ctx.save();ctx.globalAlpha=a*(1-k);ctx.translate(x,y);ctx.rotate(t*3+i);ctx.scale(1-k*.7,1-k*.7);fillRR(-50,-34,100,68,4,'#f4f4ee');for(let j=0;j<4;j++)line(-36,-18+j*12,36,-18+j*12,3,'#9aa1ad');ctx.restore();}}
