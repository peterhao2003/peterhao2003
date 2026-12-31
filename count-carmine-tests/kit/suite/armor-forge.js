/* armour at the forge: every piece has a scene for its making and one for its strengthening. Each runs from the first tap to the end without an error, by the rules of the
   weapons' scenes (17 taps, waiting costs .12 a second but never a stage, Tab costs nothing, paid once); the hands stay within reach; no two look alike; the piece is worn at the
   end, in the look of its new stage; it works for every race, with a shield, on other isles; if the view breaks, the job goes on in the world */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let ts=1e6;
/* k the piece, l its upgrades so far (l<0: only the blueprint is there) */
const go=(k,l,o)=>{o=o||{};window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;readRun(1);for(const q of [1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.wl=[0,o.w||1];SAVE.mat.iron=40;SAVE.mat.wood=40;SAVE.race=o.race||'human';
 if(o.race&&o.race!=='human')SAVE.races.push(o.race);for(const a of o.ar||[]){SAVE.ar[a]=1;SAVE.aw.push(a);SAVE.al[a]=o.al||0}if(o.sh){SAVE.shs[o.sh]=3;SAVE.she=o.sh}
 SAVE.bp[k]=1;if(l>=0){SAVE.ar[k]=1;if(!SAVE.aw.includes(k))SAVE.aw.push(k);SAVE.al[k]=l}else{delete SAVE.ar[k];SAVE.aw=SAVE.aw.filter(a=>a!==k);delete SAVE.al[k]}
 save();scErr='';startPlay();setupStage(5,Object.assign({s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true},o.def||{}));cut=null;fade=0;gs.ev=null;enemies=[];cleared=true;P.w=o.w||0;P.en={};P.sp=50;stats();P.x=gs.fx-50;P.y=G;P.on=true;P.vy=0;lastMode=mode;window.__noCamp=0;startForge(P.w,l>=0?1:0,k)};
const fr=n=>{for(let i=0;i<(n||1);i++){ts+=1000/60;frame(ts)}};
const sc=document.createElement('canvas');sc.width=32;sc.height=18;const sx=sc.getContext('2d',{willReadFrequently:true});
const print=()=>{const k=cv.width/W;sx.drawImage(cv,0,80*k,W*k,(H-80)*k,0,0,32,18);return Array.from(sx.getImageData(0,0,32,18).data)},diff=(a,b)=>{let d=0;for(let i=0;i<a.length;i+=4)d+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return d/(a.length/4)};
const KS=(typeof ARP!=="undefined"?ARP:Object.keys(AR)),FE={helm:7,chest:15,legs:10,boots:7},JOBS=[];for(const k of KS)JOBS.push([k,-1]);for(const k of KS)for(const l of [0,1,2])JOBS.push([k,l]);
const PR=[],title=(k,l)=>(l<0?'make ':'stage '+(l+2)+' of ')+AR[k].n+': ';
for(const [k,l] of JOBS){const nm=title(k,l),J=FSJ[(l<0?'a':'u')+k];go(k,l);rec(nm+'it has a scene of its own',!!FG&&!!J&&FG.j===J&&fsUp());if(!FG)continue;
 const pr0=l<0?0:armPr(k),i0=SAVE.mat.iron,w0=SAVE.mat.wood,s0=P.sp;let n=0,c=0,mF=0,mB=0,bad=0,stages=new Set(),a=[],say='',end=0,av=[],pay=0;
 while(FG&&c<3000){c++;if(!(FG.done>0)&&c%9===0){D.w=.1;n++}fr();if(!FG)break;if(FG.bad)bad=1;const z=FG.z;if(z){mF=Math.max(mF,dist(z.hand,HNSF));if(z.back)mB=Math.max(mB,dist(z.back,HNSB))}
  if(!(FG.done>0)){stages.add(FG.k);if(SAVE.mat.iron!==i0||P.sp!==s0)pay=1;if(FG.n===4&&FG.ht>.05&&!a.length)a.push(print());if(FG.n===14&&FG.ht>.05&&a.length===1)a.push(print())}else{end=FG.e;say=FG.say;av.push(arSt(k));if(FG.e>1.3&&a.length===2)a.push(print())}}
 if(l<1)PR.push([nm,a]);
 rec(nm+'runs to its end, no error, every part seen',!bad&&!scErr&&!FG&&stages.size===J.st.length&&a.length===3,{bad,scErr,c,st:[...stages],a:a.length});
 rec(nm+'about two dozen taps at an easy pace',n>=17&&n<=27,{n});rec(nm+'the hands stay within reach (front '+mF.toFixed(1)+', back '+mB.toFixed(1)+')',mF<=16.1&&mB<=16.1,{mF,mB});
 rec(nm+'paid at the end, once',!pay&&SAVE.mat.wood===w0&&!gs.fu&&(l<0?SAVE.mat.iron===i0-FE[k]&&P.sp===s0:SAVE.mat.iron===i0&&P.sp===s0-(3+3*l)),{pay,i:SAVE.mat.iron,s:P.sp});
 rec(nm+'the piece is worn, five points stronger than before',SAVE.ar[k]===1&&SAVE.aw.filter(q=>q===k).length===1&&armLv(k)===l+1&&Math.abs(armPr(k)-(l<0?AR[k].pr:pr0+.05))<1e-9&&P.apr>=armPr(k)-1e-9,{ar:SAVE.ar,aw:SAVE.aw,lv:armLv(k),pr:armPr(k)});
 rec(nm+'and it shows its new look before the scene is over',av.length>9&&av[av.length-1]===l+2,{av:av.slice(-3)});
 rec(nm+'the end says what it gave and lasts '+end.toFixed(1)+' s',new RegExp((l<0?'^You wear (it|them) now':'^Stage '+(l+2)+' of 4')+'\\. (It stops|They stop) '+Math.round(armPr(k)*100)+'% of all damage').test(say)&&end>3&&end<5.6,{say,end});
 rec(nm+'its pictures are given back',!FSR&&!P.mv);
 {const h=JSON.parse(localStorage.getItem(sKey(1))),r=JSON.parse(localStorage.getItem(rKey(1)));rec(nm+'written into the save, the points too',h.ar[k]===1&&(h.al[k]|0)===l+1&&!!r.run&&r.run.p.sp===P.sp,{ar:h.ar,al:h.al,sp:r.run&&r.run.p.sp})}}
{const L=[];for(let i=0;i<PR.length;i++)for(let j=i+1;j<PR.length;j++)for(const m of [0,1,2])if(PR[i][1][m]&&PR[j][1][m]){const d=diff(PR[i][1][m],PR[j][1][m]);L.push(d);if(d<4)rec('no two scenes look alike: '+PR[i][0]+PR[j][0]+'moment '+m,false,{d})}rec('no two scenes look alike ('+L.length+' pairs, the closest '+Math.min(...L).toFixed(1)+')',Math.min(...L)>=4)}
/* the rules between the taps */
for(const k of KS)for(const l of [-1,1]){go(k,l);let n=0;while(FG&&!(FG.done>0)&&n<60){D.w=.1;step(1/120);n++}rec('17 taps in a row finish it: '+title(k,l),n===17,{n})}
go('chest',-1);for(let i=0;i<3;i++){D.w=.1;step(1/120)}{const p=FG.p;for(let i=0;i<60;i++)step(1/120);rec('waiting half a second costs .06',Math.abs(FG.p-(p-.06))<1e-6,{p,q:FG.p})}
{const s1=FG.j.st[1][0];while(FG.p<s1+.02){D.w=.1;step(1/120)}for(let i=0;i<600;i++)step(1/120);rec('but a part once reached is kept',Math.abs(FG.p-s1)<1e-9&&FG.k===1,{p:FG.p,k:FG.k})}
D.tab=.1;step(1/120);rec('Tab while it is made: nothing used up, no armour',!FG&&SAVE.mat.iron===40&&!SAVE.ar.chest&&!SAVE.aw.includes('chest')&&SAVE.bp.chest===1&&!FSR,{i:SAVE.mat.iron,ar:SAVE.ar});
go('legs',1);for(let i=0;i<9;i++){D.w=.1;step(1/120)}D.tab=.1;step(1/120);rec('Tab while it is made stronger: the points stay, the piece is worn as before',!FG&&P.sp===50&&armLv('legs')===1&&arSt('legs')===2&&worn('legs'),{sp:P.sp,lv:armLv('legs'),st:arSt('legs')});
go('helm',0);{let c=0;while(FG&&!(FG.done>0)&&c++<900){if(c%8===0)D.enter=.15;fr()}for(let i=0;i<110&&FG;i++){if(i%8===0)D.enter=.15;fr()}rec('taps that go on do not end the finale',!!FG&&FG.done>0&&FG.e>1.5,{e:FG&&FG.e});fr(40);D.enter=.15;fr(2);rec('a press after a rest does',!FG&&armLv('helm')===1&&P.sp===47,{lv:armLv('helm'),sp:P.sp})}
/* armour on the anvil is not on the body: he wears nothing of it until it is done; the rest stays on */
go('chest',2,{ar:['helm','boots'],al:3});rec('the piece on the anvil is not on the body',arSt('chest')===0&&arSt('helm')===4&&arSt('boots')===4,{c:arSt('chest'),h:arSt('helm')});FG=null;
/* what cannot be done does not begin */
go('helm',3);rec('nothing stronger than the last stage',!FG);go('boots',-1);FG=null;SAVE.mat.iron=6;startForge(0,0,'boots');rec('six iron are not enough for boots',!FG);SAVE.mat.iron=7;delete SAVE.bp.boots;startForge(0,0,'boots');rec('no blueprint, no boots',!FG);SAVE.bp.boots=1;CUR.forge=false;startForge(0,0,'boots');rec('no forge, no boots',!FG);CUR.forge=true;startForge(0,0,'boots');rec('blueprint, forge and seven iron: it begins',!!FG&&FG.ar==='boots');FG=null;
go('legs',0);FG=null;P.sp=2;startForge(0,1,'legs');rec('two points are not enough for the first upgrade',!FG);P.sp=3;startForge(0,1,'legs');rec('three are',!!FG);FG=null;
/* a weapon can still be enhanced at this forge afterwards */
go('boots',-1);{let n=0;while(FG&&n++<900){if(!(FG.done>0)&&n%6===0)D.w=.1;fr()}rec('the forge can still enhance a weapon after that',!gs.fu&&canEnh(0),{fu:gs.fu})}
/* every kind of hero, shields, other weapons, other isles, under water, on a rest isle */
for(const [k,l,o] of [['helm',-1,{race:'vampire',def:{th:'storm'}}],['chest',-1,{race:'fish',def:{th:'lagoon',haz:'flood'}}],['legs',-1,{race:'wolfkin',ar:['helm','chest','boots'],al:3,w:7}],['boots',-1,{race:'goblin',sh:'lng',w:4}],['helm',2,{race:'sylph',sh:'thr',w:3,def:{th:'snow'}}],['chest',2,{race:'wolfkin',w:6,def:{goal:'rest',th:'dusk'}}],['legs',2,{race:'vampire',sh:'std',w:5,def:{th:'moon'}}],['boots',2,{race:'fish',ar:['helm','chest','legs'],al:3,w:2,def:{th:'autumn'}}]]){
 go(k,l,o);let c=0,bad=!FG||!fsUp();while(FG&&c<2400){c++;if(!(FG.done>0)&&c%9===0)D.w=.1;fr();if(FG&&FG.bad)bad=1}rec('also for: '+title(k,l)+JSON.stringify(o),!bad&&!FG&&!scErr&&worn(k)&&P.y<=G+.1,{bad,scErr,y:P.y})}
/* an error in a painter: the view goes, the job stays */
for(const [k,l] of [['helm',-1],['chest',0]]){go(k,l);const J=FG.j,b=J.bk||null,had='bk'in J;J.bk=()=>{throw new Error('test')};for(let i=0;i<4;i++){D.w=.1;fr(6)}if(had)J.bk=b;else delete J.bk;
 rec('an error closes only the view: '+title(k,l),!!FG&&FG.bad===1&&FG.p>.1&&/test/.test(scErr),{scErr});scErr='';let c=0;while(FG&&c++<900){if(!(FG.done>0)&&c%6===0)D.w=.1;fr()}
 rec('and the job is finished in the world: '+title(k,l),!FG&&worn(k)&&armLv(k)===l+1&&!scErr&&(l<0?SAVE.mat.iron===40-FE[k]:P.sp===50-(3+3*l)),{scErr,i:SAVE.mat.iron,sp:P.sp,lv:armLv(k)})}
/* without scenes (the old bench) it works just the same */
go('legs',-1);FG=null;window.__noCamp=1;startForge(0,0,'legs');{let c=0;while(FG&&c++<900){if(!(FG.done>0)&&c%6===0)D.w=.1;fr()}rec('the old bench can do it too',!FG&&worn('legs')&&SAVE.mat.iron===30,{i:SAVE.mat.iron})}window.__noCamp=0;
/* a piece under the brush: every stage has a look of its own */
{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d',{willReadFrequently:true}),pic=(k,s)=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,64,64);x.translate(32,32);x.scale(1.6,1.6);onto(x,()=>{const F=AXFIT[k];g.scale(F[0]*.8,F[0]*.8);g.translate(F[1],F[2]);axPiece(k,s)});return Array.from(x.getImageData(0,0,64,64).data)};
 for(const k of KS){const L=[1,2,3,4].map(s=>pic(k,s));let m=1e9,e=1e9;for(const a of L)e=Math.min(e,a.filter((v,i)=>i%4===3&&v>200).length);for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)m=Math.min(m,diff(L[i],L[j]));rec(AR[k].n+': four stages, four looks (closest '+m.toFixed(1)+')',m>5&&e>300,{m,e})}}
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
