/* test: every STYLE.md snippet runs on every theme (and the title theme) without throwing, leaves the canvas state clean, and is fast */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();readRun(1);startPlay();cut=null;
 const ks=Object.keys(TH),bad=[],J={};let ms=0,n=0;
 for(const k of ks.concat(['TTH'])){const t=k==='TTH'?TTH:TH[k];th=t;BGC=null;const p=K_pal(t),r=RNG(5);
  for(const v of ['glow','trunk','bird','water','cave','wood','hill'])(Array.isArray(p[v])?p[v]:[p[v]]).forEach(c=>{if(!/^#[0-9a-f]{6}$/i.test(c))bad.push(k+' '+v+' '+c)});
  try{const t0=performance.now();g.save();
   g.beginPath();g.rect(0,100,200,300);K_rockFill(p,0,100,200,300,r);g.beginPath();g.rect(0,370,800,80);K_rockFill(p,0,370,800,80,r);K_post(p,50,300,44);K_rope(p,50,270,250,270,16);K_plank(p,100,300,.1);
   K_water(p,0,300,370,14,1.3);K_ripple(p,40,372,12,1.3);const fc=K_fallCv(p,34,160);K_fall(p,fc,400,100,200,1.3);K_stalactite(p,200,0,30,7);
   K_dark(J,[[300,300,100],[100,300,80,p.glow]],.8);K_crystal(p,500,370,1,1.3);K_flame(600,370,1,1.3);K_torch(p,650,250,1.3);
   K_steps(['#2e2640','#4a4060','#6a5e86'],100,400,6,28,11);K_castle(560,330,.8,'#1a1024','#ffb04a',1.3);K_snowCap(p,0,200,100);K_tuft(p,300,370,1,1.3);
   K_snag(p,700,370,1);K_tree(p,720,370,1,RNG(3));K_bird(p,300,80,1,1.3,0);K_eagle(p,400,90,1,1.3,1);K_sign(p,500,370,'Isle 6 of 23');K_peak(p,300,300,80,100);
   K_rainbow(p,300,300,60);blit(K_cloudSeaCv(p,300),0,330);
   if(g.globalAlpha!==1||g.globalCompositeOperation!=='source-over')bad.push(k+' left alpha/composite changed');
   if(typeof g.getLineDash==='function'&&g.getLineDash().length)bad.push(k+' left a line dash');
   g.restore();ms+=performance.now()-t0;n++}
  catch(e){bad.push(k+' threw '+String(e.stack||e).slice(0,300))}}
 rec('every snippet runs on all '+(ks.length+1)+' themes, colours are #rrggbb, canvas state restored',bad.length===0,bad);
 out.data.msPerTheme=+(ms/Math.max(1,n)).toFixed(2);
 /* per-frame snippets only (cached canvases excluded): must be cheap */
 th=TH.night;const p=K_pal(th),fc=K_fallCv(p,40,180),t0=performance.now();for(let i=0;i<60;i++){K_fall(p,fc,400,100,200,i/60);K_water(p,0,300,370,14,i/60);K_crystal(p,500,370,1,i/60);K_torch(p,650,250,i/60);K_rope(p,50,270,250,270,16);K_bird(p,300,80,1,i/60,0);K_eagle(p,400,90,1,i/60,1);K_dark(J,[[300,300,100],[100,300,80,p.glow]],.8)}
 const per=(performance.now()-t0)/60;out.data.msPerFrameAnimated=+per.toFixed(2);rec('the animated snippets together cost under 4 ms a frame',per<4,{per});
 /* no top-level const/let in the snippet source (two scene files pasting the same const would break the whole page) */
 rec('snippets define only K_ functions',Object.keys(window).filter(k=>/^K_/.test(k)).every(k=>typeof window[k]==='function'),Object.keys(window).filter(k=>/^K_/.test(k)));
}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
