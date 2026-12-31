/* leather-forge-make (helper f1, 2026-12-31, leather armor 2.18.0): the four leather pieces are made in forge scenes of their own (FSJ.alhelm, alchest, allegs, alboots). Titles and orders; played through by human, vampire and wolfkin with a tap every 9 pictures: no error, stages in order, leather paid once (6, 10, 8, 7), the place bare while the piece is on the bench, worn at stage 1 in the end, only leather painters for the piece, feet on the floor (the boots: one straight hop), eight moments that differ, no fsBurst but the engine's fsWornD, no fsThorns; 17 taps; Tab; over a plate piece; an error in a painter. Fails on a build where a leather piece plays the Spear's scene. */
/* (the helpers below are the photo kit's, bh/lib.js, copied in so the test stands alone) */
(function(){
/* bh/lib.js: stands in front of your test, inside the same function: every name here is yours to use, and none can clash with the game's.
   The page's own loop stands still. Your test moves the game: ticks() = rules only (fast), frames() = the whole loop (input, rules, effects, camera, drawing). */
window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
const BH={steps:[],data:{},sn:[],ts:1e6,cw:400,cols:4};
/* results: rec('what must hold', truth, {numbers shown when it fails}); note('name', value) is always shown */
const rec=(name,ok,info)=>{BH.steps.push({name:String(name),ok:!!ok,info:ok?undefined:info});return !!ok},note=(k,v)=>{BH.data[k]=v},r2=v=>typeof v==='number'?Math.round(v*100)/100:v;
/* scenes(1): journeys, finishing moves, a boss's execution of the hero ... are played (as for a player); scenes(0), the default: skipped at once */
const scenes=on=>{window.__noCamp=on?0:1};
/* ---------- real input: what a keyboard and a mouse send. down('e') up('e') hit('e') (one frame long); mdown(0,x,y) mup(0) mmove(x,y) in game units (the screen is 800 x 450); btn 0 left, 2 right */
const kev=(t,k,o)=>document.body.dispatchEvent(new KeyboardEvent(t,Object.assign({key:k,bubbles:true,cancelable:true},o||{})));
const down=k=>kev('keydown',k),up=k=>kev('keyup',k);
const mev=(t,b,x,y,to)=>{const r=cv.getBoundingClientRect(),e={button:b,buttons:t==='mousedown'?1:0,clientX:r.left+(x===undefined?SG.px:x)*r.width/800,clientY:r.top+(y===undefined?SG.py:y)*r.height/450,bubbles:true,cancelable:true,pointerType:'mouse'};(to||cv).dispatchEvent(/^(click|pointer|aux)/.test(t)?new PointerEvent(t,e):new MouseEvent(t,e))};
const mmove=(x,y)=>mev('mousemove',0,x,y),mdown=(b,x,y)=>{mev('pointerdown',b,x,y);mev('mousedown',b,x,y)},mup=(b,x,y)=>{mev('pointerup',b,x,y);mev('mouseup',b,x,y);mev(b===0?'click':b===2?'contextmenu':'auxclick',b,x,y)};
/* mouse aim on or off, as the Settings tab does it */
const mouseAim=on=>{SG.fine=true;sgSet('ctl',on?'mouse':'keys');sgMode()};
const keysUp=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
/* ---------- time */
const ticks=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(1/120);t+=1/120}return t};
const frames=(sec,each,fps)=>{const d=1/(fps||60);let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;BH.ts+=1000*d;frame(BH.ts);t+=d}return t};
const hit=(k,sec)=>{down(k);frames(sec||1/60);up(k)};      /* press, hold for sec, let go */
const until=(cond,max)=>{const t=frames(max||10,()=>cond()===true);return cond()?t:-1};      /* frames until it is true: the seconds it took, or -1 */
/* noDraw(1): frames() do not paint (about ten times faster; errors in the drawing code are not found then) */
const draw0=draw,noDraw=on=>{draw=on?()=>{}:draw0};
/* ---------- a new game. o = difficulty 0..3, or {d, w:[weapon in hand, second], race, perks:[], relics:[], sh:'std'|'thr'|'lng', shl:1..5, armor:['helm',...], pl: perk level, tier, oq (sea flags), save(){...} more changes before the start} */
const fresh=o=>{o=typeof o==='number'?{d:o}:o||{};localStorage.clear();readSave(1);cleanSave();readRun(1);const w=o.w||[0,1];
 for(const k of [1,2,3,4,5,6,7])if(o.all!==0||w.includes(k))SAVE.wf[k]=1;SAVE.oq=o.oq===undefined?7:o.oq;SAVE.wl=w.slice(0,2);SAVE.race=o.race||'human';if(SAVE.race!=='human')SAVE.races=[SAVE.race];
 for(const p of o.perks||[]){SAVE.perks.push(p);SAVE.pe.push(p);SAVE.pl[p]=o.pl||1}for(const r of o.relics||[]){SAVE.relics.push(r);SAVE.eq.push(r)}
 if(o.sh){SAVE.shs[o.sh]=o.shl||1;SAVE.she=o.sh}for(const a of o.armor||[]){SAVE.ar[a]=1;SAVE.aw.push(a)}SAVE.dsel=o.d||0;SAVE.tier=SAVE.tsel=o.tier||0;if(o.save)o.save();cleanSave();save();
 keysUp();scErr='';oqErr='';startPlay();cut=null;fade=0;lastMode=mode;P.w=carried()[0];stats();P.hp=P.mh;P.st=P.ms;return P};
