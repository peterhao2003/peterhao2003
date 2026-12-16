/* axe-fin t_ax: the axe's finisher FIN[2] "Cleave". Every mini boss and the Count, the hero on either side; Enter and noScene() at many moments
   (the end state must equal the one with scenes off); Enter pressed during the blow's hit-stop with the real frame() loop; odd places (boss in the air,
   on a platform, by a wall, hero in the air or far away); caps (particles, streaks, zoom); every sound played has a recipe and plays once per event. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;
 const DT=1/120,DM=4.2,DC=4.9,TI=2.02,TIC=2.27;
 let heard={};const sf0=sfx;sfx=function(n,o){heard[n]=(heard[n]||0)+1;return sf0(n,o)};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const MT=['warlord','archmage','golem','necro','duelist','champion'];
 const arm=()=>{SAVE.wf[2]=1;P.w=2;stats()};
 const mini=(t,bx,hx)=>{fresh(0);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;gs.ev=null;const o=enemies.find(e=>e.mini);
  o.x=bx||500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;o.esh=0;eshots=[];zones=[];P.x=hx||440;P.y=G;P.on=true;P.vy=0;P.f=P.x<o.x?1:-1;arm();return o};
 const castle=(bx,hx)=>{fresh(2);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=bx||560;B.y=G-34;B.ph=3;B.guard=0;P.x=hx||480;P.y=G;P.on=true;P.f=P.x<B.x?1:-1;arm();return B};
 let draws=0,mx={pt:0,st:0,z:0,gh:0};
 const tick=()=>{step(DT);if(SCN){mx.pt=Math.max(mx.pt,SCN.c.pt.length);mx.st=Math.max(mx.st,streaks.length);mx.z=Math.max(mx.z,SCN.zs);if(++draws%4===0){T+=DT*4;draw()}}};
 /* plays the scene started by a kill: act(t) may press Enter or turn scenes off; returns the time it ran and whether the boss stayed put */
 const play=(o,act,tmax)=>{let t=0,dur=0,ended=0,still=1;const x0=o.x,y0=o.y,st=!!SCN;
  while(t<tmax){if(SCN){if(o.x!==x0||o.y!==y0)still=0;if(act)act(dur);dur+=DT}tick();t+=DT;if(K.enter)rel('enter');if(st&&!SCN&&!ended)ended=t}
  window.__noCamp=1;return{st,dur,ended,still}};
 const kill=o=>{o.hp=1;window.__noCamp=0;heard={};hurtFoe(o,999,'H')};
 const onFloor=()=>P.x>=30&&P.x<=WW-30&&scFloor(P.x,P.y-2)===P.y;
 const clean=()=>PZ===null&&SCN===null&&!scErr;
 const dg=o=>JSON.stringify({mode,ch:chests.length,cx:chests.map(c=>Math.round(c.x)),msg:msg.t,alive:enemies.filter(e=>!e.dead).length,kills:ST.kills,dead:!!o.dead,cleared,inv:o.inv||0});
 /* 1. every mini boss, hero on the left and on the right: plays to its end */
 const ref={};
 for(const t of MT){const o=mini(t);o.hp=1;hurtFoe(o,999,'H');let k=0;while(k++<360)tick();ref[t]=dg(o)}   /* scenes off: the old outcome */
 for(const t of MT)for(const side of [-1,1]){const o=mini(t,500,500+side*70);kill(o);const r=play(o,null,8);
  const snd=Object.keys(heard).filter(n=>/^fin_/.test(n)),bad=snd.filter(n=>!(SFX[n]&&Array.isArray(SFX[n].L))),many=snd.filter(n=>heard[n]>(n==='fin_axe_step'?3:1));
  rec(t+' hero '+(side<0?'left':'right')+': the axe finisher starts at 0 health and ends by itself in '+DM+' s',r.st&&Math.abs(r.dur-DM)<.03,r);
  rec(t+' '+side+': end state as with scenes off, hero on a floor inside the hall facing the boss, nothing left behind',dg(o)===ref[t]&&onFloor()&&P.f===(o.x>P.x?1:-1)&&clean()&&r.still,{d:dg(o),ref:ref[t],x:P.x,y:P.y,f:P.f,scErr});
  rec(t+' '+side+': every sound has a recipe and plays once per event ('+snd.length+' names)',snd.length>=14&&!bad.length&&!many.length&&heard.fin_axe_cleave===1,{bad,many,heard})}
 rec('caps: at most 160 scene particles, 40 streaks, zoom under 1.6',mx.pt<=160&&mx.st<=40&&mx.z<1.6,mx);
 /* 2. Enter and noScene() at many moments: skipped at once, the old outcome */
 const MOM=[.05,.6,1.2,1.7,TI-.03,TI+.01,2.4,2.9,3.2,3.6,4.1];
 for(const t of ['warlord','golem','duelist'])for(const m of ['enter','nos'])for(const at of MOM){const o=mini(t);kill(o);let fired=-1;
  const r=play(o,d=>{if(fired<0&&d>=at){fired=d;if(m==='enter')press('enter');else window.__noCamp=1}},6);
  rec(t+' '+m+' at '+at+' s: skipped at once, old outcome, nothing left behind',r.st&&r.dur-fired<=DT*1.5&&dg(o)===ref[t]&&clean()&&onFloor(),{fired,r,d:dg(o),ref:ref[t],x:P.x,y:P.y,scErr})}
 /* 3. Count Carmine: plays (the win comes, he is not drawn again), Enter and noScene() at moments (the win comes, he is drawn again until it) */
 for(const side of [-1,1]){const b=castle(560,560+side*80);kill(b);let t=0,dur=0;const x0=B.x,y0=B.y;let still=1;
  while(mode!=='win'&&t<14){if(SCN){dur+=DT;if(B.x!==x0||B.y!==y0)still=0}tick();t+=DT}window.__noCamp=1;
  rec('count hero '+(side<0?'left':'right')+': plays '+DC+' s, the win comes, the Count never moved, nothing left behind',Math.abs(dur-DC)<.03&&mode==='win'&&still&&clean(),{dur,mode,still,scErr});
  const snd=Object.keys(heard).filter(n=>/^fin_/.test(n)),bad=snd.filter(n=>!SFX[n]);rec('count '+side+': every sound has a recipe ('+snd.length+')',snd.length>=16&&!bad.length&&heard.fin_count_bats===1,{bad,heard})}
 for(const m of ['enter','nos'])for(const at of [.05,1.3,TIC+.01,3,3.7,4.7]){const b=castle();kill(b);let t=0,dur=0,fired=-1,gone=-1;
  while(mode!=='win'&&t<14){if(SCN){if(fired<0&&dur>=at){fired=dur;if(m==='enter')press('enter');else window.__noCamp=1}dur+=DT}tick();t+=DT;if(K.enter)rel('enter');if(fired>=0&&gone<0&&!SCN)gone=B?B.scGone:-2}
  window.__noCamp=1;rec('count '+m+' at '+at+' s: skipped at once, the win comes, he is drawn again until it',dur-fired<=DT*1.5&&mode==='win'&&gone===0&&clean(),{fired,dur,mode,gone,scErr})}
 /* 4. the real frame loop: Enter pressed during the blow's hit-stop still skips the scene */
 for(const t of ['warlord','count']){const o=t==='count'?castle():mini(t);o.hp=1;window.__noCamp=0;let ts=1e6,n=0,hs=0,fired=-1,after=-1;hst=0;hurtFoe(o,999,'H');
  while(n<600){ts+=1000/60;frame(ts);n++;if(SCN&&hst>0&&SCN.t>2&&fired<0){fired=n;hs=hst;press('enter')}if(K.enter&&fired>=0&&n>fired+1)rel('enter');if(fired>=0&&after<0&&!SCN)after=n;if(after>=0&&n>after+5)break}
  window.__noCamp=1;rec(t+': Enter pressed during the hit-stop ('+hs.toFixed(2)+' s left) skips the scene within 0.2 s',fired>0&&after>0&&(after-fired)/60<=.2&&PZ===null&&!scErr,{fired,after,hs,scErr})}
 /* 5. odd places */
 const odd=[['golem in the air',()=>{const o=mini('golem');o.y=G-90;return o}],['warlord in the air',()=>{const o=mini('warlord');o.y=G-60;return o}],
  ['duelist by the left wall',()=>mini('duelist',40,20)],['necro by the left wall, hero beyond it',()=>mini('necro',60,150)],['champion by the right wall',()=>mini('champion',WW-40,WW-20)],
  ['archmage facing away',()=>{const o=mini('archmage');o.f=-o.f;return o}],['warlord, hero far away',()=>mini('warlord',800,200)],
  ['warlord, hero in the air',()=>{const o=mini('warlord');P.y=G-80;P.on=false;return o}],
  ['warlord on the middle platform',()=>{const o=mini('warlord',500,380);o.y=210;return o}],['golem on the middle platform',()=>{const o=mini('golem',500,640);o.y=210;return o}],
  ['duelist on a side platform',()=>{const o=mini('duelist',200,420);o.y=285;return o}],['champion on a side platform by the wall',()=>{const o=mini('champion',800,620);o.y=285;return o}]];
 for(const [nm,fn] of odd){const o=fn();kill(o);const r=play(o,null,8);
  rec('odd: '+nm+': plays to its end, hero on a floor inside the hall, chest dropped, nothing left behind',r.st&&r.ended>0&&Math.abs(r.dur-DM)<.03&&onFloor()&&o.dead&&chests.length===1&&clean()&&r.still,{r,x:P.x,y:P.y,ox:o.x,oy:o.y,dead:o.dead,ch:chests.length,scErr})}
 for(const [nm,bx,by] of [['high up by the right wall',WW-50,G-160],['by the left wall',40,G-34],['low',400,G-20]]){const b=castle(bx,bx<400?bx+60:bx-60);B.y=by;kill(b);let t=0;while(mode!=='win'&&t<14){tick();t+=DT}window.__noCamp=1;
  rec('odd count '+nm+': plays, the win comes, nothing left behind',mode==='win'&&clean(),{mode,scErr,x:P.x})}
 out.data.draws=draws;out.data.mx=mx;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
