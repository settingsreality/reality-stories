// ===================== Spare Key, scene by scene (v2: full 1080x1920 frame) =====================
const T=i=>TL.lines[i].start,E=i=>TL.lines[i].end,W=(i,k)=>lerp(T(i),E(i),k);
const nw=s=>s.replace(/[^A-Za-z0-9']/g,'').toLowerCase();
const wi=(i,s,n=0)=>{const w=TL.lines[i].words||[];let c=0;for(const x of w){if(nw(x.w)===nw(s)){if(c===n)return x.start;c++;}}return W(i,.5);};
const ap=(t,a,d=.35)=>ss(seg(t,a,a+d));
const vcam=(x,y,z)=>({x,y,z});
// a crowd seen from behind, keys raised. n people, rows from the porch down the lawn
function crowd(t,n,o={}){const R=rng(3),P=[];for(let i=0;i<n;i++){const row=Math.floor(i/7),c=i%7;P.push([110+c*145+(row%2)*60+(R()-.5)*30,1560+row*105+(R()-.5)*20,320+row*60,i]);}
  P.sort((a,b)=>a[1]-b[1]);for(const[x,y,h,i]of P){const up=o.up?o.up(i):1;neighbor(x,y,h,t,i,{up,tag:i%5===0?undefined:false,toon:{blank:true,hatCol:['#2a1c12','#6a5a4a','#c9c7cf','#1a1410','#8a6a3a'][i%5],glint:0}});}}
// cold open: forty people on my porch, every one holding up a key
function s1(t){const k=seg(t,0,E(0)+.4),ky=wi(0,'key');
  vl(vcam(540,lerp(1120,1060,k),lerp(1.12,1.2,k)),1,()=>{nightSky(t);smallHouse(-80,1340,.8,{lit:1});smallHouse(1180,1340,.8,{});
    myHouse(t,{me:(x,y,w,h)=>me({x:x+w/2,y:y+h+260,h:440,brow:'scared',mouth:'o',look:{x:.3,y:.4}})});
    crowd(t,24,{up:i=>.85+.15*ap(t,ky-.2+i*.01,.3)});});
  popT('40 KEYS',540,420,120,K.y,t,wi(0,'forty')-.05);}
// yesterday morning: a new brass key on every keyring
function s2(t){const k=seg(t,T(1),E(1)+.4),sp=wi(1,'spare'),br=wi(1,'brass');
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.06,k)),1,()=>{ctx.fillStyle=vgrad(-200,1900,[[0,'#6a7a9a'],[1,'#3a4660']]);ctx.fillRect(-400,-400,1880,2400);
    fillRR(80,240,420,520,8,'#e6e0d0');ctx.fillStyle=vgrad(250,750,[[0,'#ffe9b8'],[1,'#ffc98a']]);ctx.fillRect(100,260,380,480);line(290,260,290,740,10,'#e6e0d0');beam(290,260,Math.PI*.82,1500,500,.18,'255,224,170');
    smallHouse(290,740,.5,{});
    me({x:330,y:1900,h:820,brow:t<br?'flat':'worried',mouth:t<br?'flat':'o',look:{x:.9,y:-.3},armR:[2.0,.7]});
    const q=ap(t,wi(1,'key')-.2,.5);brassKey(700,1000,lerp(1.2,2.1,q),-.25+Math.sin(t*1.3)*.04,{glint:t,tag:t<sp-.1?'':'SPARE'});
    for(let i=0;i<3;i++)fillRR(560+i*40,1180,26,120,8,['#9aa0aa','#6a7080','#b0b6c0'][i]);circ(620,1170,60,'rgba(0,0,0,0)');ctx.strokeStyle='#c8ccd4';ctx.lineWidth=10;ctx.beginPath();ctx.arc(640,1150,70,0,7);ctx.stroke();});
  chip('YESTERDAY, 7:02 AM',540,330,{size:38,a:ap(t,T(1)+.05)});
  popT('SPARE',540,1520,130,K.y,t,sp-.05);}
