/* the levels of the ocean quest in the Debug tab (the owner, 2026-12-24: "also add all hydra levels in the dubug menu"): five buttons, the crab, the serpent, and the Hydra with three, two and one head left.
   Each works from the title page and in the middle of a run, starts the right fight, and the hero comes with air and health */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const D0=out.data;let ts=performance.now();
 const fresh=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wf[1]=1;SAVE.wl=[0,1];save();ADM=true};const fr=n=>{for(let i=0;i<n;i++){ts+=1000/60;hst=0;frame(ts);if(typeof P==='object'&&P)P.hp=P.mh}};
 const want={1:['oq',1,3,3],2:['oq',2],3:['oq',3,3],'3b':['oq',3,2],'3c':['oq',3,1]};
 fresh();toTitle();openMenu('admin');renderAdm();const B=[...document.querySelectorAll('#adl [data-adm^="sea:"]')];rec('five buttons under the heading "Ocean quest"',B.length===5&&/Ocean quest/.test(document.getElementById('adl').textContent),B.map(b=>b.textContent));
 rec('each says what it starts',B.length===5&&new Set(B.map(b=>b.textContent.trim())).size===5&&B.every(b=>b.textContent.trim().length>3),B.map(b=>b.textContent));
 for(const from of ['title','play'])for(const k of ['1','2','3','3b','3c']){fresh();if(from==='title'){toTitle()}else{startPlay();cut=null;setupStage(3);cut=null;fr(20)}openMenu('admin');renderAdm();const b=document.querySelector('#adl [data-adm="sea:'+k+'"]');if(!b){rec(from+' '+k,false,'no button');continue}b.click();fr(90);cut=null;
  const q=gs.oqB,al=q?foes(1).filter(o=>o.t==='oqt'&&o.hp>0).length:0,hd=q&&q.st&&q.st.hd?q.st.hd.filter(h=>h.o&&!h.o.dead&&h.o.hp>0).length:0,r={mode,menu:menuOpen,goal:CUR.goal,lv:CUR.oq,targets:al,heads:hd,hp:P.hp/P.mh,water:wtY()!==null};D0[from+k]=r;
  rec('from the '+(from==='title'?'title page':'middle of a run')+', '+k+': the fight has begun',mode==='play'&&!menuOpen&&q&&CUR.goal===want[k][0]&&CUR.oq===want[k][1]&&al>0&&r.hp===1&&r.water,r);
  if(want[k][1]===3)rec('... the Hydra has '+want[k][2]+' heads left',hd===want[k][2],r)}
 rec('no error',!window.__errs.length&&!oqErr,[window.__errs,oqErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}finish()})();
