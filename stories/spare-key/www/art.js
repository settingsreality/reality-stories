// ===================== Spare Key: places and things (v2) =====================
const K={red:'#ff3b30',y:'#ffc93c',grn:'#5cf2a2',brass:'#d8a93a',brassD:'#9a7020',warm:'255,196,120',sky0:'#060a1a',sky1:'#16203f',wall:'#3a4660',wallD:'#2a3348',door:'#6b2f2a',doorD:'#4e201d',floor:'#4a3426'};
function me(o){toon(Object.assign({jacket:'#3d5a80',hat:'beanie',hatCol:'#f0683f',skin:'#e9b896',browCol:'#4a2e1f',stripe:false},o));}
function hale(o){toon(Object.assign({jacket:'#a05a7a',pants:'#3a3340',hat:'helm',hatCol:'#c9c7cf',skin:'#efc3a0',browCol:'#9a96a0',stripe:false},o));}
const NB=[['#7a5438','#2b2f38','cap','#3a4a6a','#d9a07a'],['#4f7a5a','#2a2c33',null,null,'#a8714c'],['#8a3a3a','#23262e','beanie','#2f3b52','#f0c09a'],['#556080','#2b2f38','helm','#2a1c12','#c98a64'],['#6a6a72','#1f2229','cap','#8a3a2a','#e8b48c'],['#a07a3a','#2b2f38','helm','#c9c7cf','#efc3a0'],['#3a6a7a','#262a33',null,null,'#8a5a3c']];
// a neighbour holding a key up. i picks the look. o.blank = no face
function neighbor(x,y,h,t,i,o={}){const n=NB[i%NB.length];const up=o.up??1;
  toon(Object.assign({x,y,h,jacket:n[0],pants:n[1],hat:n[2]||undefined,hatCol:n[3]||'#333',skin:n[4],stripe:false,brow:o.brow||'flat',mouth:o.mouth||'smile',look:o.look||{x:0,y:0},
    armR:[lerp(.12,2.5,up),lerp(.1,.5,up)],held:(hx,hy,hh)=>{if(up>.3)brassKey(hx,hy-hh*.05,hh*.0022,-.3,{glint:t,tag:o.tag});}},o.toon||{}));}
// the brass key with its paper tag. s = scale (1 = ~200 px long)
function brassKey(x,y,s,rot,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
  if(o.glint!=null)glow(0,-60,140,'rgba(255,210,110,1)',.35+.15*Math.sin(o.glint*5+x));
  ctx.fillStyle=K.brass;ctx.beginPath();ctx.arc(0,-90,48,0,7);ctx.fill();circ(0,-90,18,'#1a1410');fillRR(-11,-50,22,150,6,K.brass);
  fillRR(11,40,26,14,3,K.brass);fillRR(11,66,34,14,3,K.brass);fillRR(11,88,20,12,3,K.brass);line(-4,-40,-4,96,4,K.brassD);
  if(o.tag!==false){line(-30,-120,-90,-175,3,'#d8d2c2');ctx.save();ctx.translate(-110,-200);ctx.rotate(-.5);fillRR(-58,-30,116,60,10,'#f2ecd8');circ(-42,0,6,'#8a8070');
    T2(o.tag||'SPARE',8,2,o.tag&&o.tag.length>6?17:26,o.tag&&o.tag!=='SPARE'?'#a3261b':'#2a2620',{w:900});ctx.restore();}
  ctx.restore();}
