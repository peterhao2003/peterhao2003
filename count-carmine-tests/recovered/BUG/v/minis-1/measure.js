(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{const c=document.createElement('canvas').getContext('2d');c.font='700 17px '+FD;
 const ts=['Sable the Masked Duelist is defeated! A chest drops. You are healed: walk to the right edge','Sable the Masked Duelist is defeated! A chest drops. Walk to the right edge','Touching a foe hurts. Keep your distance, or dash through when your dash makes you untouchable'];
 out.data.w=ts.map(t=>[t.length,Math.round(c.measureText(t).width+36)]);out.data.FD=FD;
}catch(err){rec('harness',false,String(err))}
finish()})();
