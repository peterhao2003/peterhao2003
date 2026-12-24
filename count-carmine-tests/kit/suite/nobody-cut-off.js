/* no enemy is cut off by the little canvas it is painted in (found 2026-12-24: the raised axe of Gorrak, the yeti's paws and the brute's club ended in a straight edge, because the canvas was only 92 high
   above the feet). Every kind of enemy and every mini boss fights a hero who runs about, jumps and strikes; the rim of its canvas has to stay empty at every moment */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){window.__noCamp=1;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;const D0=out.data;const start=()=>{localStorage.clear();readSave(1);cleanSave();readRun(1);SAVE.dsel=2;DIFF=2;save();startPlay();cut=null;for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const rim=c=>{const x=c.getContext('2d'),w=c.width,h=c.height,bad=[];for(const [nm,a,b,ww,hh] of [['left',0,0,1,h],['right',w-1,0,1,h],['top',0,0,w,1],['bottom',0,h-1,w,1]]){const d=x.getImageData(a,b,ww,hh).data;let m=0;for(let i=3;i<d.length;i+=4)if(d[i]>70)m++;if(m>1)bad.push(nm+' '+m)}return bad};
 const kinds=Object.keys(EN).filter(t=>!['oqt','totem'].includes(t)),minis=Object.values(MINI);let all=0;
 for(const t of kinds){const mini=minis.includes(t),bad={};let n=0;for(let k=0;k<(mini?3:2);k++){start();let o;if(mini){setupStage(+Object.keys(MINI).find(q=>MINI[q]===t));cut=null;o=enemies.find(e=>e.mini);if(k)o.hp=o.mh*(k>1?.3:.6)}else{setupStage(9,{s:9,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;o=mk(t,560,FLY[t]?G-60:G,{});o.hp=o.mh=1e6}
   gs.ev=null;enemies=[o];P.x=400;P.y=G;P.on=true;const Q=RNG(31+k*7+t.length*3);let tt=0,i=0;for(;i<(mini?1500:800);i++){P.hp=P.mh=1e6;if(mini&&o.hp<o.mh*.25)o.hp=o.mh*.25;tt-=1/60;if(tt<=0){tt=.4+Q()*1.2;const u=Q();K.a=u<.4?1:0;K.d=u>=.4&&u<.8?1:0;if(Q()<.3)D.w=.15;if(Q()<.25)D.e=.15}hst=0;step(1/60);T+=1/60;
    if(!enemies.includes(o)){if(mini)break;o=mk(t,P.x+(Q()<.5?-150:150),FLY[t]?G-60:G,{});o.hp=o.mh=1e6;enemies=[o]}if(o.inv||o.y>H)continue;   /* a bat that has bitten is gone, a bomber too: the next one */if(i%4)continue;let sp;FRD=1;DT=1/60;try{sp=eSprite(o)}finally{FRD=0}n++;for(const b of rim(sp.c)){const q=b.split(' ')[0]+' '+o.s+' '+(o.last||'');bad[q]=(bad[q]||0)+1}}}
  all+=n;rec((EN[t].nm||t)+': nothing of it touches the rim of its canvas ('+n+' pictures)',n>100&&!Object.keys(bad).length,bad)}
 D0.pictures=all;rec('no error',!window.__errs.length,window.__errs);
}catch(e){rec('THE TEST THREW',false,String(e&&e.stack||e).slice(0,900))}
finish()})();
