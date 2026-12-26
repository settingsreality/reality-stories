// ===================== Count the Holes, scene by scene (v2: full 1080x1920 frame) =====================
const T=i=>TL.lines[i].start,E=i=>TL.lines[i].end,W=(i,k)=>lerp(T(i),E(i),k);
const nw=s=>s.replace(/[^A-Za-z0-9'.]/g,'').replace(/\.$/,'').toLowerCase();
const wi=(i,s,n=0)=>{const w=TL.lines[i].words||[];let c=0;for(const x of w){if(nw(x.w)===nw(s)){if(c===n)return x.start;c++;}}return W(i,.5);};
const ap=(t,a,d=.35)=>ss(seg(t,a,a+d));
const vcam=(x,y,z)=>({x,y,z});
// which number is being counted right now in line i (alternating 1,2 on the words one/two)
function countAt(t,i){const w=TL.lines[i].words||[];let c=0;for(const x of w){const n=nw(x.w);if((n==='one'||n==='two')&&t>=x.start)c=n==='one'?1:2;}return c;}
// the doorstep at night: snow, step, colander, the creature counting
function doorstep(t,o={}){ctx.fillStyle=vgrad(-300,1300,[[0,'#0a1230'],[1,'#1f2c55']]);ctx.fillRect(-300,-300,1680,2520);
  fillRR(-300,-300,520,1600,0,K.wall);fillRR(170,-300,60,1600,0,'#cfc6b4');ctx.fillStyle=K.blue;fillRR(-300,-200,460,1500,6,K.blue);
  glow(60,600,500,'rgba(255,190,110,1)',.18);
  ctx.fillStyle=K.snow;ctx.fillRect(-300,1300,1680,1000);for(let i=0;i<30;i++){const r=rng(i+5);ell(r()*1500-200,1340+r()*500,40+r()*80,10+r()*10,0,'#c7d2e4');}
  fillRR(-300,1260,860,90,8,'#bdb6a8');fillRR(-300,1340,900,30,4,'#9f988b');
  snow(t,7,60,{fall:60,wind:-15,a:.6});}
// cold open: something on my doorstep counting the holes
function s1(t){const k=seg(t,0,E(0)),c=countAt(t,0),fh=wi(0,'four');
  vl(vcam(560,lerp(1080,1040,k),lerp(1.06,1.14,k)),1,()=>{doorstep(t);glow(700,950,480,'rgba(255,170,90,1)',.28);colander(470,1262,1.15);
    kalli(760,1290,1.25,t,{point:c===2?1:0,lx:-1,grin:t>fh});});
  if(c)popT(String(c),300,520+0*c,220,K.y,t,[...TL.lines[0].words].reverse().find(x=>['one','two'].includes(nw(x.w))&&t>=x.start).start);
  chip('4 HOURS',540,1650,{size:46,a:ap(t,fh-.1),bg:K.red});}
// a village high in the Greek mountains
function s2(t){const k=seg(t,T(1),E(1)),gr=wi(1,'greek');
  vl(vcam(540,lerp(980,940,k),lerp(1.0,1.06,k)),1,()=>{mountainsGR(t);ctx.fillStyle='#2a3a55';ctx.fillRect(-300,1300,1680,900);
    for(let i=0;i<5;i++){const r=rng(i+20);vhouse(-100+i*320,1250+r()*60,.45,t+i,{smoke:i===2});}
    ctx.fillStyle=K.snow;ctx.fillRect(-300,1560,1680,700);vhouse(540,1640,.9,t);snow(t,3,70,{fall:70,wind:-20,a:.6});});
  chip('12 DAYS OF CHRISTMAS',540,330,{size:40,a:ap(t,wi(1,'twelve')-.1),bg:'#c0392b'});popT('GREECE',540,450,90,K.y,t,gr-.05);}
// Yiayia by the fire: three rules
function s3(t){const k=seg(t,T(2),E(2)),th=wi(2,'three');
  vl(vcam(540,lerp(1080,1040,k),lerp(1.0,1.06,k)),1,()=>{room(t);hearth(300,1500,.95,t,1);yiayia({x:720,y:1700,h:900,brow:'worried',mouth:'flat',look:{x:-.4,y:0},armR:[2.7,.2]});
    if(t>th-.1){for(let i=0;i<3;i++)fillRR(900+i*26,800-i*6,18,70,9,'#e8bf9c');}});
  warmth(1);popT('3 RULES',540,300,130,K.y,t,th-.05);}
// the rules card fills in, line by line
function s4(t){const k=seg(t,T(3),E(3));const rv=[wi(3,'keep'),wi(3,'leave'),wi(3,'and')].map(a=>ss(seg(t,a-.05,a+1.0)));
  rulesCard(t,{reveal:rv,cy:lerp(820,790,k),s:lerp(.98,1.04,k)});}
// underground: they saw at the tree that holds up the world
function s5(t){const k=seg(t,T(4),E(4)),kz=wi(4,'kallikantzaroi'),sw=wi(4,'sawing'),wd=wi(4,'world');
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.05,k)),1,()=>{ctx.fillStyle=vgrad(-300,2200,[[0,'#2a1d16'],[1,'#120b08']]);ctx.fillRect(-300,-300,1680,2520);
    ctx.fillStyle='#3a2a50';ctx.fillRect(-300,-300,1680,560);mountainsGR(t);ctx.fillStyle='#4a3424';ctx.fillRect(-300,260,1680,40);
    ctx.save();ctx.beginPath();ctx.rect(-300,300,1680,2200);ctx.clip();ctx.fillStyle=vgrad(300,2200,[[0,'#3b2a1e'],[1,'#160e09']]);ctx.fillRect(-300,300,1680,2000);
    for(let i=0;i<40;i++){const r=rng(i+60);ell(r()*1500-200,350+r()*1600,20+r()*30,12+r()*10,0,'#4d3828');}
    // the World Tree trunk + roots
    ctx.fillStyle='#7a5a3a';ctx.beginPath();ctx.moveTo(420,300);ctx.lineTo(380,1600);ctx.lineTo(700,1600);ctx.lineTo(660,300);ctx.fill();
    for(let i=0;i<6;i++){ctx.strokeStyle='#6a4c30';ctx.lineWidth=40-i*4;ctx.beginPath();ctx.moveTo(540,1580);ctx.quadraticCurveTo(540+(i-2.5)*200,1700,540+(i-2.5)*320,2100);ctx.stroke();}
    glow(540,950,420,'rgba(255,220,150,1)',.15);
    // the cut
    const cut=ss(seg(t,sw,E(4)))*.4+.25;ctx.fillStyle='#1a100a';ctx.beginPath();ctx.moveTo(380,1080);ctx.lineTo(380+300*cut,1100);ctx.lineTo(380,1120);ctx.fill();
    const sx=Math.sin(t*10)*40;line(240+sx,1100,560+sx,1100,14,'#b9c0c8');for(let i=0;i<10;i++)line(250+sx+i*30,1106,262+sx+i*30,1120,5,'#b9c0c8');
    kalli(200+sx*.5,1260,.7,t,{});kalli(860,1300,.6,t,{flip:true,point:.2});ctx.restore();});
  popT('KALLIKANTZAROI',540,1720,70,K.red,t,kz-.05);chip('ALL YEAR, UNDERGROUND',540,1830,{size:34,a:ap(t,wi(4,'all')-.1)});popT('THE WORLD',540,420,96,K.y,t,wd-.05);}
