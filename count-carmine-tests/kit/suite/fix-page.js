(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 window.__noCamp=1;const DT=1/120;
 const fresh=d=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=d||0;DIFF=d||0;save();startPlay();cut=null};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const def=(s,goal,t)=>({s,kind:'normal',goal:goal||'clear',th:t||'meadow',name:'Test',haz:'',chest:false,forge:false});
 const stage=(s,goal,d,t)=>{fresh(d);keys();setupStage(s,def(s,goal,t));cut=null;gs.ev=null;enemies=[];zones=[];eshots=[];chests=[];P.x=400;P.y=G;P.on=true;P.vy=0;P.hp=P.mh;P.st=P.ms};
 const foe=(t,x,ex)=>{const e=mk(t,x,FLY[t]?G-40:G,ex||{});enemies.push(e);return e};
 const run=(sec,each)=>{let t=0;while(t<sec){if(each&&each(t)===true)break;step(DT);t+=DT}return t};
 /* ---- the Contributors strip ---- */
 const cb=$('contrib'),vw=$('view'),stg=$('stage');
 rec('the Contributors strip is outside the game frame (#view) and inside #stage',!!cb&&!vw.contains(cb)&&cb.parentNode===stg&&vw.nextElementSibling===cb,{parent:cb&&cb.parentNode.id});
 rec('there is one strip, with its label and its pictures',document.querySelectorAll('#contrib').length===1&&!!$('cl-t')&&$('cl').children.length===CONTRIB.length,{n:$('cl').children.length});
 const cr=$('c').getBoundingClientRect(),vr=vw.getBoundingClientRect(),br=cb.getBoundingClientRect();
 out.data.rects={w:innerWidth,canvasBottom:cr.bottom,viewBottom:vr.bottom,contribTop:br.top,contribRight:br.right,viewRight:vr.right};
 rec('the game frame is exactly as tall as the canvas (the strip no longer stretches it)',Math.abs(vr.bottom-cr.bottom)<1.5,out.data.rects);
 rec('the strip sits under the frame, at its right end',br.top>=vr.bottom-.5&&Math.abs(br.right-vr.right)<1.5,out.data.rects);
 const rule=Array.from(document.styleSheets).flatMap(s=>{try{return Array.from(s.cssRules)}catch(e){return[]}}).map(r=>r.cssText).join('\n');
 rec('it stays hidden in full screen, and is in the page flow on narrow screens',/#stage:fullscreen #contrib\s*\{\s*display:\s*none/.test(rule)&&/max-width:\s*640px[^}]*\{\s*#contrib\s*\{\s*position:\s*static/.test(rule),{});
 /* a link clicked with the mouse gives up the keyboard focus; one opened with the keyboard keeps it */
 const a=$('cl').querySelector('a'),lab=$('cl-t');
 const click=(el,detail)=>{el.focus();const e=new MouseEvent('click',{bubbles:true,cancelable:true,detail});el.addEventListener('click',x=>x.preventDefault(),{once:true});el.dispatchEvent(e);return document.activeElement===el};
 rec('a picture link clicked with the mouse loses the focus',click(a,1)===false,{});
 rec('the "Contributors:" link too',click(lab,1)===false,{});
 rec('a link opened with the keyboard (Enter: detail 0) keeps the focus',click(a,0)===true,{});a.blur();
 /* ---- the Save tab on a plain web page ---- */
 fresh();openMenu('save');
 const tx=$('sv-cl').textContent,hd=$('sv-h').textContent;out.data.saveText=tx;out.data.saveHead=hd;
 rec('this page is neither localhost nor inside Claude',qfWeb()===true&&!onThisMac()&&!window.claude,{});
 rec('the Save tab says the progress is kept in this browser on this device',/kept in this browser, on this device/.test(tx),{tx});
 rec('that clearing the browser\'s data removes it',/clear this browser's data[^.]*, your progress is removed/.test(tx),{tx});
 rec('and that the save code is the way to keep a copy or move it',/To keep a copy, or to move your progress to another browser or device, use the save code below/.test(tx),{tx});
 rec('it no longer talks about a Claude account or a sync',!/Claude|[Ss]ync/.test(tx)&&!/Sync/.test(hd),{tx,hd});
 rec('the Sync now button (which could do nothing here) is put away',$('sv-sync').hidden===true,{});
 rec('the save code box is still right below',!!$('sv-code')&&!!$('sv-make')&&($('sv-h').compareDocumentPosition($('sv-code'))&4)>0,{});
 /* inside Claude and on localhost the old texts stay */
 window.claude={use(){}};const w2=qfWeb();render();const tx2=$('sv-cl').textContent,hid2=$('sv-sync').hidden;delete window.claude;
 rec('inside Claude the Sync now button is there',hid2===false,{hid2});
 rec('inside Claude the text is the old one',w2===false&&/Claude account/.test(tx2),{tx2:tx2.slice(0,120)});
 closeMenu();
 rec('nothing went wrong in the page',!(window.__errs||[]).length,window.__errs);
}catch(e){rec('threw',false,String(e&&e.stack||e).slice(0,600))}
finish()})();
