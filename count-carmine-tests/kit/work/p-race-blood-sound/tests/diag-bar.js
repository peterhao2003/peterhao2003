(function(){const out={steps:[],data:{}};const rec=(n,ok,info)=>out.steps.push({name:n,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{window.__noCamp=1;localStorage.clear();readSave(1);cleanSave();SAVE.races=['vampire'];SAVE.race='vampire';SAVE.wf={1:1,5:1};SAVE.wl=[0,5];save();startPlay();cut=null;
 setupStage(4,{s:4,kind:'normal',goal:'clear',th:'meadow',name:'Test',haz:'',chest:false,forge:false});cut=null;gs.ev=null;
 P.w=0;stats();P.x=380;P.f=1;const z=mk('zombie',P.x+50,G,{tm:1e9,s:'stagger'});z.hp=z.mh=1e7;z.dmg=0;enemies=[z,mk('zombie',WW-60,G,{tm:1e9})];
 P.hp=P.mh*.6;P.bd=.97;P.bdOn=0;const log=[];let t=0;
 for(let i=0;i<240;i++){if(!P.act&&!K.e)press('e');else rel('e');if(!P.act){P.f=1;z.x=P.x+50}const h0=P.hp,b0=P.bd;step(1/60);t+=1/60;if(P.hp!==h0||i%20===0)log.push([+t.toFixed(3),Math.round(h0),Math.round(P.hp),+b0.toFixed(3),+P.bd.toFixed(3),P.bdOn,cleared,mode,enemies.length]);if(log.length>40)break}
 out.data.log=log;out.data.mh=P.mh;
}catch(e){rec('threw',false,String(e&&e.stack||e))}finish()})();