/* weapon(w): put weapon w (0 sword 1 spear 2 axe 3 bow 4 daggers 5 rapier 6 trident 7 Storm's Rage, 'fists') into the hand, everything ready */
const weapon=w=>{P.w=w==='fists'?4:w;if(!carried().includes(P.w)){SAVE.wl=[P.w,carried()[0]===P.w?0:carried()[0]];}stats();P.dg=w==='fists'?0:2;if(w==='fists')P.srX=null;P.srX=null;P.srGs=gs;P.cds=P.cds.map(()=>0);P.cdt=P.cdt.map(()=>0);if(typeof bqFill==='function')bqFill()};
/* isle(s, def): the real isle number s (0 = first; mini bosses 4 8 12 15 18 21; the castle 22 = NS), or with def {goal, th, haz, chest, forge, ...} your own */
const isle=(s,def)=>{setupStage(s,def?Object.assign({s,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false},def):undefined);cut=null;fade=0;P.hp=P.mh;P.st=P.ms;P.hurt=0;return gs};
/* empty(): a quiet meadow: no foe, no event, no shot; the hero in the middle, healthy. Extra fields go to its definition */
const empty=(def,s)=>{isle(s===undefined?5:s,Object.assign({goal:'clear'},def||{}));gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;return P};
const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
/* mini('warlord') ... : his isle, him standing there; castle(): the Count in his hall, awake; sea(L): level 1 crab, 2 serpent, 3 Hydra */
const mini=t=>{isle(+Object.keys(MINI).find(k=>MINI[k]===t));return enemies.find(e=>e.mini)};
const castle=()=>{setupStage(NS,routeOpts(NS)[0]);cut=null;fade=0;P.hp=P.mh;P.st=P.ms;let n=0;while(B&&B.s==='intro'&&n++<600)step(1/120);P.hp=P.mh;return B};
const sea=L=>{setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;fade=0;P.hp=P.mh;P.st=P.ms;return gs.oqB};
/* a last blow by the rules: the foe falls as if struck by you (a finishing move begins when scenes are on) */
const finish=o=>{if(o===B){B.hp=1}else o.hp=1;hurtFoe(o,9999,'H')};
/* ---------- pictures: snap('label') takes the whole screen, snap('label',x,y,w,h) a part of it (screen units); at('label',wx,wy,w) a part round a point of the WORLD. All land on one sheet <your test>.png */
const snap=(label,x,y,w,h)=>{x=x||0;y=y||0;w=w||W;h=h||w*9/16;const k=cv.width/W,c=document.createElement('canvas');c.width=BH.cw;c.height=Math.round(BH.cw*h/w);c.getContext('2d').drawImage(cv,x*k,y*k,w*k,h*k,0,0,c.width,c.height);BH.sn.push({c,label:String(label===undefined?'':label)})};
const at=(label,wx,wy,w)=>{w=w||200;const h=w*9/16;snap(label,clamp(wx-cam-w/2,0,W-w),clamp(wy-camY-h/2,0,H-h),w,h)};
const size=(cw,cols)=>{BH.cw=cw;if(cols)BH.cols=cols};
/* every error seen so far: the page's, and those the scenes and the sea bosses caught and swallowed */
const errs=()=>(window.__errs||[]).concat(scErr?['scene: '+scErr]:[],oqErr?['sea: '+oqErr]:[]);
try{
/* the four leather pieces are MADE in scenes of their own (FSJ.alhelm, alchest, allegs, alboots): leather work by hand at a wooden bench */
scenes(1);
const LK=['lhelm','lchest','llegs','lboots'],COST={lhelm:6,lchest:10,llegs:8,lboots:7};
/* how high his soles are over the floor (as forge-endings measures it) */
let Q=null;{const d0=drawP;drawP=function(){const z=PZ;if(!Q||!z)return d0.apply(this,arguments);Q.b=g.getTransform();Q.s=[];try{return d0.apply(this,arguments)}finally{if(Q.s.length===2){const a=Math.max(...Q.s)-P.y;Q.up=Math.max(Q.up,-a);Q.low=Math.max(Q.low,a);Q.n++}Q.b=null}};
 const l0=hxLeg;hxLeg=function(hx,hy,t,k,L,fr,vp,al,ab,fx){if(Q&&Q.b){const m=g.getTransform(),a=t+k,ax=hx-Math.sin(t)*11-Math.sin(a)*8.6,ay=hy+Math.cos(t)*11+Math.cos(a)*8.6,b=a+(fx||0),q=(x,y)=>{const u=ax+x*Math.cos(b)-y*Math.sin(b),v=ay+x*Math.sin(b)+y*Math.cos(b);return(m.b*u+m.d*v+m.f-Q.b.f)/Q.b.d};Q.s.push(Math.max(q(10.4,5.4),q(-4.4,5.4)))}return l0.apply(this,arguments)}}
/* who paints: the piece by itself goes through axPiece; a plate painter that runs inside it is counted. fsBurst outside the engine's fsWornD, and fsThorns, are counted too */
const CNT={lx:0,ax:[],plate:0,burst:0,thorns:0};let inAx=0,inWd=0;
{const a0=axPiece;axPiece=function(k){CNT.ax.push(k);inAx++;try{return a0.apply(this,arguments)}finally{inAx--}};if(typeof lxPiece==='function'){const x0=lxPiece;lxPiece=function(){CNT.lx++;return x0.apply(this,arguments)}}
 for(const n of ['hxHelm','hxTorso','hxPaul','axThigh','axGreave','axKnee','axBoot']){const f0=window[n];if(typeof f0==='function')window[n]=function(){if(inAx)CNT.plate++;return f0.apply(this,arguments)}}
 const b0=fsBurst;fsBurst=function(){if(!inWd)CNT.burst++;return b0.apply(this,arguments)};const w0=fsWornD;fsWornD=function(){inWd++;try{return w0.apply(this,arguments)}finally{inWd--}};if(typeof fsThorns==='function'){const t0=fsThorns;fsThorns=function(){CNT.thorns++;return t0.apply(this,arguments)}}}
const sc=document.createElement('canvas');sc.width=32;sc.height=18;const sx=sc.getContext('2d',{willReadFrequently:true});
const print=()=>{const k=cv.width/W;sx.drawImage(cv,0,80*k,W*k,(H-80)*k,0,0,32,18);return Array.from(sx.getImageData(0,0,32,18).data)},diff=(a,b)=>{let d=0;for(let i=0;i<a.length;i+=4)d+=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);return d/(a.length/4)};
const go=(k,o)=>{o=o||{};fresh({d:0,w:o.w||[0,1],race:o.race||'human',armor:o.armor||[],save(){SAVE.mat.leather=40}});empty({forge:true});cleared=true;scErr='';startForge(P.w,0,k);return FG};
/* 1. each piece has a scene of its own, with its own words */
for(const k of LK){const J=FSJ['a'+k],nm=AR[k].n+': ';go(k);
 rec(nm+'it has a scene of its own, not the Spear\'s',!!FG&&!!J&&FG.j===J&&J!==FSJ.f1&&fsUp(),{has:!!J,t:FG&&FG.j&&FG.j.t});
 rec(nm+'its title is "Making the '+AR[k].n+'"',!!J&&J.t==='Making the '+AR[k].n&&J.did==='The '+AR[k].n+(AXPLU[k]?' are':' is')+' yours',J&&[J.t,J.did]);
 rec(nm+'three or four stages, each an order of two to four words that ends in "!", the first one a cut',!!J&&J.st.length>=3&&J.st.length<=4&&J.st.every(q=>/^\S+( \S+){1,3}!$/.test(q[1]))&&/^Cut the /.test(J.st[0][1])&&J.st[0][0]===0,J&&J.st.map(q=>q[1]));
 rec(nm+'no bellows, no anvil, no hammer of steel in it',!!J&&J.st.every(q=>!/chain|hammer|small|sledge/.test(q[3])&&!/bellows|steel|anvil|forge/i.test(q[1]))&&!/Forging/.test(J.t),J&&J.st.map(q=>q[3]));
 rec(nm+'its end lasts 3.5 to 5.3 seconds',!!J&&J.dn>=3.5&&J.dn<=5.3,J&&J.dn);FG=null;fsFree()}
