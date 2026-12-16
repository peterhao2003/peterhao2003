(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
const PAY='"><img src=x onerror="window.__pwn=(window.__pwn||0)+1" data-pwn=1><b data-pwn=1>';
const KEEP=new Set(['goal','th','mini','kind','v']);
function poison(o,key,d){if(d>14)return o;if(typeof o==='string')return KEEP.has(key)?o:PAY;
 if(Array.isArray(o))return o.map(x=>poison(x,key,d+1)).concat([PAY]);
 if(o&&typeof o==='object'){const r={};for(const k in o)r[k]=poison(o[k],k,d+1);r[PAY]=PAY;return r}return o}
const pwned=()=>document.querySelectorAll('[data-pwn]').length;
function allTabs(where){for(const tab of ['skills','inv','next','shop','forge','run','save','admin']){try{if(tab==='shop'&&!(CUR&&CUR.shop))continue;if(tab==='forge'&&!FG)continue;openMenu(tab);render&&render()}catch(e){out.data['err '+where+' '+tab]=String(e).slice(0,160)}}
 try{closeMenu()}catch(e){}}
function titles(where){try{toTitle()}catch(e){}for(const v of ['menu','saves','first','diff']){try{TS.view=v;renderTitle()}catch(e){out.data['err '+where+' title '+v]=String(e).slice(0,160)}}}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;let t=0;while(t<2){step(1/120);t+=1/120}
 enemies=[];let n=0;while(!cleared&&n<900){step(1/120);n++}pending=true;NEXT=routeOpts(1)[0];menuOpen=false;closeMenu();t=0;while(t<25&&!(wv===2&&!cut)){step(1/60);t+=1/60}
 saveRaw();saveRun(true);out.data.wv=wv;out.data.run=!!RUN;
 const code=makeCode();const d=JSON.parse(decodeURIComponent(escape(atob(code.slice(4)))));out.data.hasRun=!!d.run;
 const bad=poison(d,'',0);bad.v=1;bad.seal=seal(bad);
 const bcode='CC1:'+btoa(unescape(encodeURIComponent(JSON.stringify(bad))));
 /* 1: the save code typed into the Save tab, from the title screen and during play */
 toTitle();const r1=loadCode(bcode);out.data.loadedOnTitle=r1;titles('after code on title');
 startPlay();cut=null;const r2=loadCode(bcode);out.data.loadedInPlay=r2;allTabs('after code in play');
 /* 2: a poisoned save FILE (what the server hands back) */
 try{takeFile(bad);out.data.tookFile=true}catch(e){out.data.takeFileErr=String(e).slice(0,160)}
 titles('after file');try{startPlay();cut=null}catch(e){}allTabs('after file');
 /* 3: a poisoned slot name and a poisoned run island name */
 slotOf(1).n=PAY;saveSlots();titles('slot name');
 const r=JSON.parse(JSON.stringify(RUN||{}));if(r.cur){r.cur.name=PAY;adoptRun(r,Date.now());try{resumeRun();cut=null}catch(e){}allTabs('island name')}
 out.data.domNow=pwned();
}catch(e){rec('test threw',false,String(e.stack||e))}
setTimeout(()=>{rec('no booby-trapped HTML got into the page',pwned()===0,{elements:pwned()});rec('no booby-trapped script ran',!window.__pwn,{ran:window.__pwn});finish()},800)})();
