// ===================== Count the Holes (kallikantzaroi): places and things (v2) =====================
const K={y:'#ffc93c',red:'#ff3b30',ink:'#e9edf5',warm:'255,170,90',stone:'#8a8378',stoneD:'#5e584f',wall:'#e8e0d0',wallN:'#3a3446',wood:'#5a3c28',woodD:'#3e281a',blue:'#2f6fb5',sky0:'#050a1c',sky1:'#16244a',snow:'#dfe7f3',fur:'#17120f'};
function me(o){toon(Object.assign({jacket:'#5b6680',hat:'beanie',hatCol:'#f0683f',skin:'#e9b896',browCol:'#4a2e1f',stripe:false},o));}
function yiayia(o){toon(Object.assign({jacket:'#3b2f3a',pants:'#1c1a20',hat:'helm',hatCol:'#15141a',skin:'#e8bf9c',browCol:'#c9c2b8',stripe:false,tag:'YIAYIA'},o));}
function T2(s,x,y,size,col='#e9edf5',o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.font=`${o.w||800} ${size}px ${o.f||'MS'}`;ctx.fillStyle=col;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle='rgba(5,6,10,.9)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillText(s,x,y);ctx.restore();}
function chip(s,x,y,o={}){if((o.a??1)<=0)return;label(s,x,y,Object.assign({font:`800 ${o.size||32}px MS`,h:(o.size||32)*1.8,bg:o.bg||'rgba(12,16,28,.92)',col:o.col||'#e9edf5'},o));}
function popT(s,x,y,size,col,t,t0,o={}){const q=ss(seg(t,t0,t0+.25));if(q<=0)return;ctx.save();ctx.translate(x,y);const k=1.4-.4*q;ctx.scale(k,k);T2(s,0,0,size,col,{w:900,stroke:12,a:q*(o.a??1)});ctx.restore();}
function arrow(x1,y1,x2,y2,w,c,a=1,head=26){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  const an=Math.atan2(y2-y1,x2-x1);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-Math.cos(an-.45)*head,y2-Math.sin(an-.45)*head);ctx.lineTo(x2-Math.cos(an+.45)*head,y2-Math.sin(an+.45)*head);ctx.closePath();ctx.fill();ctx.restore();}
function rulesCard(t,o={}){const cy=o.cy??780,s=o.s??1;ctx.fillStyle=vgrad(0,1920,[[0,'#e2ddd0'],[1,'#b0aa9c']]);ctx.fillRect(-300,-300,1680,2520);line(-300,1500,1380,1500,8,'#8f8b80');
  ctx.save();ctx.translate(540,cy);ctx.scale(s,s);ctx.rotate(-.02+(o.tilt||0));
  ctx.fillStyle='rgba(0,0,0,.25)';rr(-400,-470,820,960,16);ctx.fill();fillRR(-410,-480,820,960,10,'#fbf6e6');
  fillRR(-120,-500,240,50,6,'rgba(230,220,180,.75)');
  for(let k=0;k<17;k++)line(-380,-330+k*48,380,-330+k*48,2,'rgba(90,120,170,.14)');
  text('RULES',-330,-360,'900 92px MS','#1b1d23','left');line(-330,-336,-30,-344,7,'#1b1d23');
  for(let r=0;r<3;r++){const k=o.reveal?o.reveal[r]:1;if(k<=0)continue;const y0=-250+r*235;
    ctx.save();ctx.beginPath();ctx.rect(-380,y0-60,760*clamp(k*1.15),220);ctx.clip();
    text(`${r+1}.`,-330,y0,'900 50px MS','#1b1d23','left');RULES[r].forEach((s2,j)=>text(s2,-250,y0+j*56,'800 42px MS',j===(r===0?1:r===1?1:1)?'#a3261b':'#1b1d23','left'));ctx.restore();}
  text('— YIAYIA',250,430,'800 40px MS','#3b3d44');ctx.restore();}
