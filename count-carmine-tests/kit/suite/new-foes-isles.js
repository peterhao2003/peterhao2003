/* where the eight foes of 2026-12-24 live (docs/game-notes.md, "The eight of December"): each on the isles that suit it, from a certain island on, never too many of one kind; the spider under a ledge that
   stays where it is, the gargoyle as a statue on solid ground, a false chest never before island 5; and every isle with them can still be won */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;const DT=1/60,r2=x=>Math.round(x*100)/100;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const start=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys()};
 const def=(s,th,goal,ex)=>Object.assign({s,kind:'normal',goal:goal||'clear',th,name:'Test',haz:th==='lagoon'?'flood':'',chest:false,forge:false},ex||{});
 const TH=Object.keys(NFK),NEW=Object.keys(NFU);start(2);

 /* ===== the lists ===== */
 {const bad=[],share={},seen={};for(const th of TH)for(const s of [1,2,3,5,7,9,11,14,17,20]){const can=NFK[th].filter(k=>s>=k[1]).map(k=>k[0]);let n=0,w=0,all=0;for(let i=0;i<160;i++){const l=defList(def(s,th)),c={};all+=l.length;for(const t of l)if(NFU[t]){c[t]=(c[t]||0)+1;n++;seen[t]=1}
    if(Object.keys(c).length)w++;for(const t in c){if(!can.includes(t))bad.push(th+' '+s+' '+t);if(c[t]>NFM[t])bad.push(th+' '+s+' '+c[t]+' '+t)}if(NFU[l[0]])bad.push(th+' '+s+' first '+l[0])}
    if(can.length){share[th+' '+(s+1)]=[r2(w/160),r2(n/all)];if(w/160<.7||n/all>.45)bad.push(th+' '+s+' share '+r2(w/160)+' '+r2(n/all))}else if(n)bad.push(th+' '+s+' too early')}out.data.share=share;
  rec('each kind comes only on the isles that suit it and only from its island on, no more than '+Object.keys(NFM).map(k=>NFM[k]+' '+k).join(', ')+' on one; at least seven isles in ten have one of them, and the old foes stay the larger part',!bad.length,bad.slice(0,8));
  rec('all seven kinds that walk about are met somewhere on the way',NEW.every(t=>t==='mimic'||seen[t]),Object.keys(seen));
  const no=[];for(const [s,g0,th] of [[0,'clear','meadow'],[3,'climb','snow'],[9,'climb','storm'],[14,'climb','dusk']])for(let i=0;i<80;i++){const l=defList(def(s,th,g0));if(l.some(t=>NFU[t]))no.push(s+' '+g0)}
  rec('none of them on the first island and none on a mountain',!no.length,no.slice(0,4))}

 /* ===== the waves of a survive isle ===== */
 {const c={},bad=[];for(const th of TH){setupStage(9,def(9,th,'survive'));cut=null;gs.ev=null;let n=0;for(let i=0;i<60;i++){enemies=[];edgeWave(3);for(const o of enemies)if(NFU[o.t]){n++;c[o.t]=1;if(o.t==='spider'||!NFK[th].some(k=>k[0]===o.t&&9>=k[1]))bad.push(th+' '+o.t)}}if(n<12||n>90)bad.push(th+' '+n+' of 180')}
  rec('the waves bring some too, but no spider (there is no ledge over the edge of the isle)',!bad.length&&Object.keys(c).length>=5,{bad:bad.slice(0,6),c})}

 /* ===== where they wait ===== */
 {const bad=[],cnt={hang:0,ledge:0,floor:0,ground:0};let mim=0,mim0=0,ch=0;for(const th of TH)for(const s of [1,3,6,8,10,13,16,20])for(let i=0;i<14;i++){P.x=i%2?1540:60;setupStage(s,def(s,th,'clear',{chest:true}));cut=null;const tag=th+' '+(s+1);
   for(const o of enemies){if(o.t==='spider'){if(o.gxhm){cnt.hang++;const p=o.gxhm.p;if(!PL.includes(p)||p.mvx||p.cr||p.dead||o.s!=='hang'||o.x<p.x+20||o.x>p.x+p.w-20||o.y<p.y+58||o.y>G-74)bad.push(tag+' spider '+[o.s,Math.round(o.x),Math.round(o.y),p.x,p.y,p.w])}else cnt.floor++}
    if(o.t==='garg'){const F=srFloor(o.x,o.y+20);if(o.s!=='solid'||!(o.gxas>1e6)||!F||Math.abs(F.y-o.y-24)>1||F.p&&(F.p.mvx||F.p.cr||F.p.bo))bad.push(tag+' statue '+[o.s,Math.round(o.x),Math.round(o.y),F&&F.y]);if(F&&F.p)cnt.ledge++;else cnt.ground++}
    if(o.x-70<(o.t==='garg'?250:o.t==='spider'?150:0)||o.x>WW-20)bad.push(tag+' '+o.t+' at his feet '+Math.round(o.x-70))}
   for(const c of chests){if(s<4){if(c.mim)mim0++}else{ch++;if(c.mim)mim++}}}
  out.data.wait=cnt;out.data.chests=[mim,ch];
  rec('a spider hangs under a ledge that stays where it is, high enough over the ground; a gargoyle sleeps as a statue on a ledge or on the ground; none of them waits beside his first step (a statue would wake at once)',!bad.length&&cnt.hang>30&&cnt.ledge>10&&cnt.ground>10,{bad:bad.slice(0,6),cnt});
  rec('about three chests in ten are none ('+mim+' of '+ch+'), and none before island 5',!mim0&&mim/ch>.2&&mim/ch<.41,{mim,ch,mim0});
  let cl=0;for(let i=0;i<40;i++){setupStage(9,def(9,'storm','climb',{chest:true,tall:900}));cut=null;if(chests.some(c=>c.mim))cl++}rec('the chest on a mountain top is always an honest one',!cl,cl)}

 /* ===== every isle can be won, and what they leave is in order ===== */
 {const bad=[];let won=0,n=0,kinds={};for(const th of TH)for(const [s,goal] of [[6,'clear'],[13,'clear'],[17,'totems'],[9,'survive'],[12,'chase']]){n++;setupStage(s,def(s,th,goal,{chest:goal==='clear'}));cut=null;gs.ev=null;P.mh=P.hp=9e6;let t=0;
   for(;t<60&&!cleared;t+=DT){P.hp=9e6;P.st=P.ms;if(goal==='chase'){K.d=1;if(P.on&&(T*2|0)%2===0)D.w=.1}
    if((t*60|0)%25===0){const q=enemies.filter(o=>!o.dead).sort((a,b)=>(a.t==='totem'?0:1)-(b.t==='totem'?0:1)||Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];if(q){kinds[q.t]=1;hurtFoe(q,q.mh*.4,(t*60|0)%50?'H':'L')}}
    step(DT);T+=DT;if(!isFinite(P.x+P.y)||enemies.some(o=>!isFinite(o.x+o.y+o.hp))){bad.push(th+' '+goal+' no number: '+enemies.filter(o=>!isFinite(o.x+o.y+o.hp)).map(o=>o.t+' '+o.s));break}}
   keys();if(cleared)won++;else bad.push(th+' '+(s+1)+' '+goal+' left: '+enemies.filter(o=>!o.dead).map(o=>o.t+' '+o.s+' '+Math.round(o.x)+','+Math.round(o.y)).slice(0,4).join('; '))}
  rec('a robot who strikes the wards and then whoever is nearest wins all '+n+' isles, of every kind',won===n&&!bad.length,bad.slice(0,6));out.data.met=Object.keys(kinds).filter(k=>NFU[k])}

 /* ===== the elite powers ===== */
 {const bad=[];for(const t of NEW){setupStage(9,def(9,'night'));cut=null;gs.ev=null;enemies=[];chests=[];PL=[];const o=mk(t,500,FLY[t]?G-100:G,{els:['split']});enemies.push(o);P.x=300;P.mh=P.hp=9e6;for(let i=0;i<20;i++){step(DT);T+=DT}hurtFoe(o,1e6,'H');hurtFoe(o,1e6,'H');
   const k=enemies.filter(q=>q.child);if(!o.dead||k.length!==2||k.some(q=>q.t!==t||!(q.sc<(SC[t]||1))))bad.push(t+' children '+k.length);const c0=chests.length;for(let i=0;i<200;i++){P.hp=9e6;step(DT);T+=DT}k.forEach(q=>{hurtFoe(q,1e6,'H');hurtFoe(q,1e6,'H')});if(k.some(q=>!q.dead))bad.push(t+' children live');if(t==='mimic'&&(c0!==1||chests.length!==1))bad.push('mimic chests '+c0+' '+chests.length)}
  rec('a Splitting one of each kind breaks into two small ones that fight on; only the big false chest gives a chest',!bad.length,bad)}
 rec('no page errors',!window.__errs.length,window.__errs.slice(0,3));
}catch(e){rec('test crashed',false,String(e&&e.stack||e).slice(0,500))}
finish()})();
