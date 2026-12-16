(function(){
/* targeted answers to the new moves, from spots and situations a player meets: does the answer the game gives really work? */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=0;DIFF=0;save();startPlay();cut=null};
 const ground=x=>{P.x=x;P.y=G;P.on=true;P.vy=0;P.jc=0;P.ivx=0};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const isle={warlord:4,archmage:8,golem:12,necro:15,duelist:18,champion:21};
 const H0=hurtP;let log=[];window.hurtP=function(d,pc,iv){const h=P.hp,u=P.hurt;const r=H0(d,pc,iv);if(u<=0&&P.hp<h&&!(d===0&&pc))log.push({d:+d.toFixed(1),t:+T0.toFixed(2),px:+P.x.toFixed(0),py:+P.y.toFixed(0)});return r};
 const touchLog=[];let T0=0;
 const setup=(t,ph,bx,hx,w,race)=>{fresh();keys();SAVE.race=race||'human';SAVE.wf[5]=1;setupStage(isle[t],routeOpts(isle[t])[0]);cut=null;zones=[];eshots=[];P.bo={};P.w=w===undefined?0:w;stats();P.hp=P.mh;P.st=P.ms;P.hurt=0;P.tgh=0;ground(hx);
  const m=enemies.find(e=>e.mini);m.s='idle';m.tm=99;m.ng=0;m.x=bx;m.f=P.x>m.x?1:-1;P.f=-m.f;if(ph>1){m.ph=ph;m.dph=ph;if(m.t==='champion')m.noG=1}m.guard=0;return m};
 const force=(m,id)=>{const mv=MV[id];m.last=id;m.mv=mv;m.s='wind';m.tm=mv.wt*(m.ph>1?.82:1);m.tel=mv.tel;if(mv.pre)mv.pre(m)};
 /* plays sec seconds; the boss does nothing after the move; act(m,t) is the hero's answer; health kept full, stamina natural */
 const play=(m,sec,act)=>{log=[];T0=0;while(T0<sec){P.hp=P.mh;if(m.s==='idle'||(m.s==='rec'&&m.tm<.05))m.tm=99;if(act)act(m,T0);step(DT);T0+=DT}keys();return log.slice()};
 const R={};

 /* 1. the riposte: a heavy blow already swinging when the stance starts. The hero then does all he can: holds block, and jumps as the answer comes */
 for(const w of [0,1,2,4,5])for(const lag of [.05,.2,.35]){
  for(const ans of ['block','jump']){
   const m=setup('duelist',2,400,340,w);P.f=1;let forced=0,ans0=-1;
   const lg=play(m,2.2,(m,t)=>{if(t<DT*1.5){press('r')}else rel('r');
    if(!forced&&t>=lag){force(m,'riposte');forced=1}
    if(forced&&ans==='block')press('f');
    if(ans==='jump'&&m.mv===MV.ripcut&&m.s==='wind'&&ans0<0){ans0=t;press('w')}if(ans0>0&&t>ans0+.3)rel('w')});
   R['ripo w'+w+' lag'+lag+' '+ans]=lg.length}}
 /* the same with nothing pressed before the stance: hit only during it, at once, then answer */
 for(const w of [0,2,5]){const m=setup('duelist',2,400,340,w);P.f=1;force(m,'riposte');let hitAt=-1;
  const lg=play(m,2.2,(m,t)=>{if(t>.3&&t<.3+DT*1.5)press('r');else rel('r');if(t>.3)press('f')});R['ripo struck in stance w'+w+' then block']=lg.length}

 /* 2. the ray: jumping from different distances, when it locks and just before it fires */
 for(const hx of [600,580,540,480,400,250])for(const jw of ['lock','late']){
  const m=setup('archmage',1,600,hx);force(m,'ray');let j=-1;
  const lg=play(m,2.4,(m,t)=>{const a=eshots.find(a=>a.kind==='ray');if(a&&!a.fi&&j<0&&((jw==='lock'&&a.w<=.4)||(jw==='late'&&a.w<=.2))){press('w');j=t}if(j>0&&t>j+.4)rel('w')});
  R['ray x'+(hx-600)+' jump '+jw]=lg.length}
 for(const hx of [600,480,250]){const m=setup('archmage',1,600,hx);force(m,'ray');let s=-1;
  const lg=play(m,2.4,(m,t)=>{const a=eshots.find(a=>a.kind==='ray');if(a&&!a.fi&&a.w<=.4&&s<0)s=t;if(s>0&&t<s+.35)press('a');else rel('a')});R['ray x'+(hx-600)+' step left']=lg.length}

 /* 3. the bone cage from the edges and the middle: walk out at once, or jump at the eruption */
 for(const hx of [40,960,500])for(const ans of ['walk','jump']){
  const m=setup('necro',2,hx<500?700:300,hx);force(m,'cage');const dir=hx<500?1:hx>500?-1:1;let j=-1;
  const lg=play(m,3,(m,t)=>{const z=zones.find(z=>!z.done&&z.r===110);
   if(ans==='walk'){if(dir>0)press('d');else press('a')}
   else if(z&&z.t<.15&&j<0&&P.on){press('w');j=t}if(j>0&&t>j+.4)rel('w')});
  R['cage x'+hx+' '+ans]=lg.length}

 /* 4. skulls with the hero in a corner: block (held), or only jumping over them as the hint says */
 for(const ans of ['block','jump','outrun'])for(const hx of [40,500]){
  const m=setup('necro',2,hx<100?260:800,hx);force(m,'skulls');let j=-1;
  const lg=play(m,4.5,(m,t)=>{if(ans==='block')press('f');
   else if(ans==='jump'){const n=eshots.some(a=>a.kind==='skull'&&Math.hypot(a.x-P.x,a.y-(P.y-26))<70);if(n&&P.on&&j<0){press('w');j=t}if(j>0&&t>j+.35){rel('w');j=-1}}
   else{const sk=eshots.filter(a=>a.kind==='skull');const mx=sk.length?sk.reduce((s,a)=>s+a.x,0)/sk.length:m.x;if(mx<P.x)press('d');else press('a')}});
  R['skulls x'+hx+' '+ans]=lg.length}

 /* 5. the rockslide with the hero near an edge of the arena: the boulder starts beside him; jump at different moments */
 for(const hx of [40,960,500])for(const jt of [.55,.62,.68,.75]){
  const m=setup('golem',2,hx<500?600:hx>500?400:800,hx);force(m,'rocks');let j=-1,go=-1;
  const lg=play(m,3,(m,t)=>{const r=eshots.find(a=>a.kind==='rock'&&Math.abs(a.x-P.x)<200);if(r&&go<0)go=t;if(go>=0&&j<0&&t>=go+jt){press('w');j=t}if(j>0&&t>j+.45)rel('w')});
  R['rocks x'+hx+' jump at '+jt]=lg.length;R['rocks x'+hx+' start gap']=(()=>{return null})()}

 /* 6. the whirl from a corner: jump over him towards the middle */
 for(const jt of [0,.3,.6,.9,1.2]){const m=setup('champion',1,170,40);force(m,'whirl');let j=-1;
  const lg=play(m,3.4,(m,t)=>{if(m.s==='run'&&j<0&&t>=m.mv.wt+jt){press('w');press('d');j=t}if(j>0&&t>j+.5)rel('w')});R['whirl corner jump at +'+jt]=lg.length}

 /* 7. the brand on a platform (the left one: 110..290 at 285), step out once it stops */
 {const m=setup('champion',3,700,200);P.y=285;P.on=true;force(m,'brand');let s=-1;
  const lg=play(m,3,(m,t)=>{const z=zones.find(z=>z.air&&!z.done);if(z&&z.t<.55&&s<0)s=t;if(s>0&&t<s+.35)press('d');else rel('d')});R['brand on platform step out']=lg.length;R['brand platform hero y']=P.y}

 /* 8. the hook and the axe against a sylph (two air jumps) and a goblin: jump */
 for(const race of ['sylph','goblin','wolfkin'])for(const id of ['axe','hook']){const m=setup('warlord',2,700,400,0,race);force(m,id);let j=-1;
  const lg=play(m,3.5,(m,t)=>{const a=eshots.find(a=>a.kind===id);if(a&&Math.abs(a.x-P.x)<70&&j<0&&P.on){press('w');j=t}if(j>0&&t>j+.4){rel('w');j=-1}});R[id+' '+race+' jump']=lg.length}

 out.data.R=R;
 rec('answers ran',true);
}catch(err){rec('harness ran without throwing',false,String(err&&err.stack||err))}
finish()})();
