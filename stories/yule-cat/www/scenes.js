// ===================== Out for Delivery, scene by scene (v2: full 1080x1920 frame) =====================
const T=i=>TL.lines[i].start,E=i=>TL.lines[i].end,W=(i,k)=>lerp(T(i),E(i),k);
const nw=s=>s.replace(/[^A-Za-z0-9']/g,'').toLowerCase();
const wi=(i,s,n=0)=>{const w=TL.lines[i].words||[];let c=0;for(const x of w){if(nw(x.w)===nw(s)){if(c===n)return x.start;c++;}}return W(i,.5);};
const ap=(t,a,d=.35)=>ss(seg(t,a,a+d));
const vcam=(x,y,z)=>({x,y,z});
// cold open: the eye fills the kitchen window behind me
function s1(t){const k=seg(t,0,E(0)+.4),bg=wi(0,'bigger');const sh=shakeAt(t,2*ap(t,bg));
  vl(vcam(560+sh.x,lerp(1000,960,k)+sh.y,lerp(1.12,1.2,k)),1,()=>{kitchenIS(t,{eye:eyeInWindow(t,{look:{x:-.5,y:.3},slit:lerp(1.6,.8,ap(t,bg,.6))}),
    me:()=>me({x:300,y:1820,h:760,brow:'scared',mouth:'open',look:{x:.9,y:-.4},face:.25})});});
  popT('BIGGER THAN THE WINDOW',540,1730,64,K.y,t,bg-.05);}
// north Iceland: a sheep farm under the aurora
function s2(t){const k=seg(t,T(1),E(1)+.4);
  vl(vcam(540,lerp(1000,960,k),lerp(1.08,1.0,k)),1,()=>{skyIS(t);mountains(900);ground(1050);farmhouse(640,1240,1.2,{lit:1});
    for(let i=0;i<6;i++)sheep(120+i*130,1450+(i%2)*80,1,t,i%2?1:-1);me({x:300,y:1760,h:520,brow:'flat',mouth:'smile',look:{x:.5,y:-.2}});snow(t,3,90,{a:.6});});
  chip('NORTH ICELAND',540,420,{size:42,a:ap(t,wi(1,'north')-.1)});}
// Sigga tapes the rules to the fridge, then the card
function s3(t){if(t<T(3)-.05){const k=seg(t,T(2),E(2)+.4);
    vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.06,k)),1,()=>{kitchenIS(t,{lx:540});fillRR(-40,420,300,1000,20,'#dcd8cc');line(-40,820,260,820,5,'#b5b1a6');
      const a=ap(t,wi(2,'taped'));ctx.save();ctx.globalAlpha=a;fillRR(40,560,160,200,4,'#fbf6e6');for(let j=0;j<5;j++)line(60,600+j*30,180,600+j*30,5,'rgba(40,40,50,.5)');ctx.restore();
      sigga({x:390,y:1720,h:700,brow:'flat',mouth:'flat',look:{x:-.8,y:-.2},armL:[2.3,.3]});me({x:820,y:1760,h:640,brow:'worried',mouth:'smile',look:{x:-.8,y:0}});});
    chip("SIGGA'S FARM",540,330,{size:40,a:ap(t,T(2)+.2)});return;}
  const rv=[3,4,5].map(i=>ss(seg(t,T(i)-.05,T(i)+.9)));const k=seg(t,T(3),E(5));rulesCard(t,{reveal:rv,cy:lerp(800,770,k),s:lerp(.98,1.03,k)});}
// the legend: a huge cat walks the snow at Christmas
function s4(t){const k=seg(t,T(6),E(6)+.4),ea=wi(6,'eats');
  vl(vcam(lerp(500,600,k),lerp(980,940,k),lerp(1.0,1.08,k)),1,()=>{skyIS(t);mountains(1000);ground(1150);
    for(let i=0;i<4;i++)farmhouse(80+i*170,1260+i*14,.32,{lit:1});
    bigCat(lerp(300,480,k),1500,.78,t,{side:true,walk:t*.9});
    for(let i=0;i<5;i++)pawPrint(lerp(300,480,k)-260-i*200,1560+i*12,.5,.8-i*.12);snow(t,6,80,{a:.6});});
  chip('ICELANDIC FOLKLORE: THE YULE CAT',540,360,{size:34,a:ap(t,T(6)+.1)});
  popT('IT EATS.',540,1720,110,K.red,t,ea-.05);}
