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
 /* Bug 1: on a chase island, things that fall into the crumbled part never land: a chest, dropped iron, and the hero once the island is won */
 const chase=()=>{fresh();keys();setupStage(8,{s:8,kind:'normal',goal:'chase',th:'meadow',name:'T',haz:'',chest:true,forge:false});cut=null;stones=[];ground(70);arrived()};
 chase();const c=chests[0];c.x=600;c.y=G;c.vy=0;   /* the chest on the ground at x 600, which the crumble reaches before the end */
const iron0=SAVE.mat.iron|0;let m=null;
 /* run with the crumble just behind, skipping the chest */
 let t=0;while(t<30&&!cleared){if(!m&&GX0>400){dropMat('iron',GX0+60,G-20,1);m=mats[mats.length-1]}   /* a knight's iron, dropped between the crumble and the hero */
 P.hp=P.mh;P.hurt=1;P.x=Math.min(WW-100,GX0+200);P.y=G;P.on=true;P.vy=0;step(DT);t+=DT}
 const ys=[];t=0;while(t<8){P.hp=P.mh;step(DT);t+=DT;ys.push(c.y)}
 const fall=Math.max(...ys.slice(-480))-Math.min(...ys.slice(-480));
 out.data.chest={x:c.x,GX0,falling:Math.round(fall),open:c.open,line:goalLine()};
 rec('a chest the crumble passed has come to rest after the chase (it keeps falling and coming back forever)',!(fall>50),out.data.chest);
 out.data.iron={x:Math.round(m.x),y:Math.round(m.y),got:(SAVE.mat.iron|0)-iron0,heroX:Math.round(P.x)};
 rec('iron that fell into the crumbled part reaches you once the island is won ("what is left slides over to you")',(SAVE.mat.iron|0)>iron0,out.data.iron);
 /* the hero walks back left past the edge after the clear */
 P.x=GX0-100;P.y=G;P.vy=0;P.on=true;keys();const py=[];t=0;while(t<4){step(DT);t+=DT;py.push(P.y)}
 const hf=Math.max(...py)-Math.min(...py);out.data.hero={x:Math.round(P.x),GX0:Math.round(GX0),falling:Math.round(hf)};
 rec('the hero who steps into the pit after the chase is put back on solid ground (he falls and reappears in a loop)',!(hf>50&&P.x<GX0),out.data.hero);
 /* for comparison: save and continue puts the lost chest back on the ground, where it can be opened */
 saveRun();readRun(1);resumeRun();run(1);out.data.afterContinue=chests.map(k=>({x:Math.round(k.x),y:Math.round(k.y),on:k.on}));
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
