// ===================== Your Head Is Older: art (v2 vertical, How Time Works look) =====================
const U={bg0:'#05070f',bg1:'#0c1430',grid:'rgba(120,150,220,.07)',ink:'#e9edf5',dim:'rgba(233,237,245,.6)',y:'#ffc93c',red:'#ff5a48',grn:'#3ee08a',B:'#5b8cff',or:'#ff9a3c',cy:'#5fd8ff'};
function space(t,o={}){ctx.fillStyle=vgrad(0,1920,[[0,o.c0||U.bg0],[1,o.c1||U.bg1]]);ctx.fillRect(-300,-300,1680,2520);
  const s=o.s||90;for(let x=-s*3;x<1380;x+=s)line(x,-300,x,2220,1.5,U.grid);for(let y=-s*3;y<2220;y+=s)line(-300,y,1380,y,1.5,U.grid);
  if(o.stars!==false)for(let i=0;i<70;i++)circ(hash(i*1.7)*1080,hash(i*3.3)*1920,1+hash(i*9.1)*2.2,'#dfe8ff',.25+.35*hash(i*5.5));}
function T2(s,x,y,size,col=U.ink,o={}){ctx.save();ctx.globalAlpha=o.a??1;ctx.font=`${o.w||800} ${size}px ${o.f||'MS'}`;ctx.fillStyle=col;ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  if(o.stroke){ctx.lineWidth=o.stroke;ctx.strokeStyle='rgba(5,6,10,.9)';ctx.lineJoin='round';ctx.strokeText(s,x,y);}ctx.fillText(s,x,y);ctx.restore();}
function chip(s,x,y,o={}){if((o.a??1)<=0)return;label(s,x,y,Object.assign({font:`800 ${o.size||32}px MS`,h:(o.size||32)*1.8,bg:o.bg||'rgba(12,16,28,.92)',col:o.col||U.ink},o));}
function me2(o){toon(Object.assign({jacket:'#2f4f7a',hat:'beanie',hatCol:'#f0683f',stripe:false,skin:'#e9b896',browCol:'#4a2e1f'},o));}
function clk(x,y,r,ang,o={}){circ(x,y,r,'rgba(12,16,28,.95)');ctx.strokeStyle=o.rim||U.ink;ctx.lineWidth=Math.max(3,r*.06);ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.stroke();
  for(let i=0;i<12;i++){const a=i/12*6.283;line(x+Math.sin(a)*r*.78,y-Math.cos(a)*r*.78,x+Math.sin(a)*r*.9,y-Math.cos(a)*r*.9,Math.max(2,r*.04),U.dim);}
  const a=ang*6.283;line(x,y,x+Math.sin(a)*r*.75,y-Math.cos(a)*r*.75,Math.max(3,r*.07),o.hand||U.y);circ(x,y,Math.max(4,r*.08),o.hand||U.y);
  if(o.glow)glow(x,y,r*1.8,o.glow,.35);}
function bar(x,y,w,h,k,col,lab,val){fillRR(x,y,w,h,h/2,'rgba(255,255,255,.08)');if(k>0)fillRR(x,y,Math.max(h,w*clamp(k)),h,h/2,col);T2(lab,x,y-36,30,U.dim,{align:'left',w:800});T2(val,x+w,y-36,38,col,{align:'right',w:900});}
// ===================== Your Pain Is Late: extra art =====================
// nerve path on a front-view toon standing at (x,y) feet, height h: toe -> knee -> hip -> spine -> brain
function nervePath(x,y,h){return[[x+.08*h,y-.01*h],[x+.075*h,y-.2*h],[x+.06*h,y-.36*h],[x+.012*h,y-.42*h],[x,y-.5*h],[x,y-.66*h],[x,y-.79*h],[x,y-.88*h]];}
function pathAt(P,f){f=clamp(f);let L=0;const seglen=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);seglen.push(d);L+=d;}
  let r=f*L;for(let i=0;i<seglen.length;i++){if(r<=seglen[i]||i===seglen.length-1){const k=seglen[i]?clamp(r/seglen[i]):0;return[lerp(P[i][0],P[i+1][0],k),lerp(P[i][1],P[i+1][1],k)];}r-=seglen[i];}return P[P.length-1];}
function drawPath(P,w,c,a=1,upto=1){ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();
  const n=60;for(let i=0;i<=n;i++){const p=pathAt(P,i/n*upto);i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}ctx.stroke();ctx.restore();}
