/* regression test of bug run-2 (fixed in 1.3.5). Written again from the bug hunt's report and fix: the first repro file was lost. Run: KIT/run.sh <this file> <an absolute work folder> KIT/live140.html */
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

 /* bug run-2: a lightning strike hurts the hero within 44 px either side of it (z.r) at any height, but the yellow warning column
    was drawn only 22 px either side. On a tall (climb) island the full-width ground mark is off screen once you are up the tower,
    so the column is all you see: it must be as wide as the strike */
 const HALF=14;   /* the hero's half width in the game's own shot hit test: Math.abs(a.x-P.x)<14 */
 stage(10,'climb','storm',{haz:'lightning',tall:true});
 const pl=PL[5];pl.mvx=0;pl.cr=0;pl.bo=0;pl.x=300;pl.w=200;pl.x0=300;
 const put=()=>{P.x=400;P.y=pl.y;P.on=true;P.vy=0;P.hp=P.mh;P.hurt=0;keys();zones=[];hz.t=99;camY=Math.min(0,P.y-270)};
 /* what drawBoltZone paints: the tall rectangle is the column, the ellipses at G+1 are the ground mark */
 const column=z=>{const r=[],o=g.fillRect;g.fillRect=function(x,y,w,h){r.push([x,y,w,h])};try{drawBoltZone(z)}finally{g.fillRect=o}const c=r.find(q=>q[3]>H);return c?{x0:c[0],x1:c[0]+c[2]}:null};
 /* one strike exactly like hazStep's, dx to the right of the hero; returns what was drawn and whether it hit */
 const strike=dx=>{put();const z={bolt:1,x:P.x+dx,r:44,t:1.05,m:1.05,d:12/DIFM[DIFF]};zones.push(z);run(.5,()=>{hz.t=99});const c=column(z),hp0=P.hp;
  run(.8,()=>{hz.t=99});return{dx,heroY:P.y,groundOnScreen:G-10-camY<H,col:c,colHalf:c?Math.min(z.x-c.x0,c.x1-z.x):0,r:z.r,done:!!z.done,hit:P.hp<hp0,lost:Math.round(hp0-P.hp)}};
 const a=strike(40),clearOfColumn=a.dx-HALF>a.colHalf;
 out.data=Object.assign({heroHalf:HALF,clearOfColumn},a);
 rec('the test is on a storm tower, high enough that the ground mark is off screen, and the strike went off',CUR.tall&&CUR.haz==='lightning'&&a.heroY<0&&!a.groundOnScreen&&a.done&&!!a.col,out.data);
 rec('a lightning strike does not hit you when you stand clear of its drawn column and its ground mark is off screen',!(a.hit&&clearOfColumn),out.data);
 rec('the drawn column is as wide as the strike: it reaches 44 px either side, the distance at which the strike hurts',!!a.col&&near(a.colHalf,a.r)&&a.r===44,out.data);
 /* the hit test itself is unchanged: 40 px away hurts, a hero just outside the 44 px does not get hurt */
 const b=strike(48),c=strike(-40),d=strike(-48);out.data.others=[b,c,d];
 rec('the strike itself still hurts within 44 px either side and not beyond',a.hit&&c.hit&&!b.hit&&!d.hit&&b.done&&d.done,out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
