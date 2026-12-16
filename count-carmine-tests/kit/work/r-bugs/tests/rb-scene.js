/* scenes meet the trident and the thrown shield: whatever of them is flying, up or running when a finisher, an execution or the walk to the
   next island starts must not be drawn frozen over it. Draw spies: the flying trident's halo, the flying shield, the bubble's fill, the tide's curl */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const DT=1/120;
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;SAVE.wf[6]=1;SAVE.wl=[6,0];SAVE.shs.thr=3;SAVE.she='thr';save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 const mini=(t,d)=>{fresh(d);keys();const s=+Object.keys(MINI).find(k=>MINI[k]===t);setupStage(s);cut=null;P.w=6;stats();const o=enemies.find(e=>e.mini);o.tm=99;o.s='idle';return o};
 /* the spies */
 const cnt={tr:0,sh:0,bub:0,tide:0},h0=window.halo,d0=window.drawShield,r0=window.radg,c0=window.trCurl;
 window.halo=function(x,y,r,c,a){if(r===32&&c==='#4fe0c8'&&a===.55)cnt.tr++;return h0.apply(this,arguments)};
 window.drawShield=function(k,x,y,rot,s,glw){if(s===1.1&&glw===true)cnt.sh++;return d0.apply(this,arguments)};
 window.radg=function(){if(arguments[4]==='rgba(79,224,200,0)')cnt.bub++;return r0.apply(this,arguments)};
 window.trCurl=function(){cnt.tide++;return c0.apply(this,arguments)};
 const look=()=>{for(const k in cnt)cnt[k]=0;draw();return Object.assign({},cnt)};
 const st=()=>({trO:!!P.trO,trA:+(P.trA||0).toFixed(2),td:(P.trTd||[]).length,sh:!!P.shOut,SCN:SCN?SCN.k:null,cut:cut?cut.kind:null,w:P.w});
 for(const d of [0,1,2,3]){
  /* 1: the Count executes the hero while the trident and the shield fly */
  fresh(d);keys();setupStage(NS,routeOpts(NS)[0]);cut=null;P.w=6;stats();B.s='idle';B.t=99;B.x=650;P.x=200;P.f=1;run(.2);
  press('q');run(.12);rel('q');press('x');run(.05);rel('x');run(.1);
  const s1=st(),l0=look();window.__noCamp=0;P.hp=1;hurtP(9999);run(.4);const l1=look(),s1b=st();
  rec('d'+d+' before the execution the flying trident and shield are drawn',l0.tr>0&&l0.sh>0,{s1,l0});
  rec('d'+d+' during the execution nothing of them is drawn frozen',s1b.SCN==='exe'&&l1.tr+l1.sh+l1.bub+l1.tide===0,{s1b,l1});
  run(12);rec('d'+d+' the execution ends in defeat',mode==='lose'&&!SCN,{mode});
  /* 2: trident thrown, bubble up, sword drawn, shield thrown: a sword blow fells the mini boss (the sword's finisher) */
  let o=mini('golem',d);P.x=300;P.f=1;o.x=372;o.ph=3;run(.1);
  press('g');run(.05);rel('g');run(.35);press('q');run(.12);rel('q');press('2');run(.05);rel('2');press('x');run(.05);rel('x');
  o.hp=1;o.x=P.x+40;window.__noCamp=0;press('e');let fin=0;run(1,()=>{if(SCN){fin=1;return true}});rel('e');run(.3);const s2=st(),l2=look();
  rec('d'+d+' sword finisher while the trident flies, the bubble is up and the shield flies: it runs',fin&&s2.SCN==='fin'&&s2.w===0,{fin,s2});
  rec('d'+d+' sword finisher: no trident, bubble or shield drawn frozen over it',l2.tr+l2.sh+l2.bub+l2.tide===0,{s2,l2});
  run(10);rec('d'+d+' after the finisher the trident comes back',!SCN&&(run(4.5),!trGone()),{SCN:!!SCN,tr:trGone()});
  /* 3: an air smash's tide fells the mini boss (the trident's finisher): the tide does not hang over it */
  o=mini('warlord',d);P.x=300;P.f=1;o.x=420;o.ph=3;run(.1);o.hp=1;window.__noCamp=0;P.on=false;P.y=G-120;P.vy=0;press('r');run(.05);rel('r');fin=0;run(1.5,()=>{if(SCN){fin=1;return true}});run(.2);const s3=st(),l3=look();
  rec('d'+d+' the tide fells the mini boss: the trident finisher runs',fin&&s3.SCN==='fin',{s3,ohp:o.hp});
  rec('d'+d+' trident finisher: no tide drawn frozen over it',l3.tide+l3.tr===0,{s3,l3});
  run(10);window.__noCamp=1;
  /* 4: the walk to the next island starts while the shield flies */
  fresh(d);keys();setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];P.w=6;stats();run(.3);
  P.x=WW-120;P.f=-1;press('x');run(.05);rel('x');run(.05);NEXT=routeOpts(6)[0];pending=true;menuOpen=true;closeMenu();run(.2);const s4=st(),l4=look();
  rec('d'+d+' walking to the next island: the cutscene runs',s4.cut==='leave',s4);
  rec('d'+d+' walking to the next island: the shield is not drawn frozen in the air',l4.sh===0,{s4,l4});
  run(6);rec('d'+d+' next island reached, shield in hand',!cut&&!P.shOut,{cut:!!cut,sh:!!P.shOut});
  /* 5: the forge opens while the shield flies (X, then E at the anvil at once) */
  fresh(d);keys();SAVE.mat={iron:50,wood:50};setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:true});cut=null;gs.ev=null;enemies=[];run(.3);P.w=6;stats();
  P.x=gs.fx;P.y=G;P.f=1;press('x');run(.05);rel('x');press('e');run(.05);rel('e');const fm=menuOpen&&mtab==='forge';if(fm)menuAct({enh:'6'});const s5=Object.assign(st(),{FG:!!FG,fm}),l5=look();
  rec('d'+d+' forge opened with the shield out: the hammering starts',s5.FG&&s5.sh,s5);
  rec('d'+d+' forge: the shield is not drawn frozen in the air',l5.sh===0,{s5,l5});
  /* 6: the thrown trident's own blow fells the mini boss: its finisher, then the trident is back in hand */
  window.__noCamp=1;o=mini('warlord',d);P.x=300;P.f=1;o.x=470;o.ph=3;run(.1);o.hp=1;window.__noCamp=0;press('q');run(.06);rel('q');fin=0;run(1.5,()=>{if(SCN){fin=1;return true}});
  run(12,()=>!SCN);const sc6=!!SCN;run(4.5,()=>!trGone());rec('d'+d+' trident-throw kill: finisher runs and ends, trident back in hand',fin&&!sc6&&!trGone()&&mode==='play',{fin,sc6,tr:trGone(),mode});
  /* 7: the held Tidal Burst fells the mini boss: no hero stuck in the skill afterwards */
  window.__noCamp=1;o=mini('golem',d);P.x=400;P.f=1;o.x=470;o.ph=3;run(.1);o.hp=1;window.__noCamp=0;press('g');fin=0;run(1.6,()=>{if(SCN){fin=1;return true}});rel('g');
  run(12,()=>!SCN);run(.5);rec('d'+d+' held burst kill: the scene ends and the hero is free (no skill stuck)',fin&&!SCN&&!P.sk0&&!P.hk&&mode==='play',{fin,SCN:!!SCN,sk0:P.sk0,hk:P.hk,ohp:o.hp});
  window.__noCamp=1;
 }
 window.halo=h0;window.drawShield=d0;window.radg=r0;window.trCurl=c0;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
