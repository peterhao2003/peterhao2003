(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const safe=()=>{P.hp=P.mh;P.st=P.ms;P.stun=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal)=>({s,kind:'normal',goal:goal||'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});
 /* a far, very tough zombie keeps the island from ending (a totem would ward the foes) */
 const keep=()=>{const o=mk('zombie',WW-40,G,{tm:99});o.hp=o.mh=1e9;enemies.push(o);return o};
 const stage=()=>{fresh();keys();setupStage(7,def(7));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.bo={};SAVE.wf={4:1};SAVE.wl=[4];P.w=4;stats();safe();P.hurt=0;P.tgh=0;ground(400);P.f=1;keep()};
 const foe=(t,x)=>{const e=mk(t,x,G,{});e.tm=99;e.ng=0;e.hp=e.mh=1e6;enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each)each(t);step(DT);t+=DT}};
 /* Daggers: tap G is Shadow Step, keep G held and it becomes Shadow Dance, "blink between up to six foes".
    The game's comment: "Shadow Dance goes to a foe it has not struck yet". */
 stage();const zs=[60,-90,150,-200,240,-300].map(dx=>foe('zombie',400+dx));
 const H0=hurtFoe;const seq=[];window.hurtFoe=function(o,a,k){if(k==='A')seq.push(zs.indexOf(o));return H0(o,a,k)};
 press('g');run(3,()=>{safe();if(!P.sk0&&seq.length)K.g=0});rel('g');
 const distinct=new Set(seq).size;
 out.data.order=seq;
 rec('Step + Dance blink to six different foes when six stand around',distinct===6,{order:seq,distinct});
 rec('the first blink of the Dance does not go back to the foe the Step just struck',seq.length>1&&seq[1]!==seq[0],{order:seq});
 /* two foes: the Dance's first blink should go to the other one, not straight back */
 window.hurtFoe=H0;stage();const z2=[60,-150].map(dx=>foe('zombie',400+dx));const s2=[];window.hurtFoe=function(o,a,k){if(k==='A')s2.push(z2.indexOf(o));return H0(o,a,k)};
 press('g');run(3,()=>{safe();if(!P.sk0&&s2.length)K.g=0});rel('g');out.data.two=s2;
 rec('with two foes the Dance first blinks to the foe the Step did not strike',s2.length>1&&s2[1]!==s2[0],{order:s2});
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