const RULES=[["KEEP THE FIRE","BURNING","UNTIL DAWN."],["LEAVE THE COLANDER","ON THE STEP."],["IF SOMETHING ASKS","YOU TO COUNT,","DON'T."]];
// ---------- a kallikantzaros: small, hairy, goat ears and little horns, long fingers, red eyes. feet at (x,y), s = scale (1 = ~420 px tall) ----------
function kalli(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip?-1:1),s);const C=o.col||K.fur,a=o.a??1;ctx.globalAlpha=a;
  const fuzz=(cx,cy,rx,ry,n,seed)=>{const r=rng(seed);ctx.fillStyle=C;ctx.beginPath();for(let i=0;i<=n;i++){const an=i/n*6.283,k=1+(r()-.5)*.28+Math.sin(t*3+i)*.02;const px=cx+Math.cos(an)*rx*k,py=cy+Math.sin(an)*ry*k;i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.closePath();ctx.fill();};
  // legs (crouched), body, head
  line(-55,-60,-70,0,34,C);line(55,-60,70,0,34,C);ell(-80,0,40,16,0,C);ell(80,0,40,16,0,C);
  fuzz(0,-150,120,120,40,7);fuzz(0,-300,95,85,36,11);
  // ears + horns
  ctx.fillStyle=C;ctx.beginPath();ctx.moveTo(-70,-320);ctx.lineTo(-165,-350);ctx.lineTo(-80,-290);ctx.fill();ctx.beginPath();ctx.moveTo(70,-320);ctx.lineTo(165,-350);ctx.lineTo(80,-290);ctx.fill();
  ctx.strokeStyle='#3a2f26';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-35,-370);ctx.quadraticCurveTo(-55,-420,-20,-445);ctx.stroke();ctx.beginPath();ctx.moveTo(35,-370);ctx.quadraticCurveTo(55,-420,20,-445);ctx.stroke();
  // rim light so it is never a black blob
  ctx.strokeStyle=o.rim||'rgba(255,170,90,.55)';ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,-300,92,-2.6,-.5);ctx.stroke();ctx.beginPath();ctx.arc(0,-150,118,-2.8,-.3);ctx.stroke();
  // eyes
  for(const sx of[-1,1]){glow(sx*36,-305,50,'rgba(255,40,30,1)',.6*a);ell(sx*36,-305,17,13,0,'#ff3b30');circ(sx*36+4*(o.lx||0),-305,5,'#ffe9a0');}
  if(o.grin){ctx.fillStyle='#e8e0c8';for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(i*14-7,-262);ctx.lineTo(i*14+7,-262);ctx.lineTo(i*14,-246);ctx.fill();}}
  // arms: one long finger pointing (counting) if o.point (0..1 = which hole side)
  const px=o.point!=null?lerp(60,190,o.point):150,py=o.point!=null?-40:-120;line(70,-190,120,-110,24,C);line(120,-110,px,py,18,C);line(px,py,px+38,py+16,7,C);
  line(-70,-190,-120,-110,24,C);line(-120,-110,-150,-60,18,C);
  ctx.restore();}
// ---------- the colander: o.top = seen from above (rings of holes) else side view on the step ----------
function colander(x,y,s,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  if(o.top){circ(0,0,220,'#b9c0c8');circ(0,0,200,'#8d949c');circ(0,0,190,'#a9b0b8');const hl=o.hl??-1;let n=0;
    for(const[r,m]of[[0,1],[55,8],[105,14],[155,20]])for(let i=0;i<m;i++){const an=i/m*6.283+(r%2)*.1;const hx=Math.cos(an)*r,hy=Math.sin(an)*r;circ(hx,hy,12,n===hl?K.y:'#1d2026');if(n===hl)glow(hx,hy,40,'rgba(255,201,60,1)',.8);n++;}
    fillRR(-280,-20,60,40,14,'#9aa1a9');fillRR(220,-20,60,40,14,'#9aa1a9');}
  else{ctx.fillStyle='#a9b0b8';ctx.beginPath();ctx.moveTo(-150,-110);ctx.lineTo(150,-110);ctx.quadraticCurveTo(140,0,0,0);ctx.quadraticCurveTo(-140,0,-150,-110);ctx.fill();ell(0,-110,150,26,0,'#c9d0d8');ell(0,-110,132,18,0,'#6b727a');
    for(let r=0;r<2;r++)for(let i=0;i<7-r;i++)circ(-90+i*30+r*15,-72+r*34,6,'#2a2e35');fillRR(-200,-118,50,18,8,'#9aa1a9');fillRR(150,-118,50,18,8,'#9aa1a9');}
  ctx.restore();}
