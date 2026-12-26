// ===================== Your Pain Is Late, scene by scene (v2 vertical explainer) =====================
const T=i=>TL.lines[i].start,E=i=>TL.lines[i].end,W=(i,k)=>lerp(T(i),E(i),k);
const nw=s=>s.replace(/[^A-Za-z0-9'.]/g,'').replace(/\.$/,'').toLowerCase();
const wi=(i,s,n=0)=>{const w=TL.lines[i].words||[];let c=0;for(const x of w){if(nw(x.w)===nw(s)){if(c===n)return x.start;c++;}}return W(i,.5);};
const ap=(t,a,d=.35)=>ss(seg(t,a,a+d));
const vcam=(x,y,z)=>({x,y,z});
const BX=540,BY=1800,BH=1250;   // the big body map
// cold open: toe hits the table leg, two waves
function c1(t){const k=seg(t,0,E(0)),tw=wi(0,'twice'),lt=wi(0,'late');const sh=t<.6?shakeAt(t,10):{x:0,y:0};
  vl(vcam(540+sh.x,lerp(1180,1140,k)+sh.y,lerp(1.05,1.12,k)),1,()=>{space(t,{stars:false,c0:'#0c0f1c',c1:'#1a1430'});
    ctx.fillStyle='#2a2238';ctx.fillRect(-300,1700,1680,700);tableAt(840,1220,1720);
    me2({x:430,y:1700,h:1000,brow:'scared',mouth:'open',look:{x:.9,y:.6},armL:[.9,.6],armR:[-.8,-.4]});
    burst(540,1690,120*(1+.15*Math.sin(t*20)),U.y,1);burst(540,1690,60,'#fff',1);});
  const a1=ap(t,tw-.1);chip('WAVE 1 · SHARP',540,1790,{size:44,a:a1,bg:U.y,col:'#14110a'});
  const a2=ap(t,lt-.1);chip('WAVE 2 · LATE',540,1890,{size:44,a:a2,bg:U.red});
  popT('OW!',840,980,130,U.y,t,.12);}
// touch: the fastest wires, like a race car
function c2(t){const k=seg(t,T(1),E(1)),bp=wi(1,'bump'),tc=wi(1,'touch'),rc=wi(1,'race');
  vl(vcam(540,lerp(1100,1060,k),lerp(1.0,1.04,k)),1,()=>{space(t);const P=bodyMap(BX,BY,BH,{mouth:'o',brow:'worried'});
    burst(P[0][0],P[0][1],70,U.y,ap(t,bp-.1)*(1-ap(t,bp+.6,.4)));
    const f=ss(seg(t,tc,tc+.7));drawPath(P,BH*.011,U.cy,1,f);pulse(P,f,U.cy,24);if(f>=1)glow(BX,BY-.88*BH,200,'rgba(95,216,255,1)',.5);});
  const a=ap(t,rc-.1);if(a>0){raceCar(780,620,1.3*a,U.cy);whoosh(660,600,4,a);}
  chip('TOUCH',300,420,{size:48,a:ap(t,tc-.1),bg:U.cy,col:'#06222c'});chip('THICK, INSULATED WIRES',300,520,{size:30,a:ap(t,tc+.2)});
  popT('BUMP',780,300,110,U.ink,t,bp-.05);}
// sharp pain: thinner wires, like a sprinter
function c3(t){const k=seg(t,T(2),E(2)),sp=wi(2,'sharp'),th=wi(2,'thinner'),sr=wi(2,'sprinter');
  vl(vcam(540,lerp(1080,1060,k),lerp(1.04,1.0,k)),1,()=>{space(t);const P=bodyMap(BX,BY,BH,{mouth:'grit',brow:'scared'});
    drawPath(P,BH*.011,U.cy,.35);const f=ss(seg(t,sp,sp+1.4));drawPath(P,BH*.009,U.y,1,f);pulse(P,f,U.y,24);
    if(f>=1)glow(BX,BY-.88*BH,200,'rgba(255,201,60,1)',.55);});
  const a=ap(t,sr-.1);if(a>0){me2({x:820,y:780,h:300*a+1,brow:'angry',mouth:'grit',jacket:U.y,hat:null,armL:[1,-1],armR:[-.9,1.2],step:1});whoosh(700,650,3,a);}
  popT('SHARP',300,330,120,U.y,t,sp-.05);chip('THINNER WIRES',300,460,{size:34,a:ap(t,th-.1)});}
// the pause: maybe it's fine
function c4(t){const k=seg(t,T(3),E(3)),ps=wi(3,'pause'),mb=wi(3,'maybe');
  vl(vcam(540,lerp(1060,1030,k),lerp(1.0,1.06,k)),1,()=>{space(t,{stars:false,c0:'#0c0f1c',c1:'#1a1430'});ctx.fillStyle='#2a2238';ctx.fillRect(-300,1700,1680,700);
    me2({x:540,y:1700,h:1000,brow:t>mb?'flat':'worried',mouth:t>mb?'smile':'flat',look:{x:0,y:.3}});
    clk(860,900,90,(t-T(3))*.05,{hand:U.dim,rim:U.dim});});
  const n=Math.floor(Math.max(0,t-ps)*2.5)%4;popT('PAUSE'+'.'.repeat(n),540,300,110,U.dim,t,ps-.05);
  thought('MAYBE IT\'S FINE?',540,560,ap(t,mb-.1));}
// it's not: the slow C fibers
function c5(t){const k=seg(t,T(4),E(4)),no=wi(4,'not'),th=wi(4,'throbbing'),cf=wi(4,'c');
  vl(vcam(540,lerp(1060,1100,k),lerp(1.0,1.05,k)),1,()=>{space(t,{c0:'#140608',c1:'#2a0d12'});const P=bodyMap(BX,BY,BH,{mouth:'o',brow:'scared'});
    const f=clamp((t-th)/9);drawPath(P,BH*.013,U.red,1,f);pulse(P,f,U.red,28);
    const q=.5+.5*Math.sin(t*7);glow(P[0][0],P[0][1],120+40*q,'rgba(255,90,72,1)',.5+.3*q*ap(t,th-.1));});
  popT('IT\'S NOT.',540,300,110,U.red,t,no-.05);chip('C FIBERS',300,470,{size:48,a:ap(t,cf-.1),bg:U.red});chip('SLOWEST WIRES',300,570,{size:30,a:ap(t,cf+.2)});}
// no insulation: about 1 m/s, slower than walking
function c6(t){const k=seg(t,T(5),E(5)),ins=wi(5,'insulation'),one=wi(5,'one'),wk=wi(5,'walk');
  vl(vcam(540,960,lerp(1.0,1.04,k)),1,()=>{space(t);
    const rows=[['TOUCH',U.cy,1,true,18],['SHARP PAIN',U.y,.45,true,12],['WALKING',U.grn,.05,false,0],['ACHE (C)',U.red,.035,false,6]];
    rows.forEach(([lab,col,sp,ins2,w],i)=>{const y=700+i*230;const a=ap(t,T(5)+i*.25);if(a<=0)return;ctx.save();ctx.globalAlpha=a;
      if(w)wire(140,940,y,w,shade(col,-.2),ins2);else line(140,y,940,y,4,'rgba(233,237,245,.25)');
      const x=140+((t-T(5))*sp*900)%800;if(lab==='WALKING')me2({x:x,y:y+60,h:150,brow:'flat',mouth:'flat',step:Math.sin(t*8)});else{circ(x,y,20,col);glow(x,y,70,col,.5);}
      T2(lab,140,y-70,34,col,{align:'left',w:900});ctx.restore();});
    if(t>ins-.2)chip('NO INSULATION',700,1360,{size:30,a:ap(t,ins-.2),bg:'rgba(255,90,72,.9)'});});
  popT('≈ 1 m/s',540,330,140,U.red,t,one-.05);chip('SLOWER THAN YOU WALK',540,1700,{size:40,a:ap(t,wk-.1),bg:U.grn,col:'#06220f'});}
// a meter from the spine: the ache lands a second or more after
function c7(t){const k=seg(t,T(6),E(6)),mt=wi(6,'meter'),af=wi(6,'after');
  vl(vcam(540,lerp(1080,1060,k),lerp(1.0,1.03,k)),1,()=>{space(t);const P=bodyMap(380,BY,BH,{mouth:'flat',brow:'worried'});
    const a=ap(t,mt-.1);if(a>0){const x=700;ctx.save();ctx.globalAlpha=a;line(x,P[0][1],x,P[3][1],8,U.y);line(x-30,P[0][1],x+30,P[0][1],8,U.y);line(x-30,P[3][1],x+30,P[3][1],8,U.y);
      line(P[0][0]+20,P[0][1],x-30,P[0][1],3,'rgba(255,201,60,.5)');line(P[3][0]+20,P[3][1],x-30,P[3][1],3,'rgba(255,201,60,.5)');ctx.restore();T2('≈ 1 m',840,(P[0][1]+P[3][1])/2,80,U.y,{w:900,stroke:10,a});}
    const f=clamp((t-T(6))/5.2);pulse(P,f*.45,U.red,24);});
  // a little timeline: HIT, SHARP, ACHE
  const a=ap(t,wi(6,'so')-.1);if(a>0){ctx.save();ctx.globalAlpha=a;line(120,420,960,420,6,U.dim);
    [['HIT',150,U.ink],['SHARP',260,U.y],['ACHE',820,U.red]].forEach(([s,x,c],i)=>{const q=i<2?1:ap(t,af-.1);if(q<=0)return;circ(x,420,18,c);T2(s,x,350,34,c,{w:900,a:q});});
    T2('0 s',150,480,28,U.dim,{w:800});T2('1 s +',820,480,28,U.red,{w:800,a:ap(t,af-.1)});ctx.restore();}
  popT('AFTER',540,250,90,U.red,t,af-.05);}
// the reflex: your foot moved before your brain felt anything
function c8(t){const k=seg(t,T(7),E(7)),jk=wi(7,'jerked'),rf=wi(7,'reflex'),an=wi(7,'anything');
  vl(vcam(540,lerp(1060,1040,k),lerp(1.0,1.05,k)),1,()=>{space(t);const lift=ap(t,jk-.05,.2);
    const P=bodyMap(BX,BY-lift*60,BH,{mouth:'o',brow:'worried'});
    const sp=P[3];const f=ss(seg(t,rf-.3,rf+.5));const g=ss(seg(t,rf+.5,rf+1.1));
    if(f>0){drawPath(P.slice(0,4),BH*.01,U.grn,1,f);}
    if(g>0){ctx.save();ctx.strokeStyle=U.grn;ctx.lineWidth=12;ctx.setLineDash([18,14]);ctx.beginPath();ctx.moveTo(sp[0]+20,sp[1]);ctx.quadraticCurveTo(sp[0]+260,sp[1]+300,P[1][0]+40,P[1][1]);ctx.stroke();ctx.restore();
      arrow(P[1][0]+120,P[1][1]-80,P[1][0]+40,P[1][1],8,U.grn,g,26);}
    const b=ap(t,an-.2);if(b>0){const n=Math.floor(t*3)%4;T2('LOADING'+'.'.repeat(n),BX,BY-.88*BH-180,40,U.dim,{w:900,stroke:8,a:b});}});
  chip('SPINE REFLEX',300,420,{size:42,a:ap(t,rf-.1),bg:U.grn,col:'#06220f'});popT('MOVED ✓',780,300,90,U.grn,t,jk-.05);
  popT('BRAIN: ???',540,1760,70,U.ink,t,an-.05);}
// the order things arrive: a rules-style card that fills in
function c9(t){const k=seg(t,T(8),E(8)),oc=wi(8,'ouch'),ls=wi(8,'last'),tl=wi(8,'tells');
  vl(vcam(540,960,lerp(1.0,1.03,k)),1,()=>{space(t);fillRR(120,560,840,880,40,'rgba(12,16,28,.94)');ctx.strokeStyle='rgba(233,237,245,.25)';ctx.lineWidth=4;rr(120,560,840,880,40);ctx.stroke();
    T2('THE ORDER',540,650,52,U.y,{w:900});
    const rows=[['1','YOUR FOOT MOVES',U.grn,T(8)+.1],['2','SHARP PAIN',U.y,T(8)+.6],['3','THE ACHE',U.red,ls-.4],['4','"OUCH."',U.ink,ls]];
    rows.forEach(([n,s,c,at],i)=>{const a=ap(t,at);if(a<=0)return;const y=800+i*160;circ(220,y,48,c,a);T2(n,220,y,50,'#14110a',{w:900,a});T2(s,300,y,52,c,{align:'left',w:900,a});});});
  popT('LAST',540,330,120,U.red,t,ls-.05);chip('BODY FIRST · YOU LATER',540,1560,{size:40,a:ap(t,tl-.1)});}
// taller people wait longer
function c10(t){const k=seg(t,T(9),E(9)),lg=wi(9,'longer'),ac=wi(9,'ache'),td=wi(9,'toddler\'s');
  vl(vcam(540,lerp(1060,1040,k),lerp(1.0,1.03,k)),1,()=>{space(t);ctx.fillStyle='#16324f';ctx.fillRect(-300,1800,1680,600);
    const P1=bodyMap(360,1800,1250,{jacket:'#c2552c',hat:null,mouth:'o',brow:'worried'});circ(560,1700,70,U.or);line(490,1700,630,1700,4,'#5a2a0a');line(560,1630,560,1770,4,'#5a2a0a');
    const P2=bodyMap(820,1800,520,{jacket:'#6b4fa8',hat:null,mouth:'o',brow:'worried'});
    const f=clamp((t-ac)/3.4);pulse(P1,f*.75,U.red,24);pulse(P2,Math.min(1,f*2.1),U.red,18);
    if(f*2.1>=1)chip('ARRIVED',820,1800-.88*520-150,{size:30,bg:U.red});});
  popT('TALLER = LATER',540,430,92,U.y,t,lg-.05);chip('TODDLER',820,1880,{size:30,a:ap(t,td-.1)});chip('2 m TALL',360,1880,{size:30,a:ap(t,ac-.1)});}
// grab your toe: touch closes the gate
function c11(t){const k=seg(t,T(10),E(10)),gr=wi(10,'grab'),fs=wi(10,'faster'),cl=wi(10,'close');const shut=ss(seg(t,cl-.1,cl+.4));
  vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.05,k)),1,()=>{space(t);
    // the spine as a big box with a gate
    fillRR(380,420,320,1100,60,'rgba(233,237,245,.08)');T2('SPINE',540,480,40,U.dim,{w:900});
    line(-100,1250,380,1250,16,shade(U.red,-.2));line(-100,1000,380,1000,22,shade(U.cy,-.2));line(700,1250,1180,1250,16,shade(U.red,-.2));
    for(let i=0;i<4;i++){const x=-100+((t*260+i*130)%480);circ(x,1250,16,U.red);}
    if(t>fs-.4)for(let i=0;i<5;i++){const x=-100+((t*900+i*100)%480);circ(x,1000,16,U.cy);glow(x,1000,50,U.cy,.4);}
    // gate swings shut across the red path
    ctx.save();ctx.translate(540,1150);ctx.rotate(lerp(-1.4,0,shut));fillRR(-14,0,28,200,10,shut>.9?U.cy:U.dim);ctx.restore();
    const out=1-shut;for(let i=0;i<3;i++){const x=700+((t*260+i*160)%480);circ(x,1250,16*out+.1,U.red,out);}
    me2({x:930,y:1880,h:300,brow:'worried',mouth:'grit'});});
  popT('GRAB',300,390,110,U.y,t,gr-.05);popT('CLOSE THE GATE',540,1650,74,U.cy,t,cl-.05);chip('TOUCH: FASTER',840,880,{size:32,a:ap(t,fs-.1),bg:U.cy,col:'#06222c'});chip('PAIN',120,1320,{size:32,bg:U.red});chip('GATE',540,1420,{size:34,a:ap(t,cl-.1),bg:shut>.9?U.cy:'rgba(12,16,28,.92)'});}
