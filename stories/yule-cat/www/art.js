// ===================== Out for Delivery (Yule Cat): places and things (v2) =====================
const K={wood:'#5a3c28',woodD:'#3e281a',woodL:'#7a5438',red:'#ff3b30',y:'#ffc93c',grn:'#5cf2a2',warm:'255,196,120',sky0:'#050a1c',sky1:'#13234a',snow:'#dfe7f3',snowS:'#9fb0cc',cat:'#07080d',rim:'#5f7bb8',sweater:'#5b6680'};
function me(o){toon(Object.assign({jacket:K.sweater,hat:'beanie',hatCol:'#f0683f',skin:'#e9b896',browCol:'#4a2e1f',stripe:false},o));}
function sigga(o){toon(Object.assign({jacket:'#8c6a4a',pants:'#2b2f38',hat:'beanie',hatCol:'#d8d0bd',skin:'#efc3a0',browCol:'#b9b2a6',stripe:false,tag:'SIGGA'},o));}
function T2(s,x,y,size,col='#e9edf5',o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.font=`${o.w||800} ${size}px ${o.f||'MS'}`;ctx.fillStyle=col;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle='rgba(5,6,10,.9)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillText(s,x,y);ctx.restore();}
function chip(s,x,y,o={}){if((o.a??1)<=0)return;label(s,x,y,Object.assign({font:`800 ${o.size||32}px MS`,h:(o.size||32)*1.8,bg:o.bg||'rgba(12,16,28,.92)',col:o.col||'#e9edf5'},o));}
function popT(s,x,y,size,col,t,t0,o={}){const q=ss(seg(t,t0,t0+.25));if(q<=0)return;ctx.save();ctx.translate(x,y);const k=1.4-.4*q;ctx.scale(k,k);T2(s,0,0,size,col,{w:900,stroke:12,a:q*(o.a??1)});ctx.restore();}
function arrow(x1,y1,x2,y2,w,c,a=1,head=26){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  const an=Math.atan2(y2-y1,x2-x1);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-Math.cos(an-.45)*head,y2-Math.sin(an-.45)*head);ctx.lineTo(x2-Math.cos(an+.45)*head,y2-Math.sin(an+.45)*head);ctx.closePath();ctx.fill();ctx.restore();}
// ---------- the cat's eye: yellow almond, slit pupil. o.look {x,y} -1..1, o.slit width factor ----------
function catEye(x,y,r,t,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(o.rot||0);const h=r*.62*(o.open??1);
  const alm=()=>{ctx.beginPath();ctx.moveTo(-r,0);ctx.quadraticCurveTo(0,-h*1.6,r,0);ctx.quadraticCurveTo(0,h*1.6,-r,0);ctx.closePath();};
  glow(0,0,r*2.2,'rgba(255,190,40,1)',.35*(o.a??1));
  ctx.globalAlpha=o.a??1;alm();const g=ctx.createRadialGradient(0,0,r*.1,0,0,r);g.addColorStop(0,'#fff3a0');g.addColorStop(.5,'#ffc93c');g.addColorStop(1,'#c96a10');ctx.fillStyle=g;ctx.fill();
  ctx.save();alm();ctx.clip();const lx=(o.look?.x||0)*r*.45,ly=(o.look?.y||0)*h*.5;ell(lx,ly,r*.11*(o.slit||1),h*1.05,0,'#050505');
  for(let i=0;i<14;i++){const a=i/14*6.283;line(lx+Math.cos(a)*r*.2,ly+Math.sin(a)*r*.2,lx+Math.cos(a)*r*.75,ly+Math.sin(a)*r*.6,2,'rgba(150,80,10,.35)');}
  circ(lx-r*.22,ly-h*.35,r*.09,'#fff',.9);ctx.restore();
  ctx.lineWidth=r*.06;ctx.strokeStyle='#120c06';alm();ctx.stroke();ctx.restore();ctx.globalAlpha=1;}
