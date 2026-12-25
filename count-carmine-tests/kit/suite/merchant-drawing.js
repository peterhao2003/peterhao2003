/* The drawing on the merchant's right page listens to a finger. Checked with real pointer events on it: a tap beside it does nothing; its moods change one by one; what the last one brings comes once
   per merchant, is written on the page, is kept with the run and cannot be had twice; the next merchant starts anew; no text of the game tells of it before */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=(window.__errs||[]);const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.requestAnimationFrame=()=>0;window.__noFast=1;window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 let ts=1e6;const frames=n=>{for(let i=0;i<n;i++){ts+=1000/60;frame(ts)}};
 const B4=Object.keys(BOONS).filter(k=>!BOONS[k].cu).slice(0,3),rest=s=>({s,kind:'rest',goal:'rest',th:'autumn',name:TNAMES.autumn[0],haz:'',chest:false,forge:false,shop:[{k:'boon',id:B4[0],cost:6,sold:0},{k:'boon',id:B4[1],cost:20,sold:0},{k:'boon',id:B4[2],cost:2,sold:0},{k:'armor',id:'boots',cost:AR.boots.c,sold:0}]});
 const open=s=>{setupStage(s,rest(s));cut=null;frames(5);P.sp=99;openMenu('shop');showMenu()};const cost=()=>CUR.shop.map(i=>i.cost);
 open(6);const c=$('fd-shop2');rec('the cat is on the merchant\'s page',!!c&&catN()===0&&TMD.shop2.key()==='c0');
 /* the drawing has no size in a test without a layout pass: give it one */
 c.hidden=false;c.style.cssText='display:block !important;position:absolute;left:0;top:0;width:600px;height:186px;opacity:1;pointer-events:auto';
 const pat=(x,y)=>{const r=c.getBoundingClientRect(),e=new PointerEvent('pointerdown',{bubbles:true,cancelable:true,clientX:r.left+x*r.width/600,clientY:r.top+y*r.height/186,pointerType:'mouse'});c.dispatchEvent(e);return e.defaultPrevented};
 {const r=c.getBoundingClientRect();out.data.size=[c.clientWidth,c.clientHeight,Math.round(r.width),Math.round(r.height),getComputedStyle(c.parentElement).display,c.parentElement.hidden,$('menu').hidden,getComputedStyle($('menu')).display]}
 const heard=[];const s0=sfx;sfx=function(n){heard.push(n);return s0.apply(this,arguments)};
 const a=cost(),beside=pat(480,60),n0=catN();rec('a tap on the words beside it does nothing',!beside&&n0===0&&!heard.length,{beside,n0,heard});
 pat(150,100);const n1=catN();pat(150,100);const n2=catN(),b=cost();rec('the first two pats wake it, the prices stay',n1===1&&n2===2&&String(a)===String(b)&&heard.filter(x=>x==='cat_purr').length===2,{n1,n2,a,b,heard});
 CUR.shop[1].sold=1;pat(150,100);const d=cost(),n3=catN(),html=$('shl').innerHTML;rec('the third makes it happy: a tenth less, at least one point; what is sold and what costs one or two stays',n3===3&&d[0]===5&&d[1]===20&&d[2]===2&&d[3]===AR.boots.c-Math.max(1,Math.round(AR.boots.c*.1)),{n3,d});
 rec('the old price stands struck out beside the new one',/<s class="op">6<\/s>/.test(html),html.slice(0,200));
 pat(150,100);pat(150,100);rec('more pats: it purrs, the prices stay',String(cost())===String(d)&&heard.filter(x=>x==='cat_purr').length===5,{c:cost()});
 const sp=P.sp;buy(0);rec('buying takes the new price',P.sp===sp-5,{sp,now:P.sp});
 saveRun();readRun(1);const k=cleanDef(RUN);rec('it is kept with the run, and the prices with it',k.pat===1&&k.shop[3].cost===d[3]&&k.shop[1].cost===20,{pat:k.pat,shop:k.shop.map(i=>i.cost)});
 CUR=k;pat(150,100);pat(150,100);pat(150,100);rec('after a reload it cannot be had twice',CUR.shop[3].cost===d[3],CUR.shop.map(i=>i.cost));
 closeMenu();open(12);rec('the next merchant has a sleeping cat and full prices',catN()===0&&CUR.shop[0].cost===6,{n:catN(),c:cost()});sfx=s0;
 rec('the purr is a sound of both tables',!!SFX.cat_purr);
 const told=[document.body.innerText||'',JSON.stringify(typeof TIPS==='object'?TIPS:'')].join(' ');rec('no text tells of it',!/\bpat (the|a) cat\b|\bdiscount\b|cheaper/i.test(told),told.match(/.{30}(discount|cheaper).{30}/i));
 rec('no error',!tmErr,tmErr);
}catch(e){rec('test ran without throwing',false,String(e&&e.stack||e))}
finish()})();
