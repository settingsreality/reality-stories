// ===================== Five Stars: places and things (v2, 1080x1920) =====================
const F={red:'#ff3b30',y:'#ffc93c',star:'#ffb400',warm:'255,196,120',cold:'150,180,255',wall:'#3b4258',wallD:'#2a3044',floor:'#3e2d22',door:'#d9d4c6',doorD:'#b8b2a2',app:'#ff5a5f'};
function me(o){toon(Object.assign({jacket:'#3d5a80',hat:'beanie',hatCol:'#f0683f',skin:'#e9b896',browCol:'#4a2e1f',stripe:false},o));}
function T2(s,x,y,size,col='#e9edf5',o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.font=`${o.w||800} ${size}px ${o.f||'MS'}`;ctx.fillStyle=col;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle='rgba(5,6,10,.9)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillText(s,x,y);ctx.restore();}
function chip(s,x,y,o={}){if((o.a??1)<=0)return;label(s,x,y,Object.assign({font:`800 ${o.size||32}px MS`,h:(o.size||32)*1.8,bg:o.bg||'rgba(12,16,28,.92)',col:o.col||'#e9edf5'},o));}
function popT(s,x,y,size,col,t,t0,o={}){const q=ss(seg(t,t0,t0+.25));if(q<=0)return;ctx.save();ctx.translate(x,y);const k=1.4-.4*q;ctx.scale(k,k);T2(s,0,0,size,col,{w:900,stroke:12,a:q*(o.a??1)});ctx.restore();}
function stars(x,y,sz,n=5,col=F.star){for(let i=0;i<n;i++){ctx.save();ctx.translate(x+i*sz*1.15,y);ctx.fillStyle=col;ctx.beginPath();for(let k=0;k<10;k++){const r=k%2?sz*.22:sz*.5,a=-Math.PI/2+k*Math.PI/5;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.fill();ctx.restore();}}
// ---------- the phone ----------
function phoneFrame(x,y,s,fn,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(o.rot||0);glow(0,0,560,'rgba(150,190,255,1)',o.glow??.2);
  fillRR(-220,-440,440,880,58,'#0d0f14');fillRR(-205,-425,410,850,48,'#16181f');ctx.save();rr(-195,-415,390,830,42);ctx.clip();ctx.fillStyle='#f4f4f6';ctx.fillRect(-200,-420,400,840);fn();ctx.restore();ctx.restore();}
function appBar(title,sub){fillRR(-200,-420,400,120,0,F.app);T2(title,-170,-360,26,'#fff',{w:900,align:'left'});if(sub)T2(sub,-170,-328,16,'#ffe0e0',{w:700,align:'left'});}
// one review card in the phone (y = top)
function reviewCard(y,name,txt,o={}){fillRR(-180,y,360,o.h||170,18,o.hi?'#fff4d6':'#fff');circ(-145,y+40,22,o.av||'#9aa4b8');T2(name,-112,y+32,18,'#1b1d23',{w:900,align:'left'});stars(-104,y+58,16);
  T2(o.when||'',170,y+32,14,o.hi?'#a3261b':'#7a7f8a',{w:800,align:'right'});(Array.isArray(txt)?txt:[txt]).forEach((s,j)=>T2(s,-160,y+96+j*28,19,'#2a2c33',{w:700,align:'left'}));}
// the listing page
function listingUI(t,o={}){appBar('The Quiet House','Entire home · 1 guest');ctx.fillStyle='#1e2436';ctx.fillRect(-200,-300,400,230);house(0,-80,.34,{lit:1});
  T2('★ 4.9',-170,-35,30,'#1b1d23',{w:900,align:'left'});T2('· 41 reviews',-60,-35,22,'#5a5f6a',{w:800,align:'left'});
  reviewCard(10,'A guest','"Lovely stay. 10/10."',{when:o.when||'2 min ago',hi:o.hi,h:150});
  if(o.pin){fillRR(-180,180,360,90,16,'#fde8e8');T2('📍 Posted from: inside the home',0,225,18,'#a3261b',{w:900});}}
// ---------- my house, outside, a little cartoon ----------
function house(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillRR(-260,-300,520,300,4,'#5a6684');poly([-300,-295,0,-500,300,-295],'#2c3246');
  for(const wx of[-190,100]){fillRR(wx,-230,90,100,4,o.lit?'rgba(255,196,110,.95)':'#141a2a');if(o.lit)glow(wx+45,-180,150,`rgba(${F.warm},1)`,.35);}
  fillRR(-35,-150,70,150,3,'#6b2f2a');ctx.restore();}
// ---------- the map ----------
function mapView(t,o={}){fillAll('#1a2030');for(let i=-6;i<20;i++){line(-200,i*130+((i*37)%60),1300,i*130-80,i%4?14:30,'#262e42');line(i*120,-200,i*120+180,2200,i%3?14:28,'#262e42');}
  ctx.fillStyle='#1d3a2c';ctx.beginPath();ctx.ellipse(220,1500,260,180,.3,0,7);ctx.fill();ctx.fillStyle='#173048';ctx.beginPath();ctx.ellipse(900,500,240,160,-.4,0,7);ctx.fill();
  const R=rng(4);for(let i=0;i<24;i++){const x=R()*1080,y=R()*1920;if(Math.hypot(x-540,y-1000)<240)continue;fillRR(x-14,y-14,28,28,6,'#3a4258');}
  // my pin
  const q=o.pin??1;ctx.save();ctx.translate(540,1000);ctx.scale(q,q);glow(0,-60,300,'rgba(255,90,95,1)',.35);ctx.fillStyle=F.app;ctx.beginPath();ctx.arc(0,-110,70,Math.PI,0);ctx.lineTo(0,0);ctx.closePath();ctx.fill();circ(0,-110,28,'#fff');ctx.restore();
  const b=o.bubble??0;if(b>0){ctx.save();ctx.globalAlpha=b;fillRR(250,620,580,210,30,'#fff');poly([500,825,540,870,580,825],'#fff');house(330,790,.22,{lit:1});
    T2('The Quiet House',440,680,40,'#1b1d23',{w:900,align:'left'});stars(452,735,34);T2('4.9',640,737,36,'#1b1d23',{w:900,align:'left'});T2('Hotel · 41 reviews',440,790,26,'#5a5f6a',{w:800,align:'left'});ctx.restore();}}
// ---------- inside: my hallway with the hall closet ----------
// o.open 0..1 (closet door), o.eyes 0..1, o.me fn, o.light ('warm' lamp on | 'dark'), o.coatHand 0..1
function hallway(t,o={}){const dark=o.dark??0;ctx.fillStyle=F.wall;ctx.fillRect(-400,-400,1880,2000);for(let i=0;i<24;i++)line(-400+i*80,-400,-400+i*80,1500,3,'rgba(20,26,40,.25)');
  ctx.fillStyle=vgrad(1500,2300,[[0,F.floor],[1,'#21160f']]);ctx.fillRect(-400,1500,1880,900);fillRR(-400,1480,1880,24,0,'#262030');
  // picture frame + lamp on a table, left
  fillRR(40,640,240,180,6,'#c9b98a');fillRR(58,658,204,144,4,'#33405a');house(160,790,.18,{});
  fillRR(40,1250,260,24,6,'#5a3e2c');line(70,1274,70,1500,10,'#3a281c');line(270,1274,270,1500,10,'#3a281c');
  if(!dark){fillRR(130,1130,80,120,10,'#e8d8b0');line(170,1250,170,1180,6,'#3a281c');glow(170,1160,520,`rgba(${F.warm},1)`,.35);}
  // closet: frame, dark inside, coats, eyes, door panel swinging toward us (hinge on the left of the frame)
  const dx=480,dy=520,dw=420,dh=980,op=clamp(o.open||0);fillRR(dx-28,dy-28,dw+56,dh+28,6,'#e6e1d4');
  ctx.fillStyle='#05060a';ctx.fillRect(dx,dy,dw,dh);
  ctx.save();ctx.beginPath();ctx.rect(dx+dw*(1-op)*0,dy,dw,dh);ctx.clip();
  for(let i=0;i<5;i++){const cx=dx+50+i*80;line(cx,dy+90,cx,dy+120,4,'#3a3a40');ctx.fillStyle=['#2a2420','#1e2430','#2c1e1e','#20262a','#28221c'][i];ctx.beginPath();ctx.moveTo(cx-40,dy+130);ctx.lineTo(cx+40,dy+130);ctx.lineTo(cx+52,dy+640);ctx.lineTo(cx-52,dy+640);ctx.fill();}
  line(dx,dy+92,dx+dw,dy+92,8,'#4a4a52');
  if((o.eyes||0)>0){const pw0=dw*(1-op*.82),gp=dw-pw0,ex=dx+pw0+gp*.5,ey=dy+380,es=Math.min(38,gp*.28);ctx.globalAlpha=o.eyes;ell(ex,ey-20,Math.min(120,gp*.5),170,0,'#020203');for(const s of[-1,1]){circ(ex+s*es,ey,Math.min(13,gp*.12),'#f4f1e8');glow(ex+s*es,ey,60,'rgba(255,250,230,1)',.5);}ctx.globalAlpha=1;}
  if((o.hand||0)>0){const hy=dy+lerp(980,720,o.hand);ctx.fillStyle='#0c0d10';for(let k=0;k<4;k++)fillRR(dx+dw*.5+k*26-50,hy-80,18,110,9,'#0c0d10');fillRR(dx+dw*.5-60,hy,110,80,30,'#0c0d10');}
  ctx.restore();
  // the door panel: closed = fills the frame; opening = narrows toward the hinge (left) and turns lighter
  const pw=dw*(1-op*.82);fillRR(dx,dy,pw,dh,4,F.door);for(const yy of[dy+60,dy+520])fillRR(dx+30,yy,Math.max(10,pw-60),400,6,F.doorD);circ(dx+pw-40,dy+520,20,'#b89a50');
  if(op>0){ctx.globalAlpha=.5*op;ctx.fillStyle='#000';ctx.fillRect(dx+pw,dy,10,dh);ctx.globalAlpha=1;}
  if(o.sign){ctx.save();ctx.translate(dx+pw/2,dy+300);ctx.rotate(.04);fillRR(-110,-50,220,100,8,'#fff8e0');T2('DO NOT',0,-14,30,'#a3261b',{w:900});T2('OPEN',0,22,30,'#a3261b',{w:900});ctx.restore();}
  if(dark){ctx.fillStyle=`rgba(3,4,10,${.55*dark})`;ctx.fillRect(-400,-400,1880,2600);}
  if(o.me){glow(300,1400,700,`rgba(${F.cold},1)`,.12*dark);o.me();}
  const vg=ctx.createRadialGradient(540,1000,300,540,1000,1300);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(2,3,8,.6)');ctx.fillStyle=vg;ctx.fillRect(-400,-400,1880,2600);}
// ---------- the house rules card (pinned like a hotel card) ----------
const RULES=[["CHECK IN","AFTER DARK."],["NEVER OPEN","THE HALL CLOSET."],["LEAVE BY MIDNIGHT,","OR STAY FOREVER."]];
function rulesCard(t,o={}){const cy=o.cy??800,s=o.s??1;fillAll('#0a0c14');glow(540,900,900,`rgba(${F.warm},1)`,.12);
  ctx.save();ctx.translate(540,cy);ctx.scale(s,s);ctx.rotate(-.02+(o.tilt||0));
  ctx.fillStyle='rgba(0,0,0,.4)';rr(-390,-440,800,900,20);ctx.fill();fillRR(-400,-450,800,900,20,'#fbf8f0');fillRR(-400,-450,800,120,20,F.app);fillRR(-400,-350,800,20,0,F.app);
  T2('HOUSE RULES',0,-390,54,'#fff',{w:900});T2('The Quiet House · ★ 4.9',0,-290,28,'#7a7f8a',{w:800});
  for(let r=0;r<3;r++){const k=o.reveal?o.reveal[r]:1;if(k<=0)continue;const y0=-190+r*190;ctx.save();ctx.beginPath();ctx.rect(-380,y0-50,760*clamp(k*1.15),180);ctx.clip();
    T2(`${r+1}.`,-330,y0,52,'#1b1d23',{w:900,align:'left'});RULES[r].forEach((s2,j)=>T2(s2,-250,y0+j*58,42,j===1?'#a3261b':'#1b1d23',{w:800,align:'left'}));ctx.restore();}
  T2('— your host',200,380,34,'#3b3d44',{w:800});ctx.restore();}
// ---------- the bed photo: me asleep, closet door ajar behind ----------
function bedroom(t,o={}){ctx.fillStyle='#232a3e';ctx.fillRect(-400,-400,1880,2600);ctx.fillStyle='#1a1f2e';ctx.fillRect(-400,1300,1880,900);
  // closet door at the back, ajar by o.open
  const dx=700,dy=360,dw=260,dh=760;fillRR(dx-16,dy-16,dw+32,dh+16,4,'#cfcabc');fillRR(dx,dy,dw,dh,2,'#020203');const pw=dw*(1-clamp(o.open||0)*.8);fillRR(dx,dy,pw,dh,2,'#bdb8a8');
  if((o.eyes||0)>0)for(const s of[-1,1])circ(dx+pw+(dw-pw)*.5+s*16,dy+260,6,'#f4f1e8',o.eyes);
  // bed
  fillRR(80,820,140,500,12,'#4a3326');fillRR(120,1100,820,240,24,'#e6e1d6');
  fillRR(140,1060,190,140,40,'#f4f1ea');
  ctx.save();ctx.translate(620,1150);ctx.rotate(-Math.PI/2);me({x:0,y:0,h:460,blink:1,brow:'flat',mouth:'flat'});ctx.restore();
  fillRR(330,1040,620,240,40,'#5a7aa8');for(let i=0;i<4;i++)line(380+i*140,1060,400+i*140,1260,4,'rgba(255,255,255,.12)');}
// a photo print with a white border; fn draws the scene into a 1080x1920 world scaled to fit
function photo(x,y,w,h,rot,fn,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle='rgba(0,0,0,.4)';ctx.fillRect(-w/2+10,-h/2+14,w,h);fillRR(-w/2,-h/2,w,h,6,'#f6f4ee');
  ctx.save();rr(-w/2+18,-h/2+18,w-36,h-90,4);ctx.clip();ctx.translate(-w/2+18,-h/2+18);const sc=(w-36)/1080;ctx.scale(sc,sc);ctx.translate(0,-(1920-(h-90)/sc)/2);fn();
  ctx.fillStyle='rgba(20,40,80,.25)';ctx.fillRect(-400,-400,2000,3000);ctx.restore();
  if(o.cap)T2(o.cap,0,h/2-38,Math.min(30,w*.07),'#2a2c33',{w:800});ctx.restore();}
// ---------- the booking ----------
function bookingUI(t,o={}){appBar('Your trip','The Quiet House');const rows=[['GUEST','You',false],['CHECK-IN','The day you moved in',false],['CHECK-OUT','Tonight, 12:00 AM',true],['HOST','Lives on site',false]];
  rows.forEach((r,i)=>{const a=clamp(o.n-i);if(a<=0)return;const yy=-270+i*150;ctx.save();ctx.globalAlpha=a;fillRR(-180,yy,360,130,18,r[2]?'#fde8e8':'#fff');T2(r[0],-160,yy+36,16,'#7a7f8a',{w:900,align:'left'});
    T2(r[1],-160,yy+82,r[1].length>16?22:30,r[2]?'#a3261b':'#1b1d23',{w:900,align:'left'});ctx.restore();});
  fillRR(-180,340,360,60,30,F.app);T2('Message host',0,370,22,'#fff',{w:900});}
function notif(x,y,s,a,msg){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.scale(s,s);fillRR(-460,-90,920,180,36,'rgba(244,244,248,.97)');fillRR(-430,-60,120,120,26,F.app);house(-370,40,.15,{lit:1});
  T2('THE QUIET HOUSE · now',-280,-38,26,'#7a7f8a',{w:800,align:'left'});T2(msg,-280,18,36,'#1b1d23',{w:900,align:'left'});ctx.restore();}
function clockFace(x,y,r,hh,mm,o={}){circ(x,y,r+14,'#1b1d23');circ(x,y,r,'#f4f1ea');for(let i=0;i<12;i++){const a=i/12*6.283;line(x+Math.sin(a)*r*.82,y-Math.cos(a)*r*.82,x+Math.sin(a)*r*.92,y-Math.cos(a)*r*.92,i%3?4:9,'#1b1d23');}
  const ma=mm/60*6.283,ha=(hh%12+mm/60)/12*6.283;line(x,y,x+Math.sin(ha)*r*.5,y-Math.cos(ha)*r*.5,14,'#1b1d23');line(x,y,x+Math.sin(ma)*r*.78,y-Math.cos(ma)*r*.78,8,'#1b1d23');
  const sa=(o.sec||0)/60*6.283;line(x,y,x+Math.sin(sa)*r*.85,y-Math.cos(sa)*r*.85,4,F.red);circ(x,y,12,F.red);}
