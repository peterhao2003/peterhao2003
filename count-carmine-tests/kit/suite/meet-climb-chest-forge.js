/* where the new pieces meet: a chest and a forge on a climb island (W is the climb key and the hammer key), and the camp key during a chest opening */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6])SAVE.wf[k]=1;SAVE.mat.iron=99;SAVE.mat.wood=99;save();startPlay();cut=null;keys()};
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(DT);T+=DT;t+=DT}return t};
 const climb=forge=>{window.__noCamp=1;fresh();setupStage(6,{s:6,kind:'normal',goal:'climb',th:'meadow',name:'Test',haz:'',tall:true,chest:false,forge:!!forge});cut=null;enemies=[];eshots=[];zones=[];chests=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1;P.hp=P.mh;P.st=P.ms};
 /* 1: a chest on the ground of a climb island, scenes on, the climb key held all the way */
 climb();chests=[{x:500,y:G,vy:0,open:0,item:''}];P.x=460;P.y=G;P.on=true;P.vy=0;P.f=1;step(DT);window.__noCamp=0;
 const c1=ST.chests;D.e=.1;step(DT);rec('climb island: E starts the chest opening',!!P.hnCh&&!chests[0].open,{hn:P.hnCh,o:chests[0].open});
 let face=0,after=0;run(1.6,()=>{K.w=1;D.w=.1;if(gs.ck.face){if(P.hnCh)face=1;else after=1}});keys();
 rec('the climb key held meanwhile: the opening still ends, the chest gives once',!P.hnCh&&chests[0].open>0&&ST.chests===c1+1,{hn:P.hnCh,o:chests[0].open,n:ST.chests-c1});
 rec('the hero was not pulled onto the rock during it',!face,{face});
 rec('and once the chest is open the climb key grabs the rock again',after===1&&gs.ck.face===1,{after,face:gs.ck.face});
 /* 2: the same chest on the summit ledge */
 climb();const tp=PL[PL.length-1];chests=[{x:tp.x+tp.w/2+30,y:tp.y,vy:0,open:0,item:''}];P.x=tp.x+tp.w/2-10;P.y=tp.y;P.on=true;P.vy=0;P.f=1;step(DT);window.__noCamp=0;
 const c2=ST.chests;D.e=.1;step(DT);const st2=!!P.hnCh;run(1.3,()=>{K.w=1;D.w=.1});keys();
 rec('summit ledge, climb key held: the chest opens and gives once, the hero stays on the ledge',st2&&!P.hnCh&&chests[0].open>0&&ST.chests===c2+1&&P.on&&Math.abs(P.y-tp.y)<3&&!gs.ck.face,{hn:P.hnCh,o:chests[0].open,n:ST.chests-c2,y:P.y,ty:tp.y});
 /* 2b: a knife thrown on the ground, then straight onto the rock: no throw pose is left over there */
 climb();P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;step(DT);D.q=.1;step(DT);const thrown=P.hnQt<1;run(.06);press('w');run(.4);const onR=gs.ck.face===1,left=P.hnQt<1;rel('w');keys();
 rec('a throw, then onto the rock: the throw arm is over there',thrown&&onR&&!left,{thrown,onR,left,q:P.hnQt});
 /* 3: a climb island never carries a forge, so W as the hammer key and W as the climb key cannot meet */
 climb(1);rec('a climb island carries no forge, even when its definition asks for one',!CUR.forge,{f:CUR.forge});
 /* 4: the camp key during a chest opening on an ordinary island */
 window.__noCamp=1;fresh();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[mk('zombie',60,G,{tm:999})];chests=[{x:500,y:G,vy:0,open:0,item:''}];P.x=460;P.y=G;P.on=true;P.vy=0;P.f=1;step(DT);window.__noCamp=0;
 const c4=ST.chests;D.e=.1;step(DT);run(.15);const mid=!!P.hnCh;
 /* the page's own loop reads Tab before step(); do the same here */
 toggleMenu();const wasOpen=menuOpen;for(let i=0;i<60&&campBusy();i++){sw5Camp(CAMPA.t,CAMPA.t+DT*4);CAMPA.t+=DT*4;if(CAMPA.t>=CAMPD)showMenu()}
 if(menuOpen)toggleMenu();run(1.6);
 rec('Tab in the middle of a chest opening: the camp opens and closes, the opening is over, nothing is stuck',mid&&!P.hnCh&&!menuOpen,{mid,wasOpen,hn:P.hnCh,menuOpen});
 rec('the chest gave at most once',ST.chests-c4<=1,{n:ST.chests-c4,o:chests[0]&&chests[0].open});
 if(!(chests[0]&&chests[0].open)){P.x=460;P.f=1;D.e=.1;step(DT);run(1.3);rec('a chest left shut can be opened again',chests[0].open>0&&ST.chests===c4+1,{o:chests[0].open})}
 const x4=P.x;run(.5,()=>{K.d=1});keys();rec('free to walk afterwards (ordinary island)',P.x>x4+20,{dx:P.x-x4});
 window.__noCamp=1;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