// I laugh and order a wool sweater: out for delivery
function s5(t){const k=seg(t,T(7),E(7)+.4),od=wi(7,'out');
  vl(vcam(540,lerp(980,960,k),lerp(1.0,1.04,k)),1,()=>{kitchenIS(t,{lx:300});me({x:250,y:1850,h:640,brow:'flat',mouth:t<wi(7,'ordered')?'open':'smile',look:{x:.6,y:.4},armR:[2.2,.6]});});
  phoneFrame(700,980,.95,()=>trackUI(t,{step:t<od?1:2,eta:t>od?'Arriving today: Dec 24':null}),{rot:.05});
  popT('OUT FOR DELIVERY',540,380,70,K.y,t,od-.05);}
// the van stops; the dot keeps going, straight across the lava field
function s6(t){const k=seg(t,T(8),E(8)+.3),kg=wi(8,'kept'),st=wi(8,'straight');const q=ss(seg(t,kg,E(8)+.4))*.62;
  vl(vcam(540,lerp(960,940,k),lerp(1.0,1.04,k)),1,()=>{fillAll('#0a0e18');glow(540,960,900,'rgba(150,190,255,1)',.08);});
  phoneFrame(540,1060,1.75,()=>mapUI(t,{q:t<kg?null:q,time:['6:00 PM','6:14 PM','6:31 PM','6:52 PM'][Math.min(3,Math.floor(q*6))]}));
  const a=ap(t,wi(8,'stopped')-.1);if(a>0&&t<kg)chip('VAN: STOPPED',540,1780,{size:36,a,bg:'rgba(29,155,108,.95)'});
  if(t<st-.05)popT('KEPT GOING',540,1790,90,K.y,t,kg-.05);if(t>st-.05)popT('STRAIGHT TOWARD ME',540,1790,64,K.red,t,st-.05);}
// it was walking: giant tracks across the snow, a shape far off, two eyes
function s7(t){const k=seg(t,T(9),E(9)+.3),wk=wi(9,'walking'),vb=wi(9,'very');
  vl(vcam(540,lerp(1000,920,k),lerp(1.0,1.12,k)),1,()=>{skyIS(t,{aurora:true});mountains(860);ground(980);
    bigCat(lerp(470,520,k),1090,.32,t,{a:.95,look:{x:0,y:.3}});
    for(let i=0;i<7;i++){const yy=1140+i*i*16+i*40,s=.35+i*.28;pawPrint(540+(i%2?-1:1)*(40+i*30),yy,s,ap(t,T(9)+i*.25));}
    snow(t,8,120,{a:.65});});
  popT('WALKING',540,420,120,K.y,t,wk-.05);if(t>vb)popT('VERY BIG',540,1760,96,K.red,t,vb-.05);}
// farms down the valley go dark one by one; ours still lit
function s8(t){const k=seg(t,T(10),E(10)+.3),gd=wi(10,'went');
  vl(vcam(540,lerp(980,1000,k),lerp(1.0,1.06,k)),1,()=>{skyIS(t,{aurora:false});mountains(800);ground(900);
    const n=6;for(let i=0;i<n;i++){const off=T(10)+.25+i*((gd+.3-T(10))/n);const x=lerp(840,200,i/(n-1)),y=lerp(960,1300,i/(n-1)),s=lerp(.25,.6,i/(n-1));farmhouse(x,y,s,{lit:i===n-1?1:1-ap(t,off,.12)});}
    farmhouse(560,1720,1.25,{lit:1});
    const ex=lerp(300,620,k);bigCat(ex,1090,.18,t,{a:.9,look:{x:.6,y:.3}});snow(t,9,90,{a:.55});});
  popT('WENT DARK',540,400,100,K.y,t,gd-.05);}
// the eye; I stand under the lamp in my old sweater; it looks me up and down
function s9(t){const k=seg(t,T(11),E(11)+.3),up=wi(11,'up'),dn=wi(11,'down'),tl=wi(11,'tailor');
  const ly=t<up?0:t<dn?lerp(.6,-.8,ss(seg(t,up,dn))):lerp(-.8,.8,ss(seg(t,dn,dn+.8)));
  vl(vcam(lerp(560,520,k),lerp(980,1000,k),lerp(1.02,1.1,k)),1,()=>{kitchenIS(t,{lx:300,eye:eyeInWindow(t,{look:{x:-.7,y:ly},slit:.9,r:210}),
    me:()=>me({x:300,y:1700,h:760,brow:'scared',mouth:'grit',look:{x:.9,y:-.3},armL:[.15,.2],armR:[-.15,-.2]})});});
  chip('RULE 2: STAND IN THE LIGHT',540,330,{size:36,a:ap(t,wi(11,'lamp')-.1),bg:'rgba(255,201,60,.95)',col:'#14110a'});
  popT('LIKE A TAILOR',540,1760,90,K.y,t,tl-.05);}