// gate control theory: rubbing helps
function c12(t){const k=seg(t,T(11),E(11)),gc=wi(11,'gate'),rb=wi(11,'rubbing'),ds=wi(11,'does');
  vl(vcam(540,lerp(1060,1020,k),lerp(1.0,1.05,k)),1,()=>{space(t,{stars:false,c0:'#0c0f1c',c1:'#1a1430'});ctx.fillStyle='#2a2238';ctx.fillRect(-300,1700,1680,700);
    const r=t>rb?Math.sin(t*14)*.35:0;me2({x:540,y:1700,h:1000,brow:t>ds?'flat':'worried',mouth:t>ds?'smile':'grit',look:{x:.3,y:.8},armL:[.25+r,.2],armR:[.25-r,.2]});
    if(t>rb)for(let i=0;i<6;i++){const a=i/6*6.283+t*3;circ(540+Math.cos(a)*120,1640+Math.sin(a)*50,8,U.cy,.7);}});
  popT('GATE CONTROL',540,280,96,U.cy,t,gc-.05);chip('MELZACK & WALL · 1965',540,400,{size:34,a:ap(t,gc+.4)});popT('IT WORKS ✓',540,560,80,U.grn,t,ds-.05);}
// every pain you ever felt was already in the past
function c13(t){const k=seg(t,T(12),E(12)),ev=wi(12,'every'),ps=wi(12,'past');
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.08,k)),1,()=>{space(t);
    clk(540,800,240,-(t-T(12))*.35,{hand:U.y,rim:U.y,glow:'rgba(255,201,60,1)'});
    for(let i=1;i<=3;i++){ctx.save();ctx.globalAlpha=.25/i;me2({x:540-i*120,y:1700,h:500,brow:'flat',mouth:'flat'});ctx.restore();}
    me2({x:540,y:1700,h:500,brow:'worried',mouth:'o',look:{x:-.8,y:0}});});
  chip('NOW',780,1760,{size:36,a:ap(t,ev-.1)});chip('WHAT YOU FEEL',230,1760,{size:30,a:ap(t,ev+.4),bg:U.red});popT('IN THE PAST',540,330,110,U.y,t,ps-.05);}
