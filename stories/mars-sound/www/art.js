// ===================== Two Speeds of Sound: art (v2 vertical explainer, How Time Works look) =====================
const U={bg0:'#05070f',bg1:'#0c1430',grid:'rgba(120,150,220,.07)',ink:'#e9edf5',dim:'rgba(233,237,245,.6)',y:'#ffc93c',red:'#ff5a48',grn:'#3ee08a',B:'#5b8cff',or:'#ff9a3c',cy:'#5fd8ff',
  m0:'#3a1a12',m1:'#a4492a',m2:'#d27a4a',sky0:'#2a1410',sky1:'#c98a62',hi:'#5fd8ff',lo:'#ff7a4a'};
function space(t,o={}){ctx.fillStyle=vgrad(0,1920,[[0,o.c0||U.bg0],[1,o.c1||U.bg1]]);ctx.fillRect(-300,-300,1680,2520);
  const s=o.s||90;for(let x=-s*3;x<1380;x+=s)line(x,-300,x,2220,1.5,U.grid);for(let y=-s*3;y<2220;y+=s)line(-300,y,1380,y,1.5,U.grid);
  if(o.stars!==false)for(let i=0;i<70;i++)circ(hash(i*1.7)*1080,hash(i*3.3)*1920,1+hash(i*9.1)*2.2,'#dfe8ff',.25+.35*hash(i*5.5));}
function T2(s,x,y,size,col=U.ink,o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.font=`${o.w||800} ${size}px ${o.f||'MS'}`;ctx.fillStyle=col;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle='rgba(5,6,10,.9)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillText(s,x,y);ctx.restore();}
function chip(s,x,y,o={}){if((o.a??1)<=0)return;label(s,x,y,Object.assign({font:`800 ${o.size||32}px MS`,h:(o.size||32)*1.8,bg:o.bg||'rgba(12,16,28,.92)',col:o.col||U.ink},o));}
function popT(s,x,y,size,col,t,t0,o={}){const q=ss(seg(t,t0,t0+.25));if(q<=0)return;ctx.save();ctx.translate(x,y);const k=1.4-.4*q;ctx.scale(k,k);T2(s,0,0,size,col,{w:900,stroke:12,a:q*(o.a??1)});ctx.restore();}
function arrow(x1,y1,x2,y2,w,c,a=1,head=22){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  const an=Math.atan2(y2-y1,x2-x1);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-Math.cos(an-.45)*head,y2-Math.sin(an-.45)*head);ctx.lineTo(x2-Math.cos(an+.45)*head,y2-Math.sin(an+.45)*head);ctx.closePath();ctx.fill();ctx.restore();}
function bar(x,y,w,h,k,col,lab,val){fillRR(x,y,w,h,h/2,'rgba(255,255,255,.08)');if(k>0)fillRR(x,y,Math.max(h,w*clamp(k)),h,h/2,col);T2(lab,x,y-36,30,U.dim,{align:'left',w:800});T2(val,x+w,y-36,38,col,{align:'right',w:900});}
function me2(o){toon(Object.assign({jacket:'#2f4f7a',hat:'beanie',hatCol:'#f0683f',stripe:false,skin:'#e9b896',browCol:'#4a2e1f'},o));}
// astronaut: toon in a white suit with a glass bubble helmet (beanie inside, it's still me)
function astro(o){const h=o.h||600;toon(Object.assign({jacket:'#e8e6e0',pants:'#cfcac0',boots:'#8a8f99',hat:'beanie',hatCol:o.hatCol||'#f0683f',stripe:false,skin:'#e9b896',browCol:'#4a2e1f'},o));
  const hx=o.x+(o.face||0)*.04*h,hy=o.y+(o.bob||0)-.83*h;ctx.save();ctx.globalAlpha=.9;ctx.strokeStyle='rgba(220,240,255,.85)';ctx.lineWidth=h*.012;ctx.beginPath();ctx.arc(hx,hy,h*.24,0,7);ctx.stroke();
  circ(hx,hy,h*.24,'#bfe6ff',.12);ctx.globalAlpha=.6;ctx.strokeStyle='#fff';ctx.lineWidth=h*.012;ctx.beginPath();ctx.arc(hx,hy,h*.2,-2.6,-1.9);ctx.stroke();ctx.restore();}