/* the counters can count: a plate piece painted for the bench does run plate painters */
{const b=CNT.plate,n=['hxHelm','hxTorso','hxPaul','axThigh','axGreave','axKnee','axBoot'].filter(q=>typeof window[q]==='function').length;try{for(const k of ['helm','chest','legs','boots'])fsArm(k,1,undefined,'tst'+k)}catch(e){}
 rec('the test can see a plate painter run ('+n+' of 7 names known, '+(CNT.plate-b)+' calls for the four plate pieces)',n>=4&&CNT.plate-b>=4,{n,d:CNT.plate-b})}
/* 2. played through, a tap every 9 pictures, by three kinds of hero */
for(const race of ['human','vampire','wolfkin'])for(const k of LK){const J=FSJ['a'+k],nm=race+', '+AR[k].n+': ',sl=arSlot(k);go(k,{race});if(!FG||!J||FG.j!==J){rec(nm+'its own scene plays',false,{t:FG&&FG.j&&FG.j.t});FG=null;fsFree();continue}
 Object.assign(CNT,{lx:0,ax:[],plate:0,burst:0,thorns:0});const l0=SAVE.mat.leather,ks=[],pr=[],bare=[],own=[];let c=0,n=0,bad=0,early=0,endT=0,worn0=-1,nextP=0,nextE=0,xa=[];const ET=[.6,1.3,2.2,3,3.6];Q=null;
 while(FG&&c<3000){c++;const f=FG;if(!(f.done>0)&&c%9===0){D.w=.1;n++}if(f.done>0&&!Q)Q={n:0,up:-9,low:-9};BH.ts+=1000/60;frame(BH.ts);if(!FG)break;if(f.bad)bad=1;
  if(!(f.done>0)){if(ks[ks.length-1]!==f.k)ks.push(f.k);bare.push(arSt(sl));own.push(SAVE.ar[k]?1:0);if(SAVE.mat.leather!==l0)early=1;if(nextP<J.st.length&&f.k===nextP&&f.p>=J.st[nextP][0]+.09&&f.ht>.05&&!f.mv){pr.push(print());nextP++}}
  else{endT=f.e;if(worn0<0&&f.av===null)worn0=f.e;if(nextE<ET.length&&f.e>=ET[nextE]){pr.push(print());nextE++}if(f.z&&f.z.air)xa.push(f.z.x||0)}}
 const up=Q?Q.up:-9,low=Q?Q.low:-9,qn=Q?Q.n:0;Q=null;
 rec(nm+'runs to its end without an error',!bad&&!scErr&&!FG&&!errs().length,{bad,scErr,c,e:errs().slice(0,2)});
 rec(nm+'the stages come in order, all of them',ks.join()===J.st.map((q,i)=>i).join(),{ks});
 rec(nm+'about two dozen taps at an easy pace',n>=17&&n<=28,{n});
 rec(nm+'the leather is paid once, at the end ('+COST[k]+')',!early&&SAVE.mat.leather===l0-COST[k]&&AR[k].lth===COST[k],{early,l:SAVE.mat.leather,l0});
 rec(nm+'while it lies on the bench its place on him is bare and it is not his yet',bare.length>50&&bare.every(v=>v===0)&&own.every(v=>v===0),{b:bare.filter(v=>v!==0).length});
 rec(nm+'in the end he wears it at stage 1, and puts it on before the scene is over',SAVE.ar[k]===1&&worn(k)&&arSt(sl)===5&&worn0>.8&&worn0<endT-1,{st:arSt(sl),worn0,endT});
 rec(nm+'the end lasts '+endT.toFixed(1)+' s',endT>=3.4&&endT<=5.35,{endT});
 rec(nm+'the piece on the bench is painted by the leather painters, no plate painter of its place runs',CNT.lx>=3&&CNT.ax.length>=3&&CNT.ax.every(q=>q===k)&&CNT.plate===0,{lx:CNT.lx,ax:[...new Set(CNT.ax)],plate:CNT.plate});
 rec(nm+'nothing of light flies: no fsBurst but the engine\'s own when he puts it on, no fsThorns',CNT.burst===0&&CNT.thorns===0,{b:CNT.burst,t:CNT.thorns});
 if(k==='lboots')rec(nm+'ONE hop, straight up and down, no higher than he is tall (soles '+up.toFixed(1)+' over the floor at most)',qn>60&&up>12&&up<=58&&xa.length>5&&Math.max(...xa)-Math.min(...xa)<.01,{up,qn,xa:xa.length});
 else rec(nm+'his feet stay on the floor through the whole end (soles '+up.toFixed(1)+' over it at most)',qn>60&&up<=1.5&&xa.length===0,{up,qn});
 rec(nm+'where he stands his soles are not in the floor ('+low.toFixed(1)+')',low<=2.5,{low});
 {const d=[];for(let i=1;i<pr.length;i++)d.push(+diff(pr[i-1],pr[i]).toFixed(1));rec(nm+'at eight moments the picture is another one than at the moment before (least change '+Math.min(...d)+')',pr.length>=8&&d.every(v=>v>=.8),{n:pr.length,d})}
 rec(nm+'its pictures are given back',!FSR&&!P.mv)}
