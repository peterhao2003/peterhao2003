/* the close view of the smithy: every weapon has a job of its own for its making and its enhancing. Each runs from the first tap to the end without an error, with the
   old rules (17 taps, .12 a second lost while you wait but never a stage, Tab costs nothing, paid once), hands no farther from the shoulders than the arms reach; no two look alike;
   an error in a painter ends only the view; the end is left by a calm press, not by the last taps of the work */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let ts=1e6;
const go=(w,enh,o)=>{o=o||{};window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;if(!enh)delete SAVE.wf[w];SAVE.wl=enh?[w,w===0?1:0]:[0,5];SAVE.mat.iron=40;SAVE.mat.wood=40;SAVE.race=o.race||'human';for(const a of o.ar||[]){SAVE.ar[a]=1;SAVE.aw.push(a)}if(o.sh){SAVE.shs[o.sh]=3;SAVE.she=o.sh}
 save();scErr='';startPlay();setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true},o.def||{}));cut=null;fade=0;gs.ev=null;enemies=[];cleared=true;P.w=enh?w:0;P.en={};if(o.en)P.en[w]=o.en;stats();P.x=gs.fx-50;P.y=G;P.on=true;P.vy=0;lastMode=mode;window.__noCamp=0;startForge(w,enh)};
const fr=(n)=>{for(let i=0;i<(n||1);i++){ts+=1000/60;frame(ts)}};
/* a small print of the picture under the title: 32 x 18 fields, brightness and colour */
const sc=document.createElement('canvas');sc.width=32;sc.height=18;const sx=sc.getContext('2d',{willReadFrequently:true});
const print=()=>{const k=cv.width/W;sx.drawImage(cv,0,80*k,W*k,(H-80)*k,0,0,32,18);return Array.from(sx.getImageData(0,0,32,18).data)},diff=(a,b)=>{let d=0;for(let i=0;i<a.length;i+=4)d+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return d/(a.length/4)};
const JOBS=[[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[7,1]],PR=[];
for(const [w,e] of JOBS){const nm=(e?'enhance ':'make ')+WP[w].n+': ';go(w,e);rec(nm+'it has a job of its own',!!FG&&FG.j===FSJ[(e?'e':'f')+w]&&fsUp());
 const i0=SAVE.mat.iron,w0=SAVE.mat.wood;let n=0,k=0,mF=0,mB=0,bad=0,stages=new Set(),a=[],mid=0,say='',end=0,low=0;
 while(FG&&k<3000){k++;if(!(FG.done>0)&&k%9===0){D.w=.1;n++}fr();if(!FG)break;if(FG.bad)bad=1;const z=FG.z;if(z){mF=Math.max(mF,dist(z.hand,HNSF));if(z.back)mB=Math.max(mB,dist(z.back,HNSB))}
  if(!(FG.done>0)){stages.add(FG.k);if(FG.n===4&&FG.ht>.05&&!a.length)a.push(print());if(FG.n===14&&FG.ht>.05&&a.length===1)a.push(print())}else{end=FG.e;say=FG.say;if(FG.e>1.3&&a.length===2)a.push(print())}}
 PR.push([nm,a]);
 rec(nm+'runs to its end, no error, every stage seen',!bad&&!scErr&&!FG&&stages.size===FSJ[(e?'e':'f')+w].st.length&&a.length===3,{bad,scErr,k,st:[...stages],a:a.length});
 rec(nm+'about two dozen taps at an easy pace',n>=17&&n<=27,{n});rec(nm+'the hands stay within reach (front '+mF.toFixed(1)+', back '+mB.toFixed(1)+')',mF<=16.1&&mB<=16.1,{mF,mB});
 rec(nm+'paid once, as before',e?P.en[w]===1&&gs.fu===1&&SAVE.mat.iron===i0:SAVE.wf[w]===1&&SAVE.mat.iron===i0-FORGE[w].iron&&SAVE.mat.wood===w0-FORGE[w].wood&&!gs.fu,{en:P.en[w],fu:gs.fu,i:SAVE.mat.iron,w:SAVE.mat.wood});
 rec(nm+'the end tells what it gave and lasts '+end.toFixed(1)+' s',say.length>12&&end>3&&end<5.2,{say,end});
 rec(nm+'its pictures are given back',!FSR&&!P.mv)}
{const L=[];for(let i=0;i<PR.length;i++)for(let j=i+1;j<PR.length;j++)for(const m of [0,1,2])if(PR[i][1][m]&&PR[j][1][m]){const d=diff(PR[i][1][m],PR[j][1][m]);L.push(d);if(d<6)rec('no two jobs look alike: '+PR[i][0]+PR[j][0]+'moment '+m,false,{d})}rec('no two jobs look alike ('+L.length+' pairs, the closest '+Math.min(...L).toFixed(1)+')',Math.min(...L)>=6)}
/* the rules between the taps */
for(const [w,e] of JOBS){go(w,e);let n=0;while(FG&&!(FG.done>0)&&n<60){D.w=.1;step(1/120);n++}rec('17 taps in a row finish it: '+(e?'enhance ':'make ')+WP[w].n,n===17,{n})}
go(1,0);for(let i=0;i<3;i++){D.w=.1;step(1/120)}{const p=FG.p;for(let i=0;i<60;i++)step(1/120);rec('waiting half a second costs .06',Math.abs(FG.p-(p-.06))<1e-6,{p,q:FG.p})}
while(FG.p<.36){D.w=.1;step(1/120)}for(let i=0;i<600;i++)step(1/120);rec('but a stage once reached is kept',Math.abs(FG.p-FG.j.st[1][0])<1e-9&&FG.k===1,{p:FG.p,k:FG.k});
D.tab=.1;step(1/120);rec('Tab: tools down, nothing used up',!FG&&SAVE.mat.iron===40&&SAVE.mat.wood===40&&!SAVE.wf[1]&&!gs.fu&&!FSR);
go(6,1);for(let i=0;i<9;i++){D.w=.1;step(1/120)}D.tab=.1;step(1/120);rec('Tab in the middle of an enhancing: the forge is still unused',!FG&&!gs.fu&&!(P.en[6]>0));
/* the end is left by a press after a rest, not by the taps still coming in; a click counts as a tap */
go(0,1);{let k=0;while(FG&&!(FG.done>0)&&k++<900){if(k%8===0)D.enter=.15;fr()}for(let i=0;i<110&&FG;i++){if(i%8===0)D.enter=.15;fr()}rec('taps that go on do not end the finale',!!FG&&FG.done>0&&FG.e>1.5,{e:FG&&FG.e});fr(40);D.enter=.15;fr(2);rec('a press after a rest does',!FG&&P.en[0]===1&&gs.fu===1)}
/* every kind of hero, armour, shields, high glow, other isles */
for(const [w,e,o] of [[2,0,{race:'vampire',def:{th:'storm'}}],[3,0,{race:'fish',def:{th:'lagoon',haz:'flood'}}],[1,1,{race:'werewolf',ar:['helm','chest','legs','boots'],en:4,def:{th:'snow'}}],[3,1,{race:'goblin',sh:'std',en:4}],[4,1,{race:'sylph',sh:'thr',en:5}],[5,1,{race:'goblin',en:5,def:{goal:'rest',th:'dusk'}}],[7,1,{race:'human',ar:['helm'],sh:'lng',en:3,def:{th:'moon'}}]]){go(w,e,o);let k=0,bad=!FG||!fsUp();while(FG&&k<2400){k++;if(!(FG.done>0)&&k%9===0)D.w=.1;fr();if(FG&&FG.bad)bad=1}rec('also for: '+JSON.stringify([WP[w].n,o]),!bad&&!FG&&!scErr&&P.y<=G+.1,{bad,scErr,y:P.y})}
/* an error in a painter: the view goes, the job stays */
go(0,1);{const J=FSJ.e0,b=J.bk;J.bk=()=>{throw new Error('test')};for(let i=0;i<4;i++){D.w=.1;fr(6)}J.bk=b;rec('an error closes only the view',!!FG&&FG.bad===1&&FG.p>.1&&/test/.test(scErr),{scErr});scErr='';let k=0;while(FG&&k++<900){if(!(FG.done>0)&&k%6===0)D.w=.1;fr()}rec('and the job is finished in the world',!FG&&P.en[0]===1&&gs.fu===1&&!scErr,{scErr})}
/* touch: the panel names the tap, not a key */
{const T0=[],u0=uiKeys;uiKeys=function(L){T0.push(L.map(q=>q.join(' ')).join('|'));return u0.apply(this,arguments)};go(4,1);fr(3);const a=T0.pop();SG.fine=false;fr(2);const b=T0.pop();delete SG.fine;uiKeys=u0;rec('keys for a keyboard, a tap for a touch screen',/^Space /.test(a)&&/^Tap /.test(b)&&/Camp stop$/.test(b),{a,b});FG=null}
/* while the view is open the game stands still */
go(2,1);enemies=[mk('slime',300,G,{})];{const e=enemies[0],x=e.x,hp=P.hp,t=gs.t;for(let i=0;i<200;i++){if(i%20===0)D.w=.1;fr()}rec('nothing moves on the isle meanwhile',e.x===x&&P.hp===hp&&!!FG,{x:e.x-x})}FG=null;
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