// Mars landscape. o.sky false = keep grid background
function mars(t,o={}){ctx.fillStyle=vgrad(-300,1300,[[0,U.sky0],[.75,'#6e3a26'],[1,U.sky1]]);ctx.fillRect(-300,-300,1680,1700);
  circ(840,260,26,'#e8f0ff',.85);glow(840,260,120,'rgba(150,190,255,1)',.25);
  const R=rng(31);ctx.fillStyle='#7a3a22';ctx.beginPath();ctx.moveTo(-300,1150);for(let i=0;i<=12;i++)ctx.lineTo(-300+i*150,1060-R()*140);ctx.lineTo(1400,1300);ctx.lineTo(-300,1300);ctx.fill();
  ctx.fillStyle=vgrad(1100,2200,[[0,'#b4562f'],[1,'#5a2414']]);ctx.fillRect(-300,1120,1680,1200);
  const R2=rng(32);for(let i=0;i<40;i++){const y=1150+R2()*800,s=(y-1100)/800;ell(R2()*1380-150,y,(10+R2()*40)*s+4,(6+R2()*20)*s+2,0,'#6e2c18',.8);}}
// sound wave rings. col, wavelength lam, speed v (px/s), from (x,y), age since t0, clipped to a max radius
function rings(x,y,t,t0,o={}){const age=t-t0;if(age<=0)return;const v=o.v||300,lam=o.lam||60,R=Math.min(age*v,o.max||1200);ctx.save();ctx.strokeStyle=o.col||U.hi;ctx.lineWidth=o.w||6;
  for(let r=R;r>20;r-=lam){const a=(o.a??1)*(1-r/(o.max||1200))*clamp((R-r)/lam+1);if(a<=0)continue;ctx.globalAlpha=a;ctx.beginPath();if(o.arc)ctx.arc(x,y,r,o.arc[0],o.arc[1]);else ctx.arc(x,y,r,0,7);ctx.stroke();}ctx.restore();}
// a travelling sine wave packet from x0 toward +x, front at xf, col
function wavePacket(x0,xf,y,amp,lam,col,t,o={}){if(xf<=x0)return;ctx.save();ctx.strokeStyle=col;ctx.lineWidth=o.w||7;ctx.lineCap='round';ctx.globalAlpha=o.a??1;ctx.beginPath();
  for(let x=x0;x<=xf;x+=3){const k=clamp((xf-x)/60)*clamp((x-x0)/60);const yy=y+Math.sin((x-xf)/lam*6.283+t*0)*amp*k;x===x0?ctx.moveTo(x,yy):ctx.lineTo(x,yy);}ctx.stroke();
  circ(xf,y,10,col);glow(xf,y,60,col,.5);ctx.restore();}
// the rover (side view, simplified): body, mast with camera head + laser, 6 wheels
function rover(x,y,s,t,o={}){ctx.save();ctx.translate(x,y);ctx.scale(s*(o.flip?-1:1),s);
  for(const wx of[-170,-30,120]){circ(wx,-50,52,'#2b2d33');circ(wx,-50,30,'#6a6f7c');circ(wx,-50,10,'#c9ccd4');}
  line(-170,-60,-30,-120,14,'#9aa0ab');line(-30,-120,120,-60,14,'#9aa0ab');
  fillRR(-210,-230,380,120,16,'#e8e4da');fillRR(-210,-130,380,24,6,'#b9b3a6');fillRR(110,-280,90,70,10,'#c8c2b6');
  line(-150,-230,-150,-420,16,'#d9d4c8');fillRR(-210,-500,130,90,14,'#e8e4da');circ(-100,-455,22,'#1a1c22');circ(-100,-455,9,'#5fd8ff');
  // microphone on the mast head
  fillRR(-232,-470,30,50,10,'#3a3d46');glow(-217,-445,50,'rgba(62,224,138,1)',o.mic?.6*o.mic:0);
  if(o.laser){const a=o.laser;ctx.save();ctx.globalAlpha=a;line(-100,-455,o.lx??-700,o.ly??-60,6,'#ff4040');glow(o.lx??-700,o.ly??-60,90,'rgba(255,120,80,1)',.8);ctx.restore();}
  fillRR(-60,-260,110,30,8,'#2b2f3a');ctx.restore();}