// all at once, or the warning first?
function c14(t){const k=seg(t,T(13),TL.total),ao=wi(13,'at'),wn=wi(13,'warning');
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.04,k)),1,()=>{space(t);
    fillRR(80,1300,430,420,30,'rgba(255,90,72,.18)');fillRR(570,1300,430,420,30,'rgba(255,201,60,.14)');
    burst(295,1510,130*(.9+.1*Math.sin(t*9)),U.red,ap(t,ao-.1));
    burst(700,1510,70,U.y,ap(t,wn-.1));burst(880,1510,90*(.9+.1*Math.sin(t*6)),U.red,ap(t,wn+.4));arrow(760,1510,800,1510,8,U.ink,ap(t,wn+.2),20);});
}
const SCENES={c1,c2,c3,c4,c5,c6,c7,c8,c9,c10,c11,c12,c13,c14};
const FADES={};
const CAPY={c1:.13,c2:.6,c3:.62,c4:.62,c5:.62,c6:.76,c7:.62,c8:.62,c9:.84,c10:.12,c11:.08,c12:.6,c13:.58,c14:.15};
const END_AT=null;
function hud(t){const sc=sceneAt(t).id;const since=Math.max(0,t-.84);
  const timer={k:'SINCE THE HIT',v:since.toFixed(1)+' s',hot:sc>='c5'&&['c5','c6','c7'].includes(sc)};
  const m={c1:[['WAVES','2',1]],c2:[['TOUCH','FASTEST']],c3:[['SHARP','FAST']],c4:[['ACHE','NOT YET']],c5:[['ACHE','INCOMING',1]],c6:[['C FIBERS','≈ 1 m/s',1]],
    c7:[['TOE → SPINE','≈ 1 m']],c8:[['REFLEX','SPINE']],c9:[['OUCH','LAST']],c10:[['TALLER','LATER']],c11:[['GATE','CLOSING']],c12:[['RUBBING','HELPS']],c13:[['YOU FEEL','THE PAST',1]],c14:[['YOU PICK','1 OR 2']]}[sc]||[];
  const chips=['c1','c2','c3','c4','c5','c6','c7'].includes(sc)?[timer]:[];for(const[k,v,h]of m)chips.push({k,v,hot:!!h});
  const tag={c1:'REAL SCIENCE',c2:'WAVE 1',c3:'WAVE 1',c4:'THE PAUSE',c5:'WAVE 2',c6:'WHY SO SLOW',c7:'THE MATH',c8:'THE REFLEX',c9:'THE ORDER',c10:'HEIGHT',c11:'THE GATE',c12:'GATE CONTROL',c13:'THE TWIST',c14:'YOUR CHOICE'}[sc];
  return{chips,tag,tagRed:['c5','c13'].includes(sc)};}
