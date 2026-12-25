/* Who beat him (dfw): the "Defeated" sheet is a page of the knight's own, so he says who it was, and a poster with that one's picture hangs on its corner. Every ordinary enemy that strikes may beat
   the hero once, by its own rules, and is named rightly; so are lightning, the water, the edge of the island, the mini bosses, the Count and the beasts of the sea; a blow nobody signed for is
   nobody's; every line fits the sheet, uses no word a player should not read, and no two are alike; the poster hangs there, with the picture of the culprit */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]).concat(typeof scErr==='string'&&scErr?['scene: '+scErr]:[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;
 let ts=1e6;const frames=(sec,each)=>{for(let t=0;t<sec-1e-9;t+=1/60){if(each&&each()===true)break;ts+=1000/60;frame(ts)}};
 const start=(d)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.wl=[0];SAVE.dsel=d;DIFF=d;save();for(const k in K)K[k]=0;for(const k in D)D[k]=0;scErr='';startPlay();cut=null;fade=0;lastMode=mode};
 const isle=(s,th,goal)=>{setupStage(s,{s,kind:'normal',goal:goal||'clear',th,name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];chests=[];P.x=500;P.y=G;P.on=true};
 const weak=()=>{P.hp=1;P.hurt=0;P.stun=0;P.swUsed=1;P.hlUsed=1};const words=()=>{const l=[],f=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t){l.push(String(t));return f.apply(this,arguments)};try{draw()}finally{CanvasRenderingContext2D.prototype.fillText=f}return l};
 const bad=[],shown=[];for(const k in EN){if(MB[k]||k==='oqt'||k==='totem'||k==='tgob')continue;let ok=0,got=null;for(const dx of [55,150,260]){start(1);isle(9,'meadow');PL=[];const e=mk(k,500+dx,FLY[k]?G-60:G,{tm:.2});enemies.push(e);frames(16,()=>{if(mode==='lose')return true;weak();return!enemies.length});got=[mode,DFWK];if(mode==='lose'){ok=DFWK===k;break}}
  if(!ok)bad.push([k,got]);else{const w=words();if(!w.includes(DFWT[k][1])||!w.includes('Wanted')&&!(DFWP&&DFWP.c)||!w.some(x=>/efeated/.test(x)))shown.push([k,w.slice(-14)])}}
 rec('every ordinary enemy that beats him is named rightly',!bad.length,bad);rec('and the sheet says his line and shows the poster',!shown.length,shown.slice(0,5));
 const m2=[];for(const [i,k] of [[4,'warlord'],[8,'archmage'],[12,'golem'],[15,'necro'],[18,'duelist'],[21,'champion']]){start(1);setupStage(i,routeOpts(i)[0]);cut=null;gs.ev=null;frames(.2,()=>{P.hp=P.mh});weak();hurtP(999);frames(.1);if(DFWK!==k||!DFWT[k])m2.push([k,DFWK,mode])}
 start(1);setupStage(NS,routeOpts(NS)[0]);cut=null;frames(.2,()=>{P.hp=P.mh});weak();hurtP(999);frames(.1);if(DFWK!=='count')m2.push(['count',DFWK,mode]);
 for(let L=1;L<4;L++){start(2);setupStage(OQ_AT-1,oqDef(L));cut=null;gs.ev=null;frames(.2,()=>{P.hp=P.mh});weak();hurtP(999);frames(.1);if(DFWK!==OQ_KEYS[L-1]||!DFWT[DFWK])m2.push([OQ_KEYS[L-1],DFWK,mode])}
 rec('mini bosses, the Count and the beasts of the sea too',!m2.length,m2);
 {start(1);isle(3,'meadow','chase');GX0=300;P.x=200;P.y=H+60;P.on=false;P.vy=200;weak();frames(.2);const a=DFWK;start(1);isle(6,'meadow');dfwBy('wolf',0);frames(.2,()=>{P.hp=P.mh});weak();hurtP(999);frames(.1);const b=DFWK,w=words();rec('the edge of the island is named; a blow nobody signed for is nobody\'s, not the last one\'s',a==='fall'&&b===''&&w.includes('The islands were too strong this time.'),{a,b})}
 {const L=Object.entries(DFWT),long=[],T1=new Set();g.save();g.font='400 18px '+PNF;for(const [k,[n,l]] of L){if(g.measureText(l).width>470||l.length>72||/\b(isle|foe|peril|undefined)\b/i.test(n+' '+l)||T1.has(l))long.push([k,l]);T1.add(l)}g.restore();out.data.lines=L.length;rec(L.length+' lines: each fits the sheet, no two alike, no word a player should not read',!long.length&&L.length>30,long)}
 rec('no error',!scErr&&!oqErr,{scErr,oqErr});
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();
