// ===================== Station 13, scene by scene (v2: full 1080x1920 frame) =====================
const T=i=>TL.lines[i].start,E=i=>TL.lines[i].end,W=(i,k)=>lerp(T(i),E(i),k);
const nw=s=>s.replace(/[^A-Za-z0-9']/g,'').toLowerCase();
const wi=(i,s,n=0)=>{const w=TL.lines[i].words||[];let c=0;for(const x of w){if(nw(x.w)===nw(s)){if(c===n)return x.start;c++;}}return W(i,.5);};
const ap=(t,a,d=.35)=>ss(seg(t,a,a+d));
const vcam=(x,y,z)=>({x,y,z});
const B13=[['FROM: STN 13','#ff4d3d'],['02:13  ARRIVED','#ff4d3d']];
// cold open: a carrier drops into the lab from Station 13, the board glowing red
function s1(t){const k=seg(t,0,E(0)+.4),hv=wi(0,'have');const sh=shakeAt(t,4*(1-ap(t,.1,.5)));
  vl(vcam(600+sh.x,lerp(860,820,k)+sh.y,lerp(1.05,1.12,k)),1,()=>{lab(t,{flicker:true,station:{board:B13,drop:true,flash:.5+.5*Math.sin(t*6)},
    me:()=>me({x:330,y:1840,h:760,face:.5,brow:'scared',mouth:'o',look:{x:.9,y:-.5}})});});
  popT('STATION 13',540,1580,96,K.red,t,wi(0,'station')-.05);if(t>hv-.05)popT("WE DON'T HAVE ONE",540,1700,62,K.y,t,hv-.05);}
// Saint Agnes: an old hospital with miles of tubes in its walls
function s2(t){const k=seg(t,T(1),E(1)+.4),mi=wi(1,'miles');
  vl(vcam(lerp(560,540,k),lerp(1020,980,k),lerp(1.0,1.06,k)),1,()=>{hospital(t,{n:5});});
  chip('SAINT AGNES HOSPITAL, 2:01 AM',540,330,{size:34,a:ap(t,T(1)+.05)});
  popT('MILES OF TUBES',540,1720,90,K.y,t,mi-.05);}
// a nurse drops a carrier in; it shoots through the wall faster than you can run
function s3(t){const k=seg(t,T(2),E(2)+.3),sh=wi(2,'shoot'),fa=wi(2,'faster');const q=ap(t,sh-.1,.25);
  vl(vcam(540,lerp(980,960,k),lerp(1.0,1.05,k)),1,()=>{lab(t,{analyser:false,station:{pipeRun:t>sh-.1},sx:700,sy:800,
    me:()=>nurse({x:300,y:1840,h:760,face:.5,brow:'flat',mouth:'smile',look:{x:.9,y:-.4},armR:[2.3,.3],held:(hx,hy,hh)=>{if(t<sh)carrier(hx+40,hy-20,.5,-1.2,{});}})});
    if(t>sh-.1){for(let i=0;i<12;i++){const R=rng(i);const y=lerp(1400,-300,fract(t*1.4+R()));line(700+(R()-.5)*60,y,700+(R()-.5)*60,y+200,4,'rgba(255,255,255,.5)');}carrier(700,lerp(400,-300,fract((t-sh)*1.2)),.6,Math.PI/2,{glow:'rgba(120,180,255,1)'});}});
  popT('FASTER THAN YOU CAN RUN',540,1760,58,K.y,t,fa-.05);}
// Carol tapes the rules to the station, then the card
function s4(t){if(t<T(4)-.05){const k=seg(t,T(3),E(3)+.4);
    vl(vcam(560,lerp(980,960,k),lerp(1.0,1.05,k)),1,()=>{lab(t,{station:{board:[['STATION 7','#5cf2a2'],['READY','#5cf2a2']]},sx:740,
      me:()=>{carol({x:470,y:1840,h:740,face:.5,brow:'flat',mouth:'flat',look:{x:.9,y:-.3},armR:[2.2,.4]});me({x:150,y:1880,h:640,brow:'worried',mouth:'smile',look:{x:.9,y:-.3}});
        const a=ap(t,wi(3,'taped'));ctx.save();ctx.globalAlpha=a;fillRR(840,560,150,190,4,'#fbfbf6');for(let j=0;j<5;j++)line(860,600+j*30,970,600+j*30,5,'rgba(40,40,50,.5)');ctx.restore();}});});
    chip('CAROL, NIGHT SUPERVISOR',540,920,{size:36,a:ap(t,wi(3,'carol')-.1)});return;}
  const rv=[4,5,6].map(i=>ss(seg(t,T(i)-.05,T(i)+.9)));const k=seg(t,T(4),E(6));rulesCard(t,{reveal:rv,cy:lerp(820,790,k),s:lerp(.98,1.03,k)});}
// Station 13 = the old east wing, bricked up in 1987
function s5(t){const k=seg(t,T(7),E(7)+.4),br=wi(7,'bricked');
  vl(vcam(lerp(560,700,k),lerp(960,1000,k),lerp(1.0,1.15,k)),1,()=>{blueprint(t,{hatch:ap(t,br-.1,.5)});});
  popT('BRICKED UP IN 1987',540,1720,74,K.red,t,br-.05);}
// inside the carrier: one tube of blood with my name, drawn 2:10
function s6(t){const k=seg(t,T(8),E(8)+.3),nm=wi(8,'name'),dr=wi(8,'drawn');const op=ap(t,T(8)+.1,.6);
  vl(vcam(540,960,lerp(1.0,1.05,k)),1,()=>{fillAll('#1c2c2e');glow(540,900,900,'rgba(200,255,250,1)',.14);
    carrier(lerp(540,300,op),lerp(980,1400,op),lerp(2.2,1.4,op),lerp(0,-.3,op),{col:'#c02a20'});
    const q=ap(t,wi(8,'blood')-.3,.6);bloodTube(lerp(540,560,q),lerp(1150,950,q),lerp(.8,1.6,q),lerp(.5,.12,q),{name:'REYES, SAM',sub:t>dr-.1?'DRAWN 02:10 · FROM STN 13':'FROM STN 13',nameSize:36,hot:t>nm-.1});});
  popT('MY NAME',540,330,110,K.y,t,nm-.05);if(t>dr-.05)popT('2:10 AM',540,1760,110,K.red,t,dr-.05);}
// at 2:10 I was alone at my desk... a cotton ball taped inside my elbow
function s7(t){const k=seg(t,T(9),E(9)+.3),fe=wi(9,'felt'),co=wi(9,'cotton');
  if(t<fe+.3){vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.06,k)),1,()=>{lab(t,{station:{board:[['STATION 7','#5cf2a2'],['READY','#5cf2a2']]},sx:820,
      me:()=>{fillRR(80,1300,600,40,6,'#8a6a4a');me({x:380,y:1840,h:780,brow:'flat',mouth:'flat',look:{x:.3,y:.6},blink:.3});}});});
    chip('2:10 AM · ALONE',540,940,{size:40,a:ap(t,T(9)+.05)});return;}
  vl(vcam(lerp(600,640,k),lerp(1000,990,k),lerp(1.0,1.12,k)),1,()=>{elbow(t,{cotton:ap(t,co-.4,.4)});});
  popT('TAPED ON',540,1640,110,K.red,t,wi(9,'taped')-.05);}