// Christmas to Epiphany: up the chimneys. They fear fire, they can't count past two
function s6(t){const k=seg(t,T(5),E(5)),ep=wi(5,'epiphany'),ch=wi(5,'chimneys'),fi=wi(5,'fire'),tw=wi(5,'two');
  vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.04,k)),1,()=>{mountainsGR(t);ctx.fillStyle=K.snow;ctx.fillRect(-300,1500,1680,800);vhouse(540,1560,1.0,t,{smoke:t>fi});
    const up=ss(seg(t,T(5)+.5,ch+.3));for(let i=0;i<3;i++){const x=200+i*340,y=lerp(2100,1520,up);kalli(x,y,.45,t+i,{flip:i>1});}
    if(t>ch-.2){kalli(735,lerp(760,800,ap(t,ch-.2)),.32,t,{});}});
  calPage(250,330,.7,'25','DEC',{rot:-.08});calPage(830,330,.7,'6','JAN',{rot:.08});arrow(380,330,700,330,10,K.ink,ap(t,ep-.2));
  popT('FIRE ✗',540,1030,96,'#ffb13b',t,fi-.05,{a:t<tw?1:0});const a=ap(t,tw-.1);if(a>0){T2('1 · 2 · ',470,1030,120,K.ink,{w:900,stroke:12,a});T2('3',760,1030,120,K.red,{w:900,stroke:12,a});line(710,980,810,1080,14,K.red);}}