/* 3. the rules between the taps are the engine's */
for(const k of LK){go(k);if(!FG||FG.j!==FSJ['a'+k]){rec('17 taps in a row finish it: '+AR[k].n,false);FG=null;fsFree();continue}let n=0;while(FG&&!(FG.done>0)&&n<60){D.w=.1;step(1/120);n++}rec('17 taps in a row finish it: '+AR[k].n,n===17,{n});FG=null;fsFree()}
go('lchest');if(FG&&FG.j===FSJ.alchest){for(let i=0;i<5;i++){D.w=.1;step(1/120)}D.tab=.1;step(1/120);rec('Tab while it is made: no leather used, no jerkin',!FG&&SAVE.mat.leather===40&&!SAVE.ar.lchest&&!FSR,{l:SAVE.mat.leather})}else{rec('Tab while it is made: no leather used, no jerkin',false);FG=null;fsFree()}
/* 4. with plate on the same place, plate on the other places, another weapon in the hand */
for(const [k,o] of [['lhelm',{armor:['helm','chest','legs','boots'],w:[3,1]}],['lchest',{armor:['chest','helm'],w:[4,0],race:'goblin'}],['llegs',{armor:['legs','boots'],w:[6,0],race:'sylph'}],['lboots',{armor:['boots','chest'],w:[2,0],race:'fish'}]]){
 const J=FSJ['a'+k],sl=arSlot(k),nm=AR[k].n+' over the plate piece, '+JSON.stringify(o)+': ';go(k,o);if(!FG||!J||FG.j!==J){rec(nm+'its own scene plays',false);FG=null;fsFree();continue}
 let c=0,bad=0,b0=arSt(sl),oth=o.armor.filter(a=>a!==sl).every(a=>arSt(a)>=1&&arSt(a)<=4);while(FG&&c<3000){c++;if(!(FG.done>0)&&c%9===0)D.w=.1;BH.ts+=1000/60;frame(BH.ts);if(FG&&FG.bad)bad=1}
 rec(nm+'the place is bare while he works, the other plate stays on; then the leather is on and the plate piece is off but still his',!bad&&!scErr&&!FG&&b0===0&&oth&&arSt(sl)===5&&worn(k)&&!worn(sl)&&SAVE.ar[sl]===1&&o.armor.filter(a=>a!==sl).every(a=>worn(a)),{bad,scErr,b0,st:arSt(sl),aw:SAVE.aw})}
/* 5. an error in a painter closes only the view; the job is finished at the old bench */
{const k='llegs',J=FSJ['a'+k];go(k);if(FG&&J&&FG.j===J){const b=J.bk;J.bk=()=>{throw new Error('test')};for(let i=0;i<4;i++){D.w=.1;frames(.1)}J.bk=b;rec('an error closes only the view',!!FG&&FG.bad===1&&/test/.test(scErr),{scErr});scErr='';let c=0;while(FG&&c++<900){if(!(FG.done>0)&&c%6===0)D.w=.1;BH.ts+=1000/60;frame(BH.ts)}
 rec('and the leggings are finished in the world',!FG&&worn(k)&&SAVE.mat.leather===32&&!scErr,{l:SAVE.mat.leather,scErr})}else{rec('an error closes only the view',false);FG=null}}
rec('no error anywhere',!errs().length,errs().slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
{const out={steps:BH.steps,data:BH.data,errors:errs()};window.__noCamp=1;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
})();
