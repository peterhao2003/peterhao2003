/* the travel book (the owner, 2026-12-24, about the page that showed it: "can you do it for the whole ui?"): the camp is one open book. Nothing of a part may get lost between its pages, pages turn by key,
   corner and wheel, no drawing lies on a text, the inks can be read on the paper, and none of it touches the dice or the rules.
   2.18.0: the same again for a hero in the whole leather set and for a mix of plate and leather (one more perk and up to two more relics in the Inventory) */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
window.requestAnimationFrame=()=>0;
try{const NEW=typeof tmInit!=='undefined';rec('the build has the book',NEW);if(!NEW)return finish();
 window.__noCamp=1;window.__noFast=1;$('stage').style.width='1440px';$('stage').style.maxWidth='none';document.body.style.width='1500px';{const s=document.createElement('style');s.textContent='*{animation:none!important;transition:none!important}';document.head.appendChild(s)}
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};let ts=1e6;const go=(sec,fn)=>{for(let t=0;t<sec-1e-9;t+=1/60){ts+=1000/60;hst=0;frame(ts);if(fn)fn()}};
 const rich=(AW)=>{localStorage.clear();readSave(1);cleanSave();readRun(1);for(const k of [1,2,3,4,5,6,7])SAVE.wf[k]=1;SAVE.wl=[0,1];SAVE.oq=7;for(const p of Object.keys(PK)){SAVE.perks.push(p)}for(const r of Object.keys(RL))SAVE.relics.push(r);for(const k of AW||['helm','chest','legs','boots']/* the plate set: one piece per place (2.18.0 has leather too) */){SAVE.ar[k]=1;SAVE.aw.push(k)}if(AW){SAVE.mat.leather=20;for(const k of AW)SAVE.al[k]=AR[k].lth?3:1}SAVE.shs={std:3,thr:2,lng:1};SAVE.she='std';SAVE.races=Object.keys(RC).filter(k=>k!=='human');cleanSave();save();startPlay();cut=null;P.sp=30;SAVE.mat.iron=40;SAVE.mat.wood=20;P.bo={};for(const k of Object.keys(BOONS).slice(0,9))P.bo[k]=1;stats();keys()};
 const isle=(def)=>{setupStage(6,Object.assign({s:6,kind:'normal',goal:'clear',th:'autumn',name:'Emberleaf Grove',haz:'',chest:false,forge:true},def||{}));cut=null;gs.ev=null;fade=0;enemies=[];cleared=true;go(.2)};
 const open=t=>{openMenu(t);showMenu();mtab=t;render();tmFit()};
 /* 2.18.0: three passes: plate (as before, its names unchanged), the whole leather set, and a mix (plate helmet and leggings, leather jerkin and boots) */
 const rec0=rec,out0=out,LEA=typeof ARL!=='undefined'&&typeof LTH!=='undefined';
 for(const [tag,AW] of [['',null],['in the leather set: ',['lhelm','lchest','llegs','lboots']],['plate helmet and leggings, leather jerkin and boots: ',['helm','lchest','legs','lboots']]]){
 if(tag&&!LEA){rec0(tag+'the build has the leather armor',false);continue}
 const rec=(n,ok,info)=>rec0(tag+n,ok,info),out={data:tag?(out0.data[tag]={}):out0.data};if(menuOpen)closeMenu();pending=false;
 rich(AW);isle();
 if(tag)rec('he wears what this pass says, and the jerkin and the leggings give their pockets',JSON.stringify(SAVE.aw)===JSON.stringify(AW)&&pkCap()===3&&relCap()===(AW.includes('legs')?4:3),{aw:SAVE.aw,pk:pkCap(),rl:relCap()});
 const R=e=>e.getBoundingClientRect(),m=$('menu'),U=()=>{const p=$('tab-'+mtab);return p.getBoundingClientRect().width/1244};   /* one unit: a part is 1244 of them wide */
 /* 1. every part: all that can be seen of it lies inside a page, on some double page, and the page numbers say how many there are */
 const parts=['forge','inv','skills','race','run','save','sound'],lost=[],cnt={};
 for(const t of parts){open(t);[...$('tab-'+t).querySelectorAll('.cfb')].forEach(b=>{if(/more/i.test(getComputedStyle(b,'::before').content+getComputedStyle(b,'::after').content))b.click()});tmFit();const p=$('tab-'+t),u=U(),n=tmCount();cnt[t]=n;const b0=R(p);
  for(const e of p.querySelectorAll('.card,.slot,h3,.r,.bt button,p')){if(!e.offsetParent||e.closest('.fp')||e.closest('.cfz'))continue;const r=R(e);if(r.width<2||r.height<2)continue;const x=(r.left-b0.left)/u,y=(r.top-b0.top)/u,w=r.width/u,h=r.height/u,c=Math.floor((x+4)/678),inCol=x-c*678;if(y<-6||y+h>650||c<0||c>=n*2||inCol+w>566+26)lost.push([t,(e.id||e.className||e.tagName)+' '+e.textContent.trim().slice(0,24),Math.round(x),Math.round(y),Math.round(w),Math.round(h),n])}}
 out.data.pages=cnt;rec('every card, heading, line and button of the seven parts lies inside one of its pages ('+Object.values(cnt).reduce((a,b)=>a+b,0)+' double pages)',!lost.length,lost.slice(0,8));
 /* 2. turning */
 {open('inv');const n=tmCount();TMP.inv=0;tmShow(n);const a=[TMP.inv];D.d=.15;go(.03);a.push(TMP.inv);D.a=.15;go(.03);a.push(TMP.inv);$('tmn').click();a.push(TMP.inv);$('tmb').click();a.push(TMP.inv);D.a=.15;go(.03);a.push(TMP.inv);out.data.turn=[n,a];
  rec('the Inventory has several double pages; D and A and the two corners turn them, and before the first page nothing happens',n>2&&a.join()==='0,1,0,1,0,0',out.data.turn);
  for(let i=0;i<n+2;i++)tmTurn(1);rec('after the last page it stops, and says which page it is',TMP.inv===n-1&&$('tmp').textContent==='page '+n+' of '+n&&$('tmn').hidden,[TMP.inv,$('tmp').textContent])}
 /* 3. drawings and texts */
 {const over=[];for(const t of parts){open(t);const p=$('tab-'+t),u=U();const T=[...p.querySelectorAll('.card,.slot,h3,.info,.bt')].filter(e=>e.offsetParent&&!e.closest('.cfz')&&!e.closest('.fp')).map(e=>{const r=R(e);return{left:r.left,right:r.right,top:r.top,bottom:r.bottom,t:(e.id||e.className||e.tagName)+' '+e.textContent.trim().slice(0,30)}}).filter(r=>r.right-r.left>2);for(const c of p.querySelectorAll('canvas.fd')){if(c.hidden||!c.offsetParent)continue;if(t==='sound')out.data.snd=[tmEnd(),c.style.left,c.style.top,tmCount(),[...p.children].map(e=>e.className||e.id||e.tagName).slice(-6)];const a=R(c);for(const b of T){const w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>14*u&&h>14*u){over.push([t,c.id,Math.round(w/u),Math.round(h/u),b.t,'drawing '+[a.left,a.top,a.width,a.height].map(v=>Math.round(v/u)).join(),'text '+[b.left,b.top,b.right-b.left,b.bottom-b.top].map(v=>Math.round(v/u)).join()]);break}}}}rec('no drawing lies on a text',!over.length,over)}
 /* 4. inks on paper */
 {const L3=a=>{const v=a.map(q=>q/255).map(q=>q<=.03928?q/12.92:Math.pow((q+.055)/1.055,2.4));return.2126*v[0]+.7152*v[1]+.0722*v[2]},lum=c=>L3([1,3,5].map(i=>parseInt(c.slice(i,i+2),16))),bad=[];open('skills');tmPaint();const sh=$('tms'),q=sh.width/1440,d=sh.getContext('2d').getImageData(Math.round(860*q),Math.round(200*q),Math.round(380*q),Math.round(420*q)).data,av=[0,0,0];for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)av[k]+=d[i+k];const n0=d.length/4,paper=av.map(v=>v/n0),pa=L3(paper);out.data.paper=paper.map(Math.round);for(const k in ICH){const c=icInk(k),r=(pa+.05)/(lum(c)+.05);if(!(r>=4.5))bad.push([k,c,+r.toFixed(2)])}rec('every colour with a meaning is an ink that can be read on the paper (4.5 to 1 or better)',!bad.length,bad)}
 /* 5. the mini bosses' faces */
 {const u=new Set();for(const k of Object.values(MINI))u.add(icon('isle','mini_'+k));rec('each of the six mini bosses has a face of its own',u.size===6,u.size)}
 /* 6. no dice, no rules */
 {const r0=Math.random;let n=0;const st=JSON.stringify([SAVE,P.sp,P.hp]);Math.random=function(){n++;return r0()};try{for(const t of parts)open(t);tmTurn(1);tmTurn(-1)}finally{Math.random=r0}rec('opening every part and turning pages changes nothing of the game',JSON.stringify([SAVE,P.sp,P.hp])===st,n);out.data.dice=n}
 /* 7. the offer: three boons, the roll and the way ahead on one double page */
 {isle({forge:false});wv=7;const id=Object.keys(BOONS).filter(k=>!BOONS[k].cu&&!bo(k)).slice(0,2),bad=[];for(const c of Object.keys(BOONS).filter(k=>BOONS[k].cu)){BOFF={ids:id.concat(c),done:null};pending=true;open('next');const p=$('tab-next'),b0=R(p),u=U(),col=e=>Math.floor(((R(e).left-b0.left)/u+4)/678);const L=[...$('bnl').querySelectorAll('.card')].map(col),rl=$('bnl').querySelector('[data-rl]')||p.querySelector('[data-rl]'),h=col($('rth'));if(L.some(v=>v!==0)||!rl||col(rl)!==0||h!==1)bad.push([c,L.join(),rl?col(rl):-1,h])}rec('with any cursed boon as the third card all three and "Roll again" stand on the left page, the way ahead on the right one',!bad.length,bad);pending=false}
 /* 8. narrow: one sheet, everything in reach */
 {$('stage').style.width='420px';closeMenu();open('skills');const wd=m.classList.contains('wd');rec('in a narrow window it is one sheet that scrolls, without drawings',!wd&&m.scrollHeight>m.clientHeight-2&&[...m.querySelectorAll('canvas.fd')].every(c=>!c.offsetParent),[wd,m.scrollHeight,m.clientHeight]);$('stage').style.width='1440px'}
 }
 rec('no error',!window.__errs.length&&!tmErr,[window.__errs,tmErr]);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