// so they sit at the colander, counting holes until sunrise
function s7(t){const k=seg(t,T(6),E(6));const hl=Math.floor((t-T(6))*2.2)%2;
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.08,k)),1,()=>{ctx.fillStyle='#bdb6a8';ctx.fillRect(-300,-300,1680,2520);for(let i=0;i<8;i++)line(-300,i*300,1380,i*300+40,6,'#a9a296');
    colander(540,960,1.9,{top:true,hl});ctx.save();ctx.translate(540+(hl?110:0),960);const fx=-30,fy=40;line(fx+600,fy+500,fx+40,fy+20,40,K.fur);line(fx+40,fy+20,fx,fy,18,K.fur);ctx.restore();});
  popT(hl?'2':'1',540,330,200,K.y,t,T(6)+Math.floor((t-T(6))*2.2)/2.2);chip('UNTIL SUNRISE',540,1700,{size:42,a:ap(t,wi(6,'sun')-.1)});}
// 2:10 a.m.: the woodpile ran out, the fire is down to embers
function s8(t){const k=seg(t,T(7),E(7)),ro=wi(7,'ran'),em=wi(7,'embers');const lvl=lerp(.5,.14,ss(seg(t,ro,em+.4)));
  vl(vcam(540,lerp(1100,1060,k),lerp(1.0,1.06,k)),1,()=>{room(t);hearth(540,1450,1.0,t,lvl);
    fillRR(800,1460,240,150,20,'#5a3c28');T2('EMPTY',920,1535,36,'#e9d9c0',{w:900});me({x:250,y:1760,h:760,brow:'worried',mouth:'frown',look:{x:.8,y:.3}});});
  warmth(lvl);popT('2:10 AM',540,300,120,K.ink,t,T(7)+.1);popT('EMBERS',540,430,90,'#ff7a2a',t,em-.05);}
// soot falling, something scratching down the chimney
function s9(t){const k=seg(t,T(8),E(8)),sc=wi(8,'scratching');const sh=t>sc?shakeAt(t,4):{x:0,y:0};
  vl(vcam(540+sh.x,lerp(1100,1000,k)+sh.y,lerp(1.25,1.4,k)),1,()=>{room(t);hearth(540,1450,1.0,t,.12,{soot:true,eyes:ap(t,sc+.6,1.2)});});
  warmth(.12);popT('SCRATCH',540,380,110,K.red,t,sc-.05);}
// the counting stops. "What comes after two?"
function s10(t){const k=seg(t,T(9),E(9)),st=wi(9,'stops'),vo=wi(9,'voice'),wh=wi(9,'what');
  vl(vcam(540,lerp(1040,1000,k),lerp(1.0,1.08,k)),1,()=>{room(t);doorIn(540,1500,t,{shadow:t>st});me({x:180,y:1780,h:520,brow:'scared',mouth:'o',look:{x:1,y:-.2}});});
  warmth(.1);bubble('WHAT COMES\nAFTER TWO?',600,460,ap(t,wh-.1),{size:64,tail:-80});chip('SILENCE',540,250,{size:40,a:ap(t,st-.05)*(1-ap(t,wh-.2))});}
// I opened my mouth to say it, and I couldn't
function s11(t){const k=seg(t,T(10),E(10)),fd=wi(10,'dies'),mo=wi(10,'mouth'),cn=wi(10,'couldn\'t');const lvl=lerp(.12,.06,ss(seg(t,fd,E(10))));
  vl(vcam(540,lerp(1000,900,k),lerp(1.0,1.2,k)),1,()=>{room(t);hearth(860,1500,.7,t,lvl);me({x:430,y:1800,h:1300,brow:t>cn?'scared':'worried',mouth:t>mo?'open':'flat',look:{x:.3,y:0}});});
  warmth(lvl);const a=ap(t,cn-.1);if(a>0)bubble('…',800,520,a,{size:110,tail:-120});popT('I COULDN\'T',540,1700,96,K.red,t,cn-.05);}
// one, two, one, two. the word isn't there
function s12(t){const k=seg(t,T(11),E(11)),c=countAt(t,11),th=wi(11,'there');
  vl(vcam(540,lerp(1000,980,k),lerp(1.1,1.0,k)),1,()=>{room(t);me({x:540,y:1900,h:1500,brow:'scared',mouth:c?'o':'frown',look:{x:0,y:-.5},armL:[2.6,.3],armR:[2.6,.3]});
    if(c){for(let i=0;i<c;i++)fillRR(350+i*40,560,26,110,13,'#e9b896');}});
  warmth(.06);
  for(const n of[1,2]){const a=c>=1?1:0;}
  if(c)popT(String(c),330,330,180,K.y,t,T(11));const q=ap(t,th-.4);if(q>0){T2('3 = ?',760,330,180,K.red,{w:900,stroke:14,a:q});}}
