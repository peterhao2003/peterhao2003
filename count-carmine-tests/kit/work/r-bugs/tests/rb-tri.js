/* the trident's throw and bubble meet the island's end, death, the camp, quit and continue, and the Count's grab */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const fresh=(d,race)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;SAVE.wf[6]=1;SAVE.wf[1]=1;SAVE.wl=[6,1];if(race){SAVE.races=[race];SAVE.race=race}save();startPlay();cut=null;keys()};
 const flood=s=>({s,kind:'normal',goal:'clear',th:'lagoon',name:'Sunken Lagoon',haz:'flood',chest:false,forge:false});
 const isle=(s,def)=>{setupStage(s,def);cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.w=6;stats();P.hp=P.mh};
 const throwIt=()=>{press('q');run(.15);rel('q')};
 for(const d of [0,1,2,3])for(const fl of [0,1]){const tag='d'+d+(fl?' flood':' dry');
  /* 1: thrown, then the island is cleared: it comes back, the walk to the next island starts with it in hand */
  fresh(d,'fish');isle(5,fl?flood(5):{s:5,kind:'normal',goal:'clear',th:'storm',name:'T',haz:'',chest:false,forge:false});
  const z=mk('archer',P.x+200,G,{tm:9999});z.hp=1;enemies.push(z);P.f=1;const tr0=[];throwIt();run(.3,t=>{if(tr0.length<20&&Math.round(t*120)%4===0)tr0.push([+t.toFixed(2),z.hp,z.dead,Math.round(z.x),Math.round(cy(z)),P.trO?[Math.round(P.trO.x),Math.round(P.trO.y),P.trO.ret]:null])});out.data[tag]=tr0;const cl=cleared;let back=0;run(4.5,t=>{if(!trGone()){back=t;return true}});
  rec(tag+' 1 the throw clears the island and the trident comes back',cl&&!trGone(),{cl,back,trO:!!P.trO});
  throwIt();P.x=WW-70;P.y=G;P.on=true;run(.5,()=>pending);if(pending){NEXT=routeOpts(6)[0];closeMenu()}run(8,()=>!cut&&wv===7);
  rec(tag+' 1b on the next island the trident is in hand',wv===7&&!trGone()&&!(P.trA>0),{wv,tr:trGone(),cut:!!cut});
  /* 2: thrown, then the hero dies: retry starts clean */
  fresh(d);isle(5,fl?flood(5):undefined);enemies.push(mk('zombie',WW-60,G,{tm:9999}));throwIt();P.hp=1;hurtP(9999);run(.2);
  rec(tag+' 2 death while it flies: defeat',mode==='lose',{mode});
  let de='';try{draw()}catch(e){de=String(e)}startPlay();cut=null;run(.5);rec(tag+' 2b retry: trident in hand, no error',!de&&!trGone()&&mode==='play',{de,tr:trGone()});
  /* 3: thrown, the camp opens and the trident is put away for the spear */
  fresh(d);isle(5,fl?flood(5):undefined);enemies.push(mk('zombie',WW-60,G,{tm:9999}));enemies[0].s='idle';throwIt();openMenu('inv');
  SAVE.wl=[1];if(!carried().includes(P.w))P.w=carried()[0];stats();closeMenu();run(4.5);
  rec(tag+' 3 trident put away in the camp while flying: it comes back, the spear in hand, nothing stuck',!P.trO&&P.w===1&&!trGone(),{w:P.w,trO:!!P.trO});
  SAVE.wl=[1,6];press('2');run(.05);rel('2');rec(tag+' 3b and it can be taken again',P.w===6&&!trGone(),{w:P.w});
  /* 4: quit and continue while it flies */
  fresh(d);isle(5,fl?flood(5):undefined);enemies.push(mk('zombie',WW-60,G,{tm:9999}));arrived();throwIt();toTitle();resumeRun();cut=null;run(.2);
  rec(tag+' 4 quit and continue while it flies: back in hand',!trGone()&&P.w===6,{tr:trGone(),w:P.w})}
 /* 5: the bubble against the Count's purple grab and his blows, every difficulty and phase */
 for(const d of [0,1,2,3])for(const ph of [1,2,3]){fresh(d);setupStage(NS,routeOpts(NS)[0]);cut=null;P.w=6;stats();P.x=300;P.f=1;B.ph=ph;B.x=420;B.s='idle';B.t=.01;
  press('g');run(.05);rel('g');run(.15);const hp=P.hp,bh=B.hp;B.s='grab1';B.t=.05;B.f=-1;B.x=380;run(.6);
  rec('d'+d+' ph'+ph+' 5 the bubble stops the Count\'s grab: no damage, no drain',P.hp===hp&&B.hp<=bh,{hp,now:P.hp,bh,bnow:B.hp,trA:P.trA,s:B.s})}
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
