(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=(d,pre)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;if(pre)pre();cleanSave();save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t,haz)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:haz||'',chest:false,forge:false});
 const stage=(s,goal,d,t,pre,haz)=>{fresh(d,pre);keys();setupStage(s,def(s,goal,t,haz));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 /* ocean level L on difficulty d (2 Hard, 3 God); quiet:1 keeps the boss from attacking */
 const ocean=(L,d,pre,quiet)=>{fresh(d===undefined?2:d,pre);keys();setupStage(OQ_AT-1,oqDef(L));cut=null;P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms;if(quiet&&gs.oqB)gs.oqB.st.cd=1e9;return gs.oqB};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.011:e);
 /* the frame's features on the Hydra's heads: mouse aim, the thrown shield, burn and bleed, a weapon skill; and none of them touches a sleeping head */
 window.__oqOn=1;
 const lv=(w,pre)=>{const b=ocean(3,2,()=>{SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1};SAVE.wl=[w];if(pre)pre()},1);P.w=w;stats();P.hp=P.mh;P.st=P.ms;run(.3);return b};
 let b,o;
 /* mouse aim with the bow: the arrow flies to the pointer, no lock-on */
 b=lv(3);o=b.tg[0];SG.aim=true;const X0=o.x-240;P.x=X0;P.y=G;{const hp=o.hp;rec('mouse aim is on in the ocean',sgAim()===true,{});
  let lock=0;run(6,t=>{P.x=X0;SG.px=o.x-cam;SG.py=o.y-camY;if(P.lock)lock=1;const ph=t%1.2;if(ph<.75){if(!K.e)press('e')}else rel('e');return o.hp<hp});rel('e');
  rec('mouse aim: an arrow shot at the pointer hits the awake head, and nothing is locked on',o.hp<hp&&!lock,{hp,now:o.hp,lock});
  const s1=b.tg[1],h1=s1.hp;run(5,t=>{P.x=X0;SG.px=s1.x-cam;SG.py=s1.y-camY;const ph=t%1.2;if(ph<.75){if(!K.e)press('e')}else rel('e')});rel('e');
  rec('mouse aim: arrows at a sleeping head do nothing to it',s1.hp===h1,{h1,now:s1.hp})}
 SG.aim=false;keys();
 /* the thrown shield */
 b=lv(0,()=>{SAVE.sh=SAVE.sh||{}});o=b.tg[0];{const k0=typeof shK==='function'?shK():'?';out.data.shK=k0;
  const hp=o.hp;P.x=o.x-150;P.y=o.y+26;P.f=1;P.shcd=0;P.shOut={x:P.x+18,y:P.y-28,vx:620,vy:0,sp:620,tr:0,rng:340,d:16*oqWeak(),stun:false,ret:0,hit:[],rh:[],a:0,b:0,tg:null};
  run(1.5,()=>{P.x=o.x-150;P.y=o.y+26;P.vy=0;return o.hp<hp});rec('a thrown shield in flight hurts the awake head (0.6 of its damage here)',o.hp<hp,{hp,now:o.hp})}
 /* burn and bleed */
 b=lv(0);o=b.tg[0];{const hp=o.hp;o.bl=2;o.bld=10;run(1);const a=hp-o.hp;rec('bleed ticks on a head',a>8&&a<12,{a});
  const s=b.tg[1],h1=s.hp;out.data.burnKeys=Object.keys(o).filter(k=>/^b/.test(k)).join()}
 /* a skill: the sword's Whirl Slash */
 b=lv(0);b.st.in=1;b.st.hd[0].rr=0;run(.6);o=b.tg[0];{const hp=o.hp,s1=b.tg[1].hp;P.x=o.x-46;P.y=G;P.f=1;P.cds[0]=0;D.g=.15;run(1.6,()=>{P.x=o.x-46});
  rec('the sword\'s skill hurts the awake head and not a sleeping one',o.hp<hp&&b.tg[1].hp===s1,{hp,now:o.hp})}
 /* melee on a head that has dropped off does nothing, and the awake one beside it is hit */
 b=lv(1);{const k=q=>{q.hp=1;hurtFoe(q,5,'X')};k(b.tg[0]);b.st.cd=1e9;run(2.5);const w=b.st.hd[0],o2=b.tg[1],hp=o2.hp;
  rec('a head that has dropped off is no target any more',!foes().includes(b.tg[0])&&foes().includes(o2)&&b.tg[0].dead===1,{});
  P.x=o2.x-46;P.y=o2.y+26;P.f=1;run(2,()=>{P.x=o2.x-46;P.y=o2.y+26;P.vy=0;if(!P.act)D.e=.15;return o2.hp<hp});rec('the spear reaches the second head at its resting place',o2.hp<hp,{hp,now:o2.hp})}
 /* the third head at its resting place, hero hovering */
 b=lv(0);{const k=q=>{q.hp=1;hurtFoe(q,5,'X')};k(b.tg[0]);k(b.tg[1]);b.st.cd=1e9;run(2.5);const o3=b.tg[2],hp=o3.hp;P.x=o3.x-46;P.y=o3.y+26;P.f=1;run(2,()=>{P.x=o3.x-46;P.y=o3.y+26;P.vy=0;if(!P.act)D.e=.15;return o3.hp<hp});rec('the sword reaches the third head at its resting place',o3.hp<hp,{hp,now:o3.hp})}
 out.data.oqErr=oqErr||undefined;rec('no error inside an oq hook',!oqErr,oqErr);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