// ---------- a stone hearth with a fire. lvl 0..1 (1 = roaring, ~.15 embers) ----------
function hearth(x,y,s,t,lvl,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  fillRR(-380,-620,760,640,20,K.stone);for(let i=0;i<22;i++){const r=rng(i+40);fillRR(-370+r()*680,-600+r()*580,70+r()*50,40+r()*20,8,i%2?K.stoneD:'#9a9286');}
  fillRR(-420,-680,840,70,10,K.woodD);ctx.fillStyle='#120d0b';ctx.beginPath();ctx.moveTo(-240,0);ctx.lineTo(-240,-330);ctx.quadraticCurveTo(0,-460,240,-330);ctx.lineTo(240,0);ctx.closePath();ctx.fill();
  // logs
  fillRR(-160,-60,320,50,25,'#3b2416');fillRR(-120,-100,240,46,23,'#4a2e1c');
  // embers
  for(let i=0;i<16;i++){const r=rng(i+3);const ex=-160+r()*320,ey=-30-r()*60;circ(ex,ey,6+r()*8,`rgba(255,${100+r()*80|0},40,${.4+.5*Math.abs(Math.sin(t*2+i))})`);}
  glow(0,-60,240*(.4+lvl),'rgba(255,140,50,1)',.35+.4*lvl);
  // flames
  if(lvl>.12){const n=7;for(let i=0;i<n;i++){const fx=-150+i*50,h=(120+80*Math.sin(t*9+i*1.7)+60*Math.sin(t*5.3+i))*lvl*1.4;
    ctx.fillStyle=i%2?'#ffb13b':'#ff7a2a';ctx.beginPath();ctx.moveTo(fx-34,-70);ctx.quadraticCurveTo(fx-30,-70-h*.6,fx+Math.sin(t*7+i)*14,-70-h);ctx.quadraticCurveTo(fx+30,-70-h*.6,fx+34,-70);ctx.closePath();ctx.fill();
    ctx.fillStyle='#ffe58a';ctx.beginPath();ctx.moveTo(fx-14,-70);ctx.quadraticCurveTo(fx,-70-h*.55,fx+14,-70);ctx.fill();}}
  if(o.eyes){const a=o.eyes;for(const sx of[-1,1]){glow(sx*40,-370,60,'rgba(255,40,30,1)',.6*a);ell(sx*40,-370,18,12,0,`rgba(255,59,48,${a})`);}}
  if(o.soot)for(let i=0;i<30;i++){const r=rng(i+90);const sx=-200+r()*400,sy=-420+((t*(120+r()*120)+r()*500)%440);circ(sx,sy,3+r()*5,'#2b2622',.8);}
  ctx.restore();}
// a warm room wash from the fire (screen space), k = fire level
function warmth(k){ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=`rgba(${K.warm},${.06+.12*k})`;ctx.fillRect(0,0,1080,1920);ctx.restore();}
// a cosy stone room: wall, floor, beam
function room(t,o={}){ctx.fillStyle=vgrad(-300,1500,[[0,'#2c2430'],[1,'#4a3a3a']]);ctx.fillRect(-300,-300,1680,1800);
  for(let i=0;i<14;i++)fillRR(-300+i*130,-300,8,1800,4,'rgba(0,0,0,.12)');fillRR(-300,120,1680,60,6,K.woodD);
  ctx.fillStyle=vgrad(1500,2300,[[0,'#3a2a20'],[1,'#22180f']]);ctx.fillRect(-300,1500,1680,900);for(let i=0;i<9;i++)line(-300,1540+i*90,1380,1540+i*90,4,'rgba(0,0,0,.25)');}