// the town group chat
function s3(t){const k=seg(t,T(2),E(2)+.3),ow=wi(2,'own');
  vl(vcam(540,960,lerp(1.0,1.04,k)),1,()=>{fillAll('#0b1020');glow(540,960,900,'rgba(150,190,255,1)',.12);});
  phoneFrame(540,1110,1.7,()=>chatUI(t,(t-T(2)+.4)*1.6),{rot:-.02});
  popT('NOT THEIR OWN DOOR',540,1830,62,K.y,t,ow-.1);}
// Mrs. Hale tries hers on my door. It turns.
function s4(t){const k=seg(t,T(3),E(3)+.4),tu=wi(3,'turned');const turn=ap(t,tu-.15,.4)*1.4;
  vl(vcam(lerp(620,660,k),lerp(1080,1100,k),lerp(1.55,1.7,k)),1,()=>{nightSky(t);myHouse(t,{});
    hale({x:600,y:1340,h:520,face:.6,brow:'flat',mouth:t<tu?'flat':'smile',look:{x:.9,y:-.2},armR:[1.9,.2]});
    brassKey(782,1090,.34,Math.PI/2+turn,{tag:false});glow(782,1090,90,'rgba(255,210,110,1)',.4*ap(t,tu-.1));
    me({x:420,y:1380,h:560,brow:t<tu?'worried':'scared',mouth:t<tu?'flat':'open',look:{x:.9,y:-.2}});});
  chip('MRS. HALE, NEXT DOOR',540,330,{size:36,a:ap(t,wi(3,'hale')-.1)});
  popT('IT TURNED.',540,1720,110,K.red,t,tu-.05);}
// the note under the doormat, then the rules
function s5(t){if(t<T(5)-.05){const k=seg(t,T(4),E(4)+.4);const sl=ap(t,wi(4,'note')-.3,.6);
    vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.08,k)),1,()=>{rulesCard(t,{reveal:[0,0,0],cy:lerp(1500,900,sl),s:lerp(.6,.95,sl),tilt:lerp(.3,0,sl)});});
    chip('UNDER MY DOORMAT',540,330,{size:38,a:ap(t,T(4)+.05)});return;}
  const rv=[5,6,7].map(i=>ss(seg(t,T(i)-.05,T(i)+.9)));const k=seg(t,T(5),E(7));rulesCard(t,{reveal:rv,cy:lerp(820,790,k),s:lerp(.98,1.04,k)});}
// I never changed the locks. One year ago tonight.
function s6(t){const k=seg(t,T(8),E(8)+.4),tn=wi(8,'tonight');
  vl(vcam(540,lerp(1000,960,k),lerp(1.0,1.08,k)),1,()=>{hall(t,{});calendar(820,560,.75,t,{circle:ap(t,wi(8,'one')-.1,.9)});
    box(780,1560,1.2,'MOVED IN');box(950,1500,.9,'KITCHEN');
    me({x:380,y:1820,h:780,brow:'worried',mouth:'frown',look:{x:.9,y:-.6}});});
  popT('1 YEAR AGO TONIGHT',540,330,68,K.y,t,tn-.1);}
// midnight: polite knocking, one neighbour at a time, a line down the street
function s7(t){const k=seg(t,T(9),E(9)+.4),po=wi(9,'polite'),kn=wi(9,'knocking');
  vl(vcam(lerp(600,560,k),lerp(1150,1100,k),lerp(1.15,1.05,k)),1,()=>{nightSky(t);smallHouse(-80,1340,.8,{});smallHouse(1180,1340,.8,{});myHouse(t,{});
    const n=Math.floor(clamp((t-T(9))/(E(9)-T(9)))*9)+3;
    for(let i=n-1;i>=0;i--){const y=1350+i*48,x=700-i*105;const h=400+i*30;neighbor(x,y,h,t,i,{up:i===0?0:.0,toon:{blank:true,hatCol:['#2a1c12','#6a5a4a','#c9c7cf','#1a1410','#8a6a3a'][i%5],glint:0,armR:i===0?[2.6+.2*Math.sin(t*14)*(t>kn?1:0),.3]:[.12,.1]}});}});
  chip('12:00 AM',540,330,{size:42,a:ap(t,T(9)+.05),bg:'rgba(255,59,48,.95)'});
  popT('POLITE.',540,1760,120,K.y,t,po-.05);}
