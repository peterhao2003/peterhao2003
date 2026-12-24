/* Storm's Rage lit with lightning (the owner's secret thunder axe, weapon 7, switched on for this test). The owner: "make it so that the whole axe
   lights in lighting when you use m2 ariel g skils": its heavy attack (right click, on the floor and in the air), the Air Smash and its skills
   (Thunderbolt and all of Thunderfall) light the whole axe in hand up. P.srLit eases up to 1 in SRL.up s while one of those moves runs and back to 0
   in SRL.dn s after it; drawP hands it to the one weapon2 call that draws the axe in hand (SRLV), and weapon2 draws srLitDraw over the axe.
   Its light attacks light it too, a little less, each of the three brighter than the one before (the owner, 2026-12-24: "can you make stomr rage's light atks more intense").
   Checked: lit through each of those moves, easing in and out with no jump; never lit at rest, walking, in a guard or a throw, nor
   in the fists' heavy while the axe is away, nor with another weapon in hand (the axe on the back); a walk off the island putting it out at once;
   only the axe in hand getting the light (not the axe thrown, on the back, in the HUD or an icon) and SRLV back to 0 after drawP; the light it adds
   with no aura and at stage 5, growing with the amount; one moment drawing the same picture twice and its lightning moving with time; the other
   weapons drawn exactly as before whatever SRLV says; the info text; no error. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const W2=weapon2;
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.stack||e)});return undefined}};
 const flat=()=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0;flash=0;shake=0};
 localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,0];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;flat();
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const reset=(w,en)=>{keys();enemies=[];bolts=[];blasts=[];zones=[];pops=[];timers=[];knives=[];eshots=[];drops=[];PL=[];SAVE.wl=w===7?[7,0]:[w,7];P.w=w;stats();P.hp=P.mh=5000;P.st=P.ms;
  P.x=300;P.y=G;P.on=true;P.vy=0;P.vx=0;P.f=1;P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);
  P.acd=0;P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srGs=gs;P.srBk=0;P.srLit=0;P.en=P.en||{};P.en[7]=en|0;for(let i=0;i<20;i++)step(DT)};
 /* n ticks, the keys in hold held down each tick: srLit after each tick, whether srLitOn said yes, and what see(P) found */
 const run=(n,hold,see)=>{const r={lit:[],on:[],saw:false};for(let i=0;i<n;i++){if(hold)for(const k of hold)K[k]=1;step(DT);r.lit.push(+(P.srLit||0).toFixed(5));r.on.push(!!srLitOn());if(see&&see(P))r.saw=true}return r};
 const join=(a,b)=>({lit:a.lit.concat(b.lit),on:a.on.concat(b.on),saw:a.saw||b.saw});
 /* the shape of a lit move: fully lit once srLitOn has said yes 5 ticks running; the first tick part lit; down again a tick at a time after
    it, never by more than DT/SRL.dn a tick, out within about SRL.dn s */
 const shape=r=>{const{lit,on}=r,i0=on.indexOf(true),i1=on.lastIndexOf(true);if(i0<0)return{seen:false};
  let full=true;for(let i=i0+5;i<=i1;i++)if(on.slice(i-5,i+1).every(Boolean)&&lit[i]<.999)full=false;
  let down=true,out=-1;for(let i=i1+1;i<lit.length;i++){const d=lit[i-1]-lit[i];if(d<-1e-9||d>DT/SRL.dn+1e-4)down=false;if(out<0&&lit[i]===0)out=i-i1}
  return{seen:true,ticks:i1-i0+1,first:lit[i0],full,peak:Math.max(...lit),down,out}};
 const good=s=>s.seen&&s.full&&s.peak===1&&s.first>0&&s.first<.5&&s.down&&s.out>=16&&s.out<=20;
 const S={};

 /* 1-5: the moves that light it */
 own('1',()=>{reset(7);D.r=.15;const r=run(90,null,p=>p.act==='H'&&p.on);S.heavy=shape(r);
  rec('1. its heavy attack (right click) lights it: fully lit through the swing, easing in and out with no jump',r.saw&&good(S.heavy),S.heavy)});
 own('2',()=>{reset(7);D.w=.15;run(8);P.acd=99;D.r=.15;const r=run(90,null,p=>p.act==='H'&&!p.on);S.airHeavy=shape(r);
  rec('2. its heavy attack in the air (the Air Smash recharging) lights it the same way',r.saw&&good(S.airHeavy),S.airHeavy)});
 own('3',()=>{reset(7);D.w=.15;run(12);D.r=.15;const r=run(150,null,p=>p.sk0==='plunge'&&p.dzk==='sr');S.airSmash=shape(r);
  rec('3. the Air Smash lights it, all the way down to the blow',r.saw&&good(S.airSmash),S.airSmash)});
 /* 3b: on a flooded island (its water standing at wtLv) the Air Smash has no bolt and no second part (P.dzk ''), but it is still the Air Smash:
    it lights the axe the same; and so do the heavy attack and Thunderbolt there */
 own('3b',()=>{const flood=f=>{const hz=CUR.haz;try{CUR.haz='flood';if(wtY()===null)throw new Error('the flood did not take');return f()}finally{CUR.haz=hz}};
  const R=flood(()=>{const o={};let dz='?';reset(7);D.w=.15;run(12);D.r=.15;const a=run(150,null,p=>{if(p.sk0==='plunge'){dz=p.dzk;return true}});o.smash=shape(a);o.saw=a.saw;o.dzk=dz;
   reset(7);D.r=.15;const b=run(90,null,p=>p.act==='H');o.heavy=shape(b);o.sawH=b.saw;reset(7);D.g=.15;const c=run(120,null,p=>p.sk0==='srbolt');o.bolt=shape(c);o.sawB=c.saw;return o});S.flood=R;
  rec('3b. on a flooded island the Air Smash (plain there: no bolt) lights it all the same, and so do the heavy attack and Thunderbolt',R.saw&&R.dzk===''&&good(R.smash)&&R.sawH&&good(R.heavy)&&R.sawB&&good(R.bolt),R)});
 own('4',()=>{reset(7);D.g=.15;const r=run(120,null,p=>p.sk0==='srbolt');S.bolt=shape(r);
  rec('4. Thunderbolt (G) lights it',r.saw&&good(S.bolt),S.bolt)});
 own('5',()=>{reset(7);D.g=.15;let mx=0;const a=run(240,['g'],p=>{mx=Math.max(mx,p.srJ|0);return p.srJ>=1});keys();const r=join(a,run(60));S.fall=shape(r);S.fall.srJ=mx;
  const lit=r.lit.filter((v,i)=>i<240&&r.on[i]),late=lit.slice(5);
  rec('5. Thunderfall (G held) lights it through the leap and the smash',a.saw&&mx>=3&&good(S.fall)&&late.length>20&&late.every(v=>v===1),S.fall)});

 /* 6-8: what never lights it */
 own('6',()=>{const R={};reset(7);R.rest=run(60);reset(7);R.walk=run(60,['d']);reset(7);R.walkL=run(60,['a']);
  reset(7);R.guard=run(60,['f'],p=>p.blk>0);const pk={};for(const k in R)pk[k]=Math.max(...R[k].lit);
  rec('6. never lit at rest, walking either way or in a guard',Object.values(pk).every(v=>v===0)&&R.guard.saw,{pk,guard:R.guard.saw});
  const L=[];reset(7);for(let i=0;i<3;i++){D.e=.15;let m=0,z=-1;for(let j=0;j<40;j++){step(DT);if(P.act==='L'){z=P.sv;m=Math.max(m,P.srLit)}else if(z>=0)break}L.push([z,+m.toFixed(3)])}run(30);
  rec('6b. its three light attacks light it, each brighter than the one before, and it goes out after them',L.map(q=>q[0]).join()==='0,1,2'&&L[0][1]>=.6&&L[0][1]<L[1][1]&&L[1][1]<L[2][1]&&L[2][1]<=1&&P.srLit===0,{L,after:P.srLit})});
 own('7',()=>{reset(7);D.q=.15;const a=run(70,null,p=>!!p.srX);D.r=.15;const b=run(70,null,p=>p.act==='H'&&p.fst);
  rec('7. a throw does not light it, nor the fists\' heavy while it is away',a.saw&&b.saw&&Math.max(...a.lit,...b.lit)===0,{thrown:a.saw,fists:b.saw,pa:Math.max(...a.lit),pb:Math.max(...b.lit)})});
 own('8',()=>{const R={};reset(0);D.r=.15;R.heavy=run(70,null,p=>p.act==='H');reset(0);D.w=.15;run(12);D.r=.15;R.smash=run(120,null,p=>p.sk0==='plunge');reset(1);D.g=.15;R.skill=run(90,null,p=>!!p.sk0);
  const pk={};for(const k in R)pk[k]=Math.max(...R[k].lit);
  rec('8. with another weapon in hand (Storm\'s Rage on the back) a heavy attack, an Air Smash and a skill light nothing',Object.values(R).every(r=>r.saw)&&Object.values(pk).every(v=>v===0),{pk,saw:Object.keys(R).filter(k=>R[k].saw)})});

 /* 9: a walk off the island (a scene holds the game still) puts it out at once */
 own('9',()=>{reset(7);D.r=.15;run(8);const l0=P.srLit;startCut('leave');step(DT);const r={l0,cut:!!cut,l1:P.srLit};cut=null;flat();
  rec('9. a walk off the island puts it out at once',r.l0===1&&r.cut&&r.l1===0,r)});

 /* 10-12: only the axe in hand gets the light */
 const got=[];weapon2=function(x,y,a,w){if(w===7)got.push(+SRLV.toFixed(4));return W2.apply(this,arguments)};
 const take=f=>{got.length=0;T=1.234;f();return got.slice()};
 own('10',()=>{reset(7);P.srLit=1;const hand=take(()=>drawP()),after=SRLV;P.srLit=.5;const half=take(()=>drawP());
  rec('10. drawP gives the axe in hand the light (all of it, or half), and SRLV is 0 again after it',hand.includes(1)&&hand.every(v=>v===0||v===1)&&half.includes(.5)&&after===0&&SRLV===0,{hand,half,after})});
 own('11',()=>{reset(0);P.srLit=1;const back=take(()=>drawP());reset(7);D.q=.15;let n=0;while(!(P.srX&&P.srX.s==='fly')&&n++<120)step(DT);P.srLit=1;const fly=take(()=>srXDraw());
  while(!(P.srX&&P.srX.s==='floor')&&n++<500)step(DT);P.srLit=1;const lie=take(()=>srXDraw());
  rec('11. the axe on the back, flying and lying where it fell never lights, whatever P.srLit says',back.length&&fly.length&&lie.length&&back.concat(fly,lie).every(v=>v===0),{back,fly,lie,s:P.srX&&P.srX.s})});
 own('12',()=>{reset(7);P.srLit=1;const hand=take(()=>drawP()).filter(v=>v>0).length,all=take(()=>draw()),k='weapon:7:0';if(k in ICN)delete ICN[k];const ic=take(()=>icon('weapon',7));
  rec('12. a whole frame (the HUD with its weapon slots too) lights only the axe in hand, and its icon not at all',hand>=1&&all.filter(v=>v>0).length===hand&&ic.every(v=>v===0),{hand,all,ic})});
 weapon2=W2;

 /* 13-16: the picture */
 const CW=220,CH=140,c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');
 const shot=(w,en,lv,tt)=>{T=tt===undefined?1.234:tt;x.setTransform(1,0,0,1,0,0);x.fillStyle='#102030';x.fillRect(0,0,CW,CH);const g0=g;g=x;SRLV=lv;try{weapon2(60,70,0,w,0,2,en)}finally{g=g0;SRLV=0}return x.getImageData(0,0,CW,CH).data};
 const lum=d=>{let s=0,b=0;for(let i=0;i<d.length;i+=4){s+=.299*d[i]+.587*d[i+1]+.114*d[i+2];b+=d[i+2]-d[i]}return{s,b}};
 const diff=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])>48)n++;return n};
 own('13',()=>{x.fillStyle='#102030';x.fillRect(0,0,CW,CH);const bg=lum(x.getImageData(0,0,CW,CH).data),L=(en,lv)=>{const q=lum(shot(7,en,lv));return{s:Math.round(q.s-bg.s),b:Math.round(q.b-bg.b)}};
  const r={off:L(0,0),half:L(0,.5),on:L(0,1),off5:L(5,0),on5:L(5,1)};r.k=+(r.on.s/r.off.s).toFixed(3);r.k5=+(r.on5.s/r.off5.s).toFixed(3);out.data.light=r;
  rec('13. lit, the axe gives clearly more light than unlit (with no aura, where it is bluer too, and at stage 5), and half lit lies between',r.k>=1.5&&r.k5>=1.2&&r.half.s>r.off.s&&r.half.s<r.on.s&&r.on.b>r.off.b+20000,r)});   /* at stage 5 it is not bluer any more but yellower: since 2026-12-24 the white-hot bolts of its aura turn yellow while it is lit (13b, storms-rage-aura.js) */
 /* 13b. yellow mixed with the blue (the owner, 2026-12-21: "yellow lighting mixed with blue"): pixels clearly yellow and clearly blue */
 own('13b',()=>{const cnt=d=>{let y=0,bl=0;for(let i=0;i<d.length;i+=4){const r=d[i],gg=d[i+1],b=d[i+2];if(r>200&&gg>150&&b<140&&r-b>90)y++;else if(b>190&&b-r>50)bl++}return{y,bl}};
  const R={off:cnt(shot(7,0,0)),off5:cnt(shot(7,5,0)),on:[.37,1.234,2.9,4.1].map(tt=>cnt(shot(7,0,1,tt))),on5:[.37,1.234].map(tt=>cnt(shot(7,5,1,tt)))};out.data.yb=R;
  rec('13b. its lightning is yellow mixed with blue: lit, every moment shows both yellow and blue light (with no aura and at stage 5), and unlit no yellow at all',
   R.on.every(q=>q.y>=R.off.y+25&&q.bl>=R.off.bl+25)&&R.on5.every(q=>q.y>=R.off5.y+25)&&R.off.y<10&&R.off5.y<10,R)});
 own('14',()=>{const same=[],mv=[];for(const en of [0,5])for(const tt of [.37,1.234,2.9]){same.push(diff(shot(7,en,1,tt),shot(7,en,1,tt)));mv.push(diff(shot(7,en,1,tt),shot(7,en,1,tt+.05)))}
  out.data.flick=mv;rec('14. one moment draws the same picture twice (no random numbers), and its lightning moves from moment to moment',same.every(n=>n===0)&&mv.every(n=>n>20),{same,mv})});
 own('15',()=>{const d=[0,1,2,3,4,5,6].map(w=>diff(shot(w,0,1),shot(w,0,0))+diff(shot(w,5,1),shot(w,5,0)));
  rec('15. the other weapons are drawn exactly as before whatever SRLV says',d.every(n=>n===0),{d})});
 own('16',()=>{const d=diff(shot(7,0,0),shot(7,0,.005));rec('16. a glow too faint to see is not drawn at all',d===0,{d})});
 rec('17. its info text calls it an axe of thunder',/An axe of thunder/.test(WP[7].info),WP[7].info);
 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}weapon2=W2;window.__srOn=0;finish()})();