function T2(s,x,y,size,col='#e9edf5',o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.font=`${o.w||800} ${size}px ${o.f||'MS'}`;ctx.fillStyle=col;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle='rgba(5,6,10,.9)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillText(s,x,y);ctx.restore();}
function chip(s,x,y,o={}){if((o.a??1)<=0)return;label(s,x,y,Object.assign({font:`800 ${o.size||32}px MS`,h:(o.size||32)*1.8,bg:o.bg||'rgba(12,16,28,.92)',col:o.col||'#e9edf5'},o));}
function popT(s,x,y,size,col,t,t0,o={}){const q=ss(seg(t,t0,t0+.25));if(q<=0)return;ctx.save();ctx.translate(x,y);const k=1.4-.4*q;ctx.scale(k,k);T2(s,0,0,size,col,{w:900,stroke:12,a:q*(o.a??1)});ctx.restore();}
// ---------- outside: the street at night, my house with the porch ----------
const STARS=(()=>{const r=rng(11),a=[];for(let i=0;i<120;i++)a.push([r()*1300-110,r()*700,1+r()*2,.3+r()*.7]);return a;})();
function nightSky(t){ctx.fillStyle=vgrad(-200,1300,[[0,K.sky0],[1,K.sky1]]);ctx.fillRect(-400,-400,1880,2000);for(const[x,y,r,a]of STARS)circ(x,y,r,'#e8eeff',a*(.6+.4*Math.sin(t*2+x)));
  circ(880,260,60,'#ece6d6',.9);glow(880,260,200,'rgba(236,230,214,1)',.15);}
function smallHouse(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillRR(-220,-300,440,300,4,o.col||'#5a6684');poly([-260,-295,0,-480,260,-295],'#2c3246');
  for(const wx of[-150,70]){fillRR(wx,-230,80,90,4,o.lit?'rgba(255,196,110,.95)':'#141a2a');if(o.lit)glow(wx+40,-185,140,`rgba(${K.warm},1)`,.35);}
  fillRR(-30,-140,60,140,3,K.door);ctx.restore();}
// my house: front view, porch light, door, window with me in it. o.me fn draws inside the window
function myHouse(t,o={}){const x=540,y=1340;
  fillRR(x-430,y-640,860,640,6,'#4d5a78');for(let i=0;i<16;i++)line(x-430,y-620+i*40,x+430,y-620+i*40,3,'rgba(20,26,40,.35)');
  poly([x-500,y-630,x,y-960,x+500,y-630],'#252b3d');fillRR(x-510,y-650,1020,30,6,'#1b2030');
  // upstairs window (bedroom, dark)
  fillRR(x-80,y-860,160,120,6,'#0d1222');line(x,y-860,x,y-740,8,'#cfd6e6');
  // front window with me
  const wx=x-370,wy=y-470,ww=260,wh=260;fillRR(wx-16,wy-16,ww+32,wh+32,6,'#cfd6e6');ctx.save();rr(wx,wy,ww,wh,4);ctx.clip();ctx.fillStyle='rgba(255,190,110,.9)';ctx.fillRect(wx,wy,ww,wh);if(o.me)o.me(wx,wy,ww,wh);ctx.restore();
  line(wx+ww/2,wy,wx+ww/2,wy+wh,8,'#cfd6e6');line(wx,wy+wh/2,wx+ww,wy+wh/2,8,'#cfd6e6');glow(wx+ww/2,wy+wh/2,260,`rgba(${K.warm},1)`,.3);
  // door + porch
  fillRR(x+60,y-500,220,500,6,'#cfd6e6');fillRR(x+76,y-486,188,486,4,K.door);for(const yy of[y-450,y-230])fillRR(x+100,yy,140,180,4,K.doorD);circ(x+240,y-250,12,K.brass);
  fillRR(x-480,y-20,960,60,6,'#3a3028');fillRR(x-480,y+40,960,40,4,'#2a221c');
  // porch light
  fillRR(x+300,y-420,40,60,8,'#1a1a20');circ(x+320,y-380,16,'#fff3c4');glow(x+320,y-380,520,`rgba(${K.warm},1)`,.4);
  // lawn
  ctx.fillStyle=vgrad(y+80,y+700,[[0,'#1e2b24'],[1,'#0f1612']]);ctx.fillRect(-400,y+80,1880,900);fillRR(x+70,y+80,200,700,4,'#4a4a50');}
// ---------- inside: my front hall. door front-on with deadbolt + chain; stairs on the left ----------
// o.gap 0..1 (door pushed open on the chain), o.locks {bolt, chain} 0/1, o.outside fn(x,y,w,h) draws what's in the gap, o.stairs fn
function hall(t,o={}){ctx.fillStyle=K.wall;ctx.fillRect(-400,-400,1880,2000);for(let i=0;i<24;i++)line(-400+i*80,-400,-400+i*80,1500,3,'rgba(20,26,40,.25)');
  ctx.fillStyle=vgrad(1500,2300,[[0,K.floor],[1,'#2a1d14']]);ctx.fillRect(-400,1500,1880,900);fillRR(-400,1480,1880,24,0,'#2a2030');
  // stairs going up on the left
  ctx.save();for(let i=0;i<10;i++){const sx=-200+i*40,sy=1500-i*90;fillRR(-400,sy-90,sx+300+400,90,0,i%2?'#5a4030':'#634636');line(-400,sy-90,sx+300,sy-90,5,'#3a2a20');}
  line(-60,1500,330,620,14,'#2a1d14');for(let i=0;i<9;i++){const k=i/8;line(lerp(-60,330,k),lerp(1500,620,k),lerp(-60,330,k),lerp(1500,620,k)-170,8,'#2a1d14');}
  line(-60,1330,330,450,14,'#3a2a20');ctx.restore();
  // landing shadow at the top of the stairs
  const g=ctx.createLinearGradient(0,200,0,900);g.addColorStop(0,'rgba(4,6,12,.95)');g.addColorStop(1,'rgba(4,6,12,0)');ctx.fillStyle=g;ctx.fillRect(-400,200,820,700);
  if(o.stairs)o.stairs();
  // door frame
  const dx=470,dy=560,dw=440,dh=940,gap=(o.gap||0)*120;fillRR(dx-30,dy-30,dw+60,dh+30,6,'#d6dbe6');
  // outside through the gap (latch side = right)
  ctx.save();rr(dx+dw-gap,dy,gap+2,dh,0);ctx.clip();ctx.fillStyle='#0a0f1e';ctx.fillRect(dx+dw-gap-10,dy,gap+20,dh);glow(dx+dw,dy+200,300,`rgba(${K.warm},1)`,.35);if(o.outside)o.outside(dx+dw-gap,dy,gap,dh);ctx.restore();
  // the door panel (pushed in a little: narrower)
  const pw=dw-gap;fillRR(dx,dy,pw,dh,4,K.door);for(const yy of[dy+50,dy+500])fillRR(dx+40,yy,pw-80,380,6,K.doorD);
  // peephole, knob, deadbolt
  circ(dx+pw/2,dy+330,10,'#1a1410');circ(dx+pw-50,dy+520,22,K.brass);
  const bolt=o.locks?.bolt??1;fillRR(dx+pw-72,dy+390,44,44,8,K.brass);if(bolt){fillRR(dx+pw-60,dy+400,20,24,3,'#5a4010');}else{ctx.save();ctx.translate(dx+pw-50,dy+412);ctx.rotate(1.57);fillRR(-10,-12,20,24,3,'#5a4010');ctx.restore();}
  // chain: plate on the frame, chain to the door edge, taut when the gap is open
  const ch=o.locks?.chain??1;fillRR(dx+dw+6,dy+240,22,70,4,'#9aa0aa');if(ch){const cx0=dx+pw-30,cy0=dy+270,cx1=dx+dw+16,cy1=dy+262;const sag=gap>8?0:30;
    for(let i=0;i<=8;i++){const k=i/8;const xx=lerp(cx0,cx1,k),yy=lerp(cy0,cy1,k)+Math.sin(k*Math.PI)*sag;ell(xx,yy,9,6,0,'#c8ccd4');}fillRR(cx0-16,cy0-14,22,28,4,'#9aa0aa');}
  // keys pushed through the gap / in the lock
  if(o.keyIn){const kx=dx+pw-50,ky=dy+412;brassKey(kx+22,ky,.28,Math.PI/2+(o.keyTurn||0),{tag:false});}
  if(o.fg)o.fg();
  const vg=ctx.createRadialGradient(540,1000,300,540,1000,1300);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(2,3,8,.6)');ctx.fillStyle=vg;ctx.fillRect(-400,-400,1880,2600);}
// what's in the gap: an eye, a smile, a hand holding a key, layered faces
function gapFaces(t,o={}){return(x,y,w,h)=>{const R=rng(5);if(w<4)return;
  for(let i=0;i<5;i++){const fy=y+60+i*160,fx=x+w*.5+(R()-.5)*20;ell(fx+10,fy,70,90,0,NB[i][4]);circ(fx-10,fy-10,9,'#15171c');ctx.strokeStyle='#4a1f1c';ctx.lineWidth=5;ctx.beginPath();ctx.arc(fx-5,fy+30,22,.2,2.6);ctx.stroke();}
  if(o.hale){ell(x+w*.5+10,y+260,80,100,0,'#efc3a0');ell(x+w*.5+10,y+170,90,50,0,'#c9c7cf');circ(x+w*.5-12,y+250,10,'#15171c');}};}
// a phone with the town group chat
function phoneFrame(x,y,s,fn,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(o.rot||0);glow(0,0,560,'rgba(150,190,255,1)',o.glow??.18);
  fillRR(-220,-440,440,880,58,'#0d0f14');fillRR(-205,-425,410,850,48,'#16181f');ctx.save();rr(-195,-415,390,830,42);ctx.clip();ctx.fillStyle='#eef0f4';ctx.fillRect(-200,-420,400,840);fn();ctx.restore();ctx.restore();}
const CHAT=[['Dana R.','anyone else wake up w a random key??'],['Mike (Elm St)','yes!! brass, says SPARE'],['Pat','mine too. doesnt fit my door'],['Dana R.','not my car either'],['Joe','not mine. whose house is it for?? 😂'],['Mrs. Hale','I tried every door on our street.']];
function chatUI(t,n,o={}){fillRR(-200,-420,400,110,0,'#2b4a7a');T2('Elm Hollow Neighbors',-170,-360,24,'#fff',{w:900,align:'left'});T2('2,113 members',-170,-330,16,'#bcd0f0',{w:700,align:'left'});
  for(let i=0;i<CHAT.length;i++){const a=clamp(n-i);if(a<=0)continue;const yy=-270+i*112;ctx.save();ctx.globalAlpha=a;fillRR(-185,yy,330,96,18,i===5?'#fff4d6':'#fff');
    T2(CHAT[i][0],-165,yy+24,17,i===5?'#a3261b':'#2b4a7a',{w:900,align:'left'});ctx.font='700 17px MS';const w=CHAT[i][1];T2(w.length>30?w.slice(0,30):w,-165,yy+52,17,'#1b1d23',{w:700,align:'left'});if(w.length>30)T2(w.slice(30),-165,yy+76,17,'#1b1d23',{w:700,align:'left'});ctx.restore();}}
// the note from under the mat
const RULES=[["CHANGE THE LOCKS","EVERY YEAR."],["NEVER ANSWER A KNOCK","AFTER MIDNIGHT."],["IF THEY ALL GET KEYS,","DON'T BE HOME."]];
function rulesCard(t,o={}){const cy=o.cy??800,s=o.s??1;ctx.fillStyle='#3a3028';ctx.fillRect(-300,-300,1680,2520);
  // doormat
  ctx.save();ctx.translate(540,cy+60);ctx.rotate(.03);fillRR(-480,-560,960,1120,30,'#6a5232');for(let i=0;i<30;i++)line(-460,-540+i*37,460,-540+i*37,6,'rgba(40,28,14,.5)');T2('WELCOME',0,440,90,'rgba(30,20,10,.6)',{w:900});ctx.restore();
  ctx.save();ctx.translate(540,cy);ctx.scale(s,s);ctx.rotate(-.03+(o.tilt||0));
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-390,-430,800,880,16);ctx.fill();fillRR(-400,-440,800,880,6,'#f3ead2');
  for(let k=0;k<15;k++)line(-370,-300+k*50,370,-300+k*50,2,'rgba(90,120,170,.16)');
  T2('TO THE NEXT OWNER',0,-360,46,'#1b1d23',{w:900});line(-280,-325,280,-325,5,'#1b1d23');
  for(let r=0;r<3;r++){const k=o.reveal?o.reveal[r]:1;if(k<=0)continue;const y0=-230+r*210;ctx.save();ctx.beginPath();ctx.rect(-380,y0-50,760*clamp(k*1.15),200);ctx.clip();
    T2(`${r+1}.`,-330,y0,52,'#1b1d23',{w:900,align:'left'});RULES[r].forEach((s2,j)=>T2(s2,-250,y0+j*58,40,j===1?'#a3261b':'#1b1d23',{w:800,align:'left'}));ctx.restore();}
  T2('— R.',260,380,38,'#3b3d44',{w:800});ctx.restore();}
// wall calendar: one year
function calendar(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillRR(-260,-330,520,660,12,'#f4f1ea');fillRR(-260,-330,520,130,12,'#a3261b');T2(o.month||'NOVEMBER',0,-265,52,'#fff',{w:900});
  for(let r=0;r<5;r++)for(let c=0;c<7;c++){const d=r*7+c-0;const xx=-215+c*72,yy=-150+r*90;if(d>=1&&d<=30)T2(String(d),xx,yy,30,'#2a2c33',{w:800});}
  const q=o.circle??1;if(q>0){ctx.save();ctx.strokeStyle=K.red;ctx.lineWidth=9;ctx.beginPath();ctx.arc(-215+1*72,-150+4*90,40,-1.6,-1.6+6.3*q);ctx.stroke();ctx.restore();}
  ctx.restore();}
// moving box
function box(x,y,s,txt){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillRR(-150,-200,300,200,6,'#b78a55');line(-150,-140,150,-140,8,'#8e6a40');fillRR(-60,-120,120,40,4,'#f4f1ea');T2(txt,0,-100,20,'#2a2620',{w:900});ctx.restore();}
// my copy: faceless, same jacket, orange beanie, eyes glint
function copyMe(x,y,h,t,o={}){toon({x,y,h,jacket:'#2a3e5a',pants:'#14161b',blank:true,hatCol:'#0c0e14',glint:o.glint??.9,stripe:false,armL:o.armL,armR:o.armR});
  const hy=y-.83*h,r=.17*h;ctx.fillStyle='#c45530';ctx.beginPath();ctx.arc(0+x,hy-.02*h,r*1.02,Math.PI*1.02,Math.PI*1.98);ctx.fill();fillRR(x-r*1.06,hy-.07*h,r*2.12,.06*h,.025*h,'#9a4026');circ(x,hy-r-.03*h,.035*h,'#d86a40');}
function notes(x,y,t,a=1){for(let i=0;i<4;i++){const k=fract(t*.5+i*.25);ctx.save();ctx.globalAlpha=a*Math.sin(k*Math.PI);T2(i%2?'♪':'♫',x+Math.sin(k*6+i)*40+i*20,y-k*200,56,'#e9edf5',{w:900});ctx.restore();}}
