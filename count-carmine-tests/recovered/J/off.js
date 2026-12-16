(async function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
try{
 let calls=0;window.fetch=()=>{calls++;return Promise.reject(new Error('no'))};
 await cloudInit();openMenu('save');const t=$('sv-cl').textContent,h=$('sv-h').textContent;closeMenu();
 rec('opened as a plain file: no requests, no file store, the old sync text',calls===0&&!CL.file&&!CL.local&&CL.state==='off'&&h==='Sync between your devices'&&/Sync is not available in this view/.test(t),{calls,file:CL.file,state:CL.state,h,t:t.slice(0,80)});
 const docs={};window.claude={use:async k=>k==='db'?{doc:p=>({get:async()=>({exists:!!docs[p],data:()=>docs[p]}),set:async d=>{docs[p]=d},delete:async()=>{delete docs[p]}})}:{id:async()=>'u1'}};
 await cloudInit();openMenu('save');const t2=$('sv-cl').textContent,h2=$('sv-h').textContent;closeMenu();
 rec('inside Claude: its own sync as before, no file requests',calls===0&&!CL.file&&CL.state==='ok'&&h2==='Sync between your devices'&&/Synced with your Claude account/.test(t2)&&Object.keys(docs).some(k=>k.endsWith('/slots')),{calls,state:CL.state,h2,keys:Object.keys(docs)});
}catch(e){rec('harness ran',false,String(e&&e.stack||e))}
out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)})();
