/* air: the four downslams (axe, sword, spear, daggers): the rules of each, on page.html. Damage against the base: dmg.sh */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=window.__dt||1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,haz)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const snd=[];const S0=sfx;window.sfx=function(n,o){snd.push(n);return S0(n,o)};
 const L0=plungeLand;let lands=0;window.plungeLand=function(){lands++;return L0()};
 const foe=(x,y)=>{const e=mk('zombie',x,y===undefined?G:y,{tm:99});e.hp=e.mh=1e6;enemies.push(e);return e};
 const lost=e=>+((1e6-e.hp)/P.mul).toFixed(2);
 function setup(w,o){o=o||{};fresh();keys();setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];drops=[];PL=o.PL||[];P.bo={};
  SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w];P.w=w;stats();P.crit=0;P.hp=P.mh;P.st=P.ms;P.x=400;P.y=o.y||G-230;P.on=false;P.vy=0;P.f=o.f||1;P.acd=0;P.hurt=0;P.jc=1;snd.length=0;lands=0;foe(1300)}
 const go=()=>{press('r');step(DT);rel('r')};
 let safe=0;const run=(sec,each)=>{let t=0;while(t<sec){P.hp=P.mh;P.stun=0;if(safe)P.hurt=1;if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const dgCount=()=>{let n=P.dg+drops.length+knives.filter(k=>k.dag).length+(B?B.stuck||0:0);enemies.forEach(o=>{n+=(o.stuck||0)+(o.loot||0)});return n};

 /* axe: ONE shockwave, both sides, each foe once */
 setup(2);const a1=foe(400+250),a2=foe(400-250),a3=foe(400+60);let waves=0,seen=new Set(),maxW=0,gw=0;go();
 run(2.5,()=>{pw.forEach(w=>{if(w.dz&&!seen.has(w)){seen.add(w);waves++}if(!w.dz)gw++});maxW=Math.max(maxW,pw.length)});
 const hd=WP[2].H.d*PLG[2].m;
 rec('axe: the landing sends exactly one shockwave object',waves===1&&maxW===1&&gw===0&&lands===1,{waves,maxW,gw,lands});
 rec('axe: the wave strikes foes on both sides once, for a quarter of the smash',Math.abs(lost(a1)-hd*.25)<.02&&Math.abs(lost(a2)-hd*.25)<.02,{r:lost(a1),l:lost(a2),hd});
 rec('axe: a foe in the burst takes the smash plus the wave, 1.25 times at most',Math.abs(lost(a3)-hd*1.25)<.02,{v:lost(a3),hd});
 rec('axe: the wave is over and the move ended',pw.length===0&&P.sk0==='',{pw:pw.length,sk:P.sk0});
 rec('axe: sounds once each',snd.filter(n=>n==='dz_axe_wave').length===1&&snd.filter(n=>n==='air_smash').length===1,{snd:snd.filter(n=>/dz_|air_/.test(n))});
 /* axe on a ledge: the wave stays on the ledge */
 setup(2,{PL:[{x:300,y:G-120,w:300,dead:0,warn:0,x0:300}],y:G-330});const l1=foe(560,G-120),l2=foe(560,G);go();run(2.5);
 rec('axe on a ledge: the wave runs along the ledge, not the ground under it',Math.abs(lost(l1)-hd*.25)<.02&&lost(l2)===0&&Math.abs(P.y-(G-120))<2,{onLedge:lost(l1),under:lost(l2),py:P.y});

 /* sword: one slice forward along the floor */
 setup(0);const s1=foe(400+200),s2=foe(400-200),s3=foe(400+420);let sl=new Set(),maxX=0,vx=0,sy=1;go();
 run(2.5,()=>{knives.forEach(k=>{if(k.dz==='sl'){sl.add(k);maxX=Math.max(maxX,k.x);vx=k.vx;sy=k.vy}})});
 const sd=WP[0].H.d*PLG[0].m;
 rec('sword: one slice, after the landing, the way the hero faces, along the floor',sl.size===1&&vx>0&&sy===0&&lands===1,{n:sl.size,vx,sy,lands});
 rec('sword: the slice hurts the foe ahead for a quarter of the smash, none behind',Math.abs(lost(s1)-sd*.25)<.02&&lost(s2)===0,{ahead:lost(s1),behind:lost(s2),sd});
 rec('sword: the slice ends after its reach ('+DZSWR+')',lost(s3)===0&&maxX<400+DZSWR+40&&maxX>400+DZSWR-20&&knives.length===0,{far:lost(s3),maxX,kn:knives.length});
 rec('sword: sound once',snd.filter(n=>n==='dz_sword_slice').length===1,{});

 /* the slice the other way */
 setup(0,{f:-1});{const q1=foe(400-200),q2=foe(400+200);let v=0;go();run(2.5,()=>{knives.forEach(k=>{if(k.dz==='sl')v=k.vx})});
  rec('sword facing left: the slice flies left',v<0&&Math.abs(lost(q1)-sd*.25)<.02&&lost(q2)===0,{v,l:lost(q1),r:lost(q2)})}
 /* spear: first impact, vault, second wider impact */
 safe=1;setup(1);const r1=WP[1]&&PLG[1].r,p1=foe(400+r1+10),p2=foe(400+50),p3=foe(400+r1*DZSPW+40);let tLand=-1,tSt=-1,hpAt=0,moved=0;go();
 const pd=WP[1].H.d*PLG[1].m;
 run(2.5,t=>{if(!lands)p1.x=400+r1+13;if(lands&&tLand<0){tLand=t}if(tLand>=0&&tSt<0&&snd.includes('dz_spear_stomp'))tSt=t;if(tLand>=0&&Math.abs(P.x-400)>1)moved=1;if(tLand>=0&&tSt<0)hpAt=lost(p2)});
 rec('spear: the first impact is today\'s smash',Math.abs(hpAt-pd)<.02&&lands===1,{hpAt,pd,lands});
 rec('spear: the stamp comes '+DZSPT+' s after the landing, with no key pressed',Math.abs(tSt-tLand-DZSPT)<.05,{tLand,tSt});
 rec('spear: the stamp adds a quarter (1.25 in all)',Math.abs(lost(p2)-pd*1.25)<.02,{v:lost(p2),pd});
 rec('spear: the stamp is wider: a foe just outside the first burst is hit only by it',Math.abs(lost(p1)-pd*.25)<.02&&lost(p3)===0,{justOut:lost(p1),far:lost(p3)});
 safe=0;rec('spear: the hero stays where he landed and the move ends',!moved&&P.sk0===''&&P.on&&Math.abs(P.y-G)<1,{moved,sk:P.sk0,y:P.y});
 rec('spear: sounds once each',['dz_spear_vault','dz_spear_stomp'].every(n=>snd.filter(q=>q===n).length===1),{snd:snd.filter(n=>/dz_/.test(n))});
 /* hit in the middle of the vault: the hero is hurt as in any move, and the move still ends */
 setup(1);go();let hitDone=0,hp1=0;run(2.5,()=>{if(lands&&P.sk0==='plunge'&&P.e>.15&&!hitDone){hitDone=1;P.hurt=0;hp1=P.hp;hurtP(10);hp1-=P.hp}});
 rec('spear: a blow during the vault hurts the hero (no free safety) and the move ends cleanly',hitDone&&hp1>0&&P.sk0===''&&snd.filter(q=>q==='dz_spear_stomp').length===1,{hitDone,hp1,sk:P.sk0});

 /* daggers: thrown down, palm burst, back in the hands: never lost */
 setup(4);const d1=foe(400+12),d2=foe(400+70);let dgBad=0,thrown=new Set(),stuckY=0,tThrow=-1,drp=0,dagObj=0;go();
 run(2.5,t=>{if(P.dg!==2||dgCount()!==2)dgBad++;drp=Math.max(drp,drops.length);knives.forEach(k=>{if(k.dag)dagObj++;if(k.dz==='dg'){thrown.add(k);if(k.dzst)stuckY=k.y}});if(tThrow<0&&thrown.size)tThrow=lands});
 const dd=WP[4].H.d*PLG[4].m;
 rec('daggers: both are thrown down before the landing and stick in the floor',thrown.size===2&&tThrow===0&&Math.abs(stuckY-G)<1,{n:thrown.size,tThrow,stuckY});
 rec('daggers: the count of daggers never changes, nothing is dropped',dgBad===0&&drp===0&&dagObj===0&&P.dg===2,{dgBad,drp,dagObj,dg:P.dg});
 rec('daggers: after the move none is left in the world, the hero is not on bare fists',knives.length===0&&!fists()&&P.sk0==='',{kn:knives.length});
 rec('daggers: the burst is today\'s, a thrown dagger adds an eighth each',lost(d2)>=dd-.02&&lost(d2)<=dd*1.25+.02&&lost(d1)>=dd-.02&&lost(d1)<=dd*1.25+.02,{d1:lost(d1),d2:lost(d2),dd});
 rec('daggers: sounds once each',['dz_dagger_throw','dz_palm_smash','dz_dagger_snap'].every(n=>snd.filter(q=>q===n).length===1)&&snd.filter(q=>q==='dz_dagger_stick').length===2,{snd:snd.filter(n=>/dz_/.test(n))});
 /* the dropped-dagger rules still work after a slam: throw one with Q, it is in the world, and the count is 2 */
 P.kt=0;press('q');step(DT);rel('q');run(.1);
 rec('daggers: a dagger thrown with Q after the slam leaves the hand as before',P.dg===1&&dgCount()===2,{dg:P.dg,n:dgCount()});
 /* one dagger in hand: one is thrown; the other stays stuck in the foe */
 setup(4);{const far=enemies[0];P.dg=1;far.stuck=1;let th=new Set(),bad=0;go();run(2.5,()=>{knives.forEach(k=>{if(k.dz==='dg')th.add(k)});if(P.dg!==1||dgCount()!==2)bad++});
  rec('daggers, one in hand: one is thrown and comes back, the stuck one stays stuck',th.size===1&&bad===0&&far.stuck===1,{n:th.size,bad,stuck:far.stuck})}
 /* bare fists: today's small smash, nothing new */
 setup(4);{const far=enemies[0];P.dg=0;far.stuck=2;let any=0;go();run(2.5,()=>{if(knives.some(k=>k.dz))any++});
  rec('bare fists: no dagger is thrown, today\'s smash',any===0&&!snd.some(n=>/^dz_/.test(n))&&lands===1,{any,snd:snd.filter(n=>/dz_/.test(n))})}
 /* the move ended another way (a new island): thrown daggers are simply gone, the hero has both */
 setup(4);go();run(.2);const mid=knives.filter(k=>k.dz==='dg').length;heldEnd();run(.1);
 rec('daggers: when the move is cut short the thrown daggers are in the hands again',mid===2&&knives.length===0&&P.dg===2,{mid,kn:knives.length,dg:P.dg});

 /* rapier, trident, bow, flood: nothing of the new */
 for(const w of [5,6,3]){setup(w);go();const sk=P.sk0;run(2.5);rec('weapon '+w+' keeps its air attack ('+sk+')',!snd.some(n=>/^dz_/.test(n))&&!P.dzk,{dzk:P.dzk,snd:snd.filter(n=>/dz_/.test(n))})}
 for(const w of [0,1,2,4]){fresh();keys();setupStage(7,def(7,wtGoals[0],'flood'));cut=null;gs.ev=null;enemies=[];PL=[];SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w];P.w=w;stats();P.x=400;P.y=G-230;P.on=false;P.vy=0;P.acd=0;P.st=P.ms;snd.length=0;lands=0;
  const fl=wtY()!==null;go();const sk=P.sk0;run(2.5);rec('flooded island, weapon '+w+': today\'s Air Smash',fl&&sk==='plunge'&&!snd.some(n=>/^dz_/.test(n))&&lands===1,{fl,sk,lands,snd:snd.filter(n=>/dz_/.test(n))})}

 /* a bouncy ledge (the case suite/bug-player2-1 pins), every new slam */
 for(const w of [0,1,2,4]){setup(w,{PL:[{x:300,y:G-120,w:120,dead:0,warn:0,x0:300,bo:1}],y:G-320});P.x=360;go();let plT=0;run(2.5,()=>{if(P.sk0==='plunge')plT+=DT});
  rec('bouncy ledge, weapon '+w+': one burst, the move ends, no dagger lost',lands===1&&plT<.8&&P.sk0===''&&P.dg===2&&!knives.some(k=>k.dz==='dg'),{lands,plT:+plT.toFixed(2),sk:P.sk0,dg:P.dg})}

 /* cost, recharge and the one start */
 for(const w of [0,1,2,4]){setup(w);const st0=P.st;go();rec('weapon '+w+': same stamina cost and recharge as before',Math.abs(st0-P.st-WP[w].H.s)<.2&&Math.abs(P.acd-ACD)<.05&&P.sk0==='plunge',{cost:st0-P.st,acd:P.acd})}
 {const A0=dzAir;let calls=0;window.dzAir=function(){calls++;return false};const res=[];
  for(const w of [0,1,2,3,4,5,6]){setup(w);const st0=P.st;go();res.push([w,P.sk0,P.acd]);run(.6)}
  setup(5);SAVE.race='vampire';stats();P.w=5;P.acd=0;P.on=false;P.y=G-230;go();res.push(['v',P.sk0,P.acd]);
  window.dzAir=A0;
  rec('every air attack starts in dzAir: when it refuses, none starts and nothing recharges',calls>=8&&res.every(r=>r[1]!=='plunge'&&r[1]!=='skyshot'&&r[1]!=='smash'&&!(r[2]>0)),{calls,res})}
 setup(5);SAVE.race='vampire';stats();P.w=5;P.vamp=1;P.acd=0;go();rec('a vampire with the rapier still starts the Count\'s jump smash',P.sk0==='smash'&&Math.abs(P.acd-ACD)<.05,{sk:P.sk0});
 setup(3);go();rec('the bow still starts the Sky Shot',P.sk0==='skyshot',{sk:P.sk0});
 setup(2);P.acd=2;go();rec('while it recharges R in the air is the ordinary heavy swing, as before',P.sk0!=='plunge',{sk:P.sk0,act:P.act});
 /* sound names: unknown ones are silent and harmless */
 let thr=0;try{window.sfx=S0;for(const n of ['dz_axe_wave','dz_nothing'])sfx(n,{x:1})}catch(e){thr=1}
 rec('an unknown sound name is silent and harmless',!thr&&snPlay('dz_axe_wave',{},true)===false,{thr});
 /* drawing does not throw in any stage */
 let derr='';for(const w of [0,1,2,4]){setup(w);foe(460);go();try{run(1.2,()=>{draw()})}catch(e){derr+=w+':'+e}}
 rec('drawing every stage of the four slams throws nothing',!derr,{derr});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