// buzz: delivered, with a photo
function s10(t){const k=seg(t,T(12),E(12)+.3),dl=wi(12,'delivered'),ph=wi(12,'photo');const sh=t<dl+.3?shakeAt(t,4*ap(t,T(12),.1)):{x:0,y:0};
  vl(vcam(540,960,lerp(1.0,1.05,k)),1,()=>{fillAll('#070a12');glow(540,900,900,'rgba(150,190,255,1)',.1);});
  phoneFrame(540+sh.x,1000+sh.y,1.6,()=>{ctx.fillStyle=vgrad(-420,420,[[0,'#1a2240'],[1,'#3a2a50']]);ctx.fillRect(-200,-420,400,840);T2('11:58',0,-260,96,'#fff',{w:800});T2('Thursday, December 24',0,-180,22,'rgba(255,255,255,.8)',{w:700});
  });
  notif(540,1000,900,ap(t,dl-.1),'Delivered ✓','Left at: front door',{thumb:t>ph-.1});
  popT('DELIVERED',540,360,110,K.grn,t,dl-.05);}
// the photo: our front door, from inside the house
function s11(t){const k=seg(t,T(13),E(13)+.3),ins=wi(13,'inside');
  vl(vcam(lerp(540,620,k),lerp(960,1000,k),lerp(1.0,1.12,k)),1,()=>{podPhoto(t,{fur:.4+.6*ap(t,ins-.1,.5)});});
  popT('FROM INSIDE THE HOUSE',540,1740,72,K.red,t,ins-.05);}
// end: me under the lamp, the window empty, two eyes in the dark hallway
function s12(t){const k=seg(t,T(14),TL.total);
  vl(vcam(lerp(540,500,k),lerp(1000,1040,k),lerp(1.0,1.08,k)),1,()=>{kitchenIS(t,{lx:560,wx:640,ww:380,
    door:(x,y,w,h)=>{const a=.6+.4*ap(t,T(14)+.6,.8);catEye(x+w/2-55,y+260,40,t,{a,look:{x:.8,y:.2}});catEye(x+w/2+55,y+260,40,t,{a,look:{x:.8,y:.2}});},
    me:()=>me({x:560,y:1720,h:720,brow:'scared',mouth:'o',look:{x:-.9,y:-.1}})});});}
const SCENES={s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12};
const FADES={};
const CAPY={s1:.47,s2:.62,s3:.86,s4:.62,s5:.12,s6:.12,s7:.62,s8:.62,s9:.86,s10:.86,s11:.12,s12:.12};
const END_AT=null;
function hud(t){const sc=sceneAt(t).id;const chips=[];
  const tm={s1:'11:58 PM',s5:'DEC 3',s6:null,s7:'9:10 PM',s8:'9:40 PM',s9:'11:52 PM',s10:'11:58 PM',s11:'11:58 PM',s12:'11:59 PM'}[sc];
  if(['s2','s3','s4'].includes(sc))chips.push({k:'DATE',v:'DEC 3'});else chips.push({k:'DEC 24',v:sc==='s6'?['6:00 PM','6:14 PM','6:31 PM','6:52 PM'][Math.min(3,Math.floor(ss(seg(t,wi(8,'kept'),E(8)+.4))*.62*6))]:(sc==='s5'?'ORDERED':tm)});
  const pk={s1:'DELIVERED',s5:t<wi(7,'out')?'SHIPPED':'OUT FOR DELIVERY',s6:'OUT FOR DELIVERY',s7:'OUT FOR DELIVERY',s8:'OUT FOR DELIVERY',s9:'OUT FOR DELIVERY',s10:t<wi(12,'delivered')?'OUT FOR DELIVERY':'DELIVERED',s11:'DELIVERED',s12:'DELIVERED'}[sc];
  if(pk)chips.push({k:'SWEATER',v:pk,hot:pk==='DELIVERED'});
  let d=null;if(sc==='s1'||sc==='s9')d='0 M';else if(sc==='s6')d=(4.2*(1-ss(seg(t,wi(8,'kept'),E(8)+.4))*.62)).toFixed(1)+' KM';else if(sc==='s7')d='1.2 KM';else if(sc==='s8')d='0.4 KM';else if(['s10','s11','s12'].includes(sc))d='INSIDE';
  if(d)chips.push({k:'PARCEL',v:d,hot:true});
  const tag={s1:'DEC 24',s2:'3 WEEKS EARLIER',s3:"SIGGA'S RULES",s4:'THE LEGEND',s5:'ORDERED',s6:'LIVE TRACKING',s7:'NOT A VAN',s8:'THE VALLEY',s9:'RULE 2',s10:'11:58 PM',s11:'PROOF OF DELIVERY',s12:'RULE 3'}[sc];
  return{chips,tag,tagRed:['s1','s10','s11','s12'].includes(sc)};}