// ---------- the giant cat. side view walking (o.side) or sitting front view. feet at (x,y), s=scale (1 = ~1000 px tall) ----------
function bigCat(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip?-1:1),s);const C=o.col||K.cat,R=o.rim||K.rim;
  const shape=()=>{if(o.side){const ph=(o.walk??t*2.2);ctx.beginPath();ctx.ellipse(0,-480,480,250,0,0,7);ctx.fill();
      for(let i=0;i<4;i++){const lx=[-330,-200,220,340][i],sw=Math.sin(ph*6.283+i*1.7)*50;ctx.save();ctx.translate(lx,-430);ctx.rotate(sw/400);fillRR(-62,0,124,440,50,ctx.fillStyle);ctx.restore();}
      ctx.beginPath();ctx.arc(450,-690,190,0,7);ctx.fill();
      ctx.beginPath();ctx.moveTo(330,-800);ctx.lineTo(370,-1010);ctx.lineTo(470,-860);ctx.fill();ctx.beginPath();ctx.moveTo(480,-860);ctx.lineTo(600,-1000);ctx.lineTo(610,-780);ctx.fill();
      ctx.lineWidth=70;ctx.lineCap='round';ctx.strokeStyle=ctx.fillStyle;ctx.beginPath();ctx.moveTo(-440,-580);ctx.bezierCurveTo(-700,-640,-720,-950,-560,-1100+Math.sin(t*1.5)*40);ctx.stroke();}
    else{ctx.beginPath();ctx.ellipse(0,-380,400,400,0,Math.PI*1.02,-Math.PI*.02);ctx.lineTo(400,0);ctx.lineTo(-400,0);ctx.closePath();ctx.fill();
      ctx.beginPath();ctx.ellipse(0,-800,290,250,0,0,7);ctx.fill();
      ctx.beginPath();ctx.moveTo(-270,-880);ctx.lineTo(-230,-1160);ctx.lineTo(-60,-1010);ctx.fill();ctx.beginPath();ctx.moveTo(270,-880);ctx.lineTo(230,-1160);ctx.lineTo(60,-1010);ctx.fill();
      ctx.lineWidth=90;ctx.lineCap='round';ctx.strokeStyle=ctx.fillStyle;ctx.beginPath();ctx.moveTo(330,-60);ctx.bezierCurveTo(620,-60,640,-380,520,-520);ctx.stroke();}};
  // rim light: a lit copy slightly bigger, then the body
  ctx.save();ctx.fillStyle=R;ctx.globalAlpha=(o.a??1)*.9;ctx.translate(-10,-14);ctx.scale(1.02,1.015);shape();ctx.restore();
  ctx.fillStyle=C;ctx.globalAlpha=o.a??1;shape();ctx.globalAlpha=1;
  // eyes + whiskers
  if(o.side){catEye(520,-720,46,t,{a:o.a??1,look:{x:.6,y:0}});for(let i=0;i<3;i++)line(600,-640+i*16,780,-660+i*30,4,'rgba(230,236,250,.7)');}
  else if(o.eyes!==false){catEye(-120,-830,80,t,{a:o.a??1,look:o.look});catEye(120,-830,80,t,{a:o.a??1,look:o.look});
    for(const sd of[-1,1])for(let i=0;i<3;i++)line(sd*90,-700+i*18,sd*(380),-730+i*40,5,'rgba(230,236,250,.75)');}
  ctx.restore();}
