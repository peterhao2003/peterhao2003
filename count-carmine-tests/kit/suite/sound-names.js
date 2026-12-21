/* Every sound name the game asks for has a recipe. The owner asked for "sound effects for everything"; until 2026-12-22 the newer parts
   (the ocean quest and its three bosses, the climb islands, the bow's quiver, one move per weapon, the chest scene, the key settings, the Details button of the camp's cards) asked
   for 146 names that had none, and a name without a recipe is silent. This test reads the page's own script:
   1. every quoted name in the first argument of sfx( and of oqvWs( (a choice a?'x':'y' counts both);
   2. every quoted word of a sound family (a word whose first part, up to the first _, starts a recipe's name), which catches the names
      handed on through other functions (jnAt, the warning shapes, the scenes' beats);
   3. the names put together at run time from the game's own tables: the weapons' swings, the climb's weather, the Hydra's attacks.
   NOSOUND lists the quoted words that look like a sound name and are something else. */
(function(){
const out={steps:[],data:{}};const rec=(name,ok,info)=>out.steps.push({name,ok:!!ok,info:ok?undefined:info});
function finish(){out.errors=window.__errs;const p=document.createElement('pre');p.id='__t';p.textContent='B64['+btoa(unescape(encodeURIComponent(JSON.stringify(out))))+']';document.body.appendChild(p)}
try{
 const NOSOUND=['sg_none'];   /* sg_none: the key settings' word for "no key" */
 const src=[...document.scripts].map(s=>s.textContent).join('\n'),have=new Set(Object.keys(SFX));
 const ok=n=>have.has(n)&&SFX[n]&&Array.isArray(SFX[n].L)&&SFX[n].L.length>0;
 /* 1 */
 const direct=new Set();let calls=0;
 {const re=/(?<![\w$.])(?:sfx|oqvWs)\(/g;let m;while((m=re.exec(src))){const i=re.lastIndex;let d=0,j=i,q='';
   for(;j<src.length&&j<i+600;j++){const c=src[j];if(q){if(c==='\\')j++;else if(c===q)q='';continue}
    if(c==="'"||c==='"'||c==='`')q=c;else if(c==='('||c==='['||c==='{')d++;else if(c===')'||c===']'||c==='}'){if(!d)break;d--}else if(c===','&&!d)break}
   const arg=src.slice(i,j),r2=/'([a-z][a-z0-9_]*[a-z0-9])'/g;let w,n=0;
   while((w=r2.exec(arg))){if(/[=!]==?\s*$/.test(arg.slice(0,w.index))||/^\s*[=!]==?/.test(arg.slice(r2.lastIndex)))continue;direct.add(w[1]);n++}if(n)calls++}}   /* a word compared with (k==='final'?...) is not a name */
 const d1=[...direct].filter(n=>!ok(n)).sort();
 rec('the page asks for sounds by name in many places (the reading works)',calls>400&&direct.size>300,{calls,n:direct.size});
 rec('every name written in a call of sfx or oqvWs has a recipe ('+direct.size+' names)',!d1.length,{n:d1.length,first:d1.slice(0,40)});out.data.d1=d1;
 /* 2 */
 const fam=new Set([...have].map(k=>k.split('_')[0]));const words=new Set();{const re=/'([a-z][a-z0-9]*_[a-z0-9_]*[a-z0-9])'/g;let m;while((m=re.exec(src)))words.add(m[1])}
 const d2=[...words].filter(w=>fam.has(w.split('_')[0])&&!ok(w)&&!NOSOUND.includes(w)).sort();
 rec('every quoted word of a sound family is a recipe ('+[...words].filter(w=>fam.has(w.split('_')[0])).length+' words, '+fam.size+' families)',!d2.length,{n:d2.length,first:d2.slice(0,40)});
 rec('the words set aside as not being sounds are still in the page and still have no recipe',NOSOUND.every(w=>words.has(w)&&!have.has(w)),{NOSOUND});
 /* 3 */
 const made=[];
 for(const s of new Set(Object.values(SW2S)))if(s){made.push('swing_'+s);made.push('swing_'+s+'_heavy')}   /* the game asks only when a weapon has a swing name */
 for(const k of Object.keys(CKWXT))made.push('ck_'+k);
 for(const f of Object.keys(OQH.A)){made.push('oqh_'+f+'_wind');made.push('oqh_'+f+'_hit')}
 const d3=made.filter(n=>!ok(n));
 rec('the names put together at run time have recipes: the swings, the climb\'s weather, the Hydra\'s attacks ('+made.length+' names)',made.length>=20&&!d3.length,{n:d3.length,d3});
 /* the new families are there, each with a text for the Sound tab */
 const NEW=['oq','oqv','oqc','oqs','oqh','ck','bq','dz','hn','sg','qf','ps','hd'],nw=[...have].filter(n=>NEW.includes(n.split('_')[0]));
 const noW=nw.filter(n=>!(typeof SFX[n].w==='string'&&SFX[n].w.length>12));
 rec('the families that were silent hold 146 recipes or more, each with its words for the Sound tab',nw.length>=146&&!noW.length,{n:nw.length,noW:noW.slice(0,20)});
 out.data.count=have.size;
}catch(e){rec('threw',false,String(e&&e.stack||e))}
finish()})();
