/* the Full detail screen: every label on the top-left plate fits in front of its bar with every key name the game can show there
   (the short names of SGTINY, such as RMB, MMB, Spc, and the widest three-letter ones), for every weapon and every race, with and without the throwing shield (its row).
   A label that is too long is squeezed to fit (fillText's maxWidth), but never by more than 15%: past that it would be crushed */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=1;DIFF=1;save();startPlay();cut=null;SG.pref.hud='full';
 setupStage(3,{s:3,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;
 /* every label hud(0) draws with its natural width, the width it may take (maxWidth) and the bar of its row */
 const CP=CanvasRenderingContext2D.prototype,F0=CP.fillText,H0=hbar;let L=[];
 const spy=on=>{if(on){hbar=function(x,y){L.push({bar:1,x,y});return H0.apply(this,arguments)};CP.fillText=function(t,x,y,mw){L.push({t:String(t),x,y,w:this.measureText(t).width,mw,al:this.textAlign});return F0.apply(this,arguments)}}else{hbar=H0;CP.fillText=F0}};
 const tiny=Array.from(new Set(Object.values(SGTINY).concat(['MMB','F12','TAB','END','DEL','INS','Hom','Num'])));
 const H1=Object.assign({},SG.hud);let shRows=0,rows=0,worst=1,worstAt=null;const over=[],crushed=[];
 spy(1);
 const RACES=Object.keys(RC);SAVE.shs.thr=1;
 for(const she of ['','thr'])for(const race of RACES)for(const w of [0,1,2,3,4,5,6])for(const t of tiny){
  SAVE.she=she;SAVE.race=race;SAVE.wf[w]=1;P.w=w;stats();for(const a in SG.hud)SG.hud[a]=' ('+t+')';L=[];hud(0);
  for(let i=0;i<L.length;i++){const q=L[i];if(q.bar||q.al!=='left')continue;const nb=L.slice(i+1).find(r=>r.bar);if(!nb||nb.y>q.y||nb.y<q.y-14)continue;rows++;
   const room=nb.x-2-q.x,drawn=q.mw===undefined?q.w:Math.min(q.w,q.mw),sq=Math.min(1,drawn/q.w);
   if(q.x+drawn>nb.x-2+.01)over.push([race,w,q.t,Math.round(q.x+drawn),nb.x]);if(sq<worst){worst=sq;worstAt=[race,w,q.t,Math.round(q.w),Math.round(room)]}if(sq<.85)crushed.push([race,w,q.t,+sq.toFixed(2)]);if(/^Shield/.test(q.t))shRows++}}
 spy(0);Object.assign(SG.hud,H1);
 out.data={rows,shRows,races:RACES,tiny,worst:+worst.toFixed(3),worstAt,over:over.slice(0,8),crushed:crushed.slice(0,8)};
 rec('the plate was drawn with its labels and bars for '+RACES.length+' races ('+rows+' label rows looked at, '+shRows+' of them the Shield row)',RACES.length>=6&&rows>=2*RACES.length*7*tiny.length*5&&shRows>=RACES.length*3*tiny.length);
 rec('every label ends before its bar',over.length===0,over.slice(0,8));
 rec('no label is squeezed by more than 15% (worst: '+(worstAt?worstAt[2]:'-')+', '+Math.round(worst*100)+'%)',crushed.length===0,crushed.slice(0,8));
 /* today's keys: nothing is squeezed at all (the plate is drawn as it always was) */
 spy(1);let sq0=[];for(const she of ['','thr'])for(const race of RACES)for(const w of [0,1,2,3,4,5,6]){SAVE.she=she;SAVE.race=race;P.w=w;stats();L=[];hud(0);for(const q of L)if(!q.bar&&q.mw!==undefined&&q.w>q.mw)sq0.push([race,w,q.t])}spy(0);
 rec("with today's keys no label is squeezed",sq0.length===0,sq0);
 /* the case in the owner's screenshot */
 SAVE.she='';SAVE.race='vampire';P.w=5;stats();SG.hud.r=' (RMB)';spy(1);L=[];hud(0);spy(0);Object.assign(SG.hud,H1);const j=L.findIndex(q=>q.t==='Jump smash (RMB)'),jb=j>=0?L.slice(j+1).find(r=>r.bar):null;
 rec('"Jump smash (RMB)" (vampire, rapier, mouse aim) ends before its bar',j>=0&&jb&&L[j].x+Math.min(L[j].w,L[j].mw===undefined?1e9:L[j].mw)<=jb.x-2,{j,lab:L[j],bar:jb});
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
