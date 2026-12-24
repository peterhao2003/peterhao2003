/* The owner: "when your climbing mountain your held weapon should not disapear but will be held in some way".
   On a climb's rock face the weapon in hand is slung on the back or sheathed at the hip (ckPose says hnSt/fcSt, drawP stows it), in every pose the
   rock gives the hero: hanging, tired, pulling up, falling, lying and dead. It is drawn once, never twice: in the hand while it swings from the
   rock. A weapon that is away is not on the back: a thrown trident, a thrown Storm's Rage; of two daggers only those still carried are sheathed.
   (The two daggers are two single pieces since 2026-12-24, each in a place of its own at the belt, as in the hands: n 2, one blade each.)
   With a second weapon carried both are on the hero, and two long ones that share a place on the back (spear, axe, trident, Storm's Rage) lie crossed.
   Which weapon the hero is drawn with: weapon2's 4th argument, counted only inside drawP (the weapon bar draws icons with it too) */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const w20=weapon2,dp0=drawP;let inP=0,seen=null;
try{
 window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;window.__srOn=1;const DT=1/120,WN=['sword','spear','axe','bow','daggers','rapier','trident',"Storm's Rage"];
 weapon2=function(){if(inP&&seen){const m=g.getTransform();seen.push([arguments[3],arguments[5],Math.atan2(m.b,m.a)])}return w20.apply(this,arguments)};
 drawP=function(){inP++;try{return dp0.apply(this,arguments)}finally{inP--}};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const stage=(w,prep)=>{localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;for(const q of [0,1,2,3,4,5,6,7])SAVE.wf[q]=1;SAVE.wl=[w];if(prep)prep();readRun(1);save();startPlay();cut=null;keys();
  setupStage(6,{s:6,kind:'normal',goal:'climb',th:'meadow',name:'Test',haz:'',tall:true,chest:false,forge:false});cut=null;
  enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1;P.w=w;stats();P.srX=null;P.srGs=gs;P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.hp=P.mh;P.st=P.ms;run(.2)};
 const c=()=>gs.ck,grab=()=>{press('w');run(.25);rel('w')};
 /* one picture of the game: how often weapon w is drawn on the hero, and the pose the rock gives */
 const look=w=>{seen=[];fade=0;draw();const L=seen;seen=null;const z=ckPose();return{n:L.filter(q=>q[0]===w).length,dg:L.filter(q=>q[0]===w).map(q=>q[1]),all:L.map(q=>[q[0],+q[2].toFixed(2)]),pose:z?{nw:z.nw?1:0,st:z.hnSt?1:0,hip:z.fcSt?1:0}:null}};
 const one=(w,r)=>w===4?r.n===2&&r.dg.every(k=>k===1):r.n===1;
 const R={},bad={ground:[],hang:[],tired:[],up:[],fall:[],lie:[],dead:[],swing:[]};
 for(const w of [0,1,2,3,4,5,6,7]){const r=R[WN[w]]={};stage(w);
  r.ground=look(w);if(!(r.ground.n===(w===4?2:1)&&!r.ground.pose))bad.ground.push(WN[w]);   /* the daggers: one in each hand */
  grab();r.face=c().face;r.hang=look(w);if(!(c().face===1&&one(w,r.hang)&&r.hang.pose&&r.hang.pose.nw&&r.hang.pose.st))bad.hang.push(WN[w]);
  const st0=P.st;P.st=P.ms*.1;r.tired=look(w);P.st=st0;if(!one(w,r.tired))bad.tired.push(WN[w]);
  /* the poses the rock gives next, each set by hand on the same hero */
  const k0=Object.assign({},c()),on0=P.on,y0=P.y;
  c().man=.2;r.up=look(w);Object.assign(c(),k0);if(!(one(w,r.up)&&r.up.pose&&r.up.pose.st))bad.up.push(WN[w]);
  c().face=0;c().air=1;c().fy=P.y-60;P.on=false;r.fall=look(w);Object.assign(c(),k0);P.on=on0;if(!(one(w,r.fall)&&r.fall.pose&&r.fall.pose.st))bad.fall.push(WN[w]);
  c().lie=.5;c().lt=1;c().big=0;r.lie=look(w);c().big=1;r.lie2=look(w);Object.assign(c(),k0);if(!(one(w,r.lie)&&one(w,r.lie2)))bad.lie.push(WN[w]);
  c().dead=1;r.dead=look(w);Object.assign(c(),k0);if(!one(w,r.dead))bad.dead.push(WN[w]);
  /* a swing from the rock: in the hand, and not on the back as well */
  c().at=.2;r.swing=look(w);Object.assign(c(),k0);if(!(one(w,r.swing)&&r.swing.pose&&!r.swing.pose.nw&&!r.swing.pose.st))bad.swing.push(WN[w])}
 out.data.poses=R;
 rec('on the ground every weapon is in the hand, drawn once, a dagger in each hand (the test sees what it should)',!bad.ground.length,bad.ground);
 rec('hanging on the rock, every one of the eight weapons is drawn once, stowed (the pose says so)',!bad.hang.length,{bad:bad.hang,R});
 rec('and so it is with the arms tired',!bad.tired.length,bad.tired);
 rec('pulling up onto a ledge',!bad.up.length,bad.up);
 rec('falling off the rock',!bad.fall.length,bad.fall);
 rec('lying after a fall, a short one and a long one',!bad.lie.length,bad.lie);
 rec('and dead at its foot',!bad.dead.length,bad.dead);
 rec('a swing from the rock shows the weapon once, in the hand, not on the back as well',!bad.swing.length,bad.swing);
 /* a second weapon carried: each of the two is on the hero once; two long ones lie crossed (their angles apart), also facing left */
 const turn=(a,b)=>{let d=Math.abs(a-b)%TAU;return d>PI?TAU-d:d},PR={},badP=[];
 for(const [w,o,x] of [[1,2,1],[2,6,1],[6,7,1],[7,2,1],[1,6,1],[0,1,0],[3,0,0],[4,5,0],[5,2,0]])for(const f of [1,-1]){stage(w,()=>{SAVE.wl=[w,o]});grab();P.f=f;const r=look(w),a=r.all.filter(q=>q[0]===w),b=r.all.filter(q=>q[0]===o);
  const na=w===4?2:1,d=a.length===na&&b.length===1?turn(a[0][1],b[0][1]):-1;PR[WN[w]+' + '+WN[o]+(f<0?', left':'')]={a:a.length,b:b.length,d:+d.toFixed(2)};
  if(!(c().face===1&&a.length===na&&b.length===1&&(!x||d>.5)))badP.push(WN[w]+' + '+WN[o]+(f<0?', left':''))}
 out.data.pairs=PR;
 rec('with a second weapon carried each of the two is drawn once on the rock, and two long ones that share a place on the back lie crossed, facing either way',!badP.length,{bad:badP,PR});
 /* what is away is not on the back */
 stage(6);press('q');step(DT);rel('q');run(.8,()=>!!P.trO);const tOut=!!P.trO;grab();const t1=look(6),tf=c().face;run(4,()=>!P.trO);const t2=look(6);
 rec('a thrown trident is not on the back while it is away, and is there again once it is home',tOut&&tf===1&&t1.n===0&&!P.trO&&c().face===1&&t2.n===1,{tOut,tf,t1,t2,out:!!P.trO});
 stage(7);press('q');step(DT);rel('q');run(1.2,()=>!!P.srX);const aOut=!!P.srX;grab();const a1=look(7);
 rec("a thrown Storm's Rage is not on the back",aOut&&c().face===1&&a1.n===0,{aOut,face:c().face,a1});
 stage(4);P.dg=2;grab();const d2=look(4);P.dg=1;const d1=look(4);P.dg=2;
 rec('of the daggers only those still carried are sheathed',one(4,d2)&&d1.n===1&&d1.dg[0]===1,{d2,d1});
 /* away from a climb nothing changes: no pose from the rock */
 localStorage.clear();readSave(1);cleanSave();SAVE.oq|=4;readRun(1);save();startPlay();cut=null;keys();setupStage(1);cut=null;enemies=[];run(.2);
 rec('on an island that is no climb the rock gives no pose',ckPose()===null,{});
}catch(e){rec('threw',false,String(e&&e.stack||e))}finally{weapon2=w20;drawP=dp0}
finish()})();