// Yiayia at the top of the stairs: you were born on Christmas Day
function s13(t){const k=seg(t,T(12),E(12)),bo=wi(12,'born');
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.06,k)),1,()=>{room(t);for(let i=0;i<9;i++)fillRR(-200+i*110,1500-i*120,260,40,6,'#5a3c28');ctx.fillStyle='#3e281a';ctx.beginPath();ctx.moveTo(-200,1540);ctx.lineTo(800,500);ctx.lineTo(800,1540);ctx.fill();
    yiayia({x:770,y:660,h:520,brow:'worried',mouth:'frown',look:{x:-.6,y:.5}});glow(770,250,300,'rgba(255,200,120,1)',.15);});
  calPage(300,1100,1.0,'25','DEC',{rot:-.06,circle:t>bo+.3});popT('BORN ON CHRISTMAS',540,1650,72,K.y,t,bo-.05);}
// the twist: come count with us. it was for me. My shadow on the wall has horns
function s14(t){const k=seg(t,T(13),E(13)),gi=wi(13,'giggles'),cm=wi(13,'come'),fm=wi(13,'me');const op=ss(seg(t,cm,cm+1.2))*.35;
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.08,k)),1,()=>{room(t);
    // my shadow on the wall: a kallikantzaros
    ctx.save();ctx.globalAlpha=.75*ap(t,wi(13,'colander')-.2,1);kalli(880,1500,1.6,t,{col:'#0d0a0c',rim:'rgba(0,0,0,0)'});ctx.restore();
    doorIn(300,1560,t,{shadow:true,open:op});
    if(op>0)for(let i=0;i<6;i++){const r=rng(i+70);const ex=100+r()*140*op*3,ey=700+r()*800;for(const s of[-1,1])circ(ex+s*16,ey,8,K.red);glow(ex,ey,40,'rgba(255,40,30,1)',.5);}
    me({x:640,y:1900,h:480,brow:'scared',mouth:'o',look:{x:-1,y:0}});});
  bubble('COME COUNT\nWITH US',330,330,ap(t,cm-.1)*(1-ap(t,wi(13,'colander')-.3)),{size:60,tail:-40});popT('FOR ME.',540,330,140,K.red,t,fm-.1);}
// choice: open the door, or keep counting
function s15(t){const k=seg(t,T(14),TL.total);
  vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.04,k)),1,()=>{room(t);doorIn(540,1500,t,{shadow:true,open:.25});for(let i=0;i<5;i++){const r=rng(i+80);const ex=300+r()*110,ey=600+r()*800;for(const s of[-1,1])circ(ex+s*16,ey,8,K.red);}
    colander(540,1840,1.0);});warmth(.04);}
const SCENES={s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14,s15};
const FADES={};
const CAPY={s1:.13,s2:.62,s3:.62,s4:.86,s5:.62,s6:.64,s7:.8,s8:.62,s9:.75,s10:.6,s11:.14,s12:.62,s13:.75,s14:.66,s15:.15};
const END_AT=null;
function hud(t){const sc=sceneAt(t).id;const n=+sc.slice(1);
  const time={s1:'2:58 AM',s2:'10:30 PM',s3:'10:45 PM',s4:'10:45 PM',s5:'10:50 PM',s6:'10:50 PM',s7:'10:55 PM',s8:'2:10 AM',s9:'2:31 AM',s10:'2:58 AM',s11:'2:59 AM',s12:'2:59 AM',s13:'3:00 AM',s14:'3:00 AM',s15:'3:01 AM'}[sc];
  const fire={s1:9,s8:15,s9:12,s10:9,s11:6,s12:5,s13:4,s14:3,s15:2}[sc]??100;
  const chips=[{k:'TIME',v:time},{k:'FIRE',v:fire+'%',hot:fire<30}];
  if(['s1','s7','s10','s12'].includes(sc))chips.push({k:'COUNT',v:sc==='s10'?'STOPPED':'1 · 2',hot:sc!=='s7'});
  if(n>=8||n===1)chips.push({k:'DAWN',v:n===1||n>=10?'IN 4h 40m':'IN 5h 30m'});
  const tag={s1:'THE DOORSTEP',s2:'DEC 26',s3:'YIAYIA',s4:'THE RULES',s5:'THE LEGEND',s6:'THE 12 DAYS',s7:'THE COLANDER',s8:'RULE 1',s9:'THE CHIMNEY',s10:'RULE 3',s11:'THE WORD',s12:'ONE, TWO',s13:'UPSTAIRS',s14:'THE TWIST',s15:'YOUR CHOICE'}[sc];
  return{chips,tag,tagRed:n===1||n>=9};}
