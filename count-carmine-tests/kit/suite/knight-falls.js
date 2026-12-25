/* the knight falls (fal; found on 2026-12-25 while looking at what a player really sees when an ordinary enemy beats him): the "Defeated" sheet slammed down in the very picture of the blow,
   and he went on standing behind it, weapon in hand, flickering for ever. Now he goes down on a knee, lets go of his weapon, topples over, it grows dark, and then the sheet comes down.
   Checked with scenes on: the run is over at once, as before (the save has no run any more); the sheet waits until he lies; in every picture after his knee is down his lowest point is within a
   few units of the floor (he neither hovers nor sinks in), on the ground, from the air and on a ledge, with several weapons, both ways; once he lies he does not flicker; Enter during the fall
   brings the sheet and nothing else, the next Enter goes on; a boss's own scene is not followed by a second fall; with scenes off the sheet is there at once, as it was. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__srOn=1;
 let ts=1e6;const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true})),tapK=k=>{kev('keydown',k);frames(1/60);kev('keyup',k)};
 const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each(t)===true)break;ts+=1000/60;frame(ts)}};
 const words=()=>{const l=[],f=g.fillText;g.fillText=function(s){l.push(String(s));return f.apply(this,arguments)};try{draw()}finally{g.fillText=f}return l};
 const up=(w,noCamp,race)=>{localStorage.clear();window.__noCamp=1;readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=[w,w?0:1];SAVE.race=race||'human';SAVE.dsel=0;DIFF=0;save();for(const k in D)D[k]=0;for(const k in K)K[k]=0;scErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=w;stats();
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;enemies=[];chests=[];const e=mk('skeleton',WW-120,G,{tm:1e9});enemies.push(e);P.hp=P.mh;P.hurt=0;window.__noCamp=noCamp;fall0()};
 const fall0=()=>{falK=null};
 /* how far below the floor (+) the lowest painted point of the hero is: he alone is painted on an empty canvas, without his weapon on the ground, his cape or the shadow */
 const c=document.createElement('canvas');c.width=300;c.height=260;const cx=c.getContext('2d',{willReadFrequently:true});
 const low=fl=>{cx.setTransform(1,0,0,1,0,0);cx.clearRect(0,0,300,260);cx.setTransform(1,0,0,1,150-P.x,200-fl);onto(cx,()=>drawP());const d=cx.getImageData(0,0,300,260).data;let m=-1;for(let y=259;y>=0&&m<0;y--){let n=0;for(let x=0;x<300;x++)if(d[(y*300+x)*4+3]>200)n++;if(n>=3)m=y}return m-200};
 const L=[['sword on the ground, right',0,()=>{P.x=420;P.y=G;P.on=true;P.f=1}],['axe on the ground, left',2,()=>{P.x=420;P.y=G;P.on=true;P.f=-1}],['spear out of the air',1,()=>{P.x=420;P.y=G-140;P.on=false;P.vy=-50;P.f=1}],['daggers',4,()=>{P.x=420;P.y=G;P.on=true;P.f=1}],
  ['trident on a ledge',6,()=>{const p=PL.find(q=>q.w>110&&!q.dead)||PL[0];P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.f=1}]];
 for(const [n,w,put] of L){up(w,0);put();P.vy=P.on?0:P.vy;P.hp=1;hurtP(999);frames(1/60);const at=falK&&{fl:falK.fl,td:falK.td,rm:falK.rm},m0=mode,run0=RUN;let bad=[],wait=0,sheet=null,seen=0,red=0;const b0=psBlink;psBlink=function(r){if(falQ()>.2)red++;return b0.apply(this,arguments)};
  frames(2.5,()=>{const q=falQ();if(!at)return true;const wd=words().includes('efeated')||words().some(s=>/efeated/.test(s));if(wd&&sheet===null)sheet=q;if(q>at.td+.45&&q<at.td+1.6){const y=low(at.fl);seen++;if(y<-4||y>8)bad.push([+q.toFixed(2),y])}});psBlink=b0;
  rec(n+': the run is over in the picture of the blow, as before',m0==='lose'&&!run0,{m0,run:!!run0});
  rec(n+': he falls first, the sheet comes when he lies',!!at&&sheet!==null&&sheet>=at.td+1.1&&sheet<=2.1,{at,sheet});
  rec(n+': from his knee to the ground he touches the floor in every picture, neither hovering nor sunk in',seen>40&&!bad.length,{seen,bad:bad.slice(0,12),n:bad.length});
  rec(n+': after the blow itself he does not flicker',red===0,{red})}
 /* his weapon stays on the ledge */
 {up(6,0);const p=PL.find(q=>q.w>110&&!q.dead);P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.f=1;P.hp=1;let X=null;hurtP(999);const w0=weapon2;frames(1.4);weapon2=function(x,y,a,w){if(w===6&&g.getTransform){const m=g.getTransform();X=(m.e/m.a)}return w0.apply(this,arguments)};let end=null;g.save();g.setTransform(1,0,0,1,0,0);falDrop();g.restore();weapon2=w0;end=X===null?null:X+100;
  rec('on a ledge his trident comes to lie on it, not in the air beyond it',end!==null&&end<=p.x+p.w+14,{end,edge:p.x+p.w})}
 /* Enter */
 {up(0,0);P.x=420;P.hp=1;hurtP(999);frames(.5);const a=falWait();tapK('Enter');frames(.05);const b=falWait(),m1=mode;frames(.6);const w=words().some(s=>/efeated/.test(s));tapK('Enter');frames(.1);
  rec('Enter during the fall brings the sheet and nothing else; the next Enter goes on',a&&!b&&m1==='lose'&&w&&mode!=='lose',{a,b,m1,w,mode})}
 /* scenes off: as it was */
 {up(0,1);P.x=420;P.hp=1;hurtP(999);frames(1/60);rec('with scenes off the sheet is there at once, as it was',mode==='lose'&&!falK&&words().some(s=>/efeated/.test(s)),{mode,f:!!falK})}
 /* a boss's own scene */
 {up(0,0);window.__noCamp=1;setupStage(12,routeOpts(12)[0]);cut=null;gs.ev=null;const o=enemies.find(q=>q.mini);if(o){o.inv=0;P.x=o.x-80;P.y=G;P.on=true;P.f=1}window.__noCamp=0;P.hp=1;P.hurt=0;hurtP(999);const s=!!SCN;let n=0;frames(9,()=>{if(mode==='lose'&&falK)n++;return mode==='lose'&&++frames.k>30});rec('after a boss\'s own scene he lies already: no second fall',!!o&&s&&mode==='lose'&&n===0,{o:!!o,s,mode,n})}
 rec('no error',!scErr&&!oqErr,{scErr,oqErr});
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();
