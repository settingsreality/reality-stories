// ===================== Five Stars, scene by scene (v2: full 1080x1920 frame) =====================
const T=i=>TL.lines[i].start,E=i=>TL.lines[i].end,W=(i,k)=>lerp(T(i),E(i),k);
const nw=s=>s.replace(/[^A-Za-z0-9']/g,'').toLowerCase();
const wi=(i,s,n=0)=>{const w=TL.lines[i].words||[];let c=0;for(const x of w){if(nw(x.w)===nw(s)){if(c===n)return x.start;c++;}}return W(i,.5);};
const ap=(t,a,d=.35)=>ss(seg(t,a,a+d));
const vcam=(x,y,z)=>({x,y,z});
function kitchen(){fillAll('#2c3448');ctx.fillStyle='#3a3026';ctx.fillRect(-400,1300,1880,900);fillRR(-100,1000,1300,300,8,'#5a6478');fillRR(-100,980,1300,30,4,'#cfd3dc');
  for(let i=0;i<4;i++)fillRR(20+i*260,1060,220,200,8,'#4a5368');fillRR(760,360,280,640,10,'#d8dce4');line(780,620,1020,620,5,'#a8acb6');fillRR(150,420,360,300,6,'#11182a');glow(330,570,260,'rgba(150,180,255,1)',.18);}
// cold open: the listing on my phone; the newest review was posted from inside the house
function s1(t){const k=seg(t,0,E(0)+.4),ins=wi(0,'inside');
  vl(vcam(540,lerp(1000,980,k),lerp(1.0,1.05,k)),1,()=>{hallway(t,{dark:.6,open:.14,eyes:.7+.3*ap(t,ins-.3,.6)});
    me({x:200,y:2050,h:980,brow:'scared',mouth:'o',look:{x:.8,y:-.5},face:.3});});
  phoneFrame(620,760,1.12,()=>listingUI(t,{hi:true,pin:true}),{rot:.03,glow:.3});
  popT('★ 4.9',540,1420,110,F.y,t,wi(0,'41')-.05);
  popT('FROM INSIDE',540,1540,92,F.red,t,ins-.05);}
// last week: my address on the map, as a hotel
function s2(t){const k=seg(t,T(1),E(1)+.4),mp=wi(1,'map'),q=wi(1,'quiet');
  vl(vcam(540,lerp(1050,950,k),lerp(1.15,1.0,ss(k))),1,()=>mapView(t,{pin:ss(seg(t,mp-.3,mp+.1)),bubble:ap(t,q-.3,.4)}));
  chip('LAST WEEK',540,330,{size:40,a:ap(t,T(1)+.05)});}
// I live alone
function s3(t){const k=seg(t,T(2),E(2)+.4),sp=wi(2,'specific');
  vl(vcam(lerp(560,520,k),lerp(1000,980,k),lerp(1.0,1.08,k)),1,()=>hallway(t,{open:0,me:()=>me({x:300,y:1700,h:760,brow:t<sp?'flat':'worried',mouth:t<sp?'flat':'o',look:{x:.6,y:.2}})}));
  popT('1 RESIDENT',540,330,76,F.y,t,wi(2,'alone')-.05);
  popT('VERY SPECIFIC',540,1640,92,F.red,t,sp-.05);}
// the reviews
function reviews(t,n){appBar('Reviews','★ 4.9 · 41 reviews');
  reviewCard(-280,'Guest · 2 nights',['"Lovely stay. The other','guest sleeps right','through everything."'],{h:200,av:'#c98a64',when:'3 days ago',hi:n<1.5});
  if(n>1)ctx.globalAlpha=clamp(n-1);if(n>1){reviewCard(-50,'Guest · 1 night',['"Hall closet is cozy.',"Don't touch the coats.\""],{h:170,av:'#6a8a6a',when:'yesterday',hi:true});}ctx.globalAlpha=1;
  if(n>1.5){reviewCard(150,'Guest · 4 nights',['"Host never came out.','Felt watched (cozy!)"'],{h:170,av:'#8a6aa0',when:'last week'});}}
function s4(t){const k=seg(t,T(3),E(3)+.4),sl=wi(3,'sleeps');
  vl(vcam(540,960,1),1,()=>{fillAll('#0b1020');glow(540,900,900,'rgba(150,190,255,1)',.12);});
  phoneFrame(540,lerp(980,960,k),lerp(1.48,1.55,k),()=>reviews(t,1),{rot:-.02});}
function s5(t){const k=seg(t,T(4),E(4)+.4),co=wi(4,'coats');
  vl(vcam(540,960,1),1,()=>{fillAll('#0b1020');glow(540,900,900,'rgba(150,190,255,1)',.12);});
  phoneFrame(540,lerp(980,940,k),lerp(1.55,1.62,k),()=>reviews(t,1+ap(t,T(4)-.1,.4)*.9),{rot:.02});
  popT("DON'T TOUCH",540,1660,92,F.red,t,co-.3);}
// the house rules, read one by one
function s6(t){const rv=[6,7,8].map(i=>ss(seg(t,T(i)-.05,T(i)+.9)));const k=seg(t,T(5),E(8));
  rulesCard(t,{reveal:rv,cy:lerp(800,770,k),s:lerp(.96,1.04,k)});}
// the listing photos: my kitchen, my hallway, my bed with me in it
function s7(t){const k=seg(t,T(9),E(9)+.4),ki=wi(9,'kitchen'),ha=wi(9,'hallway'),bd=wi(9,'bed');
  vl(vcam(540,960,lerp(1,1.04,k)),1,()=>{fillAll('#10131c');glow(540,900,900,`rgba(${F.warm},1)`,.08);});
  const a1=ap(t,ki-.2),a2=ap(t,ha-.2),a3=ap(t,bd-.2,.4);
  if(a1>0){ctx.globalAlpha=a1;photo(300,lerp(560,520,a1),460,400,-.06,kitchen,{cap:'Kitchen'});ctx.globalAlpha=1;}
  if(a2>0){ctx.globalAlpha=a2;photo(790,lerp(600,560,a2),460,400,.05,()=>hallway(t,{open:.12,dark:.4}),{cap:'Hallway'});ctx.globalAlpha=1;}
  if(a3>0){const z=lerp(.75,1,ss(seg(t,bd,E(9)+.3)));photo(540,1150,880*z,760*z,-.01,()=>bedroom(t,{open:.25}),{cap:'Bedroom · guest asleep'});}
}
// every photo at night, the closet door wider each time
function s8(t){const k=seg(t,T(10),E(10)+.4),wd=wi(10,'wider');const n=1+Math.floor(clamp((t-wi(10,'each'))/(wd-wi(10,'each')+.01))*2.99);
  vl(vcam(540,960,lerp(1,1.03,k)),1,()=>fillAll('#0c0f18'));
  const ops=[.08,.3,.62];for(let i=0;i<3;i++){const a=i===0?ap(t,T(10)-.05):(i<n?ap(t,wi(10,'each')+i*.5-.5):0);if(a<=0)continue;
    ctx.globalAlpha=a;photo(540+(i-1)*40,440+i*420,700,400,(i-1)*.03,()=>hallway(t,{open:ops[i],dark:.5,eyes:i===2?.5:0}),{cap:['Night 1 · 2:14 AM','Night 4 · 2:14 AM','Night 7 · 2:14 AM'][i]});ctx.globalAlpha=1;}
  popT('WIDER',820,1500,110,F.red,t,wd-.05);}
// the app pings me
function s9(t){const k=seg(t,T(11),E(11)+.4),pg=wi(11,'pinged');
  vl(vcam(lerp(520,560,k),lerp(1000,960,k),lerp(1.0,1.1,k)),1,()=>hallway(t,{dark:.5,open:.12,me:()=>me({x:330,y:1800,h:820,brow:t<pg?'worried':'scared',mouth:t<pg?'flat':'o',look:{x:-.2,y:-1}})}));
  notif(540,lerp(300,430,ap(t,pg-.1,.3)),1,ap(t,pg-.1,.3),"Hope you're enjoying your stay!");
  glow(540,430,500,'rgba(255,90,95,1)',.15*ap(t,pg-.1,.3));}
// the booking: guest: me. check-out: tonight
function s10(t){const k=seg(t,T(12),E(12)+.4),g=wi(12,'guest'),ci=wi(12,'checkin'),co=wi(12,'checkout');
  const n=ap(t,g-.2,.4)+ap(t,ci-.2,.4)+ap(t,co-.2,.4)+ap(t,E(12)-.6,.4);
  vl(vcam(540,960,1),1,()=>{fillAll('#0b1020');glow(540,900,900,'rgba(255,90,95,1)',.10);});
  phoneFrame(540,lerp(980,960,k),lerp(1.5,1.56,k),()=>bookingUI(t,{n}),{rot:-.015,glow:.25});
}
// the host has been here the whole time: in the hall closet
function s11(t){const k=seg(t,T(13),E(13)+.4),cl=wi(13,'closet');
  vl(vcam(lerp(620,690,k),lerp(1000,920,k),lerp(1.05,1.45,ss(k))),1,()=>hallway(t,{dark:.55,open:lerp(.06,.16,k),eyes:ap(t,cl-.3,.5)}));
  popT('THE HOST',540,330,90,F.y,t,wi(13,'host')-.05);}
// 11:58: the closet door opens
function s12(t){const k=seg(t,T(14),TL.total),op=wi(14,'opening');
  vl(vcam(lerp(560,540,k),lerp(1000,1010,k),lerp(1.0,1.06,k)),1,()=>hallway(t,{dark:.55,open:lerp(.12,.6,ss(seg(t,op-.3,TL.total))),eyes:1,hand:ap(t,op,1.5),
    me:()=>me({x:200,y:1940,h:860,face:.4,brow:'scared',mouth:'grit',look:{x:1,y:-.3}})}));
  clockFace(880,420,110,11,58,{sec:(t-T(14))*1.2+30});}
const SCENES={s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12};
const FADES={};
const CAPY={s1:.84,s2:.6,s3:.6,s4:.88,s5:.88,s6:.86,s7:.88,s8:.88,s9:.62,s10:.9,s11:.62,s12:.5};
const END_AT=null;
function hud(t){const sc=sceneAt(t).id;const past=['s2','s3','s4','s5','s6','s7','s8'].includes(sc);
  const tm={s1:'11:46 PM',s9:'11:50 PM',s10:'11:51 PM',s11:'11:54 PM',s12:'11:58 PM'}[sc]||'LAST WEEK';
  const chips=[{k:past?'WHEN':'TIME',v:tm,hot:sc==='s12'},{k:'RATING',v:'★ 4.9'},{k:'REVIEWS',v:'41'}];
  if(['s10','s11','s12','s1'].includes(sc)){const left={s1:14,s10:9,s11:6,s12:2}[sc];chips.push({k:'CHECK-OUT IN',v:left+' MIN',hot:true});}
  const tag={s1:'THE QUIET HOUSE',s2:'THE MAP',s3:'MY HOUSE',s4:'REVIEWS',s5:'REVIEWS',s6:'HOUSE RULES',s7:'LISTING PHOTOS',s8:'LISTING PHOTOS',s9:'THE APP',s10:'YOUR TRIP',s11:'THE HALL CLOSET',s12:'CHECK-OUT'}[sc];
  return{chips,tag,tagRed:['s1','s10','s11','s12'].includes(sc)};}