// sent back empty; the board lights up again and again: twelve carriers
function s8(t){const k=seg(t,T(10),E(10)+.3),ag=wi(10,'again'),tw=wi(10,'twelve');
  const n=t<ag-.2?0:Math.min(12,1+Math.floor((t-(ag-.2))/((tw+.4-(ag-.2))/11)));
  vl(vcam(lerp(680,700,k),lerp(820,760,k),lerp(1.0,1.12,k)),1,()=>{lab(t,{flicker:n>0,station:{board:n?[['FROM: STN 13','#ff4d3d'],['ARRIVED ×'+n,'#ff4d3d']]:[['SENT: STN 13','#5cf2a2'],['EMPTY','#5cf2a2']],pile:n,flash:n?.5+.5*Math.sin(t*9):0,pipeRun:n>0&&n<12},
    me:()=>me({x:340,y:1840,h:740,face:.5,brow:n?'scared':'worried',mouth:n?'open':'grit',look:{x:.9,y:-.6}})});});
  if(t<ag-.2)chip('RULE 3: SEND IT BACK EMPTY',540,330,{size:34,a:ap(t,T(10)+.05),bg:'rgba(255,201,60,.95)',col:'#14110a'});
  popT('12 CARRIERS',540,330,100,K.red,t,tw-.05);}
// twelve tubes: every name on the night shift. Carol's last
function s9(t){const k=seg(t,T(11),E(11)+.3),la=wi(11,'last');
  vl(vcam(lerp(540,880,ss(seg(t,la-.4,la+.4))),lerp(1000,1060,k),lerp(1.0,1.0+.5*ss(seg(t,la-.4,la+.4)),1)),1,()=>{tubeRack(t,12,{t0:T(11)+.1,hot:t>la-.2});});
  popT('EVERY NAME',540,330,96,K.y,t,wi(11,'every')-.05);if(t>la-.05)popT("CAROL'S WAS LAST",540,1720,76,K.red,t,la-.05);}
