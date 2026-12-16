/* r-fin: every sound name the finishers play (8 weapons x 6 minis + the Count, played to the end) has a recipe; how often each plays per scene */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.requestAnimationFrame=()=>0;window.__noFast=1;const DT=1/120;
 const fresh=d=>{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const arm=(w,o)=>{if(w==='fists'){SAVE.wf[4]=1;P.w=4;stats();P.dg=0;if(o===B){B.stuck=1;knives.push({x:B.x+300,y:G-40,vx:900,vy:0,a:0,tr:0,d:16,k:'D',dag:1,hit:[]})}else{o.stuck=1;drops.push({x:o.x-150,y:G-2,vy:0,on:true})}}else{SAVE.wf[w]=1;P.w=w;stats();if(w===4)P.dg=2}};
 let sn=[];const sf0=window.sfx;window.sfx=(n,o)=>{if(SCN)sn.push(n+(o&&o.k?'_'+o.k:''));return sf0(n,o)};
 const miss={},per={};
 for(const w of [0,1,2,3,4,5,6,'fists'])for(const b of ['warlord','archmage','golem','necro','duelist','champion','count']){
  let o;if(b==='count'){fresh(2);setupStage(NS,routeOpts(NS)[0]);cut=null;B.s='idle';B.t=9;B.x=560;B.y=G-34;B.ph=3;B.guard=0;P.x=480;o=B}
  else{fresh(0);const s=+Object.keys(MINI).find(k=>MINI[k]===b);setupStage(s);cut=null;gs.ev=null;o=enemies.find(e=>e.mini);o.x=500;o.y=G;o.s='idle';o.tm=9;o.inv=0;o.guard=0;eshots=[];zones=[];P.x=430}
  P.y=G;P.on=true;P.f=1;arm(w,o);o.hp=1;window.__noCamp=0;sn=[];hurtFoe(o,999,'H');let n=0;while(SCN&&n<1200){step(DT);n++}window.__noCamp=1;
  const L=sn.slice();per[w+' '+b]=L.join(' ');for(const x of L){if(!SFX[x]&&!SFX[x.replace(/_[a-z]+$/,'')])miss[x]=(miss[x]||0)+1}
  const c={};L.forEach(x=>c[x]=(c[x]||0)+1);const RP={fin_spear_jab:12,fin_bow_mark:6,fin_bow_loose:8,fin_bow_hit:6,fin_dag_blink:8,fin_dag_stab:8};   /* one per jab, arrow, blink, stab: the barrages the owner asked for */
  const many=Object.keys(c).filter(x=>c[x]>(RP[x]||4));rec(w+' '+b+': no sound repeats more than 4 times (a barrage: once per blow)',!many.length,{many:many.map(x=>x+'x'+c[x])})}
 rec('every sound the finishers play has a recipe',!Object.keys(miss).length,miss);out.data.per=per;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
