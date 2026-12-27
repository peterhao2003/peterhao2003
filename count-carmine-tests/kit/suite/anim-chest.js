(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6])SAVE.wf[k]=1;startPlay();cut=null;
const SF=[2.9,-38.6],SB=[-3.9,-38.9],dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const go=(w,item,dx)=>{window.__noCamp=1;SAVE.wl=[w,w===0?1:0];setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[mk('zombie',60,G,{tm:999})];P.w=w;stats();
 chests=[{x:500,y:G,vy:0,open:0,item}];P.x=500+(dx===undefined?-40:dx);P.y=G;P.on=true;P.vy=0;P.f=1;P.hurt=0;for(const k in D)D[k]=0;for(const k in K)K[k]=0;step(1/120);window.__noCamp=0};
const run=(s,each)=>{let t=0;while(t<s-1e-9){if(each)each(t);step(1/120);T+=1/120;t+=1/120}};
/* scenes off: at once, as always */
go(0,'sh:lng');window.__noCamp=1;const c0=ST.chests;D.e=.1;step(1/120);rec('scenes off: the chest opens in the same step and gives its shield',chests[0].open>0&&ST.chests===c0+1&&SAVE.shs.lng===1&&!P.hnCh,{o:chests[0].open});
/* scenes on */
const pk=Object.keys(PK).find(k=>k!=='vamp'&&!SAVE.perks.includes(k));
go(0,pk);const c1=ST.chests;D.e=.1;step(1/120);rec('E starts the opening: hands busy, chest still shut, nothing given yet',!!P.hnCh&&!chests[0].open&&ST.chests===c1&&!SAVE.perks.includes(pk));
let mx=0,mxB=0,moved=0,acted=0,tGive=-1,tEnd=-1,t=0;const x0=P.x;
run(1.2,tt=>{K.d=1;D.w=.1;D.r=.1;D.c=.1;D.q=.1;K.f=1;if(tGive<0&&chests[0].open)tGive=tt;if(tEnd<0&&!P.hnCh)tEnd=tt;
 if(P.hnCh){const z=hnPose();if(z){mx=Math.max(mx,dist(z.hand,SF));mxB=Math.max(mxB,dist(z.back,SB))}if(P.act||P.blk||P.dash>0||!P.on||knives.length)acted=1;moved=Math.max(moved,Math.abs(P.x-x0))}});
