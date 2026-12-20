/* "Blood bar full" is said once per fill (the owner: "fix this bug where the blood bar goes crazy when your hit with a projectile").
   A vampire's full bar starts healing the moment the hero is hurt, and healing takes a sliver off the bar every tick; the next blow, or tick of
   bleeding or burning, put it back to full, and every return to full said it again, with its sound, its ring and a flare of the bar: up to once a
   tick (113 times in 2 s with foes bleeding hard, 8 after one arrow with the trident's throw). Now it is said again only once the bar has fallen
   below bdRe (90%) since. Checked here: a fill says it once; a hit while foes bleed and burn hard, or while the trident's light attacks, heavy
   attacks and throw land, says nothing more (and the bar still heals the hero); a bar used below 90% and filled again says it once more, one that
   dipped to 95% does not; a new run starts with nothing said; a resumed run with a full bar stays quiet, one saved part-full says it when it fills. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/60;localStorage.clear();readSave(1);cleanSave();SAVE.wf[6]=1;SAVE.race='vampire';save();startPlay();cut=null;enemies=[];
 /* counted: the words over the hero, the blood_full sound and the ring it makes */
 let np=0,nr=0,nf=0;const o0=sfx;window.sfx=function(n){if(n==='blood_full')nf++;return o0.apply(this,arguments)};
 const sP=new WeakSet(),sR=new WeakSet();
 const scan=()=>{for(const p of pops)if(p&&p.t==='Blood bar full'&&!sP.has(p)){sP.add(p);np++}for(const r of rings)if(r&&r.R===70&&r.c==='#ff2d55'&&!sR.has(r)){sR.add(r);nr++}};
 const zero=()=>{np=0;nr=0;nf=0};const said=()=>({np,nr,nf});
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 /* the hero with the trident at 400 facing right, n zombies ahead that never die or move (bleeding and burning when dot is given) */
 const arena=(n,dot)=>{keys();enemies=[];knives=[];eshots=[];zones=[];P.w=6;stats();P.x=400;P.y=G;P.on=true;P.vy=0;P.f=1;P.act='';P.sk0='';P.dash=0;P.stun=0;P.blk=0;P.hurt=0;P.st=P.ms;
  for(let i=0;i<P.cds.length;i++)P.cds[i]=0;
  for(let i=0;i<n;i++){const z=mk('zombie',P.x+60+i*30,G,{});z.hp=z.mh=1e9;z.s='stagger';z.tm=1e9;if(dot){z.bl=1e9;z.bld=dot;z.bn=1e9}enemies.push(z)}};
 const hold=()=>{for(const z of enemies){z.s='stagger';z.tm=1e9;z.vx=0}};
 /* steps sec seconds (f(tick) presses keys), drawing every third tick; dip: the bar fell below full and was full again later */
 const run=(sec,f,stop)=>{let t=0,i=0,lo=9,dip=0;while(t<sec){hold();P.st=P.ms;if(f)f(i);step(DT);if(i%3===0){T+=DT*3;draw()}scan();
   if(P.bd<1)lo=Math.min(lo,P.bd);else if(lo<1)dip=1;t+=DT;i++;if(stop&&stop())break}return{lo:+Math.min(lo,1).toFixed(4),dip,t:+t.toFixed(2)}};
 const light=i=>{if(i%15===0)D.e=.15};
 const arrow=()=>eshots.push({kind:'arrow',x:P.x-40,y:P.y-30,vx:400,vy:0,d:14,rot:0});
 /* fills the bar from 90% with light attacks, as a fight does (the hero at full health, so nothing heals) */
 const fill=(from)=>{arena(4,0);P.hp=P.mh;P.bdOn=0;P.bd=from==null?.9:from;const r=run(8,light,()=>P.bd>=1);run(.3);return r};

 /* 1. a fill says it once */
 P.bdFu=0;zero();let f=fill();const a1=Object.assign(said(),{t:f.t,bd:P.bd});out.data.fill=a1;
 rec('filling the bar says "Blood bar full" once, with one sound and one ring',P.bd>=1&&np===1&&nf===1&&nr===1,a1);

 /* 2. the case that said it every tick: hit by an arrow while six foes bleed and burn hard; the bar heals the hero and stays full */
 arena(6,20);zero();arrow();let h0=1,r=run(2,()=>{h0=Math.min(h0,P.hp/P.mh)});const a2=Object.assign(said(),r,{hit:+(1-h0).toFixed(3),hp:+(P.hp/P.mh).toFixed(3),bd:+P.bd.toFixed(4)});out.data.dots=a2;
 rec('an arrow hits while foes bleed and burn hard: the arrow hurt and the bar healed the hero back to full',a2.hit>.05&&a2.hp>=.999,a2);
 rec('... the bar stays full all the while',a2.bd>=.99,a2);
 rec('... and "Blood bar full" is not said again (it was said every tick)',np===0&&nf===0&&nr===0,a2);

 /* 3. hit by an arrow, then the trident's light attacks, heavy attacks, throw, and a long fight with an arrow every 0.4 s */
 const cases={light:[2,light],heavy:[2,i=>{if(i%30===0)D.r=.15}],thrw:[2,i=>{if(i===20)D.q=.15}],fight:[3,i=>{if(i%24===0)arrow();light(i)}]};
 for(const k in cases){fill();arena(4,0);zero();if(k!=='fight')arrow();const rk=run(cases[k][0],cases[k][1]),c=Object.assign(said(),rk,{bd:+P.bd.toFixed(4)});out.data[k]=c;
  rec('an arrow, then the trident\'s '+{light:'light attacks',heavy:'heavy attacks',thrw:'throw',fight:'light attacks in a long fight with an arrow every 0.4 s'}[k]+': the bar dipped and was full again (what used to say it again)',c.dip===1,c);
  rec('... and "Blood bar full" is not said again',np===0&&nf===0&&nr===0,c)}

 /* 4. used below 90% (healing a quarter of health) and filled again: said once more */
 fill();arena(4,0);P.hp=P.mh*.75;r=run(2.5);const lo4=P.bd;zero();f=fill(P.bd);const a4=Object.assign(said(),{lo:+lo4.toFixed(3),t:f.t,bd:P.bd});out.data.again=a4;
 rec('a bar used below 90% and filled again says it once more',lo4<.9&&P.bd>=1&&np===1&&nf===1&&nr===1,a4);

 /* 5. dipped only to 95% and topped up: not said again */
 fill();arena(4,0);P.hp=P.mh*.95;r=run(1.2);const lo5=P.bd;zero();f=fill(P.bd);const a5=Object.assign(said(),{lo:+lo5.toFixed(3),t:f.t,bd:P.bd});out.data.topup=a5;
 rec('a bar that dipped only to 95% and is topped up does not say it again',lo5>.9&&lo5<1&&P.bd>=1&&np===0&&nf===0,a5);

 /* 6. a new run starts with nothing said: its first fill says it */
 startPlay();cut=null;enemies=[];zero();f=fill();const a6=Object.assign(said(),{t:f.t,fu0:'reset'});out.data.newRun=a6;
 rec('a new run: its first fill says it',P.bd>=1&&np===1&&nf===1,a6);

 /* 7. a resumed run: a bar saved full stays quiet; one saved part-full says it when it fills */
 const resume=bd=>{P.bd=bd;P.bdOn=0;P.hp=P.mh;const s=runSnap('b');RUN=JSON.parse(JSON.stringify(s));resumeRun();menuOpen=false;$('menu').hidden=true;cut=null;const o={bd:P.bd,fu:P.bdFu,mode};gs.qfArr=0;return o};   /* gs.qfArr: the few safe seconds after a resume, ended so the arrow hurts */
 let rs=resume(1);arena(4,0);zero();arrow();r=run(2,light);const a7=Object.assign(said(),rs,r);out.data.resumeFull=a7;
 rec('a run resumed with a full bar: an arrow and light attacks top it up without saying it again',rs.bd===1&&rs.mode==='play'&&a7.dip===1&&np===0&&nf===0,a7);
 rs=resume(.5);P.bd=.95;arena(4,0);zero();f=fill(P.bd);const a8=Object.assign(said(),rs,{t:f.t});out.data.resumeHalf=a8;
 rec('a run resumed with the bar half full: it says it when it fills',rs.bd===.5&&P.bd>=1&&np===1&&nf===1,a8);

 rec('no error',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('no error',0,String(e&&e.stack||e))}finish()})();
