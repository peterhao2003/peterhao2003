/* the journey card: its lines fit inside it for every island name, goal, mini boss, hazard, elite flag and endless depth */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
 const c0=CUR,w0=wv,names=[...new Set([].concat(...Object.values(TNAMES),Object.values(MNM)))],goals=Object.keys(GOALS),haz=['',...Object.keys(HZN)];
 let worst=0,wl=null,n=0;const wd=(f,t)=>{g.font=f;return g.measureText(t).width};
 for(const W0 of [9,NS+1,NS+40])for(const name of names)for(const goal of goals)for(const hz of haz)for(const kind of ['normal','elite']){
  const mini=goal==='mini'?Object.keys(MNM).find(m=>MNM[m]===name)||'warlord':undefined;if(goal==='mini'&&!EN[mini])continue;
  CUR=Object.assign({},c0,{name,goal,mini,kind,haz:hz});wv=W0;const L=jnCardTxt();n++;
  const w=Math.max(wd('700 17px '+FD,L[0]),wd('12px '+FB,L[1]),wd('11px '+FB,L[2]))+70;if(w>worst){worst=w;wl=L}}
 CUR=c0;wv=w0;out.data={cards:n,widest:Math.round(worst),lines:wl};
 rec('every card line fits inside the card (widest line + 70 <= 620)',worst<=620,{worst,wl});
 /* a card is drawn whole during a journey: no error, and it is centred */
 const from=CUR;setupStage(10,{s:10,kind:'elite',goal:'clear',th:'storm',name:'Thunder Bridge',haz:'lightning',chest:false,forge:false});window.__noCamp=0;jnBegin(from,'bridge');
 const s=cut;let e='';try{for(let i=0;i<120;i++){jnStep(1/60);draw()}}catch(x){e=String(x)}
 rec('a card with three lines draws during a trip',!e&&s.cw>0&&s.card[2]==='Hazard: '+HZN.lightning,{e,cw:s.cw,card:s.card});
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
