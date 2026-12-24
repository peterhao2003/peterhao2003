/* Storm's Rage (the owner's secret thunder axe, weapon 7, switched on for this test): whom the return pull drags. The owner, 2026-12-22:
   "also make it so that stomr's rage axe return pull works on mages and enmies with little muscle. it will not work on dracula  some aides are
   level 9 level 16 level 19 boses will be effected". Q with the axe stuck in a foe yanks it (a blow) and drags the foe to SRT.pd px in front of
   the hero. Before, no mini boss was dragged; now the three slight ones are (the Archmage and the Necromancer, mages, and the Duelist, lean and
   quick: the islands shown as levels 9, 16 and 19), staggered by hand for the drag and SRT.ms s after it. The Warlord, the Golem and the Champion
   are not, and never the Count.
   Checked: every ordinary kind of foe, dragged or not as before; the three mini bosses dragged to SRT.pd, the yank's damage as it was, staggered
   on the way and SRT.ms after it, not touching the hero, then fighting on (a new wind-up) and still changing phase; the other three and the Count
   hurt but not moved; the move in hand dropped (a wind-up fires nothing, a rush ends, the riposte gives no answer); a yank that begins the phase
   change (hurt, the roar kept, no drag); a stagger it already had kept; a vanished duelist letting the axe drop; a yank that kills (the finisher
   plays, the axe's); a yank during the roar; a phase change in the middle of a drag; the Necromancer's own bone walls (no hindrance); beside the island's end (not pushed out, not moved away); out of the drag's reach (it ends after SRT.pt); ledges on the way
   (a mini boss stays on the ground); the trident's bubble rule (srPull) unchanged. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/60;
 const own=(n,f)=>{try{return f()}catch(e){rec(n,false,{err:String(e&&e.stack||e)});return undefined}};
 const T4=SRT,MS=typeof T4.ms==='number'?T4.ms:-1;   /* ms: the stagger left after the drag (none before this change: its checks then fail on their own) */
 const flat=()=>{setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;enemies=[];gs.ev=null;eshots=[];zones=[];PL=[];fade=0};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();SAVE.wf={1:1,2:1,3:1,4:1,5:1,6:1,7:1};SAVE.wl=[7,2];SAVE.she='';save();readRun(1);startPlay();cut=null;SCN=null;flat()};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const reset=(w,o,keep)=>{keys();if(!keep)enemies=[];bolts=[];blasts=[];zones=[];pops=[];cracks=[];timers=[];knives=[];eshots=[];drops=[];if(!keep)PL=[];P.w=w;stats();P.hp=P.mh=50000;P.st=P.ms;P.x=300;P.y=G;P.on=true;P.vy=0;P.f=1;
  P.act='';P.sk0='';P.hk=0;P.gh=0;P.blk=0;P.dash=0;P.hurt=0;P.stun=0;P.e=0;P.did=0;P.dzk='';P.dg=2;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);P.acd=0;P.drop=0;P.ktk=0;P.kt=0;
  P.srX=null;P.srW=0;P.srQ=0;P.srF=0;P.srGs=gs;P.cmb=0;P.hv=0;P.sv=0;P.lat=9;Object.assign(P,o||{})};
 const bad=[],SS4=['fly','fall','floor','stuck','pull','back'];
 const tk=n=>{for(let i=0;i<(n||1);i++){step(DT);const x=P.srX;if(x){const why=!SS4.includes(x.s)?'state':!isFinite(x.x)||!isFinite(x.y)?'place':(x.s==='stuck'||x.s==='pull')&&!foes().includes(x.o)?'foe':'';if(why&&bad.length<8)bad.push({why,s:x.s,x:x.x,y:x.y})}}};
 const run=(s,f)=>{for(let t=0,i=0;t<s-1e-9;t+=DT,i++){if(f)f(i);tk(1)}};
 const S=()=>P.srX?P.srX.s:null,q=()=>{D.q=.15},r1=v=>+(+v).toFixed(1);
 const STG={};for(const k in MINI)STG[MINI[k]]=+k;
 /* a mini boss alone on its own island, standing idle at x, the hero at 300 facing it */
 const mini=(t,x,o)=>{fresh();setupStage(STG[t]);cut=null;gs.ev=null;const m=enemies.find(e=>e.mini);enemies=[m];m.x=x===undefined?560:x;m.y=G;m.vy=0;m.on=true;m.s='idle';m.tm=9;m.a=2;m.inv=0;m.guard=0;m.noG=1;m.gt=0;m.esh=0;m.hp=m.mh=99999;m.ph=1;eshots=[];zones=[];
  reset(7,{x:300},1);Object.assign(m,o||{});return m};
 /* the throw, then the recall: what the foe o does. tw: the wait after the throw. Returns what was measured */
 const pull=(o,tw,each)=>{q();run(tw||.6);const s1=S(),in1=!!(P.srX&&P.srX.o===o),x0=o.x,h0=o.hp,p0=P.hp;keys();pops=[];q();tk(1);const s2=S(),d=+(h0-o.hp).toFixed(4),z2=o.s;
  let n=0,stag=true,c=-1,tch=false,xe=null,te=-1,pxe=P.x;
  run(1.6,i=>{if(S()==='pull'){n++;if(o.s!=='stagger')stag=false}else if(xe===null){xe=o.x;te=i;pxe=P.x}if(c<0&&!P.srX)c=i;if(pops.some(p=>p.t==='Touched'))tch=true;if(each)each(i)});
  return {s1,in1,s2,z2,d,want:+(T4.d*P.mul).toFixed(4),n,stag,c,x0:r1(x0),xe:r1(xe===null?o.x:xe),x1:r1(o.x),px:r1(pxe),mv:r1(Math.abs((xe===null?o.x:xe)-x0)),gap:r1(Math.abs((xe===null?o.x:xe)-pxe)),tch,te,os:o.s}};
 fresh();

 /* 1: the ordinary kinds, one by one, as before the change: each is dragged to SRT.pd but a totem, which a stun does not work on
    (oqt, the sea's, is left out here: the sea's are in check 22) */
 own('1',()=>{const R={},wrong=[];
  for(const t of Object.keys(EN)){if(EN[t].mini||t==='oqt')continue;reset(7);const fl=!!FLY[t],e=mk(t,520,fl?G-40:G,{tm:99});e.hp=e.mh=9000;e.s='idle';e.tm=99;e.rev=1;e.guard=0;e.gt=99;e.phz=0;if(t==='tgob')e.esc=99;if(t==='tgob'||t==='wraith'){e.s='stagger';e.tm=5}enemies.push(e);   /* these two held still (dazed), or the throw never finds them: the goblin runs, the wraith is see-through */
   const r=pull(e,.45),dr=r.in1&&r.s2==='pull'&&r.n>3&&r.gap<T4.pd+3&&r.gap>T4.pd-3,stay=r.in1&&r.s2==='back'&&r.mv<20;R[t]={in1:r.in1,s2:r.s2,n:r.n,gap:r.gap,mv:r.mv,d:r.d};
   const want=t==='totem'?'stay':'drag';if(!(want==='drag'?dr:stay))wrong.push(t)}
  out.data.kinds=R;rec('1. every ordinary kind of foe is dragged to SRT.pd in front of the hero as before, and a totem is hurt but stays',!wrong.length,{wrong,R})});

 /* 2-4: the three slight mini bosses are dragged; 5-7: the three heavy ones are not */
 const M={};
 for(const [i,t] of [[2,'archmage'],[3,'necro'],[4,'duelist']])own(''+i,()=>{const o=mini(t),r=pull(o,.5);M[t]=r;
  /* after it: the stagger ends SRT.ms after the drag, then it fights on (a new wind-up, a move in hand) */
  rec(i+'. the '+t+' (level '+(STG[t]+1)+'): the yank hurts it as before ('+r.want+'), then it is dragged, staggered, to SRT.pd in front of the hero; the axe comes home; it never touches the hero',
   r.s1==='stuck'&&r.in1&&r.s2==='pull'&&r.z2==='stagger'&&Math.abs(r.d-r.want)<1e-6&&r.n>3&&r.stag&&Math.abs(r.gap-T4.pd)<2&&r.xe>r.px&&r.c>=0&&!r.tch,r)});
 own('2b',()=>{const R={};let ok=true;
  for(const t of ['archmage','necro','duelist']){const o=mini(t);q();run(.5);keys();q();tk(1);let tS=0,tW=-1,hp0=P.hp,tch=false;pops=[];o.tm=Math.min(o.tm,9);
   /* how long the stagger lasts from the yank; then how long until the next wind-up */
   let dragN=0;for(let i=0;i<600;i++){if(S()==='pull')dragN++;if(o.s==='stagger')tS=i+1;if(o.s==='wind'&&tW<0){tW=i;break}if(pops.some(p=>p.t==='Touched'))tch=true;tk(1)}
   const after=+((tS-dragN)*DT).toFixed(3);R[t]={drag:+(dragN*DT).toFixed(3),stag:+(tS*DT).toFixed(3),after,wind:tW<0?-1:+(tW*DT).toFixed(3),mv:!!o.mv,tch};
   if(!(dragN>3&&after>=MS-2*DT&&after<=MS+3*DT&&MS>0&&tW>0&&tW*DT<4&&o.mv&&!tch))ok=false}
  out.data.after=R;rec('2b. each of the three is staggered for the drag and SRT.ms s after it, no longer, then fights on: a new wind-up with a move in hand within 4 s, and no touch',ok,{MS,R})});
 for(const [i,t] of [[5,'warlord'],[6,'golem'],[7,'champion']])own(''+i,()=>{const o=mini(t),x00=o.x;q();run(.7);const s1=S(),x0=o.x,h0=o.hp,z0=o.s;keys();q();tk(1);const s2=S(),d=+(h0-o.hp).toFixed(4);tk(3);const mv=Math.abs(o.x-x0),z=o.s;let c=-1;run(1.6,j=>{if(c<0&&!P.srX)c=j});
  rec(i+'. the '+t+' (heavy) is hurt but not dragged and not staggered; the axe comes straight home',s1==='stuck'&&s2==='back'&&Math.abs(d-T4.d*P.mul)<1e-6&&mv<20&&z!=='stagger'&&c>=0,{s1,s2,d,mv,z0,z,c})});
 /* 8: never the Count */
 own('8',()=>{fresh();setupStage(NS,routeOpts(NS)[0]);cut=null;enemies=[];zones=[];eshots=[];reset(7,{},1);B.s='idle';B.t=9;B.ph=1;B.guard=0;B.x=650;B.y=G-34;B.base=G-34;B.hp=B.mh=99999;
  q();run(.7);const s1=S(),x0=B.x,h0=B.hp;keys();q();tk(1);const s2=S(),d=+(h0-B.hp).toFixed(4),z=B.s;tk(3);const mv=Math.abs(B.x-x0);let c=-1;run(1.6,i=>{if(c<0&&!P.srX)c=i});
  const dg=typeof srDrag==='function'?srDrag(B):false;
  rec('8. the Count is never dragged: hurt, not moved, not staggered, the axe straight home',s1==='stuck'&&s2==='back'&&Math.abs(d-T4.d*P.mul)<1e-6&&mv<20&&z!=='stagger'&&c>=0&&dg===false,{s1,s2,d,mv,z,c,dg});
  B=null});

 /* 9: the move in hand is dropped: a wind-up fires nothing */
 own('9',()=>{const o=mini('archmage');q();run(.5);o.s='wind';o.mv=MV.bolts;o.tm=.3;o.tel='w';eshots=[];keys();q();tk(1);const z=o.s;let sh=0,gap=null,on=1;run(1.2,()=>{if(o.s!=='stagger')on=0;if(on){sh=Math.max(sh,eshots.length);gap=Math.abs(o.x-P.x)}});   /* as long as he is staggered: since 2026-12-25 he begins a new attack as soon as that is over */
  rec('9. yanked in a wind-up (the archmage\'s bolts): staggered, dragged, and the move never goes off',S()===null&&z==='stagger'&&sh===0&&Math.abs(gap-T4.pd)<40,{z,sh,gap,s:S()})});
 /* 10: a rush under way ends */
 own('10',()=>{const o=mini('duelist',600);q();run(.4);const in1=!!(P.srX&&P.srX.o===o);o.f=-1;MV.dash.go(o);const z0=o.s,r0=!!o.run;const h0=P.hp;keys();q();tk(1);const z=o.s,r=!!o.run;let hit=false;run(.5,()=>{if(P.hp<h0)hit=true});
  rec('10. yanked in a rush (the duelist\'s dash): the rush ends, it is dragged staggered and its blow never lands',in1&&z0==='run'&&r0&&z==='stagger'&&!r&&!hit&&Math.abs(Math.abs(o.x-P.x)-T4.pd)<3,{in1,z0,r0,z,r,hit,gap:Math.abs(o.x-P.x)})});
 /* 11: the riposte stance gives no answer */
 own('11',()=>{const o=mini('duelist',560);q();run(.4);o.s='wind';o.mv=MV.riposte;o.tm=MV.riposte.wt;o.tel='s';MV.riposte.pre(o);const h0=P.hp;keys();q();tk(1);const z=o.s;let rip=false,hit=false,on=1;run(1,()=>{if(o.mv===MV.ripcut&&o.s!=='stagger')rip=true;if(o.s!=='stagger')on=0;if(on&&P.hp<h0)hit=true});
  rec('11. yanked in the riposte stance (the duelist): dragged staggered, no answering lunge',z==='stagger'&&!rip&&!hit,{z,rip,hit})});
 /* 12: a vanished duelist lets the axe drop (as before); called back from the floor it drags nobody */
 own('12',()=>{const o=mini('duelist',560);q();run(.4);const s1=S();MV.vanish.go(o);tk(1);const s2=S(),x0=o.x;keys();q();tk(1);const s3=S();let c=-1;run(1.6,i=>{if(c<0&&!P.srX)c=i});
  rec('12. the duelist vanishing with the axe in him lets it drop, as before; called back from there it drags nobody',s1==='stuck'&&s2==='fall'&&s3==='back'&&c>=0,{s1,s2,s3,c})});

 /* 13: a yank that begins the phase change: hurt, the roar kept, no drag */
 own('13',()=>{const o=mini('necro');o.mh=1000;o.hp=1000;q();run(.5);const s1=S(),p0=o.ph;o.hp=o.mh*.5+2;const x0=o.x;keys();q();tk(1);const s2=S(),z=o.s,p1=o.ph,d=+(o.mh*.5+2-o.hp).toFixed(4);tk(3);const mv=Math.abs(o.x-x0);let roar=4,wind=-1;
  for(let i=0;i<500&&wind<0;i++){if(o.s==='roar')roar++;if(o.s==='wind')wind=i;tk(1)}
  rec('13. a yank that takes a mini boss into its next phase: it is hurt, the roar plays whole (1.1 s), it is not dragged, and it fights on in phase 2',s1==='stuck'&&p0===1&&d>0&&p1===2&&z==='roar'&&s2==='back'&&mv<20&&roar>=64&&roar<=68&&wind>0&&o.ph===2,{s1,s2,z,p0,p1,d,mv,roar,wind})});
 /* 13b: a yank during the roar (the throw itself began it): not hurt, not dragged */
 own('13b',()=>{const o=mini('necro');o.mh=1000;o.hp=o.mh*.5+2;q();run(.5);const s1=S(),p0=o.ph,z0=o.s,h0=o.hp,x0=o.x;keys();q();tk(1);const s2=S(),d=h0-o.hp,z=o.s;tk(3);const mv=Math.abs(o.x-x0);
  rec('13b. a yank during the roar (the throw began the phase change): not hurt, not dragged, the roar goes on',s1==='stuck'&&p0===2&&z0==='roar'&&d===0&&z==='roar'&&s2==='back'&&mv<20,{s1,s2,p0,z0,d,z,mv})});
 /* 13c: the phase changes in the middle of a drag (another blow): the roar stands, the drag ends at once */
 own('13c',()=>{const o=mini('archmage',700);o.mh=1000;o.hp=1000;q();run(.7);const s1=S();keys();q();tk(3);const s2=S();o.hp=o.mh*.5+1;hurtFoe(o,30,'L');const z=o.s,p=o.ph,x0=o.x;tk(1);const s3=S();tk(3);const mv=Math.abs(o.x-x0);let roar=4;for(let i=0;i<200&&o.s==='roar';i++){roar++;tk(1)}
  rec('13c. its phase changes in the middle of a drag (another blow): the roar stands whole and the drag ends at once, the axe on its way home',s1==='stuck'&&s2==='pull'&&z==='roar'&&p===2&&(s3==='back'||s3===null)&&mv<1&&roar>=64&&roar<=68,{s1,s2,z,p,s3,mv,roar})});
 /* 13d: the Necromancer's own bone walls round the hero do not stop the drag (they hold the hero only) */
 own('13d',()=>{const o=mini('necro',620);reset(7,{x:300},1);q();run(.6);const s1=S();for(const sd of [-1,1])eshots.push({kind:'bwall',x:300+sd*110,y:G-30,vx:0,vy:0,w:.01,l:1.9,c:MB.necro.col});tk(2);const up=eshots.filter(a=>a.kind==='bwall'&&a.w<=0).length,xo=o.x;
  keys();q();tk(1);const s2=S();let n=0;while(S()==='pull'&&n<200){tk(1);n++}const gap=Math.abs(o.x-P.x),st=eshots.filter(a=>a.kind==='bwall').length;
  rec('13d. the Necromancer outside his own bone cage, the hero inside: the walls (they hold only the hero) do not stop the drag, he comes through to SRT.pd',s1==='stuck'&&up===2&&xo>410&&s2==='pull'&&Math.abs(gap-T4.pd)<2&&st===2&&Math.abs(P.x-300)<1,{s1,up,xo,s2,gap,st,px:P.x})});
 /* 14: dragged first, its phase still changes later at half health */
 own('14',()=>{const o=mini('archmage');o.mh=1000;o.hp=1000;const r=pull(o,.5);o.hp=o.mh*.5+1;o.s='idle';o.tm=9;hurtFoe(o,30,'L');const z=o.s,p=o.ph;
  rec('14. after a drag the phase still changes at half health (the roar, phase 2)',r.s2==='pull'&&z==='roar'&&p===2,{r,z,p})});
 /* 15: a stagger it already had (a parry) is kept, and the yank then counts the game's 1.6 */
 own('15',()=>{const o=mini('duelist',520);q();run(.4);o.s='stagger';o.tm=2;o.run=null;const h0=o.hp;keys();q();tk(1);const d=+(h0-o.hp).toFixed(4);let n=0;while(S()==='pull'&&n<200){tk(1);n++}const left=o.tm,z=o.s;
  rec('15. a mini boss already staggered (2 s, as after a parry): the yank counts the 1.6 of a staggered foe, and its own stagger runs on to its end, not cut short',Math.abs(d-T4.d*P.mul*1.6)<1e-6&&z==='stagger'&&left>2-(n+2)*DT-.02&&left<=2,{d,want:T4.d*P.mul*1.6,z,left,n})});

 /* 16: a yank that kills: the finisher plays, and it is the axe's */
 own('16',()=>{const o=mini('necro');q();run(.5);const s1=S();window.__noCamp=0;o.hp=1;keys();q();tk(1);const r={s1,scn:!!SCN,k:SCN&&SCN.k,w:SCN&&SCN.c&&SCN.c.w,so:!!(SCN&&SCN.o===o),s:S(),zs:o.s};window.__noCamp=1;SCN=null;
  rec('16. a yank that kills a mini boss that can be dragged: its finisher scene begins (the axe\'s, the axe home), no drag',s1==='stuck'&&r.scn&&r.k==='fin'&&r.so&&r.w===7&&!r.s&&r.zs!=='stagger',r)});

 /* 17: beside the island's end */
 own('17',()=>{const o=mini('archmage',22);reset(7,{x:62,f:-1},1);q();run(.3);const s1=S(),in1=!!(P.srX&&P.srX.o===o),x0=o.x,h0=o.hp;keys();q();tk(1);const s2=S(),h1=o.hp;   /* s2 null: so near that the axe is caught in the same tick */tk(3);const mv=Math.abs(o.x-x0),z=o.s;let lo=o.x,hi=o.x;run(1,()=>{lo=Math.min(lo,o.x);hi=Math.max(hi,o.x)});
  rec('17. at the island\'s end, already nearer than SRT.pd (the wall behind it): hurt, not dragged, not staggered, not pushed into the wall or out of the island, the axe home',s1==='stuck'&&in1&&(s2==='back'||s2===null)&&h1<h0&&mv<20&&z!=='stagger'&&lo>=20&&hi<=WW-20&&!P.srX,{s1,in1,s2,x0,mv,z,lo,hi,ox:o.x,px:P.x})});
 own('18',()=>{const o=mini('necro',WW-22);reset(7,{x:WW-330,f:1},1);const r=pull(o,.6);let hi=o.x;
  rec('18. off the island\'s far wall: dragged from the wall to SRT.pd in front of the hero',r.s1==='stuck'&&r.s2==='pull'&&Math.abs(r.gap-T4.pd)<2&&r.xe<WW-20,r)});
 /* 19: out of the drag's reach (it blinked away with the axe in it): the drag ends after SRT.pt */
 own('19',()=>{const o=mini('archmage',600);q();run(.5);const s1=S();o.x=P.x+900;tk(1);const x0=o.x;keys();q();tk(1);let n=0;while(S()==='pull'&&n<200){tk(1);n++}const mv=x0-o.x,t=n*DT;let c=-1,zt=0;run(2,i=>{if(c<0&&!P.srX)c=i;if(o.s==='stagger')zt=i+1});
  rec('19. far away (after a blink, 900 px): dragged SRT.pt s (about SRT.pv*SRT.pt px), then the axe tears loose and comes home; the stagger ends SRT.ms later',s1==='stuck'&&Math.abs(t-T4.pt)<.05&&Math.abs(mv-T4.pv*T4.pt)<30&&c>=0&&zt*DT<=MS+3*DT&&MS>0,{s1,t,mv,c,zt:zt*DT})});
 /* 20: ledges on the way: a mini boss stays on the ground under them */
 own('20',()=>{const o=mini('duelist',600);PL=[{x:380,y:G-50,w:140,dead:0,warn:0,x0:380},{x:330,y:G-18,w:60,dead:0,warn:0,x0:330}];o.tm=9;let ymin=o.y,ymax=o.y;const r=pull(o,.4,()=>{ymin=Math.min(ymin,o.y);ymax=Math.max(ymax,o.y)});
  rec('20. ledges on the way: it is dragged along the ground under them to SRT.pd',r.s2==='pull'&&Math.abs(r.gap-T4.pd)<2&&Math.abs(ymin-G)<1e-6&&Math.abs(ymax-G)<1e-6,{r,ymin,ymax})});
 /* 21: an ordinary foe on a ledge is dragged off its end and falls, as before */
 own('21',()=>{fresh();reset(7);PL=[{x:460,y:G-30,w:120,dead:0,warn:0,x0:460}];const e=mk('shaman',520,G-30,{tm:99});e.hp=e.mh=9000;e.s='idle';e.tm=99;enemies.push(e);const r=pull(e,.45);
  rec('21. an ordinary foe (a shaman) on a low ledge is dragged off it to the hero, as before',r.in1&&r.s2==='pull'&&Math.abs(r.gap-T4.pd)<3&&Math.abs(e.y-G)<1e-6,{r,y:e.y})});
 /* 22: the rule itself */
 own('22',()=>{const o=mini('necro'),dg=typeof srDrag==='function',L={};let ok=dg;
  for(const t of Object.keys(EN)){const e=mk(t,500,G),a=srPull(e),b=dg?srDrag(e):null;L[t]=[a,b];const want=EN[t].mini?['archmage','necro','duelist'].includes(t):t!=='totem';if(b!==want||a!==(!EN[t].mini&&t!=='totem'))ok=false}
  const sea=dg?srDrag({t:'x',oq:1}):null;
  rec('22. the rule: srDrag is true for every ordinary kind but the totem and for the archmage, the necromancer and the duelist only; never the sea\'s; srPull (the trident\'s bubble) is as it was',ok&&sea===false,{L,sea})});
 rec('23. on every tick: one known state, a finite place, and a foe it is stuck in still in the fight',!bad.length,bad);
 out.data.minis=M;
}catch(e){rec('no error',false,{err:String(e&&e.stack||e)})}finish()})();
