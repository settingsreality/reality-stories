// ===================== Mortality Mode, scene by scene (v2: full 1080x1920 frame) =====================
const T=i=>TL.lines[i].start,E=i=>TL.lines[i].end,W=(i,k)=>lerp(T(i),E(i),k);
const nw=s=>s.replace(/[^A-Za-z0-9']/g,'').toLowerCase();
const wi=(i,s,n=0)=>{const w=TL.lines[i].words||[];let c=0;for(const x of w){if(nw(x.w)===nw(s)){if(c===n)return x.start;c++;}}return W(i,.5);};
const ap=(t,a,d=.35)=>ss(seg(t,a,a+d));
const vcam=(x,y,z)=>({x,y,z});
const FAST=1.4,SLOW=.7;
// me holding the receiver in front of me
function meRx(x,y,h,t,o={}){me({x,y,h,brow:o.brow||'scared',mouth:o.mouth||'o',look:o.look||{x:.6,y:-.4},face:o.face||0,armR:[.9,.9],armL:[.9,.9]});}
// cold open: the beeping is right outside my door; shadows of feet under it
function s1(t){const k=seg(t,0,E(0)+.4);const sh=shakeAt(t,1.2,.6);
  vl(vcam(540+sh.x,lerp(1020,980,k),lerp(1.05,1.12,k)),1,()=>cabin(t,{dark:.5,feet:1,shape:1,me:()=>meRx(900,2000,900,t,{face:-.5,look:{x:-1,y:-.2}})}));
  receiver(400,1730,1.1,t,{ch:'07',name:'WOLF 7',rate:FAST,bars:1,mode:'MORTALITY',hot:true,rot:-.05});
  chip('WOLF 7 · DIED 2023',540,330,{size:38,a:ap(t,wi(0,'died')-.1),bg:'rgba(255,59,48,.95)'});}
// I track wolves in the Montana backcountry
function s2(t){const k=seg(t,T(1),E(1)+.4),co=wi(1,'collar');
  vl(vcam(lerp(500,560,k),lerp(1100,1060,k),lerp(1.0,1.08,k)),1,()=>{landscape(t,{dusk:.6});
    wolf(700,1500,.55,{blink:pulse(t,SLOW)>.3});wolf(920,1560,.45,{face:-1,col:'#4a4f58'});
    me({x:260,y:1900,h:720,brow:'flat',mouth:'flat',look:{x:.9,y:-.3},armR:[2.4,.3],held:(hx,hy)=>yagi(hx,hy,.8,.5)});});
  chip('MONTANA BACKCOUNTRY',540,330,{size:38,a:ap(t,wi(1,'montana')-.1)});
  if(t>co-.2)receiver(760,1000,.9*ap(t,co-.2,.3),t,{ch:'03',name:'WOLF 3',rate:SLOW,bars:.6,mode:'MOVING'});}
// the two beep rates
function s3(t){const d=wi(2,'double'),mo=wi(2,'mortality');pulseChart(t,{a1:1,a2:ap(t,d-.3),a3:ap(t,mo-.1)});}
// the ravine: the collar at the bottom, beeping double-time since 2023
function s4(t){const k=seg(t,T(3),E(3)+.4);
  vl(vcam(540,lerp(1150,1300,k),lerp(1.0,1.25,ss(k))),1,()=>{landscape(t,{dusk:.3,sun:false});ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(-400,-400,1880,2600);
    poly([0,1420,380,1420,480,1700,600,1700,700,1420,1080,1420,1080,2200,0,2200],'#07080c');collar(540,1650,1.15,t,{rate:FAST});});}
// tonight at dusk, it slowed down
function s5(t){const sl=wi(4,'slowed'),slow=t>sl;
  vl(vcam(540,960,1),1,()=>{landscape(t,{dusk:.8});ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(-400,-400,1880,2600);});
  receiver(540,lerp(1050,1000,seg(t,T(4),E(4))),lerp(1.9,2.05,seg(t,T(4),E(4))),t,{ch:'07',name:'WOLF 7',rate:slow?SLOW:FAST,bars:.25,mode:slow?'MOVING':'MORTALITY',hot:slow,knob:-.2});
  popT('MOVING',540,1500,120,M.red,t,sl+.25);}
// Dana's rules inside the lid
function s6(t){const rv=[6,7,8].map(i=>ss(seg(t,T(i)-.05,T(i)+.9)));const k=seg(t,T(5),E(8));rulesCard(t,{reveal:rv,cy:lerp(800,770,k),s:lerp(.96,1.04,k)});}
// the signal walks the trail to my cabin
function s7(t){const k=ss(seg(t,T(9)+.3,wi(9,'cabin')+.2));vl(vcam(lerp(400,640,k),lerp(1250,800,k),1.15),1,()=>topo(t,{k,rate:SLOW}));}
// I swing the antenna: loudest at the door; double-time; it stopped right outside
function s8(t){const k=seg(t,T(10),E(10)+.4),ld=wi(10,'loudest'),db=wi(10,'doubletime'),st=wi(10,'stopped');const aim=t<ld?Math.sin((t-T(10))*3)*.9:lerp(.5,-.35,ap(t,ld-.3,.4));
  vl(vcam(lerp(560,600,k),lerp(1050,1000,k),lerp(1.0,1.1,k)),1,()=>cabin(t,{dark:.35,feet:t>st,me:()=>me({x:820,y:1900,h:800,face:-.4,brow:'scared',mouth:t<st?'grit':'o',look:{x:-1,y:-.4},armR:[2.6,.2],armL:[2.3,.4],held:(hx,hy)=>yagi(hx,hy,.9,aim-.6)})}));
  receiver(330,1640,.9,t,{ch:'07',name:'WOLF 7',rate:t>db?FAST:SLOW,bars:t>ld?1:.6,mode:t>db?'MORTALITY':'MOVING',hot:true});}
// I radio Dana
function walkie(x,y,s,t,on){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.rotate(-.12);line(90,-200,90,-380,16,'#1c1d20');fillRR(-110,-220,220,440,30,'#2a2c30');fillRR(-85,-190,170,110,10,'#0e2a1c');
  if(on>.05)waveform(0,-135,140,80,t,on,M.grn,9);else T2('BASE',0,-135,30,'#2f6b4a',{w:900});for(let i=0;i<6;i++)line(-70,0+i*26,70,0+i*26,8,'#1a1b1e');ctx.restore();}
function s9(t){const k=seg(t,T(11),E(11)+.4),sv=wi(11,'seven',0);const said=wi(11,'said');
  vl(vcam(540,lerp(1050,1000,k),lerp(1.0,1.12,k)),1,()=>cabin(t,{dark:.6,me:()=>me({x:430,y:2100,h:1150,brow:t<sv?'worried':'scared',mouth:'o',look:{x:.8,y:-.3},armR:[2.6,.6]})}));
  glow(820,1200,500,'rgba(80,255,160,1)',.18);walkie(820,1250,1.2,t,t>said?.9:0);
  chip('DANA · BASE',820,780,{size:34,a:ap(t,said-.2)});}
// we number the techs, too
function s10(t){const n=1+ap(t,T(12),.3)+ap(t,T(12)+.4,.3)+ap(t,wi(12,'techs')-.6,.3);roster(t,{n,cross:ap(t,wi(12,'collar')-.2,.6)});
  popT('TECH 8 = ME',540,1650,90,M.red,t,wi(12,'techs')+.1);}
// channel 8 lights up... beeping from somewhere on me
function s11(t){const ch=wi(13,'channel'),sw=wi(13,'somewhere');
  if(t<sw-.3){vl(vcam(540,960,1),1,()=>{fillAll('#0a0c10');glow(540,1000,900,'rgba(255,70,50,1)',.10*ap(t,ch-.2));});
    receiver(540,lerp(1000,960,seg(t,T(13),sw)),lerp(1.9,2.1,seg(t,T(13),sw)),t,t<ch-.1?{ch:'07',name:'WOLF 7',rate:FAST,bars:1,mode:'MORTALITY',hot:true}:{ch:'08',name:'TECH 8',rate:SLOW,bars:1,mode:'MOVING',hot:true});return;}
  const k=seg(t,sw-.3,E(13)+.6),p=pulse(t,SLOW);
  vl(vcam(540,lerp(1150,1250,k),lerp(1.15,1.35,k)),1,()=>{cabin(t,{dark:.7,noLamp:true,me:()=>{me({x:540,y:2150,h:1300,brow:'scared',mouth:'open',look:{x:0,y:1},armR:[.4,.5],armL:[.4,.5]});
    glow(470,1500,340,'rgba(255,60,40,1)',.4+.6*p);circ(470,1500,28,p>.3?M.red:'#4a1410');}});});}
// the question: turn it off, or open the door
function s12(t){const k=seg(t,T(14),TL.total),p=pulse(t,SLOW);
  vl(vcam(lerp(560,540,k),lerp(1000,1020,k),lerp(1.0,1.06,k)),1,()=>cabin(t,{dark:.6,feet:1,me:()=>{me({x:170,y:1980,h:900,face:.5,brow:'scared',mouth:'grit',look:{x:1,y:-.2},armR:[1.0,.9]});glow(130,1300,200,'rgba(255,60,40,1)',.2+.5*p);}}));
  receiver(830,1640,.85,t,{ch:'08',name:'TECH 8',rate:SLOW,bars:1,mode:'MOVING',hot:true,rot:.06});}
const SCENES={s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12};
const FADES={};
const CAPY={s1:.45,s2:.3,s3:.84,s4:.62,s5:.84,s6:.88,s7:.9,s8:.32,s9:.3,s10:.9,s11:.84,s12:.62};
const END_AT=null;
function hud(t){const sc=sceneAt(t).id;const chips=[];
  const tm={s1:'9:14 PM',s5:'4:52 PM',s6:'4:52 PM',s8:'9:10 PM',s9:'9:12 PM',s10:'9:13 PM',s11:'9:14 PM',s12:'9:14 PM'}[sc];
  if(sc==='s7')chips.push({k:'TIME',v:['5:10 PM','6:30 PM','7:45 PM','8:58 PM'][Math.min(3,Math.floor(seg(t,T(9),E(9))*4))]});else if(tm)chips.push({k:'TIME',v:tm});
  const ch=['s11','s12'].includes(sc)&&(sc==='s12'||t>wi(13,'channel')-.1)?'08 · TECH 8':'07 · WOLF 7';chips.push({k:'CHANNEL',v:ch,hot:ch[1]==='8'});
  let fast=['s1','s4'].includes(sc)||(sc==='s5'&&t<wi(4,'slowed'))||(sc==='s8'&&t>wi(10,'doubletime'))||(sc==='s11'&&t<wi(13,'channel'));
  if(!['s3','s6','s10'].includes(sc))chips.push({k:'PULSE',v:fast?'DOUBLE':'SLOW',hot:fast});
  if(sc==='s7')chips.push({k:'DISTANCE',v:lerp(2,0,ss(seg(t,T(9)+.3,wi(9,'cabin')+.2))).toFixed(1)+' MI',hot:true});
  if(['s8','s12','s1'].includes(sc))chips.push({k:'DISTANCE',v:'0.0 MI',hot:true});
  const tag={s1:'THE CABIN',s2:'WOLF TRACKER',s3:'MORTALITY MODE',s4:'THE RAVINE',s5:'DUSK CHECK',s6:"DANA'S RULES",s7:'SIGNAL: WOLF 7',s8:'THE DOOR',s9:'RADIO · BASE',s10:'FIELD TECHS',s11:'CHANNEL 8',s12:'RULE 3'}[sc];
  return{chips,tag,tagRed:['s1','s7','s8','s11','s12'].includes(sc)};}
