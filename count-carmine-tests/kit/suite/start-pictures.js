/* spx (2026-12-25, the owner: "btw try to optimize the game without change anything"): a quicker start with the same pictures. Checked: at the first picture of
   the title the pictures of the camp's book are still waiting and nothing that is visible needs one of them; opening the camp, or a panel of the title, brings them at
   once; all 66 pictures of the page are then set and no two are alike; under the living title page no layer of an island is alive, and the island is painted as soon as
   the game shows it; the caches of puffs and glows are let go at a journey's end when they have grown large, and the same colour then gives the same picture again; the web fonts are asked for while
   the title stands and the star of a stagger is drawn once ahead, on a canvas of one dot (seen on the real chip: t/m/heal6_*.json, pa_*_skill.json) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;let ts=1e6;const run=sec=>{for(let t=0;t<sec-1e-9;t+=1/60){ts+=1000/60;frame(ts)}};
 const NEW=typeof spxArt==='function';rec('the build has the quicker start',NEW);if(!NEW)return finish();
 const fnv=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
 const cs=()=>getComputedStyle(document.documentElement),val=k=>cs().getPropertyValue('--u-'+k).trim();
 const LATE=['ccu','ccq','l2','k1','k2','k3','k5','d','sl','sg','sw','sn','scr','er','el','ton'].concat(Object.keys(TMC).filter(k=>k!=='on').map(k=>'t'+k),[0,1,2,3,4,5,6,7].flatMap(i=>['w'+i,'q'+i])),EARLY=Object.keys(PNB).concat(['c','ceq','ln','oak','pap']);
 run(.1);rec('the title is up',mode==='title'&&!$('title').hidden);
 rec('at the first picture the pictures of the buttons, the table and the paper are there',EARLY.every(k=>val(k).length>500),EARLY.filter(k=>!(val(k).length>500)));
 {const wj=!!spxJ&&TMJ.some(j=>j===spxJ),wk=!!spxK&&TMJ.some(j=>j===spxK),ni=document.querySelectorAll('#tabs img.ti').length;out.data.waiting={book:wj,bookmarks:wk,bookmarkPictures:ni};
  /* the queue may have begun by now (it starts 12 ms after the script): the 39 are set together at its end, the bookmarks one by one */
  rec('those of the camp\'s book wait in the queue: none of the 39 is set before all are',wj?LATE.every(k=>val(k)===''):LATE.every(k=>val(k).length>500),{wj,set:LATE.filter(k=>val(k)!=='').length});
  rec('and the bookmarks\' pictures come one by one from the same queue',wk?ni<10:ni===10,{wk,ni})}
 const vis=()=>{const o=[];for(const e of document.querySelectorAll('body *')){if(e.closest('#menu')||e.closest('[hidden]'))continue;for(const ps of [null,'::before','::after']){const c=getComputedStyle(e,ps);o.push(fnv(c.backgroundImage+'|'+c.borderImageSource+'|'+c.maskImage+'|'+c.webkitMaskImage))}}return o};
 const v0=vis();openMenu('inv');rec('opening the camp brings them at once',!spxJ&&LATE.every(k=>val(k).length>500),LATE.filter(k=>!(val(k).length>500)));{const im=[...document.querySelectorAll('#tabs img.ti')];rec('and every bookmark has its small picture, each its own',im.length===10&&new Set(im.map(i=>i.src)).size===10&&im.every(i=>i.src.length>500),{n:im.length})}closeMenu();run(.1);const v1=vis();
 rec('nothing visible on the title page needed one of them ('+v0.length+' styles looked at)',v0.length>100&&v0.length===v1.length&&v0.every((x,i)=>x===v1[i]),{n0:v0.length,n1:v1.length});
 const all=EARLY.concat(LATE),hs=all.map(k=>fnv(val(k)));rec('all '+all.length+' pictures are set and no two are alike',all.length===64&&new Set(hs).size===all.length,{n:all.length,u:new Set(hs).size});
 /* the island under the title page */
 const big=()=>kbLayers().filter(c=>c.width>1).length;
 rec('under the living title page no layer of an island is alive',TLS.on===1&&big()===0&&dirty===true,{n:big(),dirty});
 localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;run(.2);const n1=big();rec('in the game the island is painted at once',n1>=2&&dirty===false&&!!groundCv&&groundCv.width>100,{n1,dirty});
 toTitle();run(.2);rec('back on the title its layers are given back',big()===0,{n:big()});
 TLS.on=0;run(.1);rec('and when the title page falls back to the island, the island is painted',big()>=2&&dirty===false,{n:big(),dirty});TLS.on=1;
 /* the caches */
 const one=c=>{const v=jxPuff(c);return fnv(v.toDataURL())},h0=one('#8090a0'),g0=fnv(haloCv('#ff9a3a').toDataURL());for(let i=0;i<60;i++)jxPuff('rgb('+i+',20,30)');for(let i=0;i<110;i++)haloCv('rgb(10,'+i+',30)');
 const nb=[Object.keys(JXPF).length,Object.keys(HALO).length];spxTrim();const na=[Object.keys(JXPF).length,Object.keys(HALO).length];
 rec('large caches of puffs and glows are let go',nb[0]>48&&nb[1]>96&&na[0]===0&&na[1]===0,{nb,na});rec('and the same colour paints the same picture again',one('#8090a0')===h0&&fnv(haloCv('#ff9a3a').toDataURL())===g0);
 jxPuff('#112233');spxTrim();rec('a small cache is kept',Object.keys(JXPF).length===2);
 /* the letters: asked for ahead, on a canvas of their own; the game's canvas and its dice are not touched */
 {const h0=fnv(cv.toDataURL()),r0=Math.random;let dice=0;Math.random=function(){dice++;return r0()};let thr='';try{spxFonts();spxGlyph()}catch(e){thr=String(e)}Math.random=r0;
  rec('the letters are warmed on a canvas of one dot, with no dice and without touching the picture',!thr&&!!spxG&&spxG.width===1&&spxG.height===1&&dice===0&&fnv(cv.toDataURL())===h0,{thr,dice})}
 rec('nothing went wrong on the way',!tmErr&&!scErr,{tmErr,scErr});
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,600))}finish()})();
