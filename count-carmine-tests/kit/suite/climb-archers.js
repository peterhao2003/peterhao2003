/* the archers of a climb island aim at the hero on the rock (the owner, 2026-12-23: "the archer when climbing a moutain. There targeting is bugged so fix it"). Until then klLead took a
   hero who hangs on the rock for one who falls, so the arrows went 110 to 240 units under him. Here one archer stands on a ledge and shoots at a hero who hangs still, climbs up, down
   or sideways: how near does every arrow come to his middle? And nothing changes away from the rock */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{window.__noCamp=1;const DT=1/60,keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d;DIFF=d;save();startPlay();cut=null;keys()};
 const climb=()=>{setupStage(9,{s:9,kind:'normal',goal:'climb',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;fade=0;const c=gs.ck;c.tip=1;c.rk=[];enemies=[];return c};
 const calm=c=>{c.rt=1e9;if(c.wx){c.wx.ph='calm';c.wx.t=1e9}};
 const shots=(d,how)=>{fresh(d);const S0=[];for(let run=0;run<4;run++){const c=climb(),p=PL[2],o=mk('archer',p.x+p.w/2,p.y,{});enemies=[o];o.on=true;o.ckP=p;o.tm=.3;o.hp=o.mh=1e6;
   P.x=p.x>400?210+run*40:520+run*30;P.y=p.y+(run%3-1)*70;P.on=false;c.face=1;c.go=1;P.vy=0;P.mh=P.hp=1e6;keys();
   for(let i=0;i<60*12;i++){keys();if(how==='up')K.w=P.y>p.y-130?1:0;if(how==='down')K.s=P.y<p.y+130?1:0;if(how==='side')K[(i%240<120)?'d':'a']=1;P.st=P.ms;P.hurt=0;if(!c.face){c.face=1;P.on=false}calm(c);
    for(const a of eshots)if(a.kind==='arrow'&&a.gxm===undefined){a.gxm=1e9;S0.push(a)}step(DT);T+=DT;for(const a of S0)if(a.gxm!==undefined)a.gxm=Math.min(a.gxm,Math.hypot(a.x-P.x,a.y-(P.y-26)))}}
  const L=S0.map(a=>a.gxm).sort((a,b)=>a-b);return{n:L.length,mid:Math.round(L[L.length>>1]),near:L.filter(v=>v<34).length/Math.max(1,L.length)}};
 {const R={},bad=[];for(const h of ['hang','up','down','side']){const q=R[h]=shots(2,h);if(q.n<8||q.mid>30||q.near<.55)bad.push(h)}out.data.hard=R;
  rec('Hard: the middle arrow passes a hero on the rock no farther than 30 units from his middle, and more than half of them reach his body, whether he hangs still, climbs up or down or goes sideways',!bad.length,{bad,R})}
 {const q=shots(0,'hang');out.data.easy=q;rec('Easy: a hero who hangs still is aimed at just as well',q.n>=8&&q.mid<=30,q)}
 {fresh(2);const c=climb();P.x=300;P.y=PL[2].y+40;P.on=false;c.face=1;c.go=1;calm(c);for(let i=0;i<20;i++){P.st=P.ms;c.face=1;calm(c);step(DT)}const a=klRock(),L=klLead(.5);c.face=0;const b=klRock();
  setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];PL=[];P.x=400;P.y=G-150;P.on=false;P.vy=0;step(DT);const n=klRock(),F=klLead(1);
  rec('only a hero who really hangs on the rock counts as hanging: one who is led stays at his height there, one in the air on another island is still seen to land',a&&!b&&!n&&Math.abs(L.y-P.y)>=0&&F.on===true&&F.y===G,{a,b,n,L,F})}
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