// ---------- outside: Icelandic valley at night ----------
const STARS=(()=>{const r=rng(11),a=[];for(let i=0;i<160;i++)a.push([r()*1300-110,r()*900,1+r()*2.2,.3+r()*.7]);return a;})();
function skyIS(t,o={}){ctx.fillStyle=vgrad(-200,1300,[[0,K.sky0],[.7,K.sky1],[1,'#2a3a63']]);ctx.fillRect(-400,-400,1880,1900);
  for(const[x,y,r,a]of STARS)circ(x,y,r,'#e8eeff',a*(.6+.4*Math.sin(t*2+x)));
  // aurora ribbons
  if(o.aurora!==false)for(let k=0;k<3;k++){ctx.save();ctx.globalAlpha=.16-k*.035;ctx.strokeStyle=k===1?'#9cf5ff':'#5cf2a2';ctx.lineWidth=120-k*30;ctx.lineCap='round';ctx.beginPath();
    for(let i=0;i<=24;i++){const x=-200+i*65,y=260+k*90+Math.sin(i*.45+t*.35+k)*80;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();ctx.restore();}}
function mountains(y0=900){const R=rng(4);ctx.fillStyle='#1b2846';ctx.beginPath();ctx.moveTo(-300,y0+200);for(let i=0;i<=14;i++)ctx.lineTo(-300+i*130,y0-120-R()*260);ctx.lineTo(1400,y0+200);ctx.fill();
  const R2=rng(4);ctx.fillStyle='#8697b8';for(let i=0;i<=14;i++){const x=-300+i*130,y=y0-120-R2()*260;ctx.beginPath();ctx.moveTo(x-40,y+60);ctx.lineTo(x,y);ctx.lineTo(x+40,y+60);ctx.fill();}}
function ground(y0,col=K.snow){ctx.fillStyle=vgrad(y0,y0+1100,[[0,'#b9c6dc'],[1,col]]);ctx.fillRect(-400,y0,1880,1600);}
// a small Icelandic farmhouse: white walls, red roof. o.lit 0..1
function farmhouse(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);const lit=o.lit??1;
  fillRR(-170,-200,340,200,6,'#d9dce4');poly([-200,-195,0,-340,200,-195],'#a8322a');fillRR(-200,-205,400,18,4,'#7a2420');fillRR(80,-330,40,90,4,'#6a6f7c');
  for(const wx of[-110,10]){fillRR(wx,-150,70,80,4,lit>0?`rgba(255,196,110,${.25+.75*lit})`:'#1b2236');if(lit>0)glow(wx+35,-110,150,`rgba(${K.warm},1)`,.4*lit);line(wx+35,-150,wx+35,-70,5,'#d9dce4');}
  fillRR(110,-120,44,120,4,'#5a3c28');ctx.restore();}
function sheep(x,y,s,t,f=1){ctx.save();ctx.translate(x,y);ctx.scale(s*f,s);for(const lx of[-30,-10,15,32])fillRR(lx,-30,9,32,4,'#2a2622');const R=rng(7);
  for(let i=0;i<8;i++)circ(-45+i*12,-55+Math.sin(i*2.1)*12,24,'#efeae0');ell(52,-60,18,24,.3,'#2a2622');circ(46,-48,4,'#000');ctx.restore();}
