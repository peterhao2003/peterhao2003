/* a second chest halfway up every climb (the owner, 2026-12-25: "also can you put a chest on every climb the mountain?"; ckChest). Every climb island of a run and climbs made by hand on other islands and themes:
   two chests, one on the summit, one on a ledge about halfway that stands still, does not crumble, is no bouncy one and has no archer; it stays there, it opens with the real key, it is not doubled by a death on
   the climb and it comes back from a save. The build before (live140) has one chest: it fails the first check and every "two chests" check */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;const DT=1/120;
 rec('this build puts a second chest on the climb (ckChest)',typeof ckChest==='function','no ckChest: the build before the update');
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const kev=(t,k)=>document.body.dispatchEvent(new KeyboardEvent(t,{key:k,bubbles:true,cancelable:true}));
 let ts=1e6;const frames=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;ts+=1000/60;frame(ts);t+=1/60}};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null;fade=0;keys()};
 const def=(s,t,kind)=>({s,kind:kind||'normal',goal:'climb',th:t||'meadow',name:'Test',haz:'',tall:true,chest:true,forge:false});
 const run=(sec,each)=>{let t=0;while(t<sec-1e-9){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const quiet=()=>{enemies=[];eshots=[];zones=[];gs.ck.rk=[];gs.ck.rt=1e9;gs.ck.wx=null;gs.ck.tip=1};
 /* what stands on a climb just set up: the summit chest, the others, and for each other one its ledge */
 const look=()=>{const top=gs.top.y,sum=chests.filter(c=>Math.abs(c.y-top)<1),mid=chests.filter(c=>Math.abs(c.y-top)>=1).map(c=>{const p=PL.find(q=>Math.abs(q.y-c.y)<1&&c.x>q.x&&c.x<q.x+q.w);
   return{c,p,x:c.x,y:c.y,h:(G-c.y)/(G-top),edge:p?Math.min(c.x-p.x,p.x+p.w-c.x):-1,still:p?!p.cr&&!p.mvx&&!p.bo:false,archer:p?enemies.some(o=>o.ckP===p||(!o.dead&&Math.abs(o.y-p.y)<2&&o.x>p.x&&o.x<p.x+p.w)):false,item:c.item}});return{n:chests.length,sum:sum.length,mid}};
 /* ---- 1. every climb island a run can offer, 4 runs of each difficulty, and climbs by hand on the islands 2 to 21 in six themes ---- */
 {const bad=[],hs=[],far=[];let n=0,items=0;
  /* is a ledge free in the middle band? (worked out here, not by the game: still, no archer, not the summit) */
  const freeMid=()=>PL.some(p=>{const h=(G-p.y)/(G-gs.top.y);return h>.25&&h<.75&&!p.cr&&!p.mvx&&!p.bo&&p.w>=54&&!enemies.some(o=>o.ckP===p)});
  const judge=(tag)=>{const L=look(),m=L.mid[0],fm=freeMid();n++;if(m)hs.push(m.h);if(m&&m.item)items++;if(m&&!(m.h>.25&&m.h<.75))far.push({tag,h:+m.h.toFixed(2),archers:enemies.filter(o=>o.ckP).length});
    if(!(L.n===2&&L.sum===1&&L.mid.length===1&&m.p&&m.still&&(!m.archer||!fm)&&m.edge>=14&&m.h>.25&&m.h<.75&&m.p.w>=54))bad.push({tag,n:L.n,sum:L.sum,mid:L.mid.map(q=>({x:Math.round(q.x),y:q.y,h:+q.h.toFixed(2),edge:Math.round(q.edge),still:q.still,archer:q.archer,ledge:!!q.p}))})};
  let found=0;for(let d=0;d<4;d++)for(let k=0;k<4;k++){fresh(d);for(let s=1;s<NS;s++)for(const o of routeOpts(s))if(o.goal==='climb'){found++;setupStage(s,o);cut=null;judge('run d'+d+' island '+(s+1)+' '+o.th)}}
  const TH6=Object.keys(TH).filter(k=>!/^oq/.test(k)).slice(0,6);fresh(1);for(let s=1;s<=21;s+=2)for(const t of TH6)for(const kind of ['normal','elite']){setupStage(s,def(s,t,kind));cut=null;judge('hand island '+(s+1)+' '+t+' '+kind)}
  out.data.far=far.slice(0,12);out.data.climbs={n,farN:far.length,fromRoutes:found,lowest:Math.min(...hs),highest:Math.max(...hs),withItem:items,themes:TH6};
  rec(n+' climbs ('+found+' as the runs offer them on Easy to God, the rest by hand on the islands 2 to 22 in the themes '+TH6.join(', ')+', normal and elite): each has exactly two chests, one on the summit and one on a ledge that stands still, with at least 14 px of ledge on both sides, between a quarter and three quarters of the way up; no archer stands there wherever a ledge is free in the middle',found>=4&&n>=100&&!bad.length,bad.slice(0,5));
  rec('on every climb a run offered by itself the second chest is in the middle half of the way',!far.some(q=>/^run/.test(q.tag)),far.filter(q=>/^run/.test(q.tag)).slice(0,5))}
 /* ---- 2. it stays where it is, and the hero opens it with the real key ---- */
 {fresh(0);setupStage(6,def(6));cut=null;arrived();quiet();const L=look(),m=L.mid[0]||{c:chests[0],p:PL[2],y:0,x:0};let moved=0;run(6,()=>{quiet();if(Math.abs(m.c.y-m.y)>.5||Math.abs(m.c.x-m.x)>.5)moved++});
  rec('six seconds later the second chest still stands on its ledge, shut',L.n===2&&!moved&&!m.c.open&&Math.abs(m.c.y-m.p.y)<.5,{moved,y:m.c.y,ledge:m.p.y,open:m.c.open});
  const ch0=ST.chests,sp0=P.sp+SAVE.perks.length*100+SAVE.relics.length*100+Object.keys(SAVE.shs).filter(k=>SAVE.shs[k]).length*100;
  P.x=m.c.x-(m.c.x-m.p.x>30?22:-22);P.y=m.p.y;P.on=true;P.vy=0;P.f=m.c.x>P.x?1:-1;gs.ck.face=0;gs.ck.air=0;gs.ck.fy=P.y;frames(.2,quiet);
  const stood=Math.abs(P.y-m.p.y)<3;kev('keydown','e');frames(.1,quiet);kev('keyup','e');frames(.8,quiet);
  const sp1=P.sp+SAVE.perks.length*100+SAVE.relics.length*100+Object.keys(SAVE.shs).filter(k=>SAVE.shs[k]).length*100;
  rec('the hero stands on that ledge beside it and presses the attack key: it opens, counts as a chest opened and gives its prize; the summit chest is still shut',stood&&m.c.open>0&&ST.chests===ch0+1&&sp1>sp0&&chests.filter(c=>!c.open).length===1,{stood,open:m.c.open,ch0,ch:ST.chests,sp0,sp1});
  /* ---- 3. a death on the climb: back at the foot, no third chest, the opened one stays open ---- */
  P.hurt=0;P.hp=1;hurtP(50);run(.2);
  rec('a death on the climb sets it up again with the same two chests: no third one, the opened one stays open',mode==='play'&&gs.ck.tries===1&&chests.length===2&&chests.filter(c=>c.open).length===1&&P.y===G,{mode,tries:gs.ck.tries,n:chests.length,open:chests.filter(c=>c.open).length})}
 /* ---- 4. the summit won with the second chest still shut: the checkpoint keeps both, and they stand where they stood after loading ---- */
 {fresh(0);setupStage(6,def(6));cut=null;arrived();quiet();const L=look(),m=L.mid[0]||{x:0,y:0};P.x=gs.top.x;P.y=gs.top.y+40;P.on=false;gs.ck.face=1;gs.ck.go=1;press('w');run(3,()=>cleared);rel('w');run(.3,quiet);
  saveRun(true);const r=clone(RUN);out.data.saved=r&&r.ch;
  rec('the won climb is saved with both chests ('+(r&&r.ch?r.ch.length:0)+')',cleared&&r&&r.st==='b'&&Array.isArray(r.ch)&&r.ch.length===2&&r.ch.some(c=>Math.abs(c.y-m.y)<1.5&&Math.abs(c.x-m.x)<1.5),r&&r.ch);
  readRun(1);RUN=r;resumeRun();cut=null;run(1.5);const mid=chests.find(c=>Math.abs(c.y-gs.top.y)>1),p=mid&&PL.find(q=>Math.abs(q.y-mid.y)<1.5&&mid.x>q.x&&mid.x<q.x+q.w);
  rec('loaded again and 1.5 s later: two shut chests, the second on a ledge of the new rock face (not in the air, not on the ground)',chests.length===2&&!!mid&&!!p&&!mid.open&&mid.y<G-80,{n:chests.length,mid:mid&&{x:mid.x,y:mid.y},ledges:PL.map(q=>[Math.round(q.x),q.y,Math.round(q.w)])})}
 /* ---- 5. continued in the middle of a climb: set up from the foot, two chests again ---- */
 {fresh(0);setupStage(6,def(6));cut=null;arrived();quiet();press('w');run(2);rel('w');saveRaw();saveRun(true);const r=clone(RUN);readRun(1);RUN=r;resumeRun();cut=null;run(.2);const L=look();
  rec('a run continued in the middle of a climb starts it again with its two chests',CUR.goal==='climb'&&!cleared&&L.n===2&&L.sum===1&&L.mid.length===1&&!!L.mid[0].p,{n:L.n,sum:L.sum})}
 rec('no error in the page',!(window.__errs||[]).length&&!(typeof scErr==='string'&&scErr),(window.__errs||[]).slice(0,3));
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
