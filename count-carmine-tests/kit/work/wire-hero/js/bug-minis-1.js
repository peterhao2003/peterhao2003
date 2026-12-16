/* regression test of bug minis-1 (fixed in 1.3.5). Written again from the bug hunt's report and fix: the first repro file was lost. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const clearIsle=()=>{enemies.forEach(e=>{e.dead=1});run(.1)};
 const def=(s,goal,t,ex)=>Object.assign({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false},ex||{});
 /* an island with no foes, no event and no chest; the hero stands in the middle at full health */
 const stage=(s,goal,t,ex)=>{fresh(0);keys();setupStage(s,def(s,goal,t,ex));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const mini=t=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;return enemies.find(e=>e.mini)};
 const castle=()=>{fresh(0);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;return B};

 /* bug minis-1: when a mini boss dies, miniDown() says '<name> is defeated! A chest drops'; later in the same step() goalStep finds the
    island clear and clearStage() says its own line over it, so the defeat line was never drawn. Now the cleared line of a mini boss
    island names the boss and the chest itself (and still tells you where to go) */
 const res={};let all=true,where=true,fits=true;
 for(const t of MINIS){const o=mini(t);run(.2,()=>{P.hp=P.mh;P.hurt=1});
  o.s='idle';o.guard=0;o.inv=0;o.hp=1;P.x=o.x-50;P.y=G;P.on=true;P.hp=P.mh;
  const hit=hurtFoe(o,60,'H'),said=msg.t;          /* the killing blow, the way a player's heavy hit lands */
  step(DT);const shown=msg.t,want=EN[t].nm+' is defeated! A chest drops';
  g.save();g.font='700 17px '+FD;const wpx=Math.round(g.measureText(shown).width+36);g.restore();   /* the banner as draw() sizes it */
  res[t]={hit,dead:!!o.dead,cleared,chest:chests.length,said,shown,wpx};
  if(!(hit&&o.dead&&cleared&&chests.length===1&&said===want&&shown.indexOf(want)===0))all=false;
  if(!/Walk to the right edge$/.test(shown))where=false;if(!(wpx<=W))fits=false}
 out.data=res;
 rec('after a mini boss falls the player reads "... is defeated! A chest drops" (not replaced within the same frame)',all,res);
 rec('and the same line still tells the player where to go next',where,res);
 rec('the line fits the banner on the 800 px wide screen',fits,res);
 /* unchanged: an ordinary island keeps its own cleared line */
 stage(5,'clear');const z=foe('wolf',P.x+60,{tm:99});z.hp=1;hurtFoe(z,60,'H');run(.05);const plain=msg.t;out.data.plain=plain;
 rec('an ordinary island still says "Island cleared and healed. Walk to the right edge"',!!z.dead&&cleared&&plain==='Island cleared and healed. Walk to the right edge',{plain,cleared});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
