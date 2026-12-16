/* helpers shared by the online-save tests (put in front of every test by orun.sh) */
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p);fetch(WSURL+'/done/'+window.__tok)}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const until=async(f,ms)=>{const t0=performance.now();while(!f()){if(performance.now()-t0>(ms||10000))throw new Error('timed out waiting for '+f);await wait(40)}};
const store=p=>fetch(WSURL+p,{cache:'no-store'}).then(r=>r.json());
const settled=()=>until(()=>!WS.busy&&!WS.ui&&!WS.again);
const pushed=async()=>{await wait(1800);await settled()};   /* a save goes up 1.5 s after it was made */
const fail=e=>rec('threw',false,String(e&&e.stack||JSON.stringify(e)));
window.__noCamp=1;fetch(WSURL+'/fail/off');
/* a save made on some other computer: put straight into the store */
const farSave=async(name,pw,iron,ago)=>{const k=await wsDerive(name,pw),t=Date.now()-(ago||0),sv=SAVE0();sv.mat={iron,wood:5};sv.best=7;sv.t=t;await wsReq('PUT',k.id,await wsSeal(k,name,{v:1,save:sv,run:null,rt:t}));return k};
const html=()=>$('title').innerHTML;