// inside: the voice through the door, then the key turns
function s8(t){const k=seg(t,T(10),E(10)+.3),ch=wi(10,'check'),tk=wi(10,'turn');const turn=ap(t,tk,.4)*1.57;const sh=shakeAt(t,3*ap(t,T(10),.1)*(t<T(10)+.4?1:0));
  vl(vcam(lerp(660,690,k)+sh.x,lerp(1000,980,k),lerp(1.15,1.3,k)),1,()=>{hall(t,{keyIn:t>tk-.3,keyTurn:turn,locks:{bolt:t<tk+.3?1:0,chain:1}});
    me({x:340,y:1900,h:820,brow:'scared',mouth:'grit',look:{x:.9,y:-.2},face:.4});});
  const a=ap(t,T(10)+.1);if(a>0){ctx.save();ctx.globalAlpha=a;fillRR(160,300,760,170,40,'rgba(244,241,234,.96)');poly([700,465,760,540,780,465],'rgba(244,241,234,.96)');T2('"I JUST WANT TO',540,355,46,'#14161b',{w:900});T2('CHECK ON YOU."',540,415,46,t>ch-.05?'#a3261b':'#14161b',{w:900});ctx.restore();}
  popT('CLICK',820,1300,100,K.red,t,tk+.05);}
// the deadbolt's gone, the chain is holding
function s9(t){const k=seg(t,T(11),E(11)+.3),ho=wi(11,'chain'),ba=wi(11,'barely');const gp=.35+.35*ap(t,T(11)+.1,.3)+.06*Math.sin(t*7)*(t>ba?1:.3);
  vl(vcam(lerp(620,640,k),lerp(1000,980,k),lerp(1.0,1.08,k)),1,()=>{hall(t,{gap:gp,locks:{bolt:0,chain:1},outside:gapFaces(t),
    fg:()=>me({x:420,y:1820,h:820,face:.7,brow:'scared',mouth:'grit',look:{x:1,y:-.2},armR:[1.55,.1],armL:[1.4,.2]})});});
  popT('CHAIN HOLDING',540,330,80,K.y,t,ho-.05);if(t>ba-.05)popT('BARELY',540,1760,120,K.red,t,ba-.05);}
// the tag on Mrs. Hale's key: REPLACEMENT
function s10(t){const k=seg(t,T(12),E(12)+.3),rp=wi(12,'replacement'),sp=wi(12,'spare');
  vl(vcam(lerp(890,900,k),lerp(900,880,k),lerp(2.0,2.4,k)),1,()=>{hall(t,{gap:.75,locks:{bolt:0,chain:1},outside:gapFaces(t,{hale:true})});});
  const q=ap(t,T(12)+.2,.5);ctx.save();ctx.globalAlpha=q;fillAll('rgba(5,6,10,.45)');ctx.restore();
  brassKey(560,1150,lerp(1.4,2.4,q),-.5+Math.sin(t*1.2)*.05,{glint:t,tag:t<rp-.1?(t>sp-.2?'SPARE':'SPARE'):'REPLACEMENT'});
  popT('REPLACEMENT',540,1760,100,K.red,t,rp-.05);}
