/* How long single frames take with the real graphics card: run with run-gpu.sh (run.sh draws in software and says little about real play).
   1500 frames on island 20, spaced 4 ms apart like a 250 Hz screen, so the card is idle between frames as in real play.
   Prints the median, the 99th percentile and the slowest frame in milliseconds. Not a pass/fail test: compare two versions of the game. */
(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{let ren='?';try{const g=document.createElement('canvas').getContext('webgl');const e=g.getExtension('WEBGL_debug_renderer_info');ren=g.getParameter(e?e.UNMASKED_RENDERER_WEBGL:g.RENDERER)}catch(e){ren='no webgl: '+e}
 window.__noCamp=1;window.__noFast=1;window.requestAnimationFrame=()=>0;localStorage.clear();readSave(1);cleanSave();readRun(1);save();startPlay();cut=null;
 Object.defineProperty(window,'devicePixelRatio',{value:2.5,configurable:true});fit();
 let ts=1e6;const isle=s=>{setupStage(s,{s,kind:'normal',goal:'clear',th:'dusk',name:'T',haz:'',chest:false,forge:false});cut=null;gs.ev=null;enemies=[];fade=0;P.x=300;P.y=G;P.on=true};
 isle(19);for(let i=0;i<240;i++){ts+=1000/60;frame(ts)}
 /* force the pixels to really arrive: read one pixel of the main canvas after each batch */
 const sync=()=>{try{cv.getContext('2d')}catch(e){}};
 /* frames spaced 4 ms apart in real time (like a 250 Hz screen), so the graphics card is idle between frames as in real play */
 const spin=ms=>{const t=performance.now()+ms;while(performance.now()<t){}};
 const dur=[];for(let i=0;i<1500;i++){ts+=1000/60;spin(4);const a=performance.now();frame(ts);dur.push(performance.now()-a)}
 const z=dur.slice(60).sort((x,y)=>x-y),q=p=>+z[Math.floor(z.length*p)].toFixed(2);
 const d={ren:String(ren).slice(0,60),S,frames:z.length,median:q(.5),p99:q(.99),max:+z[z.length-1].toFixed(2),over2ms:z.filter(x=>x>2).length,over4ms:z.filter(x=>x>4).length,looks:typeof kbHeals==='number'?Math.round(1500/60):0,heals:typeof kbHeals==='number'?kbHeals:'-'};
 out.data=d;rec('ran',1)
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
