(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.__noCamp=1;const DT=1/120;
const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
const run=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
const fresh=(wl,sh)=>{localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;readRun(1);SAVE.dsel=0;DIFF=0;for(const k of [1,2,3,4,5,6])SAVE.wf[k]=1;SAVE.wl=wl;SAVE.shs={std:1};SAVE.she=sh?'std':'';save();startPlay();cut=null};
const stage=(wl,sh,quick)=>{fresh(wl||[3],sh);keys();setupStage(5,def(5));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];PL=[];knives=[];pops=[];P.w=carried()[0];stats();P.crit=0;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;P.st=P.ms;P.lock=null;if(!quick){run(.4);P.st=P.ms;pops=[]}};
const dummy=(t,x)=>{const z=mk(t,x,G,{tm:1e9});z.hp=z.mh=1e6;z.s='idle';z.guard=0;enemies.push(z);return z};
const near=(a,b,e)=>Math.abs(a-b)<=(e||1e-6);
try{
 const HAS=typeof BQ!=='undefined';
 const WN=['sword','spear','axe','bow','daggers','rapier','trident'];
 const mash=(o,w,sec,both)=>{const hp0=o.hp;let tk=0,i=0,nH=0,pa='';
  const t=run(sec,()=>{P.hp=P.mh;P.stun=0;if(o.dead||o.hp<=0)return true;
   if(P.act!==pa){if(P.act==='H')nH++;pa=P.act}
   const d=o.x-P.x,want=w===3?200:55;for(const k of ['a','d'])K[k]=0;if(Math.abs(d)>want+20)K[d>0?'d':'a']=1;else if(!P.act)P.f=d>0?1:-1;
   tk+=DT;if(tk>=.1){tk=0;K.e=0;K.r=0;if(both){press('e');press('r')}else press(i++%2?'r':'e')}});keys();
  return {kill:!!(o.dead||o.hp<=0),t:Math.round(t*10)/10,hp:Math.round(100*o.hp/hp0),nH}};
 for(const both of [1,0])for(let w=0;w<7;w++){stage([w],0,1);const o=mk('knight',P.x+150,G,{});enemies.push(o);const r=mash(o,w,40,both);out.data['kn'+both+w]=r.kill?r.t:'hp'+r.hp;
  rec('knight, E and R '+(both?'together':'in turn')+' every 0.1 s, '+WN[w]+': the knight dies',r.kill,r)}
 for(let w=0;w<7;w++){stage([w],0,1);const o=mk('soldier',P.x+150,G,{});enemies.push(o);const r=mash(o,w,40,1);rec('soldier, E and R together, '+WN[w]+': dies',r.kill,r)}
 for(let w=0;w<7;w++){fresh([w],0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]==='champion');setupStage(s);cut=null;P.w=carried()[0];stats();const o=enemies.find(e=>e.mini);const r=mash(o,w,90,1);out.data['ch'+w]=r.kill?r.t:'hp'+r.hp;
  rec('champion (a boss), E and R together for 90 s, '+WN[w]+': no trap, he is dead or below half health',r.kill||r.hp<50,r)}
 if(HAS){
 /* the stamina rule of a blocked light hit */
 const blocked=(w,st)=>{stage([w],0);const o=mk('knight',P.x+50,G,{tm:1e9});enemies.push(o);o.guard=1;P.st=st;const s0=P.st;hurtFoe(o,5,'L');return s0-P.st};
 for(const w of [0,1,2,4,5,6]){const h=WP[w].H.s;rec(WN[w]+': a blocked light hit costs 6 when '+h+' would still be left for the heavy, and nothing when not',blocked(w,h+6)===6&&blocked(w,h+5.9)===0&&blocked(w,3)===0,{h,a:blocked(w,h+6),b:blocked(w,h+5.9)})}
 /* the hint */
 {stage([1],0);hint={};TIPS={};msg=null;const o=mk('knight',P.x+50,G,{tm:1e9});enemies.push(o);o.guard=1;hurtFoe(o,5,'L');const m=msg&&msg.t;rec('the first blocked light hit shows the hint',/guard/.test(m||'')&&/\(R\)/.test(m)&&/\(G\)/.test(m)&&/shield bash/.test(m)&&/\(F\)/.test(m),{m});out.data.hint=m;
  msg=null;hurtFoe(o,5,'L');rec('only once',!msg,{m:msg&&msg.t})}
 {stage([1],0);hint={};TIPS={};msg=null;const d0=sgDef?null:null;SG.b.r=['q',''];SG.b.q=['r',''];sgApply();const o=mk('knight',P.x+50,G,{tm:1e9});enemies.push(o);o.guard=1;hurtFoe(o,5,'L');const m=msg&&msg.t;rec('with heavy attack moved to Q the hint says (Q)',/heavy attack \(Q\)/.test(m||'')&&/skill \(G\)/.test(m),{m});
  rec('the bow\'s info text follows the keys too',/Tap <kbd>E<\/kbd>: up to 3/.test(sgTx(WP[3].info))&&/<kbd>Q<\/kbd> shoots up to 2/.test(sgTx(WP[3].info)),{t:sgTx(WP[3].info)});localStorage.clear();sgLoad();sgApply()}
 /* R goes first when both wait and the foe in front is guarding */
 {stage([2],0);const o=mk('knight',P.x+60,G,{tm:1e9});enemies.push(o);o.guard=1;press('e');press('r');const dbg={g:o.guard,ah:bqGuardAhead(),he:bqHoldE(),f:P.f,dx:o.x-P.x,cy:cy(o),py:P.y,st:P.st,fo:foes().length};run(.03,()=>{o.s='idle';o.tm=1e9});rec('E and R both waiting, a guard in front: the heavy attack starts',P.act==='H',{act:P.act,dbg});}
 {stage([2],0);const o=mk('knight',P.x+60,G,{tm:1e9});enemies.push(o);o.guard=0;press('e');press('r');run(.03,()=>{o.s='idle';o.tm=1e9;o.guard=0});rec('no guard: R goes first, whoever hammers on E means it (since 2.5.0, ky)',P.act==='H',{act:P.act});}
 {stage([2],0);press('e');press('r');run(.03);rec('no foe: R goes first too',P.act==='H',{act:P.act});}
 {stage([2],0);const o=mk('knight',P.x+60,G,{tm:1e9});enemies.push(o);o.guard=1;press('e');run(.03,()=>{o.s='idle';o.tm=1e9});rec('only E waiting, a guard in front: the light attack still swings',P.act==='L',{act:P.act});}
 {stage([2],0);const o=mk('knight',P.x-60,G,{tm:1e9});enemies.push(o);o.guard=1;P.f=1;K.d=1;press('e');press('r');run(.03,()=>{o.s='idle';o.tm=1e9});rec('a guard behind the hero does not change the order',P.act==='H',{act:P.act});}
 }
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