// ---------- inside: farmhouse kitchen. o.eye fn draws in the window, o.lamp 0..1, o.door (dark hallway doorway at left) ----------
function kitchenIS(t,o={}){const lamp=o.lamp??1;
  ctx.fillStyle=K.wood;ctx.fillRect(-300,-300,1680,1700);for(let i=0;i<20;i++)line(-300+i*90,-300,-300+i*90,1400,4,K.woodD);
  ctx.fillStyle=vgrad(1400,2200,[[0,'#4a3a30'],[1,'#2a201a']]);ctx.fillRect(-300,1400,1680,900);line(-300,1400,1380,1400,8,'#22180f');
  // window (right)
  const wx=o.wx??540,wy=o.wy??300,ww=o.ww??440,wh=o.wh??540;fillRR(wx-26,wy-26,ww+52,wh+52,8,'#e6e0d0');
  ctx.save();rr(wx,wy,ww,wh,4);ctx.clip();ctx.fillStyle=vgrad(wy,wy+wh,[[0,'#081028'],[1,'#20325a']]);ctx.fillRect(wx,wy,ww,wh);
  for(let i=0;i<20;i++){const r=rng(i+3);circ(wx+r()*ww,wy+r()*wh*.6,1.5,'#fff',.6);}ctx.fillStyle='#cfd8e8';ctx.beginPath();ctx.moveTo(wx,wy+wh);for(let i=0;i<=6;i++)ctx.lineTo(wx+i*ww/6,wy+wh-80-Math.abs(Math.sin(i*1.3))*60);ctx.lineTo(wx+ww,wy+wh);ctx.fill();
  snow(t,5,40,{x0:wx-40,y0:wy-40,w:ww+80,h:wh+80,a:.5,fall:60});
  if(o.eye)o.eye(wx,wy,ww,wh);ctx.restore();line(wx+ww/2,wy,wx+ww/2,wy+wh,12,'#e6e0d0');line(wx,wy+wh/2,wx+ww,wy+wh/2,12,'#e6e0d0');
  // frost corners
  ctx.save();ctx.globalAlpha=.35;for(const[cx,cy]of[[wx,wy],[wx+ww,wy+wh]])glow(cx,cy,120,'rgba(230,240,255,1)',.6);ctx.restore();
  // counter under the window
  fillRR(440,880,700,520,8,'#3c4656');fillRR(420,850,740,44,6,'#c9c3b5');
  // hallway doorway (left)
  if(o.door){fillRR(-60,640,330,780,6,'#d0c8b4');fillRR(-40,660,290,760,4,'#05060a');if(o.door!==true)o.door(-40,660,290,760);}
  // pendant lamp
  const lx=o.lx??300;line(lx,-300,lx,170,4,'#1a1410');poly([lx-90,250,lx-40,170,lx+40,170,lx+90,250],'#2a2620');
  if(lamp>0){circ(lx,250,26,'#fff3c4',lamp);beam(lx,250,Math.PI,1250,560,.22*lamp,K.warm);glow(lx,700,800,`rgba(${K.warm},1)`,.22*lamp);}
  if(o.me)o.me();
  const g=ctx.createRadialGradient(lx,900,300,lx,900,1400);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(2,3,8,.62)');ctx.fillStyle=g;ctx.fillRect(-300,-300,1680,2600);}
// the eye filling the window: fur all round, one eye
function eyeInWindow(t,o={}){return(x,y,w,h)=>{const cx=x+w/2+(o.dx||0),cy=y+h/2+(o.dy||0);ctx.fillStyle=K.cat;ctx.fillRect(x,y,w,h);
  const R=rng(9);for(let i=0;i<60;i++){const a=R()*6.283,d=150+R()*200;line(cx+Math.cos(a)*d,cy+Math.sin(a)*d,cx+Math.cos(a)*(d+60),cy+Math.sin(a)*(d+60),6,'rgba(70,90,140,.45)');}
  catEye(cx,cy,o.r||230,t,{look:o.look,slit:o.slit,open:o.open});};}
// ---------- the phone: delivery tracker ----------
function phoneFrame(x,y,s,fn,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(o.rot||0);glow(0,0,560,'rgba(150,190,255,1)',o.glow??.18);
  fillRR(-220,-440,440,880,58,'#0d0f14');fillRR(-205,-425,410,850,48,'#16181f');ctx.save();rr(-195,-415,390,830,42);ctx.clip();ctx.fillStyle='#f3f4f7';ctx.fillRect(-200,-420,400,840);fn();ctx.restore();ctx.restore();}
function trackUI(t,o={}){fillRR(-200,-420,400,120,0,'#1d6b4f');T2('PARCEL',-170,-345,26,'#cfeee0',{w:800,align:'left'});T2('Tracking',-170,-385,22,'#9fd6c0',{w:700,align:'left'});
  fillRR(-170,-270,340,170,20,'#fff');ell(-110,-185,46,46,0,'#b9c3d6');for(let i=0;i<4;i++)line(-140,-200+i*10,-80,-200+i*10,4,'#7d8aa3');T2('Wool sweater',-45,-215,28,'#14161b',{w:900,align:'left'});T2('Size M · 1 item',-45,-170,22,'#6b7280',{w:700,align:'left'});
  const st=['Ordered','Shipped','Out for delivery','Delivered'];const on=o.step??2;
  st.forEach((s2,i)=>{const yy=-40+i*100;const done=i<=on;circ(-140,yy,20,done?(i===3?K.red:'#1d9b6c'):'#d6dae2');if(i<3)line(-140,yy+22,-140,yy+78,6,i<on?'#1d9b6c':'#d6dae2');
    T2(s2,-100,yy-8,i===on?30:26,done?'#14161b':'#9aa1ad',{w:i===on?900:700,align:'left'});T2(['Dec 3','Dec 9','Dec 24','—'][i]+(i===3&&o.dtime?'':''),-100,yy+24,20,'#9aa1ad',{w:700,align:'left'});});
  if(o.eta){fillRR(-170,350,340,50,14,'#fff4d6');T2(o.eta,0,375,22,'#8a5a00',{w:800});}}
// top-down map: road, van stops, dot crosses the lava field to the farm. p = road progress 0..1, q = field progress 0..1
const ROAD=[[-260,700],[-120,520],[-40,300],[60,120],[180,-60],[260,-260],[300,-460]];
const STOP=[60,120],FARM=[-110,-300];
function mapUI(t,o={}){ctx.fillStyle='#2e2a2a';ctx.fillRect(-200,-420,400,840);const R=rng(12);
  for(let i=0;i<90;i++){const x=-200+R()*400,y=-420+R()*840;ell(x,y,10+R()*26,8+R()*16,R()*3,R()<.35?'#3d4a36':'#3a3433');}
  ctx.strokeStyle='#cfd3da';ctx.lineWidth=18;ctx.lineJoin='round';ctx.beginPath();ROAD.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  T2('LAVA FIELD',-90,40,20,'rgba(255,255,255,.5)',{w:800});
  // farm
  fillRR(FARM[0]-30,FARM[1]-20,60,40,6,'#e9e4d6');poly([FARM[0]-38,FARM[1]-18,FARM[0],FARM[1]-50,FARM[0]+38,FARM[1]-18],'#a8322a');glow(FARM[0],FARM[1],120,'rgba(92,242,162,1)',.3);chip('YOU',FARM[0],FARM[1]+50,{size:20,bg:'rgba(92,242,162,.95)',col:'#08140e'});
  // van at the stop
  const van=o.van??STOP;fillRR(van[0]-26,van[1]-16,52,32,8,'#1d9b6c');T2('VAN',van[0]+64,van[1],18,'#bfe8d6',{w:800});
  // the dot
  if(o.q!=null){const q=o.q;const dx=lerp(STOP[0],FARM[0],q),dy=lerp(STOP[1],FARM[1],q);
    ctx.save();ctx.setLineDash([12,12]);ctx.strokeStyle='rgba(255,201,60,.9)';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(STOP[0],STOP[1]);ctx.lineTo(dx,dy);ctx.stroke();ctx.restore();
    const pr=(t*1.5)%1;circ(dx,dy,20+pr*40,K.y,.4*(1-pr));circ(dx,dy,16,K.y);circ(dx,dy,6,'#fff');}
  fillRR(-200,-420,400,90,0,'rgba(20,24,30,.92)');T2('Live tracking',-170,-375,26,'#fff',{w:900,align:'left'});T2(o.time||'6:00 PM',170,-375,22,'#aab3c6',{w:800,align:'right'});}
// lock-screen notification card
function notif(x,y,w,a,title,body,o={}){if(a<=0)return;ctx.save();ctx.globalAlpha=a;fillRR(x-w/2,y,w,170,34,'rgba(240,242,246,.97)');fillRR(x-w/2+30,y+34,70,70,18,'#1d6b4f');T2('📦',x-w/2+65,y+70,38,'#fff',{w:900});
  T2(title,x-w/2+125,y+52,34,'#14161b',{w:900,align:'left'});T2(body,x-w/2+125,y+100,28,'#4b5160',{w:700,align:'left'});if(o.thumb){fillRR(x+w/2-150,y+30,120,110,14,'#2b2620');fillRR(x+w/2-120,y+45,60,90,4,'#6b4a33');}ctx.restore();}
// proof-of-delivery photo: our front door, seen from INSIDE the hall, the box on the mat, fur at the edge
function podPhoto(t,o={}){const k=o.fur??1;ctx.fillStyle='#3a2c22';ctx.fillRect(-300,-300,1680,2600);for(let i=0;i<20;i++)line(-300+i*90,-300,-300+i*90,1500,4,'#2c2018');
  ctx.fillStyle='#4a3a2e';ctx.fillRect(-300,1500,1680,800);line(-300,1500,1380,1500,8,'#20160f');
  fillRR(330,500,420,1000,8,'#d6cdb8');fillRR(350,520,380,980,4,'#7a2f28');for(const yy of[600,1000])fillRR(390,yy,300,300,6,'#6a2822');
  fillRR(450,560,180,150,6,'#0b1430');ctx.save();rr(450,560,180,150,6);ctx.clip();snow(t,14,14,{x0:430,y0:540,w:220,h:200,a:.7,fall:50});ctx.restore();circ(690,1040,16,'#e0c070');
  fillRR(360,1460,360,50,10,'#5a5a4a');fillRR(420,1290,240,180,8,'#b78a55');line(420,1350,660,1350,8,'#8e6a40');fillRR(470,1310,140,30,4,'#f4f1ea');
  for(let i=0;i<3;i++){fillRR(100+i*70,700,40,280,20,['#3d5a80','#7a5438','#556b2f'][i]);circ(120+i*70,690,16,'#1a1410');}
  // fur intruding at the right edge (this is being taken by something big in the hall)
  if(k>0){ctx.save();ctx.globalAlpha=k;ctx.fillStyle=K.cat;ctx.beginPath();ctx.moveTo(1100,-300);ctx.bezierCurveTo(760,200,820,900,1060,1800);ctx.lineTo(1400,1800);ctx.lineTo(1400,-300);ctx.fill();
    const R=rng(21);for(let i=0;i<40;i++){const yy=-200+R()*1900,xx=800+Math.sin(yy/300)*40+R()*40;line(xx,yy,xx-30-R()*40,yy+R()*30,5,'rgba(95,123,184,.6)');}
    for(let i=0;i<3;i++)line(980,1100+i*30,560+i*40,1060+i*60,4,'rgba(230,236,250,.75)');ctx.restore();}
  // photo stamp
  fillRR(40,1560,560,70,12,'rgba(0,0,0,.6)');T2('DELIVERED · 11:58 PM',320,1595,32,'#fff',{w:900});}
// fridge + Sigga's rules
const RULES=[["HAVE SOMETHING","NEW TO WEAR BEFORE","CHRISTMAS EVE."],["IF IT LOOKS IN,","STAND IN THE LIGHT","SO IT CAN SEE."],["WHATEVER HAPPENS,","NEVER OPEN","THE DOOR."]];
function rulesCard(t,o={}){const cy=o.cy??780,s=o.s??1;ctx.fillStyle=vgrad(0,1920,[[0,'#e2ddd0'],[1,'#b0aa9c']]);ctx.fillRect(-300,-300,1680,2520);line(-300,1500,1380,1500,8,'#8f8b80');
  ctx.save();ctx.translate(540,cy);ctx.scale(s,s);ctx.rotate(-.02+(o.tilt||0));
  ctx.fillStyle='rgba(0,0,0,.25)';rr(-400,-470,820,960,16);ctx.fill();fillRR(-410,-480,820,960,10,'#fbf6e6');
  fillRR(-120,-500,240,50,6,'rgba(230,220,180,.75)');
  for(let k=0;k<17;k++)line(-380,-330+k*48,380,-330+k*48,2,'rgba(90,120,170,.14)');
  text('RULES',-330,-360,'900 92px MS','#1b1d23','left');line(-330,-336,-30,-344,7,'#1b1d23');
  for(let r=0;r<3;r++){const k=o.reveal?o.reveal[r]:1;if(k<=0)continue;const y0=-250+r*235;
    ctx.save();ctx.beginPath();ctx.rect(-380,y0-60,760*clamp(k*1.15),220);ctx.clip();
    text(`${r+1}.`,-330,y0,'900 50px MS','#1b1d23','left');RULES[r].forEach((s2,j)=>text(s2,-250,y0+j*56,'800 42px MS',j===(r===0?1:r===1?1:1)?'#a3261b':'#1b1d23','left'));ctx.restore();}
  text('— SIGGA',250,430,'800 40px MS','#3b3d44');ctx.restore();}
// giant paw prints in snow, perspective
function pawPrint(x,y,s,a=1){ctx.save();ctx.translate(x,y);ctx.scale(s,s*.45);ctx.globalAlpha=a;ell(0,0,60,52,0,'#7f90b0');for(let i=0;i<4;i++)ell(-66+i*44,-70-Math.abs(i-1.5)*-10,20,26,0,'#7f90b0');ctx.restore();}
