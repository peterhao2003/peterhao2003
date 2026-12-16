(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=(e===undefined?.01:e);
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 /* Bug 2: on a tall island with the lightning hazard, a strike hits 44 px either side of its spot, but up on the tower the only mark you can see is the yellow column, 22 px either side */
 fresh();keys();setupStage(10,{s:10,kind:'normal',goal:'climb',th:'storm',name:'T',haz:'lightning',tall:true,chest:false,forge:false});cut=null;stones=[];
 enemies=[];zones=[];eshots=[];hz.t=99;
 const p=PL[5];p.mvx=0;p.cr=0;p.bo=0;   /* a plain ledge halfway up */
 P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.vy=0;P.hp=P.mh;P.hurt=0;P.tgh=0;
 const camYgame=Math.min(0,P.y-270),groundOnScreen=G-camYgame<H;   /* the camera rule of the game loop */
 const z={bolt:1,x:P.x+40,r:44,t:.5,m:1.05,d:12/DIFM[DIFF]};zones.push(z);const h0=P.hp;
 run(.6,()=>{P.vy=0;P.y=p.y;P.on=true});
 const hit=P.hp<h0,heroHalf=14;
 /* measure the column the game draws for this strike */
 let colHalf=-1;const fr=g.fillRect;g.fillRect=function(x,y,w,hh){if(y===-900)colHalf=w/2;return fr.apply(this,arguments)};drawBoltZone(Object.assign({},z,{done:0,t:.5}));g.fillRect=fr;
 out.data={heroY:Math.round(P.y),groundOnScreen,dx:40,colHalf,heroHalf,hit,lost:+(h0-P.hp).toFixed(2)};
 rec('a lightning strike does not hit you when you stand clear of its drawn column and its ground mark is off screen',!(hit&&!groundOnScreen&&40-heroHalf>colHalf),out.data);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
