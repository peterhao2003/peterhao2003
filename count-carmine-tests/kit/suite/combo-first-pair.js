/* The owner (2026-12-25): "also fix a bug where if you first equipt a weapon for first join the gam ,you cant use duo atks". Whoever gets his second weapon has fought with the first one until then: its
   skill was still recharging (up to 23 s), a combo needs both, and the game said nothing; pressing the number of the weapon in the hand did nothing either; and 2 pressed in the moment a blow holds the
   picture still was lost. Checked through real key events: a new pair starts ready, once per run; while G is held either number key means "together"; what is not ready is named with its seconds; at
   ten moments after G, with the axe too, the key counts; and the combos are worth their recharge ("make them worth the cooldown"): 1.8 times both held skills, everybody on the screen is struck by the
   great blow */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;window.__srOn=1;
 let ts=1e6;const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each()===true)break;ts+=1000/60;frame(ts)}};
 const kd=k=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true})),ku=k=>document.body.dispatchEvent(new KeyboardEvent('keyup',{key:k,bubbles:true,cancelable:true})),hit=k=>{kd(k);frames(1/60);ku(k)};
 const start=wl=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(let k=1;k<8;k++)SAVE.wf[k]=1;SAVE.oq=7;SAVE.wl=wl;SAVE.dsel=0;DIFF=0;save();for(const k in K)K[k]=0;for(const k in D)D[k]=0;scErr='';startPlay();cut=null;fade=0;setupStage(5,{s:5,kind:'normal',goal:'clear',th:'meadow',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];chests=[];P.x=500;P.y=G;P.on=true;cam=clamp(P.x-W/2,0,WW-W);ck.length=0};
 const ck=[],foe=x=>{const e=mk('zombie',x,G,{tm:1e9});e.hp=e.mh=1e5;enemies.push(e);return e},hold=()=>{P.hp=P.mh;P.st=P.ms;for(const e of enemies)e.tm=1e9};
 const combo=(k,at)=>{kd('g');frames(at,hold);hit(k);let on=0;frames(1.3,()=>{hold();if(CBO.on)on=1;return!!on});ku('g');return on};
 const over=()=>frames(4.5,()=>{hold();return!CBO.on&&!P.sk0});
 /* 1. one weapon, its skill used, then the second one */
 {start([0]);foe(620);frames(.3,hold);kd('g');frames(1,hold);ku('g');frames(3,hold);const left=P.cds[0];SAVE.wl=[0,1];save();frames(.1,hold);const now=P.cds[0],on=combo('2',.9);rec('a pair that is new starts ready: the first combo comes at once',left>15&&now===0&&on===1,{left,now,on});
  over();const c0=P.cds[0];SAVE.wl=[0];save();frames(.1,hold);SAVE.wl=[0,1];save();frames(.1,hold);rec('putting the weapon away and taking it again is not a second gift',c0>5&&P.cds[0]>5,{c0,now:P.cds[0]});
  msg.l=0;msg.t='';cboSayT=-9;kd('g');frames(.2,hold);hit('2');const m=msg.t;ku('g');rec('not ready: it is named, with its seconds',/ is ready in \d+ s\. A combo needs both skills$/.test(m)&&m.length<=72,{m})}
 /* 2. either key */
 {const r=[];for(const [wl,w] of [[[0,1],0],[[1,0],1],[[2,3],3]])for(const k of ['1','2']){start(wl);P.w=w;stats();foe(620);frames(.3,hold);r.push([wl.join(),w,k,combo(k,.8)]);over()}rec('while G is held either number means "together"',r.every(q=>q[3]===1),r)}
 /* 3. any moment */
 {const r=[];for(const w of [2,0,4]){for(const at of [.02,.1,.2,.3,.35,.4,.5,.8,1.1]){start([w,w===4?3:4]);P.w=w;stats();foe(590);frames(.3,hold);const on=combo('2',at);if(!on)r.push([w,at]);over()}}rec('2 pressed at any of nine moments after G starts the combo (axe, sword, daggers)',!r.length,r)}
 /* 4. worth it */
 {start([0,2]);const L=[-330,-250,-170,-90,90,170,250,330].map(d=>foe(500+d));cam=clamp(P.x-W/2,0,WW-W);frames(.3,hold);const off=foe(WW-20>cam+W+120?WW-20:cam-120);const h0=L.map(e=>e.hp),o0=off.hp;combo('2',.9);over();frames(.5,hold);const d=L.map((e,i)=>h0[i]-e.hp),want=CBOK*(CBOH[0]+CBOH[2]);out.data.dealt=d.map(Math.round);out.data.want=want;
  /* 2.12.0: 1.35 times, it was 1.8 (the owner, 2026-12-29: "nerf all duo atks damage overall") */
      rec('the total is 1.35 times both held skills for the six nearest',CBOK===1.35&&d.slice().sort((a,b)=>b-a).slice(0,6).every(v=>v>want*.8),{d,want});rec('and everybody else on the screen gets the great blow',d.every(v=>v>want*.3),{d,want});rec('nobody beyond the screen',off.hp===o0,{lost:o0-off.hp})}
 rec('no error',!scErr&&!oqErr,{scErr,oqErr});
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();
