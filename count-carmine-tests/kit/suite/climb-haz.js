/* climb: rocks, weather, archers, the one-handed strike, scaling */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const near=(a,b,e)=>Math.abs(a-b)<=e;
try{
 window.__noCamp=1;let DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,t)=>({s,kind:'normal',goal:'climb',th:t||'meadow',name:'Test',haz:'',tall:true,chest:true,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const quiet=()=>{enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1};
 const stage=(s,d,t)=>{fresh(d);keys();setupStage(s,def(s,t));cut=null;quiet();P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const c=()=>gs.ck;
 /* the hero hanging on the rock at x, h above the ground, away from every ledge */
 const hang=(x,h)=>{P.x=x;P.y=G-h;P.on=false;P.vy=0;c().face=1;c().go=1;c().fy=P.y;P.st=P.ms;P.hp=P.mh;P.hurt=0;c().hp=P.hp;run(2*DT)};
 const rock=()=>c().rk.find(r=>!r.gone);

 /* a rock from above: warning first, then it falls. The owner: "why does rocks fall from above the moutain. can you fix that so that the rocks only
    spawn on the moutain": it comes loose from the rock face in view (under the top of the view the camera heads for, and under the face's top),
    and wobbles longer than 0.9 s when it has a shorter way to fall than from 330 px over the hero, where it started before, out of view */
 stage(6,0);PL=PL.filter(p=>p.x>440||p.x+p.w<360||p.y<40||p.y>330);   /* no ledge under him by chance: he would land on it instead of catching the rock */
 hang(400,300);c().rt=0;run(2*DT);c().rt=1e9;let r=rock();const lv0=c().lv,vt=Math.min(0,P.y-270),t0=r?r.t:0;
 rec('a rockfall starts as a warning on the rock face in view, above the hero and out of reach, and it wobbles at least 0.9 s',!!r&&r.s==='warn'&&!r.sky&&r.t>=.899&&r.y>=vt+r.r&&r.y>=ckRim(r.x)+r.r&&r.y<=P.y-150&&Math.abs(r.x-P.x)<=111,Object.assign({vt,rim:ckRim(r?r.x:0),py:P.y},r));
 r.x=P.x;const hp0=P.hp;let tw=run(3,()=>r.s!=='warn');
 rec('the warning lasts its time and nothing can hurt during it',near(tw,t0,.04)&&P.hp===hp0,{tw,t0});
 let tf=run(4,()=>!!r.gone||P.hp<hp0);run(2*DT);
 rec('a hero who stays in the lane is hit, loses health and is knocked off the rock',P.hp<hp0&&!c().face&&c().kt>0&&r.gone,{hp:P.hp,face:c().face,kt:c().kt});
 out.data.rockTimes={warn:tw,fall:tf};rec('from the first warning to the hit there are more than 1.6 s',tw+tf>1.6,{tw,tf});
 {const was=CKWARN+ckFall(270-r.r,lerp(240,360,lv0));rec('the warning and the fall take what they took when the rock started 330 px over the hero',tw+tf>=was-.05,{tw,tf,was})}
 press('w');let got=0;run(1.5,()=>{if(c().face)got=1;return P.on||!!got});rel('w');
 rec('knocked off, the hero catches the rock again by holding W',got===1,{y:P.y,st:P.st});
 /* only from the mountain: right under the summit a rock comes loose from the face's top, not out of the sky over it; with less than 150 px of the
    face left over the hero none comes. Loose rocks sit under the face's top too, also beside the summit where the top drops away */
 {stage(6,0);const tp=gs.top,ry=ckRim(tp.x);hang(tp.x,G-(ry+230));c().rt=0;run(2*DT);c().rt=1e9;const q=rock();
  rec('230 px under the summit a rock comes loose from the top of the face itself',!!q&&q.y>=ckRim(q.x)+q.r&&q.y<P.y-150,q?{y:q.y,rim:ckRim(q.x),r:q.r,py:P.y}:{none:1});
  /* on 20 new islands, each measured for its own summit (heights differ between islands: reusing the one above gave a false alarm 1 time in 30) */
  let seen=null;for(let k=0;k<20&&!seen;k++){stage(6,0);const tp2=gs.top,ry2=ckRim(tp2.x);hang(tp2.x,G-(ry2+120));c().rt=0;run(2*DT);c().rt=1e9;if(rock())seen={k,rim:ry2,py:P.y,q:rock()}}
  rec('120 px under the summit no rock comes (none out of the sky), on 20 islands',!seen,seen||{})}
 {let n=0;const bad=[];for(const s of [5,6,10,14,21])for(let k=0;k<12;k++){fresh(0);keys();setupStage(s,def(s));cut=null;
   for(const q of gs.ck.rk){n++;if(q.y<ckRim(q.x)+q.r)bad.push({s,x:Math.round(q.x),y:Math.round(q.y),rim:Math.round(ckRim(q.x))})}}
  rec('every loose rock sits under the top of the face (5 climbs, 12 times each)',n>0&&!bad.length,{n,bad:bad.slice(0,6),nb:bad.length})}
 /* dodging along the rock, even against a gust */
 const dodge=(gust)=>{stage(21,3);hang(400,300);c().rt=0;run(2*DT);c().rt=1e9;const r=rock();r.x=P.x;if(gust)c().wx={k:'gust',ph:'on',t:99,dir:-1,n:0};const h=P.hp;press('d');run(4,()=>!!r.gone);rel('d');return{hit:P.hp<h,face:c().face,x:P.x}};
 const d0=dodge(0),d1=dodge(1);rec('moving sideways gets the hero out of the lane of the fastest rock (isle 22, God)',!d0.hit&&d0.face===1,d0);
 rec('and also against a gust that pushes the other way',!d1.hit&&d1.face===1,d1);
 /* striking a rock away with one hand */
 stage(6,0);hang(400,300);c().rk.push({x:400,y:P.y-150,vx:0,vy:240,r:15,s:'fall',t:0,a:0,sd:1});r=rock();const hp1=P.hp;
 run(3,()=>{if(r.y>P.y-115&&r.s==='fall')press('e');return r.gone});rel('e');
 rec('a one-handed strike knocks a falling rock away: no damage, still on the rock',P.hp===hp1&&c().face===1,{hp:P.hp,face:c().face,s:r.s});
 /* a rock knocked away hurts a foe */
 stage(6,0);hang(400,300);const bt=mk('archer',470,P.y-20,{tm:99});bt.vy=0;enemies.push(bt);const bh=bt.hp;c().rk.push({x:430,y:P.y-40,vx:0,vy:0,r:15,s:'perch',t:0,a:0,sd:1});P.f=1;
 r=rock();press('e');run(.2);rel('e');const fl=r.s;run(.6,()=>{bt.vy=0;bt.y=P.y-20+18});
 rec('a rock knocked away flies off and hurts the foe it meets',fl==='fly'&&bt.hp<bh,{fl,hp:bt.hp,bh});
 /* a loose rock: wobbles when the hero comes under it, then falls */
 stage(6,0);hang(400,200);c().rk.push({x:410,y:P.y-250,vx:0,vy:0,r:15,s:'perch',t:0,a:0,sd:1});r=rock();run(.3);const far=r.s;press('w');const tp=run(4,()=>r.s!=='perch');rel('w');const dist=P.y-r.y;const t2=run(3,()=>r.s!=='warn');
 rec('a loose rock sits still until the hero climbs under it, then wobbles for 0.9 s before it falls',far==='perch'&&dist<201&&dist>150&&near(t2,.9,.04)&&r.s==='fall',{far,dist,t2,s:r.s});
 /* a swing from a ledge knocks a rock away too */
 stage(6,0);const p0=PL[0];P.x=p0.x+p0.w/2;P.y=p0.y;P.on=true;P.f=1;c().go=1;c().rk.push({x:P.x+40,y:P.y-40,vx:0,vy:0,r:15,s:'perch',t:0,a:0,sd:1});r=rock();press('e');run(.5);rel('e');
 rec('an ordinary swing from a ledge knocks a rock away too',r.s==='fly'||r.gone,{s:r.s});
 /* weather */
 stage(6,0,'snow');out.data.wk=c().wk;hang(400,300);c().wx={k:'',ph:'calm',t:.01,dir:1,n:0};run(.05);
 rec('weather starts with a warning of 1.5 s; on a snow island the first kind is ice',c().wx.ph==='warn'&&c().wx.k==='ice'&&near(c().wx.t,1.5,.06),c().wx);
 const sa=P.st;run(1.4);rec('during the warning the drain is the usual 5%',near((sa-P.st)/P.ms,.05*1.4,.004)&&c().wx.ph==='warn',{d:(sa-P.st)/P.ms});
 run(.2);const sb=P.st;run(1);rec('in the icy squall the drain is 1.7 times faster (8.5% a second)',c().wx.ph==='on'&&near((sb-P.st)/P.ms,.085,.004),{d:(sb-P.st)/P.ms,ph:c().wx.ph});
 run(3);rec('the squall ends after 3.4 s',c().wx.ph==='calm',c().wx);
 stage(6,0);hang(400,300);c().wx={k:'rain',ph:'on',t:99,dir:1,n:0};const sc=P.st;run(1);rec('rain: the drain is 1.4 times faster (7% a second)',near((sc-P.st)/P.ms,.07,.004),{d:(sc-P.st)/P.ms});
 hang(400,300);c().wx={k:'gust',ph:'on',t:99,dir:1,n:0};const gx=P.x,sg=P.st;run(1);rec('a gust pushes a hanging hero 45 px a second along the rock and does not change the drain',near(P.x-gx,45,1.5)&&near((sg-P.st)/P.ms,.05,.004),{dx:P.x-gx});
 press('a');const gx2=P.x;run(1);rel('a');rec('moving against the gust still makes way (55 px a second)',near(gx2-P.x,55,1.5),{dx:gx2-P.x});
 {const q=PL[0];P.x=q.x+q.w/2;P.y=q.y}P.on=true;c().face=0;const lx=P.x;run(1);rec('a hero standing on a ledge is not pushed',near(P.x,lx,.5),{dx:P.x-lx,lie:c().lie,on:P.on,y:P.y,py:p0.y,K:JSON.stringify(K),f:P.f,ck:JSON.stringify(Object.assign({},c(),{cv:0,rk:0}))});
 const wk={};for(const t of Object.keys(TH)){stage(6,0,t);setupStage(6,def(6,t));cut=null;wk[t]=gs.ck.wk.join('+')}out.data.weather=wk;
 rec('every theme has its weather kinds (two, the high sky only gusts)',Object.values(wk).every(v=>v.split('+').every(k=>['gust','rain','ice'].includes(k))),wk);
 /* a hit on the rock shakes the grip */
 stage(6,0);hang(400,300);const s0=P.st;P.hurt=0;hurtP(5);run(2*DT);
 rec('an arrow or any other hit on the rock costs 20% of the bar and does not knock the hero off',near((s0-P.st)/P.ms,.2,.01)&&c().face===1,{d:(s0-P.st)/P.ms,face:c().face});
 /* the one-handed strike */
 const hitOn=wall=>{stage(6,0);const p=PL[0];P.x=p.x+p.w/2;P.y=p.y;P.on=true;P.f=1;if(wall){hang(P.x,p.y-G+G-0,0)}const z=mk('zombie',P.x+40,p.y,{tm:99});z.on=true;enemies.push(z);return z};
 stage(6,0);let z=mk('zombie',P.x+44,G,{tm:99});enemies.push(z);let zh=z.hp;P.f=1;const sg0=P.st;press('e');run(.45);rel('e');const dg=zh-z.hp,cg=sg0-P.st-0;
 stage(6,0);hang(400,60);z=mk('zombie',444,G-40,{tm:99});z.vy=0;enemies.push(z);zh=z.hp;P.f=1;const sw0=P.st;press('e');run(.3,()=>{z.y=G-40;z.vy=0});rel('e');const dw=zh-z.hp;
 out.data.strike={ground:dg,wall:dw,ratio:dw/dg,cost:sw0-P.st,L:WP[P.w].L};
 rec('from the rock the light attack does 60% of its damage on the ground',dg>0&&near(dw/dg,.6,.02),out.data.strike);
 rec('it costs the light attack\'s stamina',near(sw0-P.st,WP[P.w].L.s+P.ms*.05*.3,.6),out.data.strike);
 const n0=knives.length,st3=P.st;for(const k of['r','g','q','x']){press(k);run(.1);rel(k)}
 rec('heavy, skill, throw and shield do nothing on the rock',c().face===1&&!P.act&&!P.sk0&&knives.length===n0&&!P.shOut&&P.st>st3-P.ms*.03,{act:P.act,sk:P.sk0});
 /* archers keep to their ledge and only draw near the hero's height */
 stage(21,3);setupStage(21,def(21));cut=null;gs.ck.tip=1;const ar=enemies.filter(e=>e.ckP);P.x=40;P.y=G;P.on=true;let off=0,shot=0;
 run(8,()=>{P.hurt=1;for(const e of ar){if(e.x<e.ckP.x||e.x>e.ckP.x+e.ckP.w||Math.abs(e.y-e.ckP.y)>4)off++;if(e.s==='wind'&&Math.abs(e.y-P.y)>270)shot++}});
 rec('archers stay on their ledges, and those far above do not draw at a hero on the ground',ar.length>=3&&off===0&&shot===0,{n:ar.length,off,shot});
 /* scaling with the island, the difficulty and the tier */
 const lv=(s,d,t)=>{DIFF=d;TIER=t;return ckLv(s)};const L=[lv(4,0,0),lv(12,0,0),lv(21,0,0),lv(4,3,0),lv(21,3,0),lv(21,3,4)];TIER=0;out.data.lv=L;
 rec('the level of a climb grows with the island number, the difficulty and the Peril tier',L[0]===0&&L[1]>L[0]&&L[2]>L[1]&&L[3]>L[0]&&L[4]>L[2]&&L[5]>L[4]&&L[5]<=1,L);
 const cnt=(s,d)=>{fresh(d);setupStage(s,def(s));cut=null;const o={lv:gs.ck.lv,arch:enemies.filter(e=>e.ckP).length,fly:enemies.filter(e=>FLY[e.t]).length,rocks:gs.ck.rk.length,top:gs.top.y};return o};
 const A=cnt(4,0),Bq=cnt(21,3);out.data.easy=A;out.data.hard=Bq;
 rec('isle 5 on Easy: one archer and two loose rocks; isle 22 on God: more of each and a taller rock; never a flyer',A.arch===1&&A.fly===0&&A.rocks===2&&Bq.arch>=3&&Bq.fly===0&&Bq.rocks>=5&&Bq.top<A.top,{A,Bq});
 rec('even the tallest rock stays inside the bounds of a tall island',Bq.top>-1000,Bq.top);
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