// upstairs: someone comes down the stairs humming, in my voice
function s11(t){const k=seg(t,T(13),E(13)+.3),hm=wi(13,'humming'),vo=wi(13,'voice'),op=wi(13,'opened');const q=ss(seg(t,wi(13,'started')-.2,E(13)+.6));
  vl(vcam(lerp(480,420,k),lerp(1000,1040,k),lerp(1.0,1.08,k)),1,()=>{hall(t,{gap:.5,locks:{bolt:0,chain:1},outside:gapFaces(t),
    stairs:()=>{if(t>op-.1){const x=lerp(300,100,q),y=lerp(1000,1480,q);glow(x,y-250,380,'rgba(160,180,240,1)',.3);copyMe(x,y,560,t);if(t>hm-.2)notes(x+120,y-560,t,ap(t,hm-.2));}},
    fg:()=>me({x:850,y:1880,h:860,face:-.6,brow:'scared',mouth:'o',look:{x:-1,y:-.6}})});});
  chip('UPSTAIRS',760,620,{size:38,a:ap(t,wi(13,'upstairs')-.1)});
  popT('IN MY VOICE',540,1760,100,K.red,t,vo-.05);}
// end: keys through the gap on one side, my copy at the foot of the stairs on the other
function s12(t){const k=seg(t,T(14),TL.total);
  vl(vcam(lerp(540,560,k),lerp(1000,1040,k),lerp(1.0,1.06,k)),1,()=>{hall(t,{gap:.55,locks:{bolt:0,chain:1},outside:gapFaces(t),
    stairs:()=>{glow(150,1500,420,'rgba(160,180,240,1)',.35);copyMe(150,1860,680,t,{glint:1});notes(260,1250,t,.7);},
    fg:()=>{for(let i=0;i<6;i++)brassKey(905+Math.sin(i*2)*20,640+i*130,.5,-1.2+Math.sin(t*2+i)*.12,{tag:false,glint:t});
      me({x:560,y:1900,h:800,brow:'scared',mouth:'grit',look:{x:-.8,y:-.2}});}});});}
const SCENES={s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12};
const FADES={};
const CAPY={s1:.6,s2:.84,s3:.1,s4:.62,s5:.86,s6:.62,s7:.62,s8:.62,s9:.45,s10:.12,s11:.12,s12:.12};
const END_AT=null;
function hud(t){const sc=sceneAt(t).id;const chips=[];
  const day=['s2','s3','s4'].includes(sc);
  chips.push({k:day?'DAY':'TIME',v:day?'YESTERDAY':({s1:'12:41 AM',s5:'11:40 PM',s6:'11:52 PM',s7:'12:00 AM',s8:'12:09 AM',s9:'12:33 AM',s10:'12:38 AM',s11:'12:40 AM',s12:'12:41 AM'}[sc])});
  let keys=null;if(day)keys='2,113';else if(sc==='s7')keys=String(1+Math.floor(clamp((t-T(9))/(E(9)-T(9)))*13));else if(sc==='s8')keys='19';else if(['s1','s9','s10','s11','s12'].includes(sc))keys='40';
  if(keys)chips.push({k:day?'KEYS IN TOWN':'AT MY DOOR',v:keys,hot:!day});
  let lk=3;if(sc==='s8'&&t>wi(10,'turn')+.2)lk=2;if(['s1','s9','s10','s11','s12'].includes(sc))lk=1;if(!day&&sc!=='s5')chips.push({k:'LOCKS',v:lk+'/3',hot:lk<3});
  const tag={s1:'12:41 AM',s2:'YESTERDAY',s3:'GROUP CHAT',s4:'NEXT DOOR',s5:'THE LAST OWNER',s6:'RULE 1',s7:'RULE 2',s8:'THE FRONT DOOR',s9:'THE CHAIN',s10:'THE TAG',s11:'UPSTAIRS',s12:'BOTH WAYS'}[sc];
  return{chips,tag,tagRed:['s1','s9','s10','s11','s12'].includes(sc)};}