// a travelling signal: a glowing dot with a short trail
function pulse(P,f,col,r=22){if(f<=0)return;for(let k=5;k>=0;k--){const p=pathAt(P,f-k*.025);circ(p[0],p[1],r*(1-k*.12),col,k?.18:1);}const p=pathAt(P,f);glow(p[0],p[1],r*3.5,col,.55);circ(p[0],p[1],r*.45,'#fff');}
// body map: toon + spine + brain + nerve
function bodyMap(x,y,h,o={}){me2(Object.assign({x,y,h,brow:'flat',mouth:'flat',look:{x:0,y:.8}},o));fillRR(x-.3*h,y-1.1*h,.6*h,1.15*h,.1*h,'rgba(6,8,16,.5)');
  line(x,y-.42*h,x,y-.7*h,.03*h,'rgba(240,240,255,.9)');for(let i=0;i<7;i++)fillRR(x-.022*h,y-.44*h-i*.04*h,.044*h,.022*h,.006*h,'#cfd6e8');
  glow(x,y-.9*h,.14*h,'rgba(242,155,176,1)',.5);ell(x,y-.9*h,.08*h,.055*h,0,'#f29bb0');for(let i=-1;i<=1;i++)line(x+i*.03*h,y-.94*h,x+i*.03*h+.008*h,y-.865*h,.005*h,'#c8667e');
  const P=nervePath(x,y,h);drawPath(P,.022*h,'rgba(5,6,10,.85)');drawPath(P,.011*h,o.nerve||'rgba(233,237,245,.55)');return P;}
// impact star
function burst(x,y,r,col,a=1){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.beginPath();for(let i=0;i<16;i++){const rr2=i%2?r*.45:r;const an=i/16*6.283;ctx.lineTo(x+Math.cos(an)*rr2,y+Math.sin(an)*rr2);}ctx.closePath();ctx.fill();ctx.restore();}
// a wooden table (side), leg at lx
function tableAt(lx,ty,fy){fillRR(lx-420,ty,520,44,10,'#8a5a36');fillRR(lx-420,ty+44,520,14,6,'#6b4428');fillRR(lx-30,ty+50,60,fy-ty-50,8,'#7a4e2e');fillRR(lx-380,ty+50,60,fy-ty-50,8,'#7a4e2e');}
// a tiny race car (side view)
function raceCar(x,y,s,col=U.B){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(-90,0);ctx.lineTo(-80,-26);ctx.lineTo(-20,-30);ctx.lineTo(0,-52);ctx.lineTo(40,-52);ctx.lineTo(60,-28);ctx.lineTo(100,-20);ctx.lineTo(100,0);ctx.closePath();ctx.fill();
  fillRR(-100,-46,24,30,4,shade(col,-.3));circ(-55,2,20,'#14161b');circ(60,2,20,'#14161b');circ(-55,2,8,'#888');circ(60,2,8,'#888');ctx.restore();}
// speed lines behind something moving right
function whoosh(x,y,n,a){for(let i=0;i<n;i++)line(x-60-i*40,y-30+i*18,x-20-i*40,y-30+i*18,6,`rgba(233,237,245,${a*.5})`);}
// a cable cross-section style wire: insulated (myelin beads) or bare
function wire(x1,x2,y,w,col,ins){line(x1,y,x2,y,w,col);if(ins)for(let x=x1+30;x<x2-20;x+=70)fillRR(x,y-w*1.1,52,w*2.2,w*1.1,'#e9e2cf');}
function thought(s,x,y,a){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.font='900 46px MS';const w=ctx.measureText(s).width+80;fillRR(x-w/2,y-60,w,120,60,'#f4f1ea');circ(x-w/2+40,y+80,20,'#f4f1ea');circ(x-w/2+10,y+120,12,'#f4f1ea');
  ctx.fillStyle='#14161b';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(s,x,y+2);ctx.restore();}
function popT(s,x,y,size,col,t,t0,o={}){const q=ss(seg(t,t0,t0+.25));if(q<=0)return;ctx.save();ctx.translate(x,y);const k=1.4-.4*q;ctx.scale(k,k);T2(s,0,0,size,col,{w:900,stroke:12,a:q*(o.a??1)});ctx.restore();}
function arrow(x1,y1,x2,y2,w,c,a=1,head=22){if(a<=0)return;ctx.save();ctx.globalAlpha=a;ctx.strokeStyle=c;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();
  const an=Math.atan2(y2-y1,x2-x1);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-Math.cos(an-.45)*head,y2-Math.sin(an-.45)*head);ctx.lineTo(x2-Math.cos(an+.45)*head,y2-Math.sin(an+.45)*head);ctx.closePath();ctx.fill();ctx.restore();}
