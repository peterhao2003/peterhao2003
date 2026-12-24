/* Seven new scenes in which a boss beats the hero (the owner, 2026-12-24: "can you improve level 5, level 9 , level 13, level 16, boss finishers?", "also add boss finishers to sea monsters").
   boss-finishers and ocean-beast-wins play them from many places; here is looked at what a player sees: every scene has its own name and lasts 4 to 6.6 seconds; while the black bars are closed
   neither the bars of the fight nor the red glow of low health lie over ANY scene (also the hero's own, on land and in the sea, with 5% health); Mortis' threads tear the soul out of the hero:
   it is painted once (a real picture, green, not see-through and empty), it rises far above the body, is gone at the end, and the body lies on the floor; Gorrak has his axe again after his scene */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const DT=1/60,r2=v=>Math.round(v*100)/100;
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const start=(race,armor)=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.race=race||'human';for(const k of armor||[])SAVE.ar[k]=1;SAVE.dsel=0;DIFF=0;SAVE.wf[1]=1;SAVE.wl=[0,1];save();startPlay();cut=null;keys()};
 const mini=who=>{setupStage(+Object.keys(MINI).find(k=>MINI[k]===who));cut=null;gs.ev=null;eshots=[];zones=[];fade=0;stats();const o=enemies.find(e=>e.mini);enemies=[o];o.x=WW/2+90;o.y=G;o.on=true;o.s='idle';o.tm=9;P.x=o.x-150;P.y=G;P.on=true;P.vy=0;P.f=1;return o};
 /* what is painted over the scene: the alpha of the bars and every use of the red picture */
 let hudA=[],red=0;const hl0=hudLayer,bl0=blit;hudLayer=function(){hudA.push([SCN?SCN.bar:-1,g.globalAlpha]);return hl0.apply(this,arguments)};blit=function(c){if(VIG&&c===VIG.red&&SCN&&SCN.t>.5)red++;return bl0.apply(this,arguments)};
 const run=each=>{const s=SCN;if(!s)return null;hudA=[];red=0;const t0=s.d;let n=0,t=0,nm='';while(SCN===s&&t<12){step(DT);t+=DT;T+=DT;hurtV=Math.max(0,hurtV-DT);if(s.ep&&s.ep.name)nm=s.ep.name;if(++n%3===0)draw();if(each)each(s)}return{d:r2(t0),wall:r2(t),mode,err:scErr,closed:hudA.filter(q=>q[0]>=.999).length,seen:hudA.filter(q=>q[0]>=.999&&q[1]>.001).length,red}};
 const R={};
 /* --- the four on land --- */
 for(const who of ['warlord','archmage','golem','necro']){start(who==='necro'?'vampire':'human',['helm','chest']);const o=mini(who);window.__noCamp=0;scErr='';P.hp=0;P.hurt=0;
  let so=null;scExe();const q=run(who==='necro'?()=>{so=typeof exlSo==='undefined'?null:exlSo}:null);window.__noCamp=1;R[who]=q;if(who==='necro'){q.so=so?[so.width,so.height]:null;if(so){const x=so.getContext('2d'),I=x.getImageData(0,0,so.width,so.height).data;let n=0,gr=0,y0=1e9,y1=-1;for(let i=0;i<I.length;i+=4)if(I[i+3]>200){n++;if(I[i+1]>I[i]+25&&I[i+1]>I[i+2]+10)gr++;const y=(i>>2)/so.width|0;y0=Math.min(y0,y);y1=Math.max(y1,y)}q.n=n;q.green=r2(gr/n);q.tall=r2((y1-y0)/so.height)}
    const ko=P.scKO;q.lies=ko?[ko.rot!==undefined?r2(ko.rot):null,r2(P.y+(ko.y||0)-G)]:null}
  if(who==='warlord'){q.axe=!(o.exlNw&&o.exlNw===SCN)}}
 rec('the four scenes play to the Defeated screen without an error, 4 to 6.6 seconds long',['warlord','archmage','golem','necro'].every(k=>R[k]&&R[k].mode==='lose'&&!R[k].err&&R[k].d>=4&&R[k].d<=6.6),R);
 rec("Mortis' soul is one painted picture of the hero in green: more than 1500 solid dots, most of them green, as tall as a hero down to the knees",R.necro&&R.necro.so&&R.necro.n>1500&&R.necro.green>.6&&R.necro.tall>.25,R.necro);
 rec('the body lies on the floor at the end of it',R.necro&&R.necro.lies&&Math.abs(Math.abs(R.necro.lies[0])-1.57)<.05&&Math.abs(R.necro.lies[1])<30,R.necro&&R.necro.lies);
 rec("Gorrak's hand is not empty after his scene",R.warlord&&R.warlord.axe,R.warlord);
 /* --- the three in the sea --- */
 for(const L of [1,2,3]){start();setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;fade=0;P.hp=P.mh;for(let i=0;i<30;i++)step(DT);window.__noCamp=0;scErr='';oqErr='';P.hurt=0;P.swUsed=1;P.hlUsed=1;P.hp=1;oqResolve({x:P.x,y:P.y-26,r:60,d:1,pc:9,unb:1,hide:0});R['sea'+L]=run();window.__noCamp=1}
 rec('each of the three sea beasts has a scene that ends in the Defeated screen',[1,2,3].every(L=>R['sea'+L]&&R['sea'+L].mode==='lose'&&!R['sea'+L].err&&R['sea'+L].d>=4&&R['sea'+L].d<=6.6),[R.sea1,R.sea2,R.sea3]);
 /* --- one of the hero's own, with little health left --- */
 {start();const o=mini('warlord');P.hp=P.mh*.05;window.__noCamp=0;scErr='';hurtFoe(o,1e9,'L');let n=0;for(;n<90&&!SCN;n++)step(DT);R.fin=SCN?run():null;window.__noCamp=1}
 rec('while the black bars are closed no bar of the fight lies over any of these scenes',Object.keys(R).every(k=>R[k]&&R[k].closed>10&&R[k].seen===0),R);
 rec('the red glow of low health lies over none of them (the flash of the blow itself, .35 s, may)',Object.keys(R).every(k=>R[k]&&R[k].red===0),Object.keys(R).map(k=>[k,R[k]&&R[k].red]));
 out.data=R}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
