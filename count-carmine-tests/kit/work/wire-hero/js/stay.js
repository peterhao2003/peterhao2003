(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){__OUT=out;return;out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{const DT=1/120;const run=(s,f)=>{let t=0;while(t<s){if(f)f(t);step(DT);t+=DT}};
 const keys=()=>{for(const k in D)D[k]=0;for(const k in K)K[k]=0};
 const go=(label,s,after,noCamp)=>{window.__noCamp=noCamp?1:0;localStorage.clear();readSave(1);cleanSave();save();startPlay();cut=null;setupStage(s);cut=null;enemies=[];chests=[];zones=[];eshots=[];
  run(.3);clearStage();BOFF=null;run(.2);const log=[];
  P.x=WW-300;P.y=G;P.on=true;P.vy=0;keys();press('d');let t=0;while(!pending&&t<5){step(DT);t+=DT}
  log.push('opened after '+t.toFixed(2)+'s x='+Math.round(P.x)+' WW='+WW+' camp='+!!CAMPA+' tall='+!!CUR.tall);
  t=0;while(CAMPA&&t<6){step(DT);t+=DT}run(.3);
  menuAct({},'stay');log.push('after stay x='+Math.round(P.x)+' menu='+menuOpen);
  if(after==='press')press('d');
  let re=-1;run(1.5,tt=>{if(re<0&&pending)re=tt});rel('d');
  log.push('reopened at '+re.toFixed(2)+' x='+Math.round(P.x));
  out.data[label]=log;return re};
 const r=[go('no camp anim, nothing pressed',1,'',true),go('no camp anim, press right again',1,'press',true),go('camp anim, nothing pressed',1,'',false),go('camp anim, press right again',1,'press',false)];
 rec('stay never reopens within 0.8 s when right is pressed again (no-camp cases)',[r[0],r[1]].every(x=>x<0||x>.8),r);out.data.ww=WW}catch(e){rec('threw',false,String(e.stack||e))}finish()})();