// night sky + snowy peaks
function mountainsGR(t){ctx.fillStyle=vgrad(-300,1300,[[0,K.sky0],[1,K.sky1]]);ctx.fillRect(-300,-300,1680,2520);for(const s of SKYSTARS)circ(s[0]*.6,s[1]*1.3,s[2],'#fff',s[3]);
  circ(820,280,60,'#f3efe0');glow(820,280,200,'rgba(240,235,210,1)',.3);
  ctx.fillStyle='#2a3450';ctx.beginPath();ctx.moveTo(-300,1100);[[0,700],[200,560],[420,820],[650,520],[900,760],[1100,620],[1380,900]].forEach(([x,y])=>ctx.lineTo(x,y));ctx.lineTo(1380,1300);ctx.lineTo(-300,1300);ctx.fill();
  ctx.fillStyle=K.snow;[[200,560],[650,520],[1100,620]].forEach(([x,y])=>{ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-90,y+110);ctx.lineTo(x-20,y+80);ctx.lineTo(x+30,y+120);ctx.lineTo(x+100,y+100);ctx.closePath();ctx.fill();});}
// a white village house with a blue door and a chimney. (x,y) = door bottom centre
function vhouse(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);fillRR(-300,-520,600,520,10,K.wall);ctx.fillStyle='#b5563a';ctx.beginPath();ctx.moveTo(-340,-510);ctx.lineTo(0,-700);ctx.lineTo(340,-510);ctx.fill();
  fillRR(150,-760,90,180,6,'#d8d0c0');if(o.smoke!==false)for(let i=0;i<6;i++){const k=((t*.25+i/6)%1);circ(195+Math.sin(k*6+i)*30,-780-k*400,30+k*50,'#c9c6d6',.25*(1-k));}
  fillRR(-80,-300,160,300,8,K.blue);circ(50,-150,9,'#d9c27a');fillRR(-230,-380,120,120,6,o.win||'#ffcf7a');glow(-170,-320,120,'rgba(255,200,110,1)',.4);line(-170,-380,-170,-260,6,K.wall);line(-230,-320,-110,-320,6,K.wall);
  fillRR(-130,0,260,40,6,'#bdb6a8');ctx.restore();}
// the door from inside, with the gap underneath. o.shadow: feet in the gap; o.open 0..1
function doorIn(x,y,t,o={}){fillRR(x-260,y-1100,520,1100,10,'#4a2f1e');for(let i=0;i<3;i++)fillRR(x-220,y-1060+i*350,440,300,10,'#563724');circ(x+190,y-560,16,'#c9a85a');
  fillRR(x-262,y-4,524,14,4,'rgba(255,220,170,.55)');if(o.shadow){for(const s of[-1,1])fillRR(x+s*60-30,y-4,60,14,4,'#0b0809');}
  if(o.open>0){ctx.save();ctx.fillStyle='#0c1020';fillRR(x-260,y-1100,520*o.open,1100,4,'#0c1328');ctx.restore();}}
// a speech bubble (white, dark text)
function bubble(s,x,y,a,o={}){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.font=`900 ${o.size||52}px MS`;const lines=s.split('\n');const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+80,h=lines.length*(o.size||52)*1.2+50;
  fillRR(x-w/2,y-h/2,w,h,30,o.bg||'#f4f1ea');ctx.fillStyle=o.bg||'#f4f1ea';ctx.beginPath();ctx.moveTo(x-30,y+h/2-2);ctx.lineTo(x+(o.tail||-60),y+h/2+60);ctx.lineTo(x+30,y+h/2-2);ctx.fill();
  ctx.fillStyle=o.col||'#14161b';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,i)=>ctx.fillText(l,x,y+(i-(lines.length-1)/2)*(o.size||52)*1.2));ctx.restore();}
// a calendar page
function calPage(x,y,s,txt,sub,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(o.rot||0);fillRR(-150,-170,300,340,16,'#f4f1ea');fillRR(-150,-170,300,80,16,'#c0392b');fillRR(-150,-110,300,20,0,'#c0392b');
  text(sub,0,-128,'900 34px MS','#fff');text(txt,0,40,'900 130px MS','#1b1d23');if(o.circle){ctx.strokeStyle=K.red;ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(0,40,120,90,-.1,0,7);ctx.stroke();}ctx.restore();}