// the phone call: 13 doesn't send samples, it sends receipts
function s10(t){const k=seg(t,T(12),E(12)+.3),rc=wi(12,'receipts'),op=wi(12,'open');
  vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.06,k)),1,()=>{lab(t,{flicker:true,station:{board:[['FROM: STN 13','#ff4d3d'],['ARRIVED ×12','#ff4d3d']],pile:12},sx:860,
    me:()=>me({x:330,y:1840,h:780,face:.4,brow:'scared',mouth:'o',look:{x:.9,y:-.2},armR:[2.6,1.6]})});});
  callUI(760,1100,.75,t,{time:'00:'+String(Math.floor(t-T(12))).padStart(2,'0')});
  const a=ap(t,op-.2);if(a>0){ctx.save();ctx.globalAlpha=a;fillRR(80,250,920,190,40,'rgba(244,241,234,.96)');T2(t<wi(12,'doesn\'t')-.1?'"DON\'T OPEN THEM."':'"13 DOESN\'T SEND SAMPLES.',540,310,46,'#14161b',{w:900});
    if(t>wi(12,'doesn\'t')-.1)T2('IT SENDS RECEIPTS."',540,380,46,t>rc-.1?'#a3261b':'#14161b',{w:900});ctx.restore();}
  popT('RECEIPTS',540,1760,120,K.red,t,rc-.05);}
// the board changes: pickup requested, item: one night tech
function s11(t){const k=seg(t,T(13),E(13)+.3),pk=wi(13,'pickup'),it=wi(13,'item'),nt=wi(13,'night');
  const lines=t<pk-.1?[['FROM: STN 13','#ff4d3d'],['ARRIVED ×12','#ff4d3d']]:t<it-.1?[['PICKUP','#ffc93c'],['REQUESTED','#ffc93c']]:[['STN 13 PICKUP','#ff4d3d'],['ITEM: 1 NIGHT TECH','#ff4d3d']];
  vl(vcam(760,lerp(420,400,k),lerp(1.7,1.85,k)),1,()=>{lab(t,{flicker:true,station:{board:lines,pile:12,flash:t>it?.5+.5*Math.sin(t*10):0,bsize:t>it-.1?46:66}});});
  if(t>nt-.05)popT('ITEM: ME',540,1680,110,K.red,t,nt-.05);}
// end: the station door opens itself; the air pulls me toward it
function s12(t){const k=seg(t,T(14),TL.total),op=wi(14,'opened');const o=ap(t,op-.2,.8);const sh=shakeAt(t,3*o);
  vl(vcam(lerp(560,600,k)+sh.x,lerp(1000,1020,k)+sh.y,lerp(1.0,1.08,k)),1,()=>{lab(t,{flicker:true,station:{board:[['STN 13 PICKUP','#ff4d3d'],['IN PROGRESS','#ff4d3d']],open:o,flash:.5+.5*Math.sin(t*10),bsize:46},sx:760,sy:1300,
    me:()=>{suction(t,760,1210,o);me({x:330,y:1880,h:720,face:.5,brow:'scared',mouth:'grit',look:{x:.9,y:-.5},tilt:.12*o,armR:[1.5,.2],armL:[-.4,.2]});}});});}
const SCENES={s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12};
const FADES={};
const CAPY={s1:.62,s2:.62,s3:.62,s4:.86,s5:.62,s6:.62,s7:.62,s8:.62,s9:.62,s10:.8,s11:.12,s12:.12};
const END_AT=null;
function hud(t){const sc=sceneAt(t).id;const chips=[];
  const tm={s1:'2:13 AM',s2:'2:01 AM',s3:'2:01 AM',s4:'9:00 PM',s5:'2:13 AM',s6:'2:14 AM',s7:'2:14 AM',s8:'2:16 AM',s9:'2:17 AM',s10:'2:18 AM',s11:'2:19 AM',s12:'2:19 AM'}[sc];
  chips.push({k:'TIME',v:tm});
  let n=null;if(['s1','s6','s7'].includes(sc))n=1;else if(sc==='s8'){const ag=wi(10,'again'),tw=wi(10,'twelve');n=t<ag-.2?0:Math.min(12,1+Math.floor((t-(ag-.2))/((tw+.4-(ag-.2))/11)));}else if(['s9','s10','s11','s12'].includes(sc))n=12;
  if(n!=null)chips.push({k:'FROM STN 13',v:String(n),hot:n>0});
  if(sc==='s12')chips.push({k:'SUCTION',v:'PULLING',hot:true});else if(sc==='s11'&&t>wi(13,'item'))chips.push({k:'PICKUP',v:'YOU',hot:true});
  const tag={s1:'STATION 13',s2:'SAINT AGNES',s3:'THE TUBES',s4:"CAROL'S RULES",s5:'THE EAST WING',s6:'THE CARRIER',s7:'MY ARM',s8:'RULE 3',s9:'THE NIGHT SHIFT',s10:'CAROL',s11:'THE BOARD',s12:'PICKUP'}[sc];
  return{chips,tag,tagRed:['s1','s6','s7','s8','s9','s10','s11','s12'].includes(sc)};}