for(const k in K)K[k]=0;
rec('gives at 0.34 s; whoever presses a key then is free at once and does not wait for the lid (since 2.5.0, ky)',Math.abs(tGive-.34)<.03&&tEnd>=tGive&&tEnd<tGive+.03,{tGive,tEnd});
rec('the hero cannot move away, jump, attack, block, dash or throw before he has it',!acted&&moved<12,{acted,moved});
rec('same reward as before: the perk, once',ST.chests===c1+1&&SAVE.perks.filter(k=>k===pk).length===1);
rec('arms keep their length ('+mx.toFixed(1)+', '+mxB.toFixed(1)+')',mx<=16.6&&mxB<=16.6&&mx>5);
rec('free again afterwards',!P.hnCh&&P.x>x0+30,{x:P.x,x0});
{go(0,'');D.e=.1;let e1=-1;run(1.2,tt=>{if(e1<0&&tt>.05&&!P.hnCh)e1=tt});rec('nobody presses anything: it ends at 0.9 s',Math.abs(e1-.9)<.03,{e1})}
/* a blow before the lid is up: shut again, nothing given, can be opened again */
go(1,'');const c2=ST.chests,sp0=P.sp;D.e=.1;run(.15);rec('opening started',!!P.hnCh);P.hurt=0;qfSafeOn&&0;hurtP(5);run(.05);
rec('a blow ends it: chest shut, nothing given, lid down',!P.hnCh&&!chests[0].open&&ST.chests===c2&&hnLid(chests[0])===0,{h:P.hnCh,o:chests[0].open,hp:P.hp,mh:P.mh});
P.hurt=0;run(.3);D.e=.1;run(1.1);rec('it can be opened again and then gives its skill points',chests[0].open>0&&ST.chests===c2+1&&P.sp>sp0,{sp:P.sp,sp0});
/* a blow after the lid is up: the reward stays given once */
go(0,'');const c3=ST.chests;D.e=.1;run(.5);P.hurt=0;hurtP(5);run(.6);rec('a blow after the lid is up: given once, hero free',ST.chests===c3+1&&!P.hnCh&&chests[0].open>0);
/* Enter finishes at once */
go(0,'');const c4=ST.chests;D.e=.1;run(.1);D.enter=.1;run(.02);rec('Enter finishes the opening at once',ST.chests===c4+1&&!P.hnCh&&chests[0].open>0);
/* in the air: at once as before */
go(0,'');const c5=ST.chests;P.y=G-30;P.on=false;P.vy=0;D.e=.1;step(1/120);rec('in the air the chest opens at once',ST.chests===c5+1&&!P.hnCh);
/* from the right side and with every weapon: runs through, hero faces the chest */
for(const w of [0,1,2,3,4,5,6])for(const dx of [38,-38]){go(w,'',dx);D.e=.1;step(1/120);const f=P.f;K.e=1;K.r=1;let bad=0,far=0;run(1,tt=>{if(P.hnCh&&P.act)bad=1;if(P.hnCh&&tt>.24&&tt<.37){const z=hnPose(),lp=hnLidPt(chests[0],30),c=Math.cos(z.lean),s=Math.sin(z.lean),hy=z.hand[1]+hnHip(z.legs),wx=P.x+z.x+P.f*(c*z.hand[0]-s*hy),wy=P.y+z.y+s*z.hand[0]+c*hy;far=Math.max(far,Math.hypot(wx-lp[0],wy-lp[1]))}});if(dx<0){K.e=0;K.r=0;rec(WP[w].n+': from the left the hands are on the lid (off by '+far.toFixed(1)+')',P.f===1&&far<4&&chests[0].hnM===1,{far});continue}rec(WP[w].n+': from the right the hands are on the lid (off by '+far.toFixed(1)+')',far<4,{far});K.e=0;K.r=0;rec(WP[w].n+': opens from the right, faces it, no attack starts while the key is held',f===-1&&chests[0].open>0&&!bad&&chests[0].hnM===0,{f,bad})}
/* other keys while the hands are busy: no skill, no shield throw; weapon keys and Tab do no harm and the chest still gives once */
SAVE.shs.thr=1;SAVE.she='thr';go(0,'');const c6=ST.chests;D.e=.1;run(.05);let sk=0;run(.3,()=>{D.g=.1;D.x=.1;D['2']=.1;if(P.sk0||P.shOut)sk=1});run(.9);rec('G, X and the weapon keys during the opening: no skill, no shield throw, chest given once, hero free',!sk&&ST.chests===c6+1&&!P.hnCh&&chests[0].open>0,{sk,w:P.w});SAVE.she='';
/* stun ends it; a new island in the middle leaves nothing behind */
go(0,'');D.e=.1;run(.1);P.stun=.5;run(.02);rec('a stun ends it',!P.hnCh&&!chests[0].open);
go(0,'');D.e=.1;run(.1);window.__noCamp=1;setupStage(6);cut=null;run(.1);rec('a new island: no pose left, game goes on',hnPose()===null&&!P.hnCh&&isFinite(P.x),{h:!!P.hnCh});
/* the checkpoint of a cleared island still lists a chest that is being opened but not yet given */
go(0,'sh:std');enemies=[];cleared=true;exit=true;D.e=.1;run(.1);saveRun();rec('a chest not yet given is still in the checkpoint',RUN&&RUN.ch&&RUN.ch.length===1,{ch:RUN&&RUN.ch});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