// Ingenuity: small box body, legs, two stacked rotors (spinning blur)
function heli(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);line(-50,0,-80,60,6,'#c9ccd4');line(50,0,80,60,6,'#c9ccd4');
  fillRR(-45,-60,90,70,12,'#d9d4c8');fillRR(-35,-80,70,24,6,'#2a2c33');line(0,-60,0,-170,8,'#9aa0ab');
  for(const[yy,ph]of[[-130,0],[-170,1.6]]){ctx.save();ctx.translate(0,yy);ctx.scale(1,.18);const a=t*40+ph;ctx.globalAlpha=.25;circ(0,0,230,'#e8e4da');ctx.globalAlpha=1;
    line(Math.cos(a)*230,Math.sin(a)*230,-Math.cos(a)*230,-Math.sin(a)*230,22,'#e8e4da');ctx.restore();}
  ctx.restore();}
// piano keyboard strip
function piano(x,y,w,h,o={}){const n=22;const kw=w/n;fillRR(x-6,y-6,w+12,h+12,10,'#11141d');
  for(let i=0;i<n;i++){fillRR(x+i*kw+2,y,kw-4,h,6,i===o.mark?'#ffe9a8':'#f3f1ea');}
  const bl=[1,1,0,1,1,1,0];for(let i=0;i<n-1;i++){if(bl[i%7])fillRR(x+(i+1)*kw-kw*.3,y,kw*.6,h*.6,4,'#14161c');}}
// CO2 molecule
function co2(x,y,s,rot=0,vib=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);const d=46+vib;line(-d,0,d,0,10,'#cfd6e6');circ(-d,0,26,'#ff5a48');circ(d,0,26,'#ff5a48');circ(0,0,30,'#2b2f3a');ctx.strokeStyle='#cfd6e6';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,30,0,7);ctx.stroke();ctx.restore();}
// a box of air with n molecules
function airBox(x,y,w,h,n,t,o={}){fillRR(x,y,w,h,24,'rgba(255,255,255,.04)');ctx.strokeStyle=o.col||U.dim;ctx.lineWidth=4;rr(x,y,w,h,24);ctx.stroke();
  ctx.save();rr(x,y,w,h,24);ctx.clip();const R=rng(o.seed||3);for(let i=0;i<n;i++){const px=x+20+R()*(w-40)+Math.sin(t*2+i)*6,py=y+20+R()*(h-40)+Math.cos(t*1.7+i)*6;o.co2?co2(px,py,o.s||.35,R()*3,0):circ(px,py,o.r||7,o.dot||'#9fb6ff',.85);}ctx.restore();}
// waveform display (oscilloscope look)
function scope(x,y,w,h,t,o={}){fillRR(x,y,w,h,20,'rgba(8,12,24,.95)');ctx.strokeStyle='rgba(255,255,255,.15)';ctx.lineWidth=2;rr(x,y,w,h,20);ctx.stroke();
  for(let i=1;i<6;i++)line(x+i*w/6,y+10,x+i*w/6,y+h-10,1,'rgba(255,255,255,.06)');
  ctx.save();rr(x,y,w,h,20);ctx.clip();ctx.strokeStyle=o.col||U.grn;ctx.lineWidth=5;ctx.beginPath();for(let i=0;i<=w;i+=3){const xx=x+i;const yy=y+h/2+(o.fn?o.fn(i/w,t):0)*h*.42;i?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy);}ctx.stroke();ctx.restore();}
